import React from 'react';

const configs = {
  beginner: { label: 'Beginner', cls: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' },
  intermediate: { label: 'Intermediate', cls: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' },
  advanced: { label: 'Advanced', cls: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' },
  easy: { label: 'Easy', cls: 'bg-green-100 text-green-700' },
  medium: { label: 'Medium', cls: 'bg-yellow-100 text-yellow-700' },
  hard: { label: 'Hard', cls: 'bg-red-100 text-red-700' },
};

export default function DifficultyBadge({ level }) {
  const config = configs[level] || configs.beginner;
  return (
    <span className={`badge-pill text-xs ${config.cls}`}>{config.label}</span>
  );
}
