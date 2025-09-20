# from rest_framework.routers import DefaultRouter
# from .views import ProductViewSet
# from django.urls import path, include
# from .views import RegisterUser, CustomAuthToken, UserViewSet, VerifyTokenView
# from .views import RequestOTPView, VerifyOTPView

# product_router = DefaultRouter()

# # product_router.register(r'products', ProductViewSet)
# product_router.register(r'profileuser', ProductViewSet , basename='profileuser')

# urlpatterns = [
#     path('',include(product_router.urls)),
#     path('register/', RegisterUser.as_view(), name='register'),
#     path('login/', CustomAuthToken.as_view(), name='login'),
#     path('verify/', VerifyTokenView.as_view(), name='verifyToken'),
#     path('view/', UserViewSet.as_view(), name='userView'),
#     path('request-otp/', RequestOTPView.as_view(), name='request-otp'),
#     path('verify-otp/', VerifyOTPView.as_view(), name='verify-otp'),
# ]


# backend/userprofile/profileuser/api/urls.py

from django.urls import path
from .views import RegisterUserView, VerifyOTPView, LoginView, ProfileView

urlpatterns = [
    path('register/', RegisterUserView.as_view(), name='register'),
    path('verify-otp/', VerifyOTPView.as_view(), name='verify-otp'),
    path('login/', LoginView.as_view(), name='login'),
    path('profile/', ProfileView.as_view(), name='profile'),
]
