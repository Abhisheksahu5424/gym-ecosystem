from django.contrib import admin
from django.urls import path, include
from django.shortcuts import redirect
from rest_framework.routers import DefaultRouter
from core.views import *

router = DefaultRouter()
router.register(r'ops', GymOpsViewSet, basename='ops')
router.register(r'trainers', TrainerViewSet, basename='trainers')
router.register(r'diets', DietPlanViewSet, basename='diets')
router.register(r'members', MemberViewSet, basename='members') 
router.register(r'users', UserViewSet, basename='users')

urlpatterns = [
    path('', lambda request: redirect('admin/', permanent=False)),
    path('admin/', admin.site.urls),
    path('api/login/', CustomTokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/', include(router.urls)),
]