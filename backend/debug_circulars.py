import os
import django
from django.conf import settings
from django.utils import timezone

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from circulars.models import Circular
from django.contrib.auth import get_user_model
User = get_user_model()

print("--- DEBUG CIRCULAR VISIBILITY ---")
print(f"Current Time: {timezone.now()}")

print("\n--- USERS ---")
for u in User.objects.all():
    print(f"User: {u.email} | Role: {u.role} | Dept: '{u.department}' | Year: '{u.year}'")

print("\n--- CIRCULARS ---")
for c in Circular.objects.all():
    print(f"ID: {c.id} | Title: {c.title}")
    print(f"  > Published: {c.is_published} | Scheduled: {c.scheduled_time}")
    print(f"  > Target Role: '{c.target_role}' | Dept: '{c.target_department}' | Year: '{c.target_year}'")
    
    # Check visibility for student
    student = User.objects.filter(role='student').first()
    if student:
        matches_role = (c.target_role == 'all' or c.target_role == student.role)
        matches_dept = (not c.target_department or c.target_department == student.department)
        matches_year = (not c.target_year or c.target_year == student.year)
        is_visible = c.is_published and c.scheduled_time <= timezone.now() and matches_role and matches_dept and matches_year
        print(f"  > Visible to {student.email}? {is_visible}")
        if not is_visible:
            print(f"    - Role Match: {matches_role}")
            print(f"    - Dept Match: {matches_dept} (Circular: '{c.target_department}' vs Student: '{student.department}')")
            print(f"    - Year Match: {matches_year}")
            print(f"    - Time Match: {c.scheduled_time <= timezone.now()}")
    print("-" * 20)
