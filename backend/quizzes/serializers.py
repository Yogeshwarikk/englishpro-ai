from rest_framework import serializers
from .models import Quiz, Question, QuizAttempt

class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ['id', 'question_text', 'question_type', 'option_a', 'option_b',
                  'option_c', 'option_d', 'points', 'order']

class QuestionWithAnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = '__all__'

class QuizSerializer(serializers.ModelSerializer):
    questions = QuestionSerializer(many=True, read_only=True)
    question_count = serializers.SerializerMethodField()
    user_best_score = serializers.SerializerMethodField()

    class Meta:
        model = Quiz
        fields = ['id', 'title', 'description', 'quiz_type', 'difficulty',
                  'time_limit', 'xp_reward', 'is_daily', 'questions',
                  'question_count', 'user_best_score', 'created_at']

    def get_question_count(self, obj):
        return obj.questions.count()

    def get_user_best_score(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            attempts = QuizAttempt.objects.filter(user=request.user, quiz=obj)
            if attempts.exists():
                return max(a.score for a in attempts)
        return None

class QuizAttemptSerializer(serializers.ModelSerializer):
    quiz_title = serializers.CharField(source='quiz.title', read_only=True)
    class Meta:
        model = QuizAttempt
        fields = '__all__'
        read_only_fields = ['user', 'completed_at']
