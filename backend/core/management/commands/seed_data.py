from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from circulars.models import Circular
from django.utils import timezone
from faker import Faker
import random

User = get_user_model()
fake = Faker()

class Command(BaseCommand):
    help = 'Seeds the database with sample users and circulars'

    def handle(self, *args, **options):
        self.stdout.write('Seeding data...')

        # Create Admin
        if not User.objects.filter(email='admin@college.edu').exists():
            User.objects.create_superuser('admin@college.edu', 'admin123', first_name='System', last_name='Admin')
            self.stdout.write(self.style.SUCCESS('Created Admin: admin@college.edu / admin123'))

        # Create Specific Test Student
        if not User.objects.filter(email='student@college.edu').exists():
            User.objects.create_user(
                email='student@college.edu',
                password='password123',
                first_name='Test',
                last_name='Student',
                role='student',
                department='CS',
                year='3rd'
            )
            self.stdout.write(self.style.SUCCESS('Created Student: student@college.edu / password123'))

        # Create Random Students
        students = []
        deps = ['CS', 'IT', 'ECE', 'MECH']
        years = ['1st', '2nd', '3rd', '4th']
        
        for _ in range(10):
            email = fake.unique.email()
            user = User.objects.create_user(
                email=email,
                password='password123',
                first_name=fake.first_name(),
                last_name=fake.last_name(),
                role='student',
                department=random.choice(deps),
                year=random.choice(years)
            )
            students.append(user)
        
        self.stdout.write(self.style.SUCCESS(f'Created {len(students)} students with password "password123"'))

        # Create Circulars
        admin = User.objects.get(email='admin@college.edu')
        priorities = ['urgent', 'informational', 'action_required']
        
        for i in range(20):
            target_role = random.choice(['all', 'student'])
            target_dept = random.choice(deps + [None])
            
            Circular.objects.create(
                title=fake.catch_phrase(),
                content=fake.paragraph(nb_sentences=5),
                priority=random.choice(priorities),
                target_role=target_role,
                target_department=target_dept if target_role != 'all' else None,
                created_by=admin,
                scheduled_time=timezone.now()
            )
        
        self.stdout.write(self.style.SUCCESS('Created 20 sample circulars'))
