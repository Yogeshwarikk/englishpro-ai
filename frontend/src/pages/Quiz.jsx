import React, { useState, useEffect, useRef } from 'react';
import { quizAPI } from '../services/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import { Brain, Clock, CheckCircle, XCircle, Trophy, Zap, ChevronRight } from 'lucide-react';

export default function Quiz() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [startTime, setStartTime] = useState(null);
  const timerRef = useRef(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    quizAPI.getAll().then(res => setQuizzes(res.data.results || res.data))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const startQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setCurrentQ(0);
    setAnswers({});
    setSubmitted(false);
    setResult(null);
    setTimeLeft(quiz.time_limit);
    setStartTime(Date.now());
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) { clearInterval(timerRef.current); handleSubmit(quiz); return 0; }
        return prev - 1;
      });
    }, 1000);
  };

  const handleAnswer = (qId, ans) => {
    if (submitted) return;
    setAnswers(prev => ({ ...prev, [qId]: ans }));
  };

  const handleSubmit = async (quiz = activeQuiz) => {
    clearInterval(timerRef.current);
    setSubmitting(true);
    try {
      const timeTaken = Math.round((Date.now() - startTime) / 1000);
      const res = await quizAPI.submit(quiz.id, { answers, time_taken: timeTaken });
      setResult(res.data);
      setSubmitted(true);
    } catch {} finally { setSubmitting(false); }
  };

  useEffect(() => () => clearInterval(timerRef.current), []);

  const formatTime = (s) => `${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;
  const questions = activeQuiz?.questions || [];
  const q = questions[currentQ];

  if (activeQuiz && !submitted) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        {/* Quiz Header */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-bold text-lg text-[var(--color-text)]">{activeQuiz.title}</h2>
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm font-bold ${timeLeft < 60 ? 'bg-red-100 text-red-600' : 'bg-primary-100 text-primary-600'}`}>
              <Clock size={14} /> {formatTime(timeLeft)}
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-[var(--color-muted)] mb-3">
            <span>Question {currentQ + 1} of {questions.length}</span>
            <span>{Object.keys(answers).length} answered</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
          </div>
        </div>

        {/* Question */}
        {q && (
          <div className="card p-6 animate-slide-up">
            <p className="text-lg font-semibold text-[var(--color-text)] mb-6">{q.question_text}</p>
            <div className="space-y-3">
              {[
                ['a', q.option_a], ['b', q.option_b],
                ...(q.option_c ? [['c', q.option_c]] : []),
                ...(q.option_d ? [['d', q.option_d]] : []),
              ].map(([key, text]) => (
                <button key={key} onClick={() => handleAnswer(q.id, key)}
                  className={`w-full text-left p-4 rounded-xl border-2 text-sm font-medium transition-all ${
                    answers[q.id] === key
                      ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300'
                      : 'border-[var(--color-border)] hover:border-primary-300 text-[var(--color-text)]'
                  }`}>
                  <span className="inline-flex w-6 h-6 rounded-full bg-current/10 items-center justify-center text-xs font-bold mr-3 uppercase">{key}</span>
                  {text}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3">
          <button onClick={() => setCurrentQ(Math.max(0, currentQ - 1))} disabled={currentQ === 0}
            className="flex-1 py-2.5 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-muted)] disabled:opacity-40 hover:bg-[var(--color-border)] transition-all">
            ← Previous
          </button>
          {currentQ < questions.length - 1 ? (
            <button onClick={() => setCurrentQ(currentQ + 1)}
              className="flex-1 btn-primary py-2.5 flex items-center justify-center gap-2">
              Next <ChevronRight size={16} />
            </button>
          ) : (
            <button onClick={() => handleSubmit()} disabled={submitting}
              className="flex-1 btn-primary py-2.5 flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-accent-600">
              {submitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Trophy size={16} /> Submit Quiz</>}
            </button>
          )}
        </div>

        {/* Question navigation dots */}
        <div className="flex flex-wrap gap-2 justify-center">
          {questions.map((qq, i) => (
            <button key={qq.id} onClick={() => setCurrentQ(i)}
              className={`w-8 h-8 rounded-lg text-xs font-bold transition-all ${
                i === currentQ ? 'bg-primary-500 text-white' :
                answers[qq.id] ? 'bg-accent-500 text-white' : 'bg-[var(--color-border)] text-[var(--color-muted)]'
              }`}>{i + 1}</button>
          ))}
        </div>
      </div>
    );
  }

  if (submitted && result) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <div className={`card p-8 text-center border-2 ${result.score >= 80 ? 'border-accent-300' : result.score >= 60 ? 'border-yellow-300' : 'border-red-300'}`}>
          <div className="text-5xl mb-4">{result.score >= 80 ? '🏆' : result.score >= 60 ? '👍' : '💪'}</div>
          <h2 className="font-display font-bold text-3xl text-[var(--color-text)] mb-2">
            {result.score >= 80 ? 'Excellent!' : result.score >= 60 ? 'Good Job!' : 'Keep Practicing!'}
          </h2>
          <div className="text-6xl font-bold font-display text-gradient my-4">{result.score.toFixed(0)}%</div>
          <div className="flex justify-center gap-6 text-sm text-[var(--color-muted)] mb-4">
            <span className="flex items-center gap-1 text-green-600"><CheckCircle size={14}/> {result.correct} correct</span>
            <span className="flex items-center gap-1 text-red-500"><XCircle size={14}/> {result.total - result.correct} wrong</span>
            <span className="flex items-center gap-1 text-gold-600"><Zap size={14}/> +{result.xp_earned} XP</span>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-semibold text-[var(--color-text)]">Answer Review</h3>
          {result.question_results?.map((qr, i) => (
            <div key={qr.id} className={`card p-4 border-l-4 ${qr.is_correct ? 'border-l-accent-500' : 'border-l-red-500'}`}>
              <div className="flex items-start gap-3">
                <span className={qr.is_correct ? 'text-accent-500' : 'text-red-500'}>
                  {qr.is_correct ? <CheckCircle size={18} /> : <XCircle size={18} />}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-[var(--color-text)] mb-1">{i+1}. {qr.question}</p>
                  {!qr.is_correct && (
                    <p className="text-xs text-red-500 mb-1">Your answer: <strong>{qr.user_answer?.toUpperCase()}</strong> | Correct: <strong>{qr.correct_answer?.toUpperCase()}</strong></p>
                  )}
                  {qr.explanation && <p className="text-xs text-[var(--color-muted)]">💡 {qr.explanation}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button onClick={() => setActiveQuiz(null)} className="w-full btn-primary py-3">← Back to Quizzes</button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">Quiz Center 🧠</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">Test your knowledge and earn XP</p>
      </div>

      <div className="flex gap-3">
        <select className="input-field w-auto" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="">All Types</option>
          <option value="vocabulary">Vocabulary</option>
          <option value="grammar">Grammar</option>
          <option value="mixed">Mixed</option>
        </select>
      </div>

      {loading ? <LoadingSpinner text="Loading quizzes..." /> : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {quizzes.filter(q => !filter || q.quiz_type === filter).map(quiz => (
            <div key={quiz.id} className="card p-5 flex flex-col">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-xl">
                  {quiz.quiz_type === 'vocabulary' ? '📖' : quiz.quiz_type === 'grammar' ? '✏️' : '🎯'}
                </div>
                <div className="flex gap-1">
                  {quiz.is_daily && <span className="badge-pill bg-orange-100 text-orange-700 text-xs">🔥 Daily</span>}
                  <DifficultyBadge level={quiz.difficulty} />
                </div>
              </div>
              <h3 className="font-semibold text-[var(--color-text)] mb-1">{quiz.title}</h3>
              <p className="text-[var(--color-muted)] text-xs mb-3 flex-1">{quiz.description}</p>
              <div className="flex items-center justify-between text-xs text-[var(--color-muted)] mb-4">
                <span className="flex items-center gap-1"><Brain size={12}/> {quiz.question_count} questions</span>
                <span className="flex items-center gap-1"><Clock size={12}/> {Math.floor(quiz.time_limit/60)}m</span>
                <span className="flex items-center gap-1 text-gold-600"><Zap size={12}/> {quiz.xp_reward} XP</span>
              </div>
              {quiz.user_best_score !== null && (
                <div className="text-xs text-accent-600 mb-2">Best: {quiz.user_best_score?.toFixed(0)}%</div>
              )}
              <button onClick={() => startQuiz(quiz)} className="btn-primary py-2.5 text-sm w-full">
                {quiz.user_best_score !== null ? 'Retry Quiz' : 'Start Quiz'} →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
