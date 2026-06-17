from rest_framework import serializers
from django.contrib.auth import get_user_model
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from .models import CheckIn, Trainer, DietPlan, Member

User = get_user_model()

# --- THE FIX FOR "UNDEFINED" LOGIN ---
class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        # Add these lines to send role/username to React
        data['role'] = self.user.role
        data['username'] = self.user.username
        return data

class UserSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'role', 'password']
    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class CheckInSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source='user.username', read_only=True)
    class Meta:
        model = CheckIn
        fields = '__all__'

class TrainerSerializer(serializers.ModelSerializer):
    name = serializers.CharField(source='user.username', read_only=True)
    username = serializers.CharField(write_only=True, required=False)
    password = serializers.CharField(write_only=True, required=False)
    class Meta:
        model = Trainer
        fields = '__all__'
        extra_kwargs = {'user': {'read_only': True}}
    def create(self, validated_data):
        username = validated_data.pop('username')
        password = validated_data.pop('password', 'trainer123')
        if User.objects.filter(username=username).exists():
            raise serializers.ValidationError({"username": "Taken"})
        user = User.objects.create_user(username=username, password=password, role='TRAINER')
        return Trainer.objects.create(user=user, **validated_data)

class DietPlanSerializer(serializers.ModelSerializer):
    class Meta:
        model = DietPlan
        fields = '__all__'

class MemberSerializer(serializers.ModelSerializer):
    trainer_name = serializers.CharField(source='assigned_trainer.user.username', read_only=True)
    diet_name = serializers.CharField(source='assigned_diet.name', read_only=True)
    user_name = serializers.CharField(source='user.username', read_only=True)
    is_in_gym = serializers.BooleanField(source='user.is_currently_in_gym', read_only=True)
    active_checkin_time = serializers.SerializerMethodField()
    username = serializers.CharField(write_only=True, required=False)
    password = serializers.CharField(write_only=True, required=False)

    class Meta:
        model = Member
        fields = '__all__'
        extra_kwargs = {'user': {'read_only': True}}

    def get_active_checkin_time(self, obj):
        if obj.user.is_currently_in_gym:
            last_log = CheckIn.objects.filter(user=obj.user, checkout_time__isnull=True).last()
            if last_log: return last_log.checkin_time
        return None

    def create(self, validated_data):
        username = validated_data.pop('username')
        password = validated_data.pop('password', 'password123')
        if User.objects.filter(username=username).exists():
            raise serializers.ValidationError({"username": "Taken"})
        user = User.objects.create_user(username=username, password=password, role='MEMBER')
        return Member.objects.create(user=user, **validated_data)