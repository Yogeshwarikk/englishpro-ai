from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    email = models.EmailField(unique=True)
    bio = models.TextField(blank=True)
    avatar = models.CharField(max_length=500, blank=True, null=True)
    level = models.CharField(max_length=20, default='Beginner',
        choices=[('Beginner','Beginner'),('Intermediate','Intermediate'),('Advanced','Advanced')])
    target_role = models.CharField(max_length=100, blank=True)
    daily_goal = models.IntegerField(default=10)
    streak_count = models.IntegerField(default=0)
    longest_streak = models.IntegerField(default=0)
    last_activity = models.DateField(null=True, blank=True)
    total_xp = models.IntegerField(default=0)
    words_learned = models.IntegerField(default=0)
    quizzes_completed = models.IntegerField(default=0)
    grammar_lessons_completed = models.IntegerField(default=0)
    dark_mode = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['username']

    def __str__(self):
        return self.email

class Badge(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    icon = models.CharField(max_length=50)
    color = models.CharField(max_length=20, default='#6366f1')
    xp_required = models.IntegerField(default=0)
    badge_type = models.CharField(max_length=30, default='achievement',
        choices=[('achievement','Achievement'),('streak','Streak'),('quiz','Quiz'),('vocabulary','Vocabulary'),('grammar','Grammar')])
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

class UserBadge(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='user_badges')
    badge = models.ForeignKey(Badge, on_delete=models.CASCADE)
    earned_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'badge')

class Note(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='notes')
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.user.username} - {self.title}"
