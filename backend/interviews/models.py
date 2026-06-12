from django.db import models
from django.conf import settings

class InterviewQuestion(models.Model):
    question = models.TextField()
    category = models.CharField(max_length=100, default='general',
        choices=[('general','General HR'),('technical','Technical'),('behavioral','Behavioral'),
                 ('situational','Situational'),('communication','Communication')])
    difficulty = models.CharField(max_length=20, default='easy',
        choices=[('easy','Easy'),('medium','Medium'),('hard','Hard')])
    sample_answer = models.TextField()
    tips = models.JSONField(default=list)
    keywords = models.JSONField(default=list)
    role = models.CharField(max_length=100, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.question[:80]

class UserInterviewPractice(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    question = models.ForeignKey(InterviewQuestion, on_delete=models.CASCADE)
    user_answer = models.TextField()
    ai_feedback = models.TextField(blank=True)
    score = models.IntegerField(default=0)
    practiced_at = models.DateTimeField(auto_now_add=True)
