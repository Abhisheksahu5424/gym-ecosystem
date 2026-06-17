from rest_framework import viewsets, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.utils import timezone
from rest_framework_simplejwt.views import TokenObtainPairView
from .serializers import *
from .models import *

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class GymOpsViewSet(viewsets.ModelViewSet):
    queryset = CheckIn.objects.all()
    serializer_class = CheckInSerializer
    permission_classes = [permissions.IsAuthenticated]

    def list(self, request):
        if request.user.role in ['OWNER', 'SUPER_ADMIN', 'TRAINER']:
            logs = CheckIn.objects.all().order_by('-checkin_time')
        else:
            logs = CheckIn.objects.filter(user=request.user).order_by('-checkin_time')
        return Response(CheckInSerializer(logs, many=True).data)

    @action(detail=False, methods=['post'])
    def swipe(self, request):
        user = request.user
        action_type = request.data.get('type')
        gym, _ = Gym.objects.get_or_create(id=1, defaults={'name': 'Main HQ'})
        
        if action_type == 'IN':
            if user.is_currently_in_gym: return Response({'error': 'Inside!'}, status=400)
            CheckIn.objects.create(user=user, gym=gym)
            user.is_currently_in_gym = True
            user.save()
        elif action_type == 'OUT':
            last_log = CheckIn.objects.filter(user=user, checkout_time__isnull=True).last()
            if last_log:
                last_log.checkout_time = timezone.now()
                last_log.save()
            user.is_currently_in_gym = False
            user.save()
        return Response({'status': 'Done'})

class TrainerViewSet(viewsets.ModelViewSet):
    queryset = Trainer.objects.all()
    serializer_class = TrainerSerializer

class DietPlanViewSet(viewsets.ModelViewSet):
    queryset = DietPlan.objects.all()
    serializer_class = DietPlanSerializer

class MemberViewSet(viewsets.ModelViewSet):
    serializer_class = MemberSerializer
    def get_queryset(self):
        user = self.request.user
        if user.role in ['SUPER_ADMIN', 'OWNER']: return Member.objects.all()
        elif user.role == 'TRAINER':
            if hasattr(user, 'trainer_profile'):
                return Member.objects.filter(assigned_trainer=user.trainer_profile)
            return Member.objects.none()
        else: return Member.objects.filter(user=user)

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.filter(role='OWNER')
    serializer_class = UserSerializer