from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import User, Badge, UserBadge, Note

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ['email', 'username', 'level', 'total_xp', 'streak_count', 'is_staff']
    list_filter = ['level', 'is_staff', 'is_active']
    fieldsets = UserAdmin.fieldsets + (
        ('Profile', {'fields': ('bio', 'avatar', 'level', 'target_role', 'daily_goal')}),
        ('Stats', {'fields': ('streak_count', 'longest_streak', 'total_xp', 'words_learned',
                              'quizzes_completed', 'grammar_lessons_completed')}),
    )
    ordering = ['-date_joined']

admin.site.register(Badge)
admin.site.register(UserBadge)
admin.site.register(Note)
