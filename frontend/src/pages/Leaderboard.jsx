import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Trophy, Zap, Flame, BookOpen } from 'lucide-react';

export default function Leaderboard() {
  const { user } = useAuth();
  const [leaders, setLeaders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    authAPI.getLeaderboard().then(res => setLeaders(res.data))
      .catch(() => {}).finally(() => setLoading(false));
  }, []);

  const medals = ['🥇', '🥈', '🥉'];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">Leaderboard 🏆</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">See how you rank against other learners</p>
      </div>

      {/* Top 3 podium */}
      {leaders.length >= 3 && (
        <div className="card p-6 bg-gradient-to-br from-primary-50 to-gold-50 dark:from-primary-900/10 dark:to-gold-900/10">
          <div className="flex items-end justify-center gap-4">
            {[leaders[1], leaders[0], leaders[2]].map((leader, podiumIdx) => {
              const rank = podiumIdx === 0 ? 2 : podiumIdx === 1 ? 1 : 3;
              const heights = ['h-24', 'h-32', 'h-20'];
              return (
                <div key={leader.id} className="flex flex-col items-center gap-2">
                  <div className="text-2xl">{medals[rank - 1]}</div>
                  <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold">
                    {leader.username[0].toUpperCase()}
                  </div>
                  <div className="text-xs font-semibold text-[var(--color-text)] text-center max-w-16 truncate">{leader.username}</div>
                  <div className={`w-20 ${heights[podiumIdx]} rounded-t-xl flex flex-col items-center justify-center gap-1 ${rank===1 ? 'bg-gold-400' : rank===2 ? 'bg-gray-300 dark:bg-gray-600' : 'bg-orange-300'}`}>
                    <span className="text-xs font-bold text-white">{rank}</span>
                    <span className="text-xs text-white/80">{leader.total_xp} XP</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Full list */}
      {loading ? <LoadingSpinner /> : (
        <div className="space-y-2">
          {leaders.map(leader => (
            <div key={leader.id} className={`card p-4 flex items-center gap-4 transition-all ${leader.is_current_user ? 'border-primary-400 bg-primary-50/50 dark:bg-primary-900/20' : ''}`}>
              <div className="w-8 text-center">
                {leader.rank <= 3 ? (
                  <span className="text-xl">{medals[leader.rank - 1]}</span>
                ) : (
                  <span className="text-sm font-bold text-[var(--color-muted)]">#{leader.rank}</span>
                )}
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold flex-shrink-0">
                {leader.username[0].toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[var(--color-text)] truncate">{leader.username}</span>
                  {leader.is_current_user && <span className="badge-pill bg-primary-100 text-primary-700 text-xs">You</span>}
                </div>
                <span className="badge-pill bg-[var(--color-border)] text-[var(--color-muted)] text-xs">{leader.level}</span>
              </div>
              <div className="hidden sm:flex items-center gap-4 text-sm text-[var(--color-muted)]">
                <span className="flex items-center gap-1"><BookOpen size={12}/> {leader.words_learned}</span>
                <span className="flex items-center gap-1 text-orange-500"><Flame size={12}/> {leader.streak_count}d</span>
              </div>
              <div className="flex items-center gap-1 font-bold text-gold-600">
                <Zap size={14}/>
                {leader.total_xp}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
