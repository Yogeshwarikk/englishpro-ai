from django.urls import path
from . import views

urlpatterns = [
    path('', views.VocabularyListView.as_view()),
    path('word-of-day/', views.WordOfDayView.as_view()),
    path('<int:word_id>/bookmark/', views.BookmarkView.as_view()),
    path('<int:word_id>/learned/', views.MarkLearnedView.as_view()),
    path('bookmarks/', views.BookmarkedWordsView.as_view()),
]
