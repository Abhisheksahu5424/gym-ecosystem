from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, Gym, CheckIn, Trainer, Member, DietPlan

class TrainerInline(admin.StackedInline):
    model = Trainer
    can_delete = False
    verbose_name_plural = 'Trainer Profile'
    fk_name = 'user'

class MemberInline(admin.StackedInline):
    model = Member
    can_delete = False
    verbose_name_plural = 'Member Profile'
    fk_name = 'user'

class CustomUserAdmin(UserAdmin):
    model = User
    list_display = ['username', 'email', 'role', 'is_currently_in_gym']
    inlines = [TrainerInline, MemberInline]
    fieldsets = UserAdmin.fieldsets + (('Gym Roles', {'fields': ('role', 'is_currently_in_gym')}),)
    add_fieldsets = UserAdmin.add_fieldsets + (('Gym Roles', {'fields': ('role',)}),)

admin.site.register(User, CustomUserAdmin)
admin.site.register(Gym)
admin.site.register(CheckIn)
admin.site.register(Trainer)
admin.site.register(Member)
admin.site.register(DietPlan)