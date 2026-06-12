from django.urls import path
from . import views

urlpatterns = [
    path('', views.InterviewQuestionListView.as_view()),
    path('<int:question_id>/practice/', views.SubmitPracticeView.as_view()),
    path('my-history/', views.UserPracticeHistoryView.as_view()),
]
