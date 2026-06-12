from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from django.utils import timezone
from datetime import timedelta
from .models import DailyActivity
from .serializers import DailyActivitySerializer
from quizzes.models import QuizAttempt

class WeeklyActivityView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        today = timezone.now().date()
        week_ago = today - timedelta(days=6)
        activities = DailyActivity.objects.filter(
            user=request.user, date__range=[week_ago, today]).order_by('date')
        
        # Fill missing days with zeros
        activity_map = {a.date: a for a in activities}
        result = []
        for i in range(7):
            day = week_ago + timedelta(days=i)
            act = activity_map.get(day)
            result.append({
                'date': str(day),
                'words_learned': act.words_learned if act else 0,
                'quizzes_taken': act.quizzes_taken if act else 0,
                'grammar_lessons': act.grammar_lessons if act else 0,
                'xp_earned': act.xp_earned if act else 0,
            })
        return Response(result)

class MonthlyProgressView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        today = timezone.now().date()
        month_ago = today - timedelta(days=29)
        activities = DailyActivity.objects.filter(
            user=request.user, date__range=[month_ago, today]).order_by('date')
        return Response(DailyActivitySerializer(activities, many=True).data)

class AnalyticsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        attempts = QuizAttempt.objects.filter(user=user)
        avg_score = 0
        if attempts.exists():
            avg_score = sum(a.score for a in attempts) / attempts.count()

        today = timezone.now().date()
        week_ago = today - timedelta(days=6)
        weekly_xp = sum(
            a.xp_earned for a in DailyActivity.objects.filter(
                user=user, date__range=[week_ago, today])
        )

        return Response({
            'total_xp': user.total_xp,
            'words_learned': user.words_learned,
            'quiz_accuracy': round(avg_score, 1),
            'streak': user.streak_count,
            'longest_streak': user.longest_streak,
            'weekly_xp': 0,
            'quizzes_completed': user.quizzes_completed,
            'grammar_completed': user.grammar_lessons_completed,
        })
