from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/auth/', include('users.urls')),
    path('api/vocabulary/', include('vocabulary.urls')),
    path('api/grammar/', include('grammar.urls')),
    path('api/quizzes/', include('quizzes.urls')),
    path('api/progress/', include('progress.urls')),
    path('api/interviews/', include('interviews.urls')),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
