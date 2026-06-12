import React from 'react';

export default function StatCard({ icon, label, value, color = 'primary', trend, sub }) {
  const colors = {
    primary: 'from-primary-500/10 to-primary-600/5 border-primary-200 dark:border-primary-800/50',
    green: 'from-accent-500/10 to-accent-600/5 border-accent-200 dark:border-accent-800/50',
    gold: 'from-gold-500/10 to-gold-600/5 border-gold-200 dark:border-gold-800/50',
    red: 'from-red-500/10 to-red-600/5 border-red-200 dark:border-red-800/50',
  };
  const iconColors = {
    primary: 'bg-primary-500 text-white',
    green: 'bg-accent-500 text-white',
    gold: 'bg-gold-500 text-white',
    red: 'bg-red-500 text-white',
  };

  return (
    <div className={`card p-5 bg-gradient-to-br ${colors[color]} animate-slide-up`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${iconColors[color]}`}>
          {icon}
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${trend >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {trend >= 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div className="text-2xl font-bold font-display text-[var(--color-text)] mb-0.5">{value}</div>
      <div className="text-sm text-[var(--color-muted)]">{label}</div>
      {sub && <div className="text-xs text-primary-500 mt-1">{sub}</div>}
    </div>
  );
}
