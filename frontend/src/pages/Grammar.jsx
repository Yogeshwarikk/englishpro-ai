import React, { useState, useEffect } from 'react';
import { grammarAPI } from '../services/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import { CheckCircle, BookOpen, Zap, ChevronRight } from 'lucide-react';

export default function Grammar() {
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [difficulty, setDifficulty] = useState('');
  const [completing, setCompleting] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const params = difficulty ? { difficulty } : {};
        const res = await grammarAPI.getAll(params);
        setLessons(res.data.results || res.data);
      } catch {} finally { setLoading(false); }
    };
    fetch();
  }, [difficulty]);

  const handleComplete = async (id) => {
    setCompleting(true);
    try {
      const res = await grammarAPI.complete(id);
      setLessons(prev => prev.map(l => l.id === id ? {...l, is_completed: true} : l));
      if (selected?.id === id) setSelected({...selected, is_completed: true});
      alert(`🎉 Lesson completed! +${res.data.xp_earned} XP earned!`);
    } catch {} finally { setCompleting(false); }
  };

  const categories = [...new Set(lessons.map(l => l.category))];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">Grammar Lessons ✏️</h1>
          <p className="text-[var(--color-muted)] text-sm mt-1">Master English grammar step by step</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-accent-600 bg-accent-50 dark:bg-accent-900/20 px-4 py-2 rounded-xl">
          <CheckCircle size={14} />
          <span>{lessons.filter(l => l.is_completed).length}/{lessons.length} completed</span>
        </div>
      </div>

      <div className="flex gap-3">
        <select className="input-field w-auto" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>

      {/* Progress bar */}
      <div className="card p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-[var(--color-text)]">Overall Progress</span>
          <span className="text-[var(--color-muted)]">{lessons.filter(l=>l.is_completed).length} of {lessons.length}</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${lessons.length ? (lessons.filter(l=>l.is_completed).length/lessons.length*100) : 0}%` }} />
        </div>
      </div>

      {loading ? <LoadingSpinner text="Loading lessons..." /> : (
        <div className="grid gap-4">
          {lessons.map((lesson, i) => (
            <div key={lesson.id} className={`card p-5 cursor-pointer ${lesson.is_completed ? 'border-accent-200 dark:border-accent-800/50' : ''}`}
              onClick={() => setSelected(lesson)}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0 ${lesson.is_completed ? 'bg-accent-500 text-white' : 'bg-primary-100 dark:bg-primary-900/30 text-primary-600'}`}>
                  {lesson.is_completed ? '✓' : i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-[var(--color-text)]">{lesson.title}</h3>
                    {lesson.is_daily_challenge && <span className="badge-pill bg-orange-100 text-orange-700 text-xs">Daily</span>}
                  </div>
                  <p className="text-[var(--color-muted)] text-sm line-clamp-1">{lesson.description}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <DifficultyBadge level={lesson.difficulty} />
                    <span className="badge-pill bg-[var(--color-border)] text-[var(--color-muted)] text-xs">{lesson.category}</span>
                    <span className="flex items-center gap-0.5 text-xs text-gold-600"><Zap size={10} />{lesson.xp_reward} XP</span>
                  </div>
                </div>
                <ChevronRight size={18} className="text-[var(--color-muted)] flex-shrink-0" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lesson Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="card max-w-2xl w-full max-h-[80vh] overflow-y-auto p-6 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-xl text-[var(--color-text)]">{selected.title}</h2>
                <div className="flex gap-2 mt-1">
                  <DifficultyBadge level={selected.difficulty} />
                  <span className="badge-pill bg-[var(--color-border)] text-[var(--color-muted)] text-xs">{selected.category}</span>
                  <span className="flex items-center gap-0.5 text-xs text-gold-600"><Zap size={10} />{selected.xp_reward} XP</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="text-[var(--color-muted)] text-xl">✕</button>
            </div>

            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-2">Lesson Content</h4>
                <p className="text-[var(--color-text)] leading-relaxed">{selected.content}</p>
              </div>

              {selected.examples?.length > 0 && (
                <div>
                  <h4 className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-2">Examples</h4>
                  <ul className="space-y-2">
                    {selected.examples.map((ex, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-primary-500 mt-0.5">→</span>
                        <span className="text-[var(--color-text)] italic">"{ex}"</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selected.tips?.length > 0 && (
                <div className="bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800/50 rounded-xl p-4">
                  <h4 className="text-xs font-semibold text-yellow-700 uppercase mb-2">💡 Tips</h4>
                  <ul className="space-y-1">
                    {selected.tips.map((tip, i) => (
                      <li key={i} className="text-sm text-yellow-800 dark:text-yellow-300">• {tip}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <button
              onClick={() => handleComplete(selected.id)}
              disabled={selected.is_completed || completing}
              className={`w-full mt-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all ${selected.is_completed ? 'bg-accent-100 text-accent-700' : 'btn-primary'}`}>
              {completing ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> :
                selected.is_completed ? <><CheckCircle size={16} /> Lesson Completed!</> : <><BookOpen size={16} /> Mark as Complete</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
