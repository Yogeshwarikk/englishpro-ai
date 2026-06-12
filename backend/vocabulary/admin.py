from django.contrib import admin
from .models import Vocabulary, UserVocabulary

@admin.register(Vocabulary)
class VocabularyAdmin(admin.ModelAdmin):
    list_display = ['word', 'part_of_speech', 'difficulty', 'category', 'is_word_of_day']
    list_filter = ['difficulty', 'category', 'part_of_speech', 'is_word_of_day']
    search_fields = ['word', 'definition']

admin.site.register(UserVocabulary)
