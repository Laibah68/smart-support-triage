from django.db import models

# Create your models here.

class Ticket(models.Model):
    STATUS_CHOICES = [
        ("Open", "Open"),
        ("Closed", "Closed"),
    ]

    CATEGORY_CHOICES = [
        ("Auth", "Auth"),
        ("General", "General"),
    ]

    PRIORITY_CHOICES = [
        ("Normal", "Normal"),
        ("High", "High"),
    ]

    title = models.CharField(max_length=255)
    description = models.TextField()
    summary = models.CharField(max_length=255, blank=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, blank=True)
    priority = models.CharField(max_length=50, choices=PRIORITY_CHOICES, blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default="Open")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title