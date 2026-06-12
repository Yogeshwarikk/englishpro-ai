from rest_framework import serializers
from .models import Vocabulary, UserVocabulary

class VocabularySerializer(serializers.ModelSerializer):
    is_bookmarked = serializers.SerializerMethodField()
    is_learned = serializers.SerializerMethodField()

    class Meta:
        model = Vocabulary
        fields = '__all__'

    def get_is_bookmarked(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            uv = UserVocabulary.objects.filter(user=request.user, vocabulary=obj).first()
            return uv.is_bookmarked if uv else False
        return False

    def get_is_learned(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            uv = UserVocabulary.objects.filter(user=request.user, vocabulary=obj).first()
            return uv.is_learned if uv else False
        return False

class UserVocabularySerializer(serializers.ModelSerializer):
    vocabulary = VocabularySerializer(read_only=True)
    class Meta:
        model = UserVocabulary
        fields = '__all__'
