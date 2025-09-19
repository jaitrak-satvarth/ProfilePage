from rest_framework import serializers
from typing import Dict
from ..models import Product, User

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = ('id', 'name', 'email', 'code')

class UserSerializer(serializers.ModelSerializer):
    email = serializers.EmailField()
    otp = serializers.CharField(max_length=6, required=False)

    class Meta:
        model = User
        fields = ['id', 'email', 'username', 'otp']

class RegisterSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'email', 'username', 'password']
        extra_kwargs = {'password': {'write_only': True}}

    def create(self, validated_data):
        # Generate OTP server-side if you want
        user = User.objects.create_user(**validated_data)
        return user
