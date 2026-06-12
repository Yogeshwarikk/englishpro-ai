from django.db import models
from django.conf import settings

class GrammarLesson(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    content = models.TextField()
    difficulty = models.CharField(max_length=20, default='beginner',
        choices=[('beginner','Beginner'),('intermediate','Intermediate'),('advanced','Advanced')])
    category = models.CharField(max_length=100, default='general')
    examples = models.JSONField(default=list)
    tips = models.JSONField(default=list)
    order = models.IntegerField(default=0)
    xp_reward = models.IntegerField(default=20)
    is_daily_challenge = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['order', 'difficulty']

    def __str__(self):
        return self.title

class UserGrammarProgress(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    lesson = models.ForeignKey(GrammarLesson, on_delete=models.CASCADE)
    is_completed = models.BooleanField(default=False)
    completed_at = models.DateTimeField(null=True, blank=True)
    score = models.IntegerField(default=0)

    class Meta:
        unique_together = ('user', 'lesson')
