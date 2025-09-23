from django.contrib import admin
from .models import  User
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

# Register your models here.
class UserAdmin(BaseUserAdmin):
    model = User
    list_display = ('email', 'username', 'is_active')
admin.site.register(User, UserAdmin)
# admin.site.register(Product)
