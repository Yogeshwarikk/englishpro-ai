import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import { Star, Lock } from 'lucide-react';

export default function Achievements() {
  const { user } = useAuth();
  const [allBadges, setAllBadges] = useState([]);
  const [earned, setEarned] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([authAPI.getBadges(), authAPI.getProfile()]).then(([bRes, pRes]) => {
      setAllBadges(bRes.data.results || bRes.data);
      setEarned((pRes.data.badges || []).map(b => b.id));
    }).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading achievements..." />;

  const earnedBadges = allBadges.filter(b => earned.includes(b.id));
  const lockedBadges = allBadges.filter(b => !earned.includes(b.id));

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display font-bold text-2xl text-[var(--color-text)]">Achievements ⭐</h1>
        <p className="text-[var(--color-muted)] text-sm mt-1">Your badges and accomplishments</p>
      </div>

      {/* Summary */}
      <div className="card p-5 bg-gradient-to-r from-gold-50 to-primary-50 dark:from-gold-900/10 dark:to-primary-900/10">
        <div className="flex items-center gap-4">
          <div className="text-4xl">🏆</div>
          <div>
            <div className="font-display font-bold text-2xl text-[var(--color-text)]">{earnedBadges.length} / {allBadges.length}</div>
            <div className="text-sm text-[var(--color-muted)]">Badges earned</div>
          </div>
          <div className="ml-auto">
            <div className="progress-bar w-32">
              <div className="progress-fill" style={{ width: `${allBadges.length ? (earnedBadges.length/allBadges.length*100) : 0}%`, background: '#f59e0b' }} />
            </div>
            <div className="text-xs text-[var(--color-muted)] mt-1 text-right">{allBadges.length ? Math.round(earnedBadges.length/allBadges.length*100) : 0}%</div>
          </div>
        </div>
      </div>

      {earnedBadges.length > 0 && (
        <div>
          <h2 className="font-semibold text-[var(--color-text)] mb-3">Earned Badges 🎉</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {earnedBadges.map(badge => (
              <div key={badge.id} className="card p-5 text-center hover:scale-105 transition-all border-2"
                style={{ borderColor: badge.color + '40' }}>
                <div className="text-4xl mb-3">{badge.icon}</div>
                <h3 className="font-semibold text-sm text-[var(--color-text)] mb-1">{badge.name}</h3>
                <p className="text-xs text-[var(--color-muted)]">{badge.description}</p>
                <span className="badge-pill text-xs mt-2 inline-block capitalize" style={{ background: badge.color+'20', color: badge.color }}>
                  {badge.badge_type}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div>
        <h2 className="font-semibold text-[var(--color-text)] mb-3">Locked Badges 🔒</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {lockedBadges.map(badge => (
            <div key={badge.id} className="card p-5 text-center opacity-50 grayscale">
              <div className="text-4xl mb-3 relative inline-block">
                {badge.icon}
                <Lock size={12} className="absolute -bottom-1 -right-1 text-gray-500" />
              </div>
              <h3 className="font-semibold text-sm text-[var(--color-text)] mb-1">{badge.name}</h3>
              <p className="text-xs text-[var(--color-muted)]">{badge.description}</p>
              {badge.xp_required > 0 && (
                <p className="text-xs text-primary-500 mt-1">Requires {badge.xp_required} XP</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
