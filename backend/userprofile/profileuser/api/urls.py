from rest_framework.routers import DefaultRouter
from .views import ProductViewSet
from django.urls import path, include
product_router = DefaultRouter()

# product_router.register(r'products', ProductViewSet)
product_router.register(r'profileuser', ProductViewSet , basename='profileuser')

urlpatterns = [
    path('',include(product_router.urls))
]