from rest_framework import serializers
from .models import GrammarLesson, UserGrammarProgress

class GrammarLessonSerializer(serializers.ModelSerializer):
    is_completed = serializers.SerializerMethodField()

    class Meta:
        model = GrammarLesson
        fields = '__all__'

    def get_is_completed(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return UserGrammarProgress.objects.filter(
                user=request.user, lesson=obj, is_completed=True).exists()
        return False

class UserGrammarProgressSerializer(serializers.ModelSerializer):
    lesson = GrammarLessonSerializer(read_only=True)
    class Meta:
        model = UserGrammarProgress
        fields = '__all__'
