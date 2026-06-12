import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Save, Plus, Trash2, Edit3, BookOpen } from 'lucide-react';

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({ username:'', bio:'', level:'Beginner', target_role:'', daily_goal:10 });
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState({ title:'', content:'' });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [editNote, setEditNote] = useState(null);
  const [tab, setTab] = useState('profile');

  useEffect(() => {
    if (user) setForm({ username: user.username||'', bio: user.bio||'', level: user.level||'Beginner', target_role: user.target_role||'', daily_goal: user.daily_goal||10 });
    authAPI.getNotes().then(res => setNotes(res.data.results || res.data)).catch(() => {});
  }, [user]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await authAPI.updateProfile(form);
      await refreshUser();
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch {} finally { setSaving(false); }
  };

  const handleCreateNote = async () => {
    if (!newNote.title.trim()) return;
    try {
      const res = await authAPI.createNote(newNote);
      setNotes(prev => [res.data, ...prev]);
      setNewNote({ title:'', content:'' });
    } catch {}
  };

  const handleDeleteNote = async (id) => {
    try {
      await authAPI.deleteNote(id);
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch {}
  };

  const handleUpdateNote = async () => {
    try {
      const res = await authAPI.updateNote(editNote.id, editNote);
      setNotes(prev => prev.map(n => n.id === editNote.id ? res.data : n));
      setEditNote(null);
    } catch {}
  };

  if (!user) return <LoadingSpinner />;

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">Profile & Settings 👤</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">Manage your account and personal notes</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[var(--color-border)] pb-0">
        {['profile', 'notes'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2.5 text-sm font-semibold capitalize border-b-2 transition-all -mb-px ${tab===t ? 'border-primary-500 text-primary-600' : 'border-transparent text-[var(--color-muted)] hover:text-[var(--color-text)]'}`}>
            {t === 'notes' ? '📝 Notes' : '👤 Profile'}
          </button>
        ))}
      </div>

      {tab === 'profile' && (
        <div className="space-y-6">
          {/* Profile card */}
          <div className="card p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-2xl font-bold font-display flex-shrink-0">
                {user.username?.[0]?.toUpperCase()}
              </div>
              <div>
                <h2 className="font-display font-bold text-xl text-[var(--color-text)]">{user.username}</h2>
                <p className="text-[var(--color-muted)] text-sm">{user.email}</p>
                <div className="flex gap-2 mt-1">
                  <span className="badge-pill bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300 text-xs">{user.level}</span>
                  <span className="badge-pill bg-gold-100 text-gold-700 text-xs">⭐ {user.total_xp} XP</span>
                </div>
              </div>
            </div>

            {saved && (
              <div className="bg-accent-50 dark:bg-accent-900/20 border border-accent-200 text-accent-700 rounded-xl p-3 mb-4 text-sm text-center">
                ✅ Profile saved successfully!
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Username</label>
                  <input type="text" className="input-field" value={form.username} onChange={e => setForm({...form, username: e.target.value})} />
                </div>
                <div>
                  <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">English Level</label>
                  <select className="input-field" value={form.level} onChange={e => setForm({...form, level: e.target.value})}>
                    <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Target Role</label>
                <input type="text" className="input-field" placeholder="e.g. Software Engineer" value={form.target_role} onChange={e => setForm({...form, target_role: e.target.value})} />
              </div>
              <div>
                <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Bio</label>
                <textarea rows={3} className="input-field resize-none" placeholder="Tell us about yourself..." value={form.bio} onChange={e => setForm({...form, bio: e.target.value})} />
              </div>
              <div>
                <label className="text-sm font-semibold text-[var(--color-text)] mb-1 block">Daily Learning Goal (words)</label>
                <input type="number" min={1} max={50} className="input-field w-32" value={form.daily_goal} onChange={e => setForm({...form, daily_goal: parseInt(e.target.value)})} />
              </div>
              <button type="submit" disabled={saving} className="btn-primary py-2.5 flex items-center gap-2">
                {saving ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <><Save size={16}/> Save Changes</>}
              </button>
            </form>
          </div>

          {/* Stats */}
          <div className="card p-5">
            <h3 className="font-semibold text-[var(--color-text)] mb-4">Your Statistics</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { label: 'Words Learned', value: user.words_learned, icon: '📚' },
                { label: 'Quizzes Done', value: user.quizzes_completed, icon: '🧠' },
                { label: 'Grammar Lessons', value: user.grammar_lessons_completed, icon: '✏️' },
                { label: 'Day Streak', value: user.streak_count, icon: '🔥' },
                { label: 'Longest Streak', value: user.longest_streak, icon: '🏆' },
                { label: 'Total XP', value: user.total_xp, icon: '⭐' },
              ].map(({ label, value, icon }) => (
                <div key={label} className="p-3 rounded-xl bg-[var(--color-bg)]">
                  <div className="text-xl mb-1">{icon}</div>
                  <div className="font-bold text-lg text-[var(--color-text)]">{value}</div>
                  <div className="text-xs text-[var(--color-muted)]">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'notes' && (
        <div className="space-y-4">
          {/* New Note */}
          <div className="card p-5">
            <h3 className="font-semibold text-[var(--color-text)] mb-3">Add New Note</h3>
            <div className="space-y-3">
              <input type="text" className="input-field" placeholder="Note title..."
                value={newNote.title} onChange={e => setNewNote({...newNote, title: e.target.value})} />
              <textarea rows={3} className="input-field resize-none" placeholder="Write your note..."
                value={newNote.content} onChange={e => setNewNote({...newNote, content: e.target.value})} />
              <button onClick={handleCreateNote} className="btn-primary py-2 flex items-center gap-2">
                <Plus size={16} /> Add Note
              </button>
            </div>
          </div>

          {/* Notes list */}
          <div className="space-y-3">
            {notes.length === 0 && (
              <div className="text-center py-10 text-[var(--color-muted)]">
                <BookOpen size={32} className="mx-auto mb-2 opacity-30" />
                <p>No notes yet. Add your first note above!</p>
              </div>
            )}
            {notes.map(note => (
              <div key={note.id} className="card p-4">
                {editNote?.id === note.id ? (
                  <div className="space-y-2">
                    <input type="text" className="input-field" value={editNote.title} onChange={e => setEditNote({...editNote, title: e.target.value})} />
                    <textarea rows={3} className="input-field resize-none" value={editNote.content} onChange={e => setEditNote({...editNote, content: e.target.value})} />
                    <div className="flex gap-2">
                      <button onClick={handleUpdateNote} className="btn-primary py-1.5 px-4 text-sm">Save</button>
                      <button onClick={() => setEditNote(null)} className="py-1.5 px-4 text-sm rounded-lg border border-[var(--color-border)] text-[var(--color-muted)]">Cancel</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-[var(--color-text)] mb-1">{note.title}</h4>
                      <p className="text-sm text-[var(--color-muted)] whitespace-pre-wrap">{note.content}</p>
                      <p className="text-xs text-[var(--color-muted)] mt-2">{new Date(note.updated_at).toLocaleDateString()}</p>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <button onClick={() => setEditNote(note)} className="p-1.5 rounded-lg hover:bg-[var(--color-border)] text-[var(--color-muted)]"><Edit3 size={14}/></button>
                      <button onClick={() => handleDeleteNote(note.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={14}/></button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
