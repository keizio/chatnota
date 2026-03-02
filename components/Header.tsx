'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

type ScreenType = 'dashboard' | 'inbox' | 'analytics' | 'integrations';

const navItems: { id: ScreenType; label: string; href: string }[] = [
  { id: 'dashboard', label: 'Dashboard', href: '/' },
  { id: 'inbox', label: 'Kotak Masuk Sosial', href: '/?view=inbox' },
  { id: 'analytics', label: 'Analytics', href: '/?view=analytics' },
  { id: 'integrations', label: 'Integrasi', href: '/?view=integrations' },
];

export default function Header() {
  const searchParams = useSearchParams();
  
  const getCurrentScreen = (): ScreenType => {
    const view = searchParams.get('view');
    if (view === 'inbox') return 'inbox';
    if (view === 'analytics') return 'analytics';
    if (view === 'integrations') return 'integrations';
    return 'dashboard';
  };

  const currentScreen = getCurrentScreen();

  return (
    <header className="w-full bg-white border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-10 h-10 bg-primary rounded-[4px] flex items-center justify-center">
              <span className="text-secondary font-bold text-lg">Φ</span>
            </Link>
            <h1 className="text-xl font-bold text-text">Bright Flow</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-bold uppercase tracking-wider text-text-secondary">Agen Otomatis</span>
            <div className="w-8 h-8 bg-surface border border-border rounded-[4px] flex items-center justify-center">
              <span className="text-xs font-bold">A</span>
            </div>
          </div>
        </div>

        <nav className="flex gap-2 border-t border-border pt-4">
          {navItems.map(item => (
            <Link
              key={item.id}
              href={item.href}
              className={`px-4 py-2 text-sm font-bold rounded-[4px] transition-all duration-200 ${
                currentScreen === item.id
                  ? 'bg-primary text-secondary'
                  : 'text-text-secondary hover:bg-surface active:scale-95'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
