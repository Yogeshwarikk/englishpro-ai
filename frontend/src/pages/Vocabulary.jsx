import React, { useState, useEffect } from 'react';
import { vocabAPI } from '../services/api';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import DifficultyBadge from '../components/ui/DifficultyBadge';
import { Search, BookOpen, Bookmark, CheckCircle, Volume2, Filter } from 'lucide-react';

export default function Vocabulary() {
  const [words, setWords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [tab, setTab] = useState('all');
  const [selected, setSelected] = useState(null);
  const [bookmarks, setBookmarks] = useState([]);

  const fetchWords = async () => {
    setLoading(true);
    try {
      const params = {};
      if (difficulty) params.difficulty = difficulty;
      if (search) params.search = search;
      const res = await vocabAPI.getAll(params);
      setWords(res.data.results || res.data);
    } catch {} finally { setLoading(false); }
  };

  const fetchBookmarks = async () => {
    try {
      const res = await vocabAPI.getBookmarks();
      setBookmarks((res.data.results || res.data).map(uv => uv.vocabulary?.id));
    } catch {}
  };

  useEffect(() => { fetchWords(); fetchBookmarks(); }, []);
  useEffect(() => { const t = setTimeout(fetchWords, 400); return () => clearTimeout(t); }, [search, difficulty]);

  const handleBookmark = async (id) => {
    try {
      const res = await vocabAPI.bookmark(id);
      setBookmarks(prev => res.data.bookmarked ? [...prev, id] : prev.filter(b => b !== id));
    } catch {}
  };

  const handleLearn = async (id) => {
    try {
      await vocabAPI.markLearned(id);
      setWords(prev => prev.map(w => w.id === id ? { ...w, is_learned: true } : w));
      if (selected?.id === id) setSelected({ ...selected, is_learned: true });
    } catch {}
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">Vocabulary 📚</h1>
          <p className="text-[var(--color-muted)] text-sm mt-1">Expand your word power every day</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-primary-600">{words.length}</div>
          <div className="text-xs text-[var(--color-muted)]">words available</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)]" />
          <input type="text" className="input-field pl-9" placeholder="Search words..."
            value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <select className="input-field w-auto" value={difficulty} onChange={e => setDifficulty(e.target.value)}>
          <option value="">All Levels</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
        <div className="flex gap-2">
          {['all', 'bookmarked'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${tab === t ? 'bg-primary-500 text-white' : 'bg-[var(--color-border)] text-[var(--color-muted)]'}`}>
              {t === 'bookmarked' ? '🔖 Saved' : '📖 All'}
            </button>
          ))}
        </div>
      </div>

      {loading ? <LoadingSpinner text="Loading vocabulary..." /> : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {words.filter(w => tab === 'all' || bookmarks.includes(w.id)).map(word => (
            <div key={word.id} className="card p-5 cursor-pointer" onClick={() => setSelected(word)}>
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-display font-bold text-lg text-[var(--color-text)]">{word.word}</h3>
                  {word.pronunciation && <p className="text-xs text-[var(--color-muted)] font-mono mt-0.5">{word.pronunciation}</p>}
                </div>
                <div className="flex gap-1">
                  <button onClick={e => { e.stopPropagation(); handleBookmark(word.id); }}
                    className={`p-1.5 rounded-lg transition-all ${bookmarks.includes(word.id) ? 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' : 'text-[var(--color-muted)] hover:bg-[var(--color-border)]'}`}>
                    <Bookmark size={14} fill={bookmarks.includes(word.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <DifficultyBadge level={word.difficulty} />
                <span className="badge-pill bg-[var(--color-border)] text-[var(--color-muted)] text-xs">{word.part_of_speech}</span>
              </div>
              <p className="text-[var(--color-muted)] text-sm line-clamp-2 mb-3">{word.definition}</p>
              {word.is_learned ? (
                <div className="flex items-center gap-1 text-xs text-accent-500 font-semibold">
                  <CheckCircle size={12} /> Learned
                </div>
              ) : (
                <button onClick={e => { e.stopPropagation(); handleLearn(word.id); }}
                  className="text-xs text-primary-600 font-semibold hover:underline flex items-center gap-1">
                  <CheckCircle size={12} /> Mark as Learned
                </button>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Word Detail Modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="card max-w-lg w-full p-6 animate-slide-up" onClick={e => e.stopPropagation()}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="font-display font-bold text-3xl text-[var(--color-text)]">{selected.word}</h2>
                <p className="text-sm text-[var(--color-muted)] font-mono">{selected.pronunciation}</p>
              </div>
              <button onClick={() => setSelected(null)} className="text-[var(--color-muted)] hover:text-[var(--color-text)] text-xl">✕</button>
            </div>
            <div className="flex gap-2 mb-4">
              <DifficultyBadge level={selected.difficulty} />
              <span className="badge-pill bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300">{selected.part_of_speech}</span>
              <span className="badge-pill bg-[var(--color-border)] text-[var(--color-muted)]">{selected.category}</span>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">Definition</p>
                <p className="text-[var(--color-text)]">{selected.definition}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-1">Example</p>
                <p className="text-[var(--color-muted)] italic">"{selected.example_sentence}"</p>
              </div>
              {selected.synonyms?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-2">Synonyms</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.synonyms.map(s => <span key={s} className="badge-pill bg-green-100 text-green-700">{s}</span>)}
                  </div>
                </div>
              )}
              {selected.antonyms?.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-[var(--color-muted)] uppercase mb-2">Antonyms</p>
                  <div className="flex flex-wrap gap-2">
                    {selected.antonyms.map(s => <span key={s} className="badge-pill bg-red-100 text-red-700">{s}</span>)}
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => handleBookmark(selected.id)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${bookmarks.includes(selected.id) ? 'bg-yellow-100 text-yellow-700' : 'bg-[var(--color-border)] text-[var(--color-text)]'}`}>
                <Bookmark size={14} /> {bookmarks.includes(selected.id) ? 'Saved' : 'Bookmark'}
              </button>
              <button onClick={() => handleLearn(selected.id)} disabled={selected.is_learned}
                className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${selected.is_learned ? 'bg-green-100 text-green-700' : 'btn-primary'}`}>
                <CheckCircle size={14} /> {selected.is_learned ? 'Learned ✓' : 'Mark Learned'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
