from django.db import models
from django.conf import settings

class Vocabulary(models.Model):
    word = models.CharField(max_length=100, unique=True)
    pronunciation = models.CharField(max_length=200, blank=True)
    definition = models.TextField()
    example_sentence = models.TextField()
    part_of_speech = models.CharField(max_length=30,
        choices=[('noun','Noun'),('verb','Verb'),('adjective','Adjective'),
                 ('adverb','Adverb'),('preposition','Preposition'),('conjunction','Conjunction'),
                 ('idiom','Idiom'),('phrase','Phrase')])
    difficulty = models.CharField(max_length=20, default='intermediate',
        choices=[('beginner','Beginner'),('intermediate','Intermediate'),('advanced','Advanced')])
    category = models.CharField(max_length=50, default='general')
    synonyms = models.JSONField(default=list, blank=True)
    antonyms = models.JSONField(default=list, blank=True)
    is_word_of_day = models.BooleanField(default=False)
    word_of_day_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['word']

    def __str__(self):
        return self.word

class UserVocabulary(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='user_vocabulary')
    vocabulary = models.ForeignKey(Vocabulary, on_delete=models.CASCADE)
    is_bookmarked = models.BooleanField(default=False)
    is_learned = models.BooleanField(default=False)
    learned_at = models.DateTimeField(null=True, blank=True)
    review_count = models.IntegerField(default=0)
    added_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'vocabulary')
