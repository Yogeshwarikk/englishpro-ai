import React, { useState, useEffect } from 'react';
import { interviewAPI } from '../services/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import { Briefcase, Send, ChevronDown, ChevronUp, Star, Lightbulb } from 'lucide-react';

export default function Interview() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [selected, setSelected] = useState(null);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [showSample, setShowSample] = useState(false);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (difficulty) params.difficulty = difficulty;
      const res = await interviewAPI.getAll(params);
      setQuestions(res.data.results || res.data);
    } catch {} finally { setLoading(false); }
  };

  useEffect(() => { fetchQuestions(); }, [category, difficulty]);

  const handlePractice = async () => {
    if (!answer.trim()) return;
    setSubmitting(true);
    try {
      const res = await interviewAPI.practice(selected.id, { answer });
      setResult(res.data);
    } catch {} finally { setSubmitting(false); }
  };

  const openQuestion = (q) => {
    setSelected(q);
    setAnswer('');
    setResult(null);
    setShowSample(false);
  };

  const categories = [
    { value: '', label: 'All Categories' },
    { value: 'general', label: '👤 General HR' },
    { value: 'behavioral', label: '🧠 Behavioral' },
    { value: 'technical', label: '💻 Technical' },
    { value: 'situational', label: '🎯 Situational' },
    { value: 'communication', label: '💬 Communication' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">Interview Prep 💼</h1>
          <p className="text-[var(--color-muted)] text-sm mt-1">Practice real interview questions with AI feedback</p>
        </div>
      </div>

      {/* Tips banner */}
      <div className="card p-4 bg-gradient-to-r from-blue-50 to-primary-50 dark:from-blue-900/10 dark:to-primary-900/10 border-blue-200 dark:border-blue-800/50">
        <div className="flex items-start gap-3">
          <Lightbulb size={18} className="text-blue-500 mt-0.5 flex-shrink-0" />
          <div className="text-sm text-blue-800 dark:text-blue-300">
            <strong>Pro Tip:</strong> Use the STAR method (Situation, Task, Action, Result) for behavioral questions. Write your answer first, then compare with the sample answer.
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <select className="input-field w-auto" value={category} onChange={e => setCategory(e.target.value)}>
          {categories.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <select className="input-field w-auto" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
          <option value="">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      {loading ? <LoadingSpinner text="Loading questions..." /> : (
        <div className="grid gap-4">
          {questions.map((q, i) => (
            <div key={q.id} className="card p-5 cursor-pointer hover:border-primary-300 dark:hover:border-primary-700 transition-all"
              onClick={() => openQuestion(q)}>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 rounded-lg bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-sm font-bold text-primary-600 flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-[var(--color-text)] mb-2">{q.question}</p>
                  <div className="flex items-center gap-2">
                    <DifficultyBadge level={q.difficulty} />
                    <span className="badge-pill bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-xs capitalize">{q.category.replace('_',' ')}</span>
                    {q.role && <span className="badge-pill bg-[var(--color-border)] text-[var(--color-muted)] text-xs">{q.role}</span>}
                  </div>
                </div>
                <Briefcase size={16} className="text-[var(--color-muted)] flex-shrink-0 mt-0.5" />
              </div>
            </div>
          ))}
          {questions.length === 0 && (
            <div className="text-center py-12 text-[var(--color-muted)]">No questions found. Try different filters.</div>
          )}
        </div>
      )}

      {/* Practice Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="card max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div className="flex gap-2">
                <DifficultyBadge level={selected.difficulty} />
                <span className="badge-pill bg-blue-100 text-blue-700 text-xs capitalize">{selected.category.replace('_',' ')}</span>
              </div>
              <button onClick={() => setSelected(null)} className="text-[var(--color-muted)] text-xl">✕</button>
            </div>

            <h2 className="font-display font-bold text-xl text-[var(--color-text)] mb-5">{selected.question}</h2>

            {/* Tips */}
            {selected.tips?.length > 0 && (
              <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800/30 rounded-xl p-4 mb-5">
                <p className="text-xs font-semibold text-yellow-700 uppercase mb-2">💡 Interview Tips</p>
                <ul className="space-y-1">
                  {selected.tips.map((tip, i) => <li key={i} className="text-sm text-yellow-800 dark:text-yellow-300">• {tip}</li>)}
                </ul>
              </div>
            )}

            {!result ? (
              <>
                <div className="mb-4">
                  <label className="text-sm font-semibold text-[var(--color-text)] mb-2 block">Your Answer</label>
                  <textarea
                    rows={6}
                    className="input-field resize-none"
                    placeholder="Type your answer here... Be specific and use the STAR method for behavioral questions."
                    value={answer}
                    onChange={e => setAnswer(e.target.value)}
                  />
                  <div className="text-right text-xs text-[var(--color-muted)] mt-1">{answer.split(' ').filter(Boolean).length} words</div>
                </div>
                <button onClick={handlePractice} disabled={!answer.trim() || submitting}
                  className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50">
                  {submitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Send size={16}/> Get AI Feedback</>}
                </button>
              </>
            ) : (
              <div className="space-y-5">
                {/* Score */}
                <div className={`p-4 rounded-xl text-center ${result.score >= 70 ? 'bg-green-50 dark:bg-green-900/20 border border-green-200' : 'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200'}`}>
                  <div className="text-3xl font-bold font-display text-gradient">{result.score}%</div>
                  <div className="text-sm text-[var(--color-muted)] mt-1">{result.feedback}</div>
                </div>

                {/* Sample Answer */}
                <div>
                  <button onClick={() => setShowSample(!showSample)}
                    className="flex items-center gap-2 text-sm font-semibold text-primary-600 hover:underline w-full text-left">
                    {showSample ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
                    {showSample ? 'Hide' : 'View'} Sample Answer
                  </button>
                  {showSample && (
                    <div className="mt-3 p-4 bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800/50 rounded-xl">
                      <p className="text-sm text-[var(--color-text)] leading-relaxed">{selected.sample_answer}</p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3">
                  <button onClick={() => { setResult(null); setAnswer(''); }}
                    className="flex-1 py-2.5 rounded-xl border border-[var(--color-border)] text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-border)] transition-all">
                    Try Again
                  </button>
                  <button onClick={() => setSelected(null)} className="flex-1 btn-primary py-2.5 text-sm">
                    Next Question →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
