from django.urls import path
from . import views

urlpatterns = [
    path('', views.GrammarLessonListView.as_view()),
    path('<int:pk>/', views.GrammarLessonDetailView.as_view()),
    path('<int:lesson_id>/complete/', views.CompleteLessonView.as_view()),
    path('daily-challenge/', views.DailyChallengeView.as_view()),
    path('my-progress/', views.UserProgressView.as_view()),
]
