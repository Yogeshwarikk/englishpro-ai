from django.contrib import admin
from .models import Quiz, Question, QuizAttempt

class QuestionInline(admin.TabularInline):
    model = Question
    extra = 1

@admin.register(Quiz)
class QuizAdmin(admin.ModelAdmin):
    list_display = ['title', 'quiz_type', 'difficulty', 'is_daily', 'xp_reward']
    list_filter = ['quiz_type', 'difficulty', 'is_daily']
    inlines = [QuestionInline]

admin.site.register(QuizAttempt)
