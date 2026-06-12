from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import InterviewQuestion, UserInterviewPractice
from .serializers import InterviewQuestionSerializer, UserInterviewPracticeSerializer

class InterviewQuestionListView(generics.ListAPIView):
    serializer_class = InterviewQuestionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        qs = InterviewQuestion.objects.all()
        category = self.request.query_params.get('category')
        difficulty = self.request.query_params.get('difficulty')
        role = self.request.query_params.get('role')
        if category:
            qs = qs.filter(category=category)
        if difficulty:
            qs = qs.filter(difficulty=difficulty)
        if role:
            qs = qs.filter(role__icontains=role)
        return qs

class SubmitPracticeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, question_id):
        question = InterviewQuestion.objects.get(id=question_id)
        user_answer = request.data.get('answer', '')
        
        # Simple keyword matching for score
        keywords = question.keywords or []
        score = 0
        if keywords:
            matched = sum(1 for kw in keywords if kw.lower() in user_answer.lower())
            score = int((matched / len(keywords)) * 100)

        practice = UserInterviewPractice.objects.create(
            user=request.user, question=question,
            user_answer=user_answer, score=score,
            ai_feedback=f"Your answer covers {score}% of key concepts. Review the sample answer for improvement."
        )
        return Response({
            'score': score,
            'feedback': practice.ai_feedback,
            'sample_answer': question.sample_answer,
            'tips': question.tips,
        })

class UserPracticeHistoryView(generics.ListAPIView):
    serializer_class = UserInterviewPracticeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return UserInterviewPractice.objects.filter(user=self.request.user).order_by('-practiced_at')
