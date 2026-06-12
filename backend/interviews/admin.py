from django.contrib import admin
from .models import InterviewQuestion, UserInterviewPractice

@admin.register(InterviewQuestion)
class InterviewQuestionAdmin(admin.ModelAdmin):
    list_display = ['question', 'category', 'difficulty', 'role']
    list_filter = ['category', 'difficulty']
    search_fields = ['question', 'role']

admin.site.register(UserInterviewPractice)
