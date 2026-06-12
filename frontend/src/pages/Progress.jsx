import React, { useState, useEffect } from 'react';
import { progressAPI, quizAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import StatCard from '../components/ui/StatCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

export default function Progress() {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [weekly, setWeekly] = useState([]);
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      progressAPI.getAnalytics(),
      progressAPI.getWeekly(),
      quizAPI.getAttempts(),
    ]).then(([aRes, wRes, qRes]) => {
      setAnalytics(aRes.data);
      setWeekly(wRes.data);
      setAttempts((qRes.data.results || qRes.data).slice(0, 10));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading progress..." />;

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const chartData = weekly.map((d, i) => ({
    day: days[i] || d.date?.slice(-5),
    xp: d.xp_earned,
    words: d.words_learned,
    quizzes: d.quizzes_taken,
  }));

  const radarData = [
    { skill: 'Vocabulary', value: Math.min((user?.words_learned || 0) / 50 * 100, 100) },
    { skill: 'Grammar', value: Math.min((user?.grammar_lessons_completed || 0) / 10 * 100, 100) },
    { skill: 'Quiz Score', value: analytics?.quiz_accuracy || 0 },
    { skill: 'Streak', value: Math.min((user?.streak_count || 0) / 30 * 100, 100) },
    { skill: 'XP', value: Math.min((user?.total_xp || 0) / 500 * 100, 100) },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">My Progress ⚡</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">Track your learning journey and performance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="📚" label="Words Learned" value={analytics?.words_learned || 0} color="primary" />
        <StatCard icon="🎯" label="Quiz Accuracy" value={`${analytics?.quiz_accuracy || 0}%`} color="green" />
        <StatCard icon="🔥" label="Current Streak" value={`${analytics?.streak || 0} days`} color="red" />
        <StatCard icon="⭐" label="Total XP" value={analytics?.total_xp || 0} color="gold" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Weekly XP Chart */}
        <div className="lg:col-span-2 card p-6">
          <h3 className="font-semibold text-[var(--color-text)] mb-4">Weekly Learning Activity</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="wordGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-muted)' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 8 }} />
              <Area type="monotone" dataKey="xp" name="XP" stroke="#6366f1" fill="url(#xpGrad)" strokeWidth={2} />
              <Area type="monotone" dataKey="words" name="Words" stroke="#10b981" fill="url(#wordGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Skill Radar */}
        <div className="card p-6">
          <h3 className="font-semibold text-[var(--color-text)] mb-4">Skill Overview</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--color-border)" />
              <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11, fill: 'var(--color-muted)' }} />
              <Radar name="Skills" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Milestones */}
      <div className="card p-6">
        <h3 className="font-semibold text-[var(--color-text)] mb-5">Learning Milestones</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: '10 Words', done: (user?.words_learned || 0) >= 10, icon: '📚' },
            { label: 'First Quiz', done: (user?.quizzes_completed || 0) >= 1, icon: '🎯' },
            { label: '5 Grammar Lessons', done: (user?.grammar_lessons_completed || 0) >= 5, icon: '✏️' },
            { label: '7-Day Streak', done: (user?.streak_count || 0) >= 7, icon: '🔥' },
            { label: '100 XP', done: (user?.total_xp || 0) >= 100, icon: '⭐' },
            { label: '50 Words', done: (user?.words_learned || 0) >= 50, icon: '📖' },
            { label: '10 Quizzes', done: (user?.quizzes_completed || 0) >= 10, icon: '🧠' },
            { label: '500 XP', done: (user?.total_xp || 0) >= 500, icon: '🏆' },
          ].map(({ label, done, icon }) => (
            <div key={label} className={`p-3 rounded-xl border-2 text-center transition-all ${done ? 'border-accent-400 bg-accent-50 dark:bg-accent-900/20' : 'border-[var(--color-border)] opacity-50'}`}>
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-xs font-semibold text-[var(--color-text)]">{label}</div>
              <div className={`text-xs mt-0.5 ${done ? 'text-accent-600' : 'text-[var(--color-muted)]'}`}>{done ? '✓ Achieved' : 'Locked'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Quiz Attempts */}
      {attempts.length > 0 && (
        <div className="card p-6">
          <h3 className="font-semibold text-[var(--color-text)] mb-4">Recent Quiz Attempts</h3>
          <div className="space-y-3">
            {attempts.map(attempt => (
              <div key={attempt.id} className="flex items-center justify-between p-3 rounded-xl bg-[var(--color-bg)]">
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">{attempt.quiz_title}</p>
                  <p className="text-xs text-[var(--color-muted)]">{new Date(attempt.completed_at).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold font-display ${attempt.score >= 80 ? 'text-accent-500' : attempt.score >= 60 ? 'text-yellow-500' : 'text-red-500'}`}>
                    {attempt.score.toFixed(0)}%
                  </div>
                  <div className="text-xs text-[var(--color-muted)]">{attempt.correct_answers}/{attempt.total_questions} correct</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
