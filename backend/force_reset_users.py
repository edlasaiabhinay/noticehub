
import os
import django
from django.conf import settings

# Setup Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth import get_user_model
User = get_user_model()

def force_reset():
    print("--------------------------------------------------")
    print("FORCE RESETTING USERS...")
    print("--------------------------------------------------")

    # 1. Admin
    try:
        admin, created = User.objects.get_or_create(email='admin@college.edu')
        admin.set_password('admin123')
        admin.role = 'admin'  # FORCE ROLE TO ADMIN
        admin.is_staff = True
        admin.is_superuser = True
        admin.save()
        print(f"✅ Admin Account: admin@college.edu / admin123 (Reset Success)")
    except Exception as e:
        print(f"❌ Admin Reset Failed: {e}")

    # 2. Student
    try:
        student, created = User.objects.get_or_create(email='student@college.edu')
        student.set_password('password123')
        student.role = 'student'
        student.save()
        print(f"✅ Student Account: student@college.edu / password123 (Reset Success)")
    except Exception as e:
        print(f"❌ Student Reset Failed: {e}")

    print("--------------------------------------------------")
    print("DONE. TRY LOGGING IN NOW.")
    print("--------------------------------------------------")

if __name__ == '__main__':
    force_reset()
