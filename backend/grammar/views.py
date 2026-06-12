from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.utils import timezone
from .models import GrammarLesson, UserGrammarProgress
from .serializers import GrammarLessonSerializer, UserGrammarProgressSerializer

class GrammarLessonListView(generics.ListAPIView):
    serializer_class = GrammarLessonSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = GrammarLesson.objects.all()
        difficulty = self.request.query_params.get('difficulty')
        category = self.request.query_params.get('category')
        if difficulty:
            qs = qs.filter(difficulty=difficulty)
        if category:
            qs = qs.filter(category=category)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx['request'] = self.request
        return ctx

class GrammarLessonDetailView(generics.RetrieveAPIView):
    serializer_class = GrammarLessonSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = GrammarLesson.objects.all()

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx['request'] = self.request
        return ctx

class CompleteLessonView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, lesson_id):
        lesson = GrammarLesson.objects.get(id=lesson_id)
        progress, created = UserGrammarProgress.objects.get_or_create(
            user=request.user, lesson=lesson)
        if not progress.is_completed:
            progress.is_completed = True
            progress.completed_at = timezone.now()
            progress.save()
            user = request.user
            user.grammar_lessons_completed += 1
            user.total_xp += lesson.xp_reward
            user.save()
        return Response({'completed': True, 'xp_earned': lesson.xp_reward})

class DailyChallengeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        challenge = GrammarLesson.objects.filter(is_daily_challenge=True).order_by('?').first()
        if not challenge:
            challenge = GrammarLesson.objects.order_by('?').first()
        if not challenge:
            return Response({'error': 'No lessons found'}, status=404)
        return Response(GrammarLessonSerializer(challenge, context={'request': request}).data)

class UserProgressView(generics.ListAPIView):
    serializer_class = UserGrammarProgressSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return UserGrammarProgress.objects.filter(
            user=self.request.user, is_completed=True).select_related('lesson')
