from rest_framework import serializers
from .models import Circular, ReadReceipt
from django.contrib.auth import get_user_model

User = get_user_model()

class ReadReceiptSerializer(serializers.ModelSerializer):
    user_email = serializers.EmailField(source='user.email', read_only=True)

    class Meta:
        model = ReadReceipt
        fields = ('id', 'user', 'user_email', 'circular', 'read_at')
        read_only_fields = ('id', 'user', 'circular', 'read_at')

class CircularSerializer(serializers.ModelSerializer):
    created_by_name = serializers.CharField(source='created_by.get_full_name', read_only=True)
    is_read = serializers.SerializerMethodField()
    read_count = serializers.IntegerField(source='read_receipts.count', read_only=True)

    class Meta:
        model = Circular
        fields = (
            'id', 'title', 'content', 'priority', 
            'target_role', 'target_department', 'target_year', 'target_groups',
            'attachment', 'created_by', 'created_by_name', 'created_at', 
            'scheduled_time', 'is_read', 'read_count'
        )
        read_only_fields = ('id', 'created_by', 'created_at', 'read_count', 'is_read')

    def get_is_read(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return ReadReceipt.objects.filter(user=request.user, circular=obj).exists()
        return False
