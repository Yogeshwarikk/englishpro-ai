import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      <Sidebar />
      <main className="flex-1 overflow-y-auto lg:p-6 p-4 pt-16 lg:pt-6">
        {children}
      </main>
    </div>
  );
}
