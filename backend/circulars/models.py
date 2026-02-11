from django.db import models
from django.conf import settings
from django.utils import timezone

class Circular(models.Model):
    PRIORITY_CHOICES = (
        ('urgent', 'Urgent'),
        ('informational', 'Informational'),
        ('action_required', 'Action Required'),
    )

    TARGET_ROLE_CHOICES = (
        ('all', 'All'),
        ('faculty', 'Faculty'),
        ('student', 'Student'),
    )

    title = models.CharField(max_length=200)
    content = models.TextField(help_text="Rich text content supported")
    priority = models.CharField(max_length=20, choices=PRIORITY_CHOICES, default='informational')
    
    # Targeting
    target_role = models.CharField(max_length=20, choices=TARGET_ROLE_CHOICES, default='all')
    target_department = models.CharField(max_length=50, blank=True, null=True, help_text="Leave blank for all departments")
    target_year = models.CharField(max_length=10, blank=True, null=True, help_text="Leave blank for all years")
    target_groups = models.JSONField(default=list, blank=True, help_text="List of specific groups to target")

    attachment = models.FileField(upload_to='attachments/', blank=True, null=True)
    
    created_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, related_name='created_circulars')
    created_at = models.DateTimeField(auto_now_add=True)
    scheduled_time = models.DateTimeField(default=timezone.now, help_text="Publish immediately if not set in future")
    
    is_published = models.BooleanField(default=True)

    def __str__(self):
        return self.title

class ReadReceipt(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    circular = models.ForeignKey(Circular, on_delete=models.CASCADE, related_name='read_receipts')
    read_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'circular')
        ordering = ['-read_at']

    def __str__(self):
        return f"{self.user.email} read {self.circular.title}"
