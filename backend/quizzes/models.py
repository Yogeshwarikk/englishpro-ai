from django.db import models
from django.conf import settings

class Quiz(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    quiz_type = models.CharField(max_length=30, default='vocabulary',
        choices=[('vocabulary','Vocabulary'),('grammar','Grammar'),('interview','Interview'),('mixed','Mixed')])
    difficulty = models.CharField(max_length=20, default='beginner',
        choices=[('beginner','Beginner'),('intermediate','Intermediate'),('advanced','Advanced')])
    time_limit = models.IntegerField(default=600)  # seconds
    xp_reward = models.IntegerField(default=50)
    is_daily = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Question(models.Model):
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE, related_name='questions')
    question_text = models.TextField()
    question_type = models.CharField(max_length=20, default='mcq',
        choices=[('mcq','Multiple Choice'),('fill','Fill in the Blank'),('true_false','True/False')])
    option_a = models.CharField(max_length=300)
    option_b = models.CharField(max_length=300)
    option_c = models.CharField(max_length=300, blank=True)
    option_d = models.CharField(max_length=300, blank=True)
    correct_answer = models.CharField(max_length=1, choices=[('a','A'),('b','B'),('c','C'),('d','D')])
    explanation = models.TextField(blank=True)
    points = models.IntegerField(default=10)
    order = models.IntegerField(default=0)

    class Meta:
        ordering = ['order']

class QuizAttempt(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='quiz_attempts')
    quiz = models.ForeignKey(Quiz, on_delete=models.CASCADE)
    score = models.FloatField(default=0)
    total_questions = models.IntegerField(default=0)
    correct_answers = models.IntegerField(default=0)
    time_taken = models.IntegerField(default=0)  # seconds
    answers = models.JSONField(default=dict)
    completed_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-completed_at']
