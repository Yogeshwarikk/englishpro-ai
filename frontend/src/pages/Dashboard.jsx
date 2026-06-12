import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { authAPI, vocabAPI, grammarAPI, quizAPI, progressAPI } from '../services/api';
import StatCard from '../components/ui/StatCard';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { ArrowRight, BookOpen, Brain, GraduationCap, Briefcase, Flame, Star } from 'lucide-react';

export default function Dashboard() {
  const { user, refreshUser } = useAuth();
  const [stats, setStats] = useState(null);
  const [wordOfDay, setWordOfDay] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      authAPI.getDashboard(),
      vocabAPI.getWordOfDay(),
      progressAPI.getWeekly(),
    ]).then(([statsRes, wordRes, weeklyRes]) => {
      setStats(statsRes.data);
      setWordOfDay(wordRes.data);
      setWeeklyData(weeklyRes.data);
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const chartData = weeklyData.map((d, i) => ({ day: days[i] || d.date, xp: d.xp_earned, words: d.words_learned }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">
            Good {new Date().getHours() < 12 ? 'Morning' : new Date().getHours() < 17 ? 'Afternoon' : 'Evening'}, {user?.username}! 👋
          </h1>
          <p className="text-[var(--color-muted)] mt-1">Here's your learning overview</p>
        </div>
        <div className="flex items-center gap-2 bg-gradient-to-r from-orange-500/10 to-red-500/10 border border-orange-200 dark:border-orange-800/50 px-4 py-2 rounded-xl">
          <span className="text-xl streak-flame">🔥</span>
          <div>
            <div className="font-bold text-orange-600 text-sm">{user?.streak_count || 0} day streak</div>
            <div className="text-xs text-[var(--color-muted)]">Keep it up!</div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="📚" label="Words Learned" value={stats?.words_learned || 0} color="primary" />
        <StatCard icon="🎯" label="Quiz Accuracy" value={`${stats?.quiz_accuracy || 0}%`} color="green" />
        <StatCard icon="⚡" label="Total XP" value={stats?.total_xp || 0} color="gold" />
        <StatCard icon="🏆" label="Badges Earned" value={stats?.badges_count || 0} color="red" />
      </div>

      {/* Word of Day + Weekly Chart */}
      <div className="grid lg:grid-cols-5 gap-6">
        {/* Word of Day */}
        {wordOfDay && (
          <div className="lg:col-span-2 card p-6 bg-gradient-to-br from-primary-600 to-primary-800 text-white border-0">
            <div className="flex items-center gap-2 mb-4">
              <Star size={16} className="text-yellow-300" />
              <span className="text-xs font-semibold text-primary-200 uppercase tracking-wider">Word of the Day</span>
            </div>
            <h3 className="font-display font-bold text-3xl mb-1">{wordOfDay.word}</h3>
            <p className="text-primary-200 text-sm mb-1 font-mono">{wordOfDay.pronunciation}</p>
            <span className="badge-pill bg-white/20 text-white text-xs mb-3 inline-block">{wordOfDay.part_of_speech}</span>
            <p className="text-primary-100 text-sm mb-3 leading-relaxed">{wordOfDay.definition}</p>
            <p className="text-primary-200 text-xs italic">"{wordOfDay.example_sentence}"</p>
            {wordOfDay.synonyms?.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1">
                {wordOfDay.synonyms.slice(0,3).map(s => (
                  <span key={s} className="badge-pill bg-white/10 text-primary-100 text-xs">{s}</span>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Weekly Activity */}
        <div className="lg:col-span-3 card p-6">
          <h3 className="font-semibold text-[var(--color-text)] mb-4">Weekly Activity</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={chartData} barSize={20}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8 }} />
              <Bar dataKey="xp" name="XP" fill="#6366f1" radius={[4,4,0,0]} />
              <Bar dataKey="words" name="Words" fill="#10b981" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="font-display font-semibold text-lg text-[var(--color-text)] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { to: '/vocabulary', icon: BookOpen, label: 'Learn Vocabulary', color: 'from-blue-500 to-primary-600', emoji: '📖' },
            { to: '/quiz', icon: Brain, label: 'Take a Quiz', color: 'from-green-500 to-accent-600', emoji: '🧠' },
            { to: '/grammar', icon: GraduationCap, label: 'Grammar Lesson', color: 'from-yellow-500 to-orange-500', emoji: '✏️' },
            { to: '/interview', icon: Briefcase, label: 'Interview Prep', color: 'from-purple-500 to-pink-500', emoji: '💼' },
          ].map(({ to, label, color, emoji }) => (
            <Link key={to} to={to}
              className={`card p-5 bg-gradient-to-br ${color} text-white border-0 flex flex-col gap-3 hover:scale-105 transition-all`}>
              <span className="text-2xl">{emoji}</span>
              <div>
                <div className="font-semibold text-sm">{label}</div>
                <div className="flex items-center gap-1 text-white/70 text-xs mt-1">
                  Start now <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Progress Overview */}
      <div className="card p-6">
        <h3 className="font-semibold text-[var(--color-text)] mb-5">Learning Progress</h3>
        <div className="space-y-4">
          {[
            { label: 'Vocabulary', value: Math.min((user?.words_learned || 0) / 100 * 100, 100), color: '#6366f1', count: user?.words_learned || 0, total: 100 },
            { label: 'Grammar Lessons', value: Math.min((user?.grammar_lessons_completed || 0) / 20 * 100, 100), color: '#10b981', count: user?.grammar_lessons_completed || 0, total: 20 },
            { label: 'Quizzes Completed', value: Math.min((user?.quizzes_completed || 0) / 50 * 100, 100), color: '#f59e0b', count: user?.quizzes_completed || 0, total: 50 },
          ].map(({ label, value, color, count, total }) => (
            <div key={label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-[var(--color-text)]">{label}</span>
                <span className="text-[var(--color-muted)]">{count}/{total}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
