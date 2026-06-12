from django.urls import path
from . import views

urlpatterns = [
    path('', views.QuizListView.as_view()),
    path('daily/', views.DailyQuizView.as_view()),
    path('<int:pk>/', views.QuizDetailView.as_view()),
    path('<int:quiz_id>/submit/', views.SubmitQuizView.as_view()),
    path('my-attempts/', views.UserAttemptsView.as_view()),
]
