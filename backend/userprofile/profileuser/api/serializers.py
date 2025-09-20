# from rest_framework import serializers
# from typing import Dict
# from ..models import Product, User

# class ProductSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Product
#         fields = ('id', 'name', 'email', 'code')

# class UserSerializer(serializers.ModelSerializer):
#     email = serializers.EmailField()
#     otp = serializers.CharField(max_length=6, required=False)

#     class Meta:
#         model = User
#         fields = ['id', 'email', 'username', 'otp']

# class RegisterSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = User
#         fields = ['id', 'email', 'username', 'password']
#         extra_kwargs = {'password': {'write_only': True}}

#     def create(self, validated_data):
#         # Generate OTP server-side if you want
#         user = User.objects.create_user(**validated_data)
#         return user


# backend/userprofile/profileuser/api/serializers.py

from rest_framework import serializers
from ..models import User
from django.contrib.auth.hashers import make_password

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'password']
    
    def create(self, validated_data):
        password = validated_data.pop('password')
        user = User(
            username=validated_data['username'],
            email=validated_data['email']
        )
        user.set_password(password)
        user.save()
        return user

class LoginSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)
    password = serializers.CharField(required=True)

class VerifyOtpSerializer(serializers.Serializer):
    username = serializers.CharField(required=True)
    otp = serializers.CharField(required=True, max_length=6)
