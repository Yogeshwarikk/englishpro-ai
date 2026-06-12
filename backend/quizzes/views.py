from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Quiz, Question, QuizAttempt
from .serializers import QuizSerializer, QuizAttemptSerializer, QuestionWithAnswerSerializer

class QuizListView(generics.ListAPIView):
    serializer_class = QuizSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = Quiz.objects.all()
        quiz_type = self.request.query_params.get('type')
        difficulty = self.request.query_params.get('difficulty')
        if quiz_type:
            qs = qs.filter(quiz_type=quiz_type)
        if difficulty:
            qs = qs.filter(difficulty=difficulty)
        return qs

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx['request'] = self.request
        return ctx

class QuizDetailView(generics.RetrieveAPIView):
    serializer_class = QuizSerializer
    permission_classes = [permissions.IsAuthenticated]
    queryset = Quiz.objects.all()

    def get_serializer_context(self):
        ctx = super().get_serializer_context()
        ctx['request'] = self.request
        return ctx

class SubmitQuizView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, quiz_id):
        quiz = Quiz.objects.get(id=quiz_id)
        answers = request.data.get('answers', {})
        time_taken = request.data.get('time_taken', 0)

        questions = Question.objects.filter(quiz=quiz)
        correct = 0
        total = questions.count()

        for q in questions:
            user_ans = answers.get(str(q.id), '').lower()
            if user_ans == q.correct_answer.lower():
                correct += 1

        score = (correct / total * 100) if total > 0 else 0

        attempt = QuizAttempt.objects.create(
            user=request.user, quiz=quiz,
            score=score, total_questions=total,
            correct_answers=correct, time_taken=time_taken,
            answers=answers
        )

        user = request.user
        user.quizzes_completed += 1
        if score >= 80:
            user.total_xp += quiz.xp_reward
        elif score >= 60:
            user.total_xp += quiz.xp_reward // 2
        else:
            user.total_xp += quiz.xp_reward // 4
        user.save()

        # Return answers with explanations
        question_results = []
        for q in questions:
            user_ans = answers.get(str(q.id), '')
            question_results.append({
                'id': q.id,
                'question': q.question_text,
                'user_answer': user_ans,
                'correct_answer': q.correct_answer,
                'is_correct': user_ans.lower() == q.correct_answer.lower(),
                'explanation': q.explanation,
            })

        return Response({
            'score': score,
            'correct': correct,
            'total': total,
            'xp_earned': quiz.xp_reward if score >= 80 else quiz.xp_reward // 4,
            'question_results': question_results,
            'attempt_id': attempt.id,
        })

class DailyQuizView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        quiz = Quiz.objects.filter(is_daily=True).order_by('?').first()
        if not quiz:
            quiz = Quiz.objects.order_by('?').first()
        if not quiz:
            return Response({'error': 'No quizzes found'}, status=404)
        return Response(QuizSerializer(quiz, context={'request': request}).data)

class UserAttemptsView(generics.ListAPIView):
    serializer_class = QuizAttemptSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return QuizAttempt.objects.filter(user=self.request.user).order_by('-completed_at')
