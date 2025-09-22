# backend/userprofile/profileuser/api/views.py

from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from rest_framework.views import APIView
from django.utils import timezone
from datetime import timedelta
from django.core.mail import send_mail
from ..models import User
from .serializers import RegisterSerializer, LoginSerializer, VerifyOtpSerializer
from django.conf import settings

import random

# class RegisterUserView(generics.CreateAPIView):
#     serializer_class = RegisterSerializer
#     permission_classes = [AllowAny]

#     def post(self, request, *args, **kwargs):
#         serializer = self.get_serializer(data=request.data)
#         serializer.is_valid(raise_exception=True)
#         user = serializer.save()
#         # After saving user, generate OTP
#         otp_code = str(random.randint(100000, 999999))
#         user.otp = otp_code
#         user.otp_created_at = timezone.now()
#         user.save()
#         # send email
#         send_mail(
#             subject="Your OTP Code",
#             message=f"Hello {user.username}, your OTP code is {otp_code}",
#             from_email=settings.DEFAULT_FROM_EMAIL,
#             recipient_list=[user.email],
#         )

#         return Response({
#             "message": "User registered. Please check your email for OTP to verify your account."
#         }, status=status.HTTP_201_CREATED)

class RegisterUserView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            # Generate OTP
            otp_code = str(random.randint(100000, 999999))
            user.otp = otp_code
            user.otp_created_at = timezone.now()
            user.save()
            # Send OTP via email
            send_mail(
                subject="Your OTP Code",
                message=f"Hello {user.username}, your OTP code is {otp_code}",
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[user.email],
            )
            # Create token for authentication
            token, created = Token.objects.get_or_create(user=user)

            return Response({
                "message": "User registered. OTP sent to your email.",
                "user": {
                    "id": user.id,
                    "username": user.username,
                    "email": user.email,
                },
                "token": token.key
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class VerifyOTPView(APIView):
    permission_classes = [AllowAny]  # because user not logged in yet
    serializer_class = VerifyOtpSerializer

    def post(self, request, *args, **kwargs):
        print("Received data:", request.data)
        serializer = VerifyOtpSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        username = serializer.validated_data.get('username')
        otp = serializer.validated_data.get('otp')
        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            return Response({"error": "User not found"}, status=status.HTTP_400_BAD_REQUEST)
        # check OTP expiry
        if not user.otp or user.otp_created_at is None:
            return Response({"error": "OTP not generated"}, status=status.HTTP_400_BAD_REQUEST)
        if timezone.now() > user.otp_created_at + timedelta(minutes=5):
            return Response({"error": "OTP expired"}, status=status.HTTP_400_BAD_REQUEST)
        if otp != user.otp:
            return Response({"error": "Invalid OTP"}, status=status.HTTP_400_BAD_REQUEST)
        # OTP correct: clear it or mark user as verified
        user.otp = None
        user.otp_created_at = None
        user.save()
        # Optionally you can return token so user can auto login
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            "message": "OTP verified, registration complete",
            "token": token.key,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email
            }
        }, status=status.HTTP_200_OK)

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        username = serializer.validated_data['username']
        password = serializer.validated_data['password']
        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            return Response({"error": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)

        if not user.check_password(password):
            return Response({"error": "Invalid credentials"}, status=status.HTTP_400_BAD_REQUEST)
        # optionally check that OTP has been verified (i.e. user.otp is None)
        if user.otp is not None:
            return Response({"error": "User not verified (OTP pending)"}, status=status.HTTP_403_FORBIDDEN)
        token, created = Token.objects.get_or_create(user=user)
        return Response({
            "message": "Login successful",
            "token": token.key,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
            }
        }, status=status.HTTP_200_OK)

class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        user = request.user
        return Response({
            "id": user.id,
            "username": user.username,
            "email": user.email,
        })

    def delete(self , request):
        userid = request.data.get('id')
        obj = User.objects.get(id = userid)
        obj.delete()
        return Response({'massage':'Person deleted'})
    
    def put(self, request, *args, **kwargs):
        user = request.user
        username = request.data.get('username')
        if username:
            user.username = username
            user.save()
            return Response({"message": "Username updated", "username": user.username})
        return Response({"error": "No username provided"}, status=status.HTTP_400_BAD_REQUEST)
