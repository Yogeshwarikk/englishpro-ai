from django.urls import path
from . import views

urlpatterns = [
    path('weekly/', views.WeeklyActivityView.as_view()),
    path('monthly/', views.MonthlyProgressView.as_view()),
    path('analytics/', views.AnalyticsView.as_view()),
]
