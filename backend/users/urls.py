from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from . import views

urlpatterns = [
    path('register/', views.RegisterView.as_view()),
    path('login/', views.LoginView.as_view()),
    path('token/refresh/', TokenRefreshView.as_view()),
    path('profile/', views.ProfileView.as_view()),
    path('leaderboard/', views.LeaderboardView.as_view()),
    path('badges/', views.BadgeListView.as_view()),
    path('notes/', views.NoteListCreateView.as_view()),
    path('notes/<int:pk>/', views.NoteDetailView.as_view()),
    path('dashboard/', views.DashboardStatsView.as_view()),
]
