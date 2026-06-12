from django.db import models
from django.conf import settings

class DailyActivity(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='daily_activities')
    date = models.DateField()
    words_learned = models.IntegerField(default=0)
    quizzes_taken = models.IntegerField(default=0)
    grammar_lessons = models.IntegerField(default=0)
    xp_earned = models.IntegerField(default=0)
    minutes_spent = models.IntegerField(default=0)

    class Meta:
        unique_together = ('user', 'date')
        ordering = ['-date']
