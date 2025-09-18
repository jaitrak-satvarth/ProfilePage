from django.db import models
import uuid
# Create your models here.

class Product(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    code = models.CharField(blank=True,max_length=10)
    # contackNumber= models.CharField(blank=True,max_length=10)
    createdat = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"User: {self.name}"

    # def save(self , *args , **kwargs):
    #     if not self.code:
    #         self.code = str(uuid.uuid4()).replace("-","").upper()[:10]
    #     super().save(*args, **kwargs)
