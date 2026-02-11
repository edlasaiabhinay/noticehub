from rest_framework import viewsets, permissions, status, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from django.utils import timezone
from django.db.models import Q
from .models import Circular, ReadReceipt
from .serializers import CircularSerializer, ReadReceiptSerializer
from django.contrib.auth import get_user_model

User = get_user_model()

class IsAdminOrReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return request.user.is_authenticated and request.user.role == 'admin'

class CircularViewSet(viewsets.ModelViewSet):
    serializer_class = CircularSerializer
    permission_classes = [permissions.IsAuthenticated, IsAdminOrReadOnly]
    filter_backends = [filters.SearchFilter]
    search_fields = ['title', 'content']

    def get_queryset(self):
        user = self.request.user
        queryset = Circular.objects.filter(scheduled_time__lte=timezone.now(), is_published=True)

        if user.role == 'admin':
            return Circular.objects.all() # Admin sees everything, even unpublished if we remove the filter above, but keeping consistent for now

        # Logic for Students/Faculty:
        # 1. Target Role matches OR is 'all'
        # 2. Target Dept matches OR is null/blank
        # 3. Target Year matches OR is null/blank
        
        # Complex query with Q objects
        role_query = Q(target_role='all') | Q(target_role=user.role)
        dept_query = Q(target_department__isnull=True) | Q(target_department='') | Q(target_department=user.department)
        year_query = Q(target_year__isnull=True) | Q(target_year='') | Q(target_year=user.year)
        
        # TODO: Add Group Logic if needed (requires JSON containment query or similar)

        return queryset.filter(role_query & dept_query & year_query).distinct()

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)

    @action(detail=True, methods=['post'])
    def mark_read(self, request, pk=None):
        circular = self.get_object()
        user = request.user
        
        receipt, created = ReadReceipt.objects.get_or_create(user=user, circular=circular)
        
        if created:
            return Response({'status': 'marked as read'}, status=status.HTTP_201_CREATED)
        return Response({'status': 'already read'}, status=status.HTTP_200_OK)

    @action(detail=True, methods=['get'], permission_classes=[permissions.IsAdminUser])
    def analytics(self, request, pk=None):
        circular = self.get_object()
        total_targeted = 0 # This would require a separate query to count users matching targets
        
        # Approximate targeted users calculation
        users = User.objects.all()
        if circular.target_role != 'all':
            users = users.filter(role=circular.target_role)
        if circular.target_department:
            users = users.filter(department=circular.target_department)
        if circular.target_year:
            users = users.filter(year=circular.target_year)
            
        total_targeted = users.count()
        read_count = circular.read_receipts.count()
        unread_users = users.exclude(id__in=circular.read_receipts.values_list('user_id', flat=True))
        
        return Response({
            'total_targeted': total_targeted,
            'total_reads': read_count,
            'read_percentage': (read_count / total_targeted * 100) if total_targeted > 0 else 0,
            'unread_users': unread_users.values('id', 'email', 'first_name', 'last_name')
        })
