from rest_framework import serializers
from .models import InterviewQuestion, UserInterviewPractice

class InterviewQuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = InterviewQuestion
        fields = '__all__'

class UserInterviewPracticeSerializer(serializers.ModelSerializer):
    question = InterviewQuestionSerializer(read_only=True)
    class Meta:
        model = UserInterviewPractice
        fields = '__all__'
