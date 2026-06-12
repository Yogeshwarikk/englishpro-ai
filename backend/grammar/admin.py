from django.contrib import admin
from .models import GrammarLesson, UserGrammarProgress

@admin.register(GrammarLesson)
class GrammarLessonAdmin(admin.ModelAdmin):
    list_display = ['title', 'difficulty', 'category', 'order', 'xp_reward', 'is_daily_challenge']
    list_filter = ['difficulty', 'category', 'is_daily_challenge']
    search_fields = ['title', 'content']

admin.site.register(UserGrammarProgress)
