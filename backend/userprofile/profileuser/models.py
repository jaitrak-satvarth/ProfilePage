# import random
# from django.db import models
# from django.contrib.auth.models import AbstractUser
# from django.utils import timezone
# from django.db import models
# import uuid
# # Create your models here.

# class Product(models.Model):
#     name = models.CharField(max_length=100)
#     email = models.EmailField()
#     code = models.CharField(blank=True,max_length=10)
#     createdat = models.DateTimeField(auto_now_add=True)

#     def __str__(self):
#         return f"User: {self.name}"


# class User(AbstractUser):
#     email = models.EmailField(unique=True)
#     otp = models.CharField(max_length=6)
#     created_at = models.DateTimeField(default=timezone.now)
#     USERNAME_FIELD = 'username'
#     REQUIRED_FIELDS = ['email']  # email required

#     def __str__(self):
#         return f"{self.email} - {self.otp}"


# backend/userprofile/profileuser/models.py

from django.db import models
from django.contrib.auth.models import AbstractUser
from django.utils import timezone

class User(AbstractUser):
    email = models.EmailField(unique=True)
    # Storing OTP and when it is created
    otp = models.CharField(max_length=6, blank=True, null=True)
    otp_created_at = models.DateTimeField(blank=True, null=True)
    # other fields like created_at
    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['email']
    
    def __str__(self):
        return self.username
