from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    ROLES = (
        ('SUPER_ADMIN', 'Super Admin'),
        ('OWNER', 'Gym Owner'),
        ('TRAINER', 'Trainer'),
        ('MEMBER', 'Member'),
    )
    role = models.CharField(max_length=15, choices=ROLES, default='MEMBER')
    is_currently_in_gym = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.username} ({self.role})"

class Gym(models.Model):
    name = models.CharField(max_length=100)
    address = models.TextField(default="Main HQ")

    def __str__(self):
        return self.name

class Trainer(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='trainer_profile')
    phone = models.CharField(max_length=15)
    specialization = models.CharField(max_length=50)
    years_experience = models.IntegerField(default=1)
    shift_start = models.TimeField(null=True, blank=True)
    shift_end = models.TimeField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.user.username

class DietPlan(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    calories_per_day = models.IntegerField(default=2000)
    
    def __str__(self):
        return self.name

class Member(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='member_profile')
    phone = models.CharField(max_length=15)
    membership_expiry = models.DateField()
    monthly_fee = models.IntegerField(default=0)
    payment_mode = models.CharField(
        max_length=20, 
        choices=[('Cash', 'Cash'), ('UPI', 'UPI'), ('Card', 'Card')],
        default='Cash'
    )
    goal = models.CharField(max_length=50, default="General Fitness") 
    assigned_trainer = models.ForeignKey(Trainer, on_delete=models.SET_NULL, null=True, blank=True)
    assigned_diet = models.ForeignKey(DietPlan, on_delete=models.SET_NULL, null=True, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.user.username

class CheckIn(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    gym = models.ForeignKey(Gym, on_delete=models.CASCADE)
    checkin_time = models.DateTimeField(auto_now_add=True)
    checkout_time = models.DateTimeField(null=True, blank=True)