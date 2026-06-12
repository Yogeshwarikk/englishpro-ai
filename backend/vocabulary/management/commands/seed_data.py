from django.core.management.base import BaseCommand
from django.utils import timezone
from vocabulary.models import Vocabulary
from grammar.models import GrammarLesson
from quizzes.models import Quiz, Question
from interviews.models import InterviewQuestion
from users.models import Badge

class Command(BaseCommand):
    help = 'Seed initial data for EnglishPro AI'

    def handle(self, *args, **kwargs):
        self.seed_vocabulary()
        self.seed_grammar()
        self.seed_quizzes()
        self.seed_interviews()
        self.seed_badges()
        self.stdout.write(self.style.SUCCESS('✅ Data seeded successfully!'))

    def seed_vocabulary(self):
        words = [
            {'word': 'Eloquent', 'definition': 'Fluent or persuasive in speaking or writing.', 'example_sentence': 'She gave an eloquent speech that moved the audience.', 'part_of_speech': 'adjective', 'difficulty': 'intermediate', 'category': 'communication', 'synonyms': ['articulate', 'fluent', 'expressive'], 'antonyms': ['inarticulate']},
            {'word': 'Perseverance', 'definition': 'Continued effort to do something despite difficulty.', 'example_sentence': 'His perseverance paid off when he finally got the job.', 'part_of_speech': 'noun', 'difficulty': 'intermediate', 'category': 'work', 'synonyms': ['persistence', 'determination', 'tenacity'], 'antonyms': ['giving up']},
            {'word': 'Ambiguous', 'definition': 'Open to more than one interpretation; not having one obvious meaning.', 'example_sentence': 'The manager gave an ambiguous answer to avoid conflict.', 'part_of_speech': 'adjective', 'difficulty': 'intermediate', 'category': 'general', 'synonyms': ['unclear', 'vague', 'equivocal'], 'antonyms': ['clear', 'definite']},
            {'word': 'Pragmatic', 'definition': 'Dealing with things sensibly and realistically.', 'example_sentence': 'A pragmatic approach to problem-solving helped the team succeed.', 'part_of_speech': 'adjective', 'difficulty': 'advanced', 'category': 'work', 'synonyms': ['practical', 'realistic', 'sensible'], 'antonyms': ['idealistic']},
            {'word': 'Resilient', 'definition': 'Able to recover quickly from difficult conditions.', 'example_sentence': 'She proved resilient after facing multiple setbacks.', 'part_of_speech': 'adjective', 'difficulty': 'intermediate', 'category': 'personal', 'synonyms': ['tough', 'adaptable', 'strong'], 'antonyms': ['fragile', 'weak']},
            {'word': 'Collaborate', 'definition': 'Work jointly on an activity or project.', 'example_sentence': 'The two departments collaborate to deliver better results.', 'part_of_speech': 'verb', 'difficulty': 'beginner', 'category': 'work', 'synonyms': ['cooperate', 'partner', 'team up'], 'antonyms': ['compete']},
            {'word': 'Articulate', 'definition': 'Having or showing the ability to speak clearly and effectively.', 'example_sentence': 'An articulate candidate impresses interviewers instantly.', 'part_of_speech': 'adjective', 'difficulty': 'intermediate', 'category': 'communication', 'synonyms': ['eloquent', 'clear', 'fluent'], 'antonyms': ['inarticulate', 'unclear']},
            {'word': 'Meticulous', 'definition': 'Showing great attention to detail; very careful and precise.', 'example_sentence': 'She was meticulous in reviewing every line of code.', 'part_of_speech': 'adjective', 'difficulty': 'advanced', 'category': 'work', 'synonyms': ['thorough', 'precise', 'careful'], 'antonyms': ['careless', 'sloppy']},
            {'word': 'Initiative', 'definition': 'The ability to assess and initiate things independently.', 'example_sentence': 'He took initiative and solved the bug without being asked.', 'part_of_speech': 'noun', 'difficulty': 'beginner', 'category': 'work', 'synonyms': ['enterprise', 'drive', 'ambition'], 'antonyms': ['passivity']},
            {'word': 'Proficient', 'definition': 'Competent or skilled in doing something.', 'example_sentence': 'She is proficient in Python and JavaScript.', 'part_of_speech': 'adjective', 'difficulty': 'intermediate', 'category': 'work', 'synonyms': ['skilled', 'competent', 'expert'], 'antonyms': ['incompetent', 'unskilled']},
        ]
        for w in words:
            Vocabulary.objects.get_or_create(word=w['word'], defaults=w)
        # Set first as word of day
        Vocabulary.objects.filter(word='Eloquent').update(is_word_of_day=True, word_of_day_date=timezone.now().date())
        self.stdout.write('  ✓ Vocabulary seeded')

    def seed_grammar(self):
        lessons = [
            {'title': 'Present Tense Basics', 'description': 'Master the fundamental present tenses in English.', 'content': 'The present tense is used to describe current actions, habits, and general truths. There are four forms: Simple Present, Present Continuous, Present Perfect, and Present Perfect Continuous.', 'difficulty': 'beginner', 'category': 'Tenses', 'examples': ['I work every day.', 'She is working now.', 'They have worked here for years.'], 'tips': ['Use simple present for habits', 'Use present continuous for ongoing actions'], 'order': 1, 'xp_reward': 20, 'is_daily_challenge': True},
            {'title': 'Past Tense Mastery', 'description': 'Learn all past tense forms and when to use them.', 'content': 'Past tenses describe actions that happened before now. The four past tenses are: Simple Past, Past Continuous, Past Perfect, and Past Perfect Continuous.', 'difficulty': 'beginner', 'category': 'Tenses', 'examples': ['I worked yesterday.', 'She was working when I called.', 'By then, they had worked for ten years.'], 'tips': ['Use simple past for completed actions', 'Past perfect for actions before another past event'], 'order': 2, 'xp_reward': 20},
            {'title': 'Articles: A, An, The', 'description': 'Understand when and how to use English articles.', 'content': 'Articles are determiners that indicate whether a noun is definite or indefinite. "A" is used before consonant sounds, "An" before vowel sounds, and "The" for specific known nouns.', 'difficulty': 'beginner', 'category': 'Articles', 'examples': ['I saw a dog.', 'She ate an apple.', 'The dog was friendly.'], 'tips': ['Use "a/an" for first mention', 'Use "the" when both parties know what is referred to'], 'order': 3, 'xp_reward': 15},
            {'title': 'Conditionals', 'description': 'Master if-clauses and conditional sentences.', 'content': 'Conditionals express what happens under certain conditions. Zero conditional for facts, First for real possibilities, Second for unreal present, Third for unreal past.', 'difficulty': 'intermediate', 'category': 'Conditionals', 'examples': ['If you heat water, it boils.', 'If I study hard, I will pass.', 'If I were rich, I would travel.'], 'tips': ['Zero: present + present', 'First: if + present, will + base', 'Second: if + past, would + base'], 'order': 4, 'xp_reward': 30},
            {'title': 'Passive Voice', 'description': 'Learn how to form and use passive constructions.', 'content': 'The passive voice is used when the action is more important than who performs it. It is formed with be + past participle.', 'difficulty': 'intermediate', 'category': 'Voice', 'examples': ['The report was written by the team.', 'Mistakes were made.', 'The project has been completed.'], 'tips': ['Use passive when the doer is unknown or unimportant', 'Common in formal and academic writing'], 'order': 5, 'xp_reward': 25},
        ]
        for l in lessons:
            GrammarLesson.objects.get_or_create(title=l['title'], defaults=l)
        self.stdout.write('  ✓ Grammar lessons seeded')

    def seed_quizzes(self):
        quiz, created = Quiz.objects.get_or_create(
            title='Vocabulary Challenge - Beginner',
            defaults={'description': 'Test your vocabulary knowledge!', 'quiz_type': 'vocabulary', 'difficulty': 'beginner', 'time_limit': 300, 'xp_reward': 50, 'is_daily': True}
        )
        if created:
            questions = [
                {'question_text': 'What does "Eloquent" mean?', 'option_a': 'Very loud', 'option_b': 'Fluent and persuasive in speech', 'option_c': 'Extremely rude', 'option_d': 'Physically strong', 'correct_answer': 'b', 'explanation': 'Eloquent means having the ability to speak clearly and persuasively.', 'points': 10, 'order': 1},
                {'question_text': 'Which word means "continued effort despite difficulty"?', 'option_a': 'Ambiguity', 'option_b': 'Proficiency', 'option_c': 'Perseverance', 'option_d': 'Initiative', 'correct_answer': 'c', 'explanation': 'Perseverance means keeping going despite challenges.', 'points': 10, 'order': 2},
                {'question_text': 'The word "Pragmatic" is closest in meaning to:', 'option_a': 'Idealistic', 'option_b': 'Practical and realistic', 'option_c': 'Emotional', 'option_d': 'Uncertain', 'correct_answer': 'b', 'explanation': 'Pragmatic means dealing with things in a practical, realistic way.', 'points': 10, 'order': 3},
                {'question_text': 'Fill in the blank: "She is very _____ in Python programming." (skilled)', 'option_a': 'Resilient', 'option_b': 'Ambiguous', 'option_c': 'Proficient', 'option_d': 'Meticulous', 'correct_answer': 'c', 'explanation': 'Proficient means competent and skilled.', 'points': 10, 'order': 4},
                {'question_text': 'What is the antonym of "Resilient"?', 'option_a': 'Strong', 'option_b': 'Adaptable', 'option_c': 'Fragile', 'option_d': 'Tough', 'correct_answer': 'c', 'explanation': 'Fragile is the opposite of resilient.', 'points': 10, 'order': 5},
            ]
            for q in questions:
                Question.objects.create(quiz=quiz, **q)

        quiz2, created2 = Quiz.objects.get_or_create(
            title='Grammar Quiz - Tenses',
            defaults={'description': 'Test your tense knowledge!', 'quiz_type': 'grammar', 'difficulty': 'intermediate', 'time_limit': 600, 'xp_reward': 75}
        )
        if created2:
            questions2 = [
                {'question_text': 'Which sentence is in Present Perfect tense?', 'option_a': 'I work every day.', 'option_b': 'She was working.', 'option_c': 'They have finished the task.', 'option_d': 'He worked yesterday.', 'correct_answer': 'c', 'explanation': '"Have finished" is Present Perfect.', 'points': 10, 'order': 1},
                {'question_text': 'Choose the correct sentence:', 'option_a': 'If I will study, I pass.', 'option_b': 'If I study, I will pass.', 'option_c': 'If I studied, I will pass.', 'option_d': 'If I study, I would pass.', 'correct_answer': 'b', 'explanation': 'First conditional: if + present simple, will + base verb.', 'points': 10, 'order': 2},
                {'question_text': 'The passive voice of "She wrote the report" is:', 'option_a': 'The report wrote by her.', 'option_b': 'The report was wrote by her.', 'option_c': 'The report was written by her.', 'option_d': 'The report is written by her.', 'correct_answer': 'c', 'explanation': 'Passive: was + past participle (written).', 'points': 10, 'order': 3},
            ]
            for q in questions2:
                Question.objects.create(quiz=quiz2, **q)
        self.stdout.write('  ✓ Quizzes seeded')

    def seed_interviews(self):
        questions = [
            {'question': 'Tell me about yourself.', 'category': 'general', 'difficulty': 'easy', 'sample_answer': 'I am a motivated professional with X years of experience in [field]. I specialize in [skills] and have a track record of [achievements]. I am passionate about continuous learning and am excited about the opportunity to contribute to your team.', 'tips': ['Keep it professional', 'Focus on relevant experience', 'Mention achievements', 'End with why you want this role'], 'keywords': ['experience', 'skills', 'achievement', 'passionate', 'contribute'], 'role': ''},
            {'question': 'What are your greatest strengths?', 'category': 'general', 'difficulty': 'easy', 'sample_answer': 'My greatest strength is my ability to problem-solve under pressure. I combine analytical thinking with creativity to find effective solutions. For example, in my previous role, I developed a system that reduced processing time by 30%.', 'tips': ['Give specific examples', 'Align with job requirements', 'Use STAR method', 'Be genuine'], 'keywords': ['strength', 'example', 'result', 'specific', 'skill'], 'role': ''},
            {'question': 'Where do you see yourself in 5 years?', 'category': 'general', 'difficulty': 'medium', 'sample_answer': 'In 5 years, I see myself growing within this organization as a senior professional. I aim to expand my technical skills, take on leadership responsibilities, and contribute significantly to the company\'s goals. I am committed to continuous professional development.', 'tips': ['Show ambition but be realistic', 'Align with company growth', 'Mention learning goals', 'Show commitment'], 'keywords': ['growth', 'skills', 'leadership', 'professional', 'committed'], 'role': ''},
            {'question': 'Why should we hire you?', 'category': 'general', 'difficulty': 'medium', 'sample_answer': 'You should hire me because I bring a unique combination of technical expertise and communication skills. I have a proven track record of delivering results, and I am quick to learn and adapt. I am genuinely passionate about this role and aligned with your company values.', 'tips': ['Highlight unique value', 'Mention specific skills', 'Show enthusiasm', 'Reference company values'], 'keywords': ['expertise', 'results', 'learn', 'passionate', 'value'], 'role': ''},
            {'question': 'Describe a challenging situation and how you handled it.', 'category': 'behavioral', 'difficulty': 'medium', 'sample_answer': 'In my previous role, we faced a critical system failure one day before a major client presentation. I quickly assembled the team, divided the problem into manageable parts, worked through the night, and resolved the issue. The presentation went successfully, and the client appreciated our dedication.', 'tips': ['Use STAR method', 'Focus on your actions', 'Show leadership', 'End with positive outcome'], 'keywords': ['challenge', 'solution', 'team', 'result', 'action'], 'role': ''},
            {'question': 'How do you handle stress and pressure?', 'category': 'behavioral', 'difficulty': 'easy', 'sample_answer': 'I handle stress by staying organized and prioritizing tasks. I break large problems into smaller steps, which makes them more manageable. I also practice mindfulness and ensure I communicate clearly with my team during high-pressure situations.', 'tips': ['Give concrete strategies', 'Show self-awareness', 'Mention team communication', 'Stay positive'], 'keywords': ['organized', 'prioritize', 'manage', 'communicate', 'calm'], 'role': ''},
        ]
        for q in questions:
            InterviewQuestion.objects.get_or_create(question=q['question'], defaults=q)
        self.stdout.write('  ✓ Interview questions seeded')

    def seed_badges(self):
        badges = [
            {'name': 'First Step', 'description': 'Complete your first quiz', 'icon': '🎯', 'color': '#6366f1', 'xp_required': 0, 'badge_type': 'quiz'},
            {'name': 'Word Collector', 'description': 'Learn 10 new words', 'icon': '📚', 'color': '#10b981', 'xp_required': 50, 'badge_type': 'vocabulary'},
            {'name': 'Grammar Guru', 'description': 'Complete 5 grammar lessons', 'icon': '✏️', 'color': '#f59e0b', 'xp_required': 100, 'badge_type': 'grammar'},
            {'name': 'Streak Master', 'description': 'Maintain a 7-day streak', 'icon': '🔥', 'color': '#ef4444', 'xp_required': 0, 'badge_type': 'streak'},
            {'name': 'Quiz Champion', 'description': 'Score 100% on any quiz', 'icon': '🏆', 'color': '#f59e0b', 'xp_required': 0, 'badge_type': 'quiz'},
            {'name': 'Interview Ready', 'description': 'Practice 10 interview questions', 'icon': '💼', 'color': '#3b82f6', 'xp_required': 200, 'badge_type': 'achievement'},
            {'name': 'XP Legend', 'description': 'Earn 500 total XP', 'icon': '⭐', 'color': '#8b5cf6', 'xp_required': 500, 'badge_type': 'achievement'},
        ]
        for b in badges:
            Badge.objects.get_or_create(name=b['name'], defaults=b)
        self.stdout.write('  ✓ Badges seeded')
