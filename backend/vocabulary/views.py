from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.utils import timezone
from .models import Vocabulary, UserVocabulary
from .serializers import VocabularySerializer, UserVocabularySerializer

class VocabularyListView(generics.ListAPIView):
    serializer_class = VocabularySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = Vocabulary.objects.all()
        difficulty = self.request.query_params.get('difficulty')
        category = self.request.query_params.get('category')
        search = self.request.query_params.get('search')
        if difficulty:
            qs = qs.filter(difficulty=difficulty)
        if category:
            qs = qs.filter(category=category)
        if search:
            qs = qs.filter(word__icontains=search)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx['request'] = self.request
        return ctx

class WordOfDayView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        today = timezone.now().date()
        word = Vocabulary.objects.filter(word_of_day_date=today, is_word_of_day=True).first()
        if not word:
            word = Vocabulary.objects.order_by('?').first()
        if not word:
            return Response({'error': 'No vocabulary found'}, status=404)
        return Response(VocabularySerializer(word, context={'request': request}).data)

class BookmarkView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, word_id):
        vocab = Vocabulary.objects.get(id=word_id)
        uv, created = UserVocabulary.objects.get_or_create(user=request.user, vocabulary=vocab)
        uv.is_bookmarked = not uv.is_bookmarked
        uv.save()
        return Response({'bookmarked': uv.is_bookmarked})

class MarkLearnedView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, word_id):
        vocab = Vocabulary.objects.get(id=word_id)
        uv, created = UserVocabulary.objects.get_or_create(user=request.user, vocabulary=vocab)
        if not uv.is_learned:
            uv.is_learned = True
            uv.learned_at = timezone.now()
            uv.save()
            user = request.user
            user.words_learned += 1
            user.total_xp += 5
            user.save()
        return Response({'learned': True})

class BookmarkedWordsView(generics.ListAPIView):
    serializer_class = UserVocabularySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return UserVocabulary.objects.filter(user=self.request.user, is_bookmarked=True).select_related('vocabulary')
