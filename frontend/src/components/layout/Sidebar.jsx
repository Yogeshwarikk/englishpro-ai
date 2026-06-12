import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard, BookOpen, GraduationCap, Brain, 
  Briefcase, Trophy, User, Settings, LogOut, 
  Menu, X, Zap, BookMarked, Moon, Sun, Star
} from 'lucide-react';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/vocabulary', icon: BookOpen, label: 'Vocabulary' },
  { to: '/grammar', icon: GraduationCap, label: 'Grammar' },
  { to: '/quiz', icon: Brain, label: 'Quiz' },
  { to: '/interview', icon: Briefcase, label: 'Interview Prep' },
  { to: '/progress', icon: Zap, label: 'My Progress' },
  { to: '/leaderboard', icon: Trophy, label: 'Leaderboard' },
  { to: '/achievements', icon: Star, label: 'Achievements' },
  { to: '/profile', icon: User, label: 'Profile' },
];

export default function Sidebar() {
  const { user, logout, darkMode, toggleDark } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[var(--color-border)]">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0 shadow-glow">
          <span className="text-white font-bold text-lg font-display">E</span>
        </div>
        {!collapsed && (
          <div>
            <div className="font-display font-bold text-[var(--color-text)] text-sm leading-tight">EnglishPro</div>
            <div className="text-xs text-primary-500 font-semibold">AI Platform</div>
          </div>
        )}
      </div>

      {/* User XP */}
      {!collapsed && user && (
        <div className="mx-3 my-3 p-3 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-200 dark:border-primary-800">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-bold">
              {user.username?.[0]?.toUpperCase()}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-[var(--color-text)] truncate">{user.username}</div>
              <div className="text-xs text-primary-500">{user.level}</div>
            </div>
          </div>
          <div className="flex items-center gap-1 text-xs text-[var(--color-muted)]">
            <Zap size={10} className="text-gold-500" />
            <span className="font-semibold text-gold-600">{user.total_xp} XP</span>
            <span className="mx-1">•</span>
            <span>🔥 {user.streak_count} streak</span>
          </div>
        </div>
      )}

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-2 space-y-0.5">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
              ${isActive 
                ? 'bg-primary-500 text-white shadow-glow' 
                : 'text-[var(--color-muted)] hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600'}`
            }
          >
            <Icon size={18} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom controls */}
      <div className="p-3 border-t border-[var(--color-border)] space-y-1">
        <button
          onClick={toggleDark}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm text-[var(--color-muted)] hover:bg-[var(--color-border)] transition-all"
        >
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
          {!collapsed && <span>{darkMode ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-xl text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <LogOut size={16} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className={`hidden lg:flex flex-col h-screen sticky top-0 bg-[var(--color-surface)] border-r border-[var(--color-border)] transition-all duration-300 ${collapsed ? 'w-16' : 'w-56'}`}>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-primary-500 text-white flex items-center justify-center shadow-md z-10"
        >
          {collapsed ? <Menu size={12} /> : <X size={12} />}
        </button>
        <SidebarContent />
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[var(--color-surface)] border-b border-[var(--color-border)] px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
            <span className="text-white font-bold text-sm">E</span>
          </div>
          <span className="font-display font-bold text-sm">EnglishPro AI</span>
        </div>
        <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg hover:bg-[var(--color-border)]">
          <Menu size={20} />
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="relative w-64 h-full bg-[var(--color-surface)] overflow-y-auto">
            <SidebarContent />
          </aside>
        </div>
      )}
    </>
  );
}
