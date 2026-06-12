from rest_framework import generics, status, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import get_user_model
from django.db.models import Sum
from .models import Badge, UserBadge, Note
from .serializers import RegisterSerializer, UserSerializer, BadgeSerializer, NoteSerializer
from quizzes.models import QuizAttempt
from vocabulary.models import UserVocabulary

User = get_user_model()

class RegisterView(generics.CreateAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        refresh = RefreshToken.for_user(user)
        return Response({
            'user': UserSerializer(user).data,
            'tokens': {
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }
        }, status=status.HTTP_201_CREATED)

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')
        try:
            user = User.objects.get(email=email)
            if user.check_password(password):
                refresh = RefreshToken.for_user(user)
                return Response({
                    'user': UserSerializer(user).data,
                    'tokens': {
                        'refresh': str(refresh),
                        'access': str(refresh.access_token),
                    }
                })
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)
        except User.DoesNotExist:
            return Response({'error': 'User not found'}, status=status.HTTP_404_NOT_FOUND)

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

class LeaderboardView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        users = User.objects.order_by('-total_xp')[:20]
        data = []
        for rank, user in enumerate(users, 1):
            data.append({
                'rank': rank,
                'id': user.id,
                'username': user.username,
                'total_xp': user.total_xp,
                'streak_count': user.streak_count,
                'words_learned': user.words_learned,
                'quizzes_completed': user.quizzes_completed,
                'level': user.level,
                'is_current_user': user.id == request.user.id,
            })
        return Response(data)

class BadgeListView(generics.ListAPIView):
    serializer_class = BadgeSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Badge.objects.all()

class NoteListCreateView(generics.ListCreateAPIView):
    serializer_class = NoteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Note.objects.filter(user=self.request.user).order_by('-updated_at')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class NoteDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = NoteSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Note.objects.filter(user=self.request.user)

class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        # Recent quiz attempts
        recent_attempts = QuizAttempt.objects.filter(user=user).order_by('-completed_at')[:5]
        avg_score = 0
        if recent_attempts.exists():
            avg_score = sum(a.score for a in recent_attempts) / recent_attempts.count()

        return Response({
            'words_learned': user.words_learned,
            'quiz_accuracy': round(avg_score, 1),
            'streak_count': user.streak_count,
            'total_xp': user.total_xp,
            'quizzes_completed': user.quizzes_completed,
            'grammar_completed': user.grammar_lessons_completed,
            'level': user.level,
            'badges_count': UserBadge.objects.filter(user=user).count(),
        })
