from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import Badge, UserBadge, Note

User = get_user_model()

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=6)
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2', 'level', 'target_role']

    def validate(self, data):
        if data['password'] != data['password2']:
            raise serializers.ValidationError("Passwords do not match.")
        return data

    def create(self, validated_data):
        validated_data.pop('password2')
        user = User.objects.create_user(**validated_data)
        return user

class UserSerializer(serializers.ModelSerializer):
    badges = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'bio', 'avatar', 'level', 'target_role',
                  'daily_goal', 'streak_count', 'longest_streak', 'total_xp',
                  'words_learned', 'quizzes_completed', 'grammar_lessons_completed',
                  'dark_mode', 'badges', 'created_at']
        read_only_fields = ['id', 'total_xp', 'streak_count', 'words_learned',
                            'quizzes_completed', 'grammar_lessons_completed', 'created_at']

    def get_badges(self, obj):
        user_badges = UserBadge.objects.filter(user=obj).select_related('badge')
        return [{'id': ub.badge.id, 'name': ub.badge.name, 'icon': ub.badge.icon,
                 'color': ub.badge.color, 'earned_at': ub.earned_at} for ub in user_badges]

class BadgeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Badge
        fields = '__all__'

class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = ['id', 'title', 'content', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
