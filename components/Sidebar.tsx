'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Logo from '@/components/icons/Logo'
import { useAuth } from '@/hooks/useAuth';

type ScreenType = 'dashboard' | 'inbox' | 'invoice-list' | 'integrations' | 'settings';

const navItems: { id: ScreenType; label: string; href: string; icon: React.ReactNode }[] = [
  { 
    id: 'dashboard', 
    label: 'Dashboard', 
    href: '/user',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    )
  },
  { 
    id: 'inbox', 
    label: 'Kotak Masuk Sosial', 
    href: '/user/inbox',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    )
  },
  { 
    id: 'invoice-list', 
    label: 'Invoice', 
    href: '/user/invoice-list',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <path d="M14 2v6h6M16 13H8M16 17H8M10 9H8" />
      </svg>
    )
  },
  { 
    id: 'integrations', 
    label: 'Integrasi', 
    href: '/user/integrations',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83" />
      </svg>
    )
  },
  { 
    id: 'settings', 
    label: 'Pengaturan', 
    href: '/user/settings',
    icon: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z" />
      </svg>
    )
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  const isActive = (id: ScreenType): boolean => {
    if (id === 'dashboard') return pathname === '/user';
    return pathname.startsWith(`/user/${id}`);
  };

  const isActiveSettings = () => pathname.startsWith('/user/settings');

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
		<>
			{/* Mobile Menu Button */}
			<button
				onClick={() => setIsMobileMenuOpen(true)}
				className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#0f0f0f] rounded-lg text-white"
			>
				<svg
					className="w-6 h-6"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
				>
					<path d="M3 12h18M3 6h18M3 18h18" />
				</svg>
			</button>

			{/* Mobile Overlay */}
			{isMobileMenuOpen && (
				<div
					className="lg:hidden fixed inset-0 bg-black/50 z-40"
					onClick={closeMobileMenu}
				/>
			)}

			{/* Sidebar */}
			<aside
				className={`
        fixed top-0 left-0 z-50 h-screen bg-[#0f0f0f] flex flex-col transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        w-64
      `}
			>
				{/* Logo */}
				<div className="p-6 border-b border-[#1a1a1a]">
					<Link
						href="/user"
						className="flex items-center gap-3"
						onClick={closeMobileMenu}
					>
						<Logo width={240} height={120} color="#FFFFFF" bgColor="#0C2340" />
					</Link>
				</div>

				{/* Close Button (Mobile) */}
				<button
					onClick={closeMobileMenu}
					className="lg:hidden absolute top-4 right-4 p-2 text-gray-400 hover:text-white"
				>
					<svg
						className="w-6 h-6"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2"
					>
						<path d="M18 6L6 18M6 6l12 12" />
					</svg>
				</button>

				{/* Navigation */}
				<nav className="flex-1 p-4">
					<div className="space-y-1">
						{navItems.map((item) => {
							const active =
								item.id === 'settings' ? isActiveSettings() : isActive(item.id)
							return (
								<Link
									key={item.id}
									href={item.href}
									onClick={closeMobileMenu}
									className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
										active
											? 'bg-[#00E6B8] text-[#0f0f0f]'
											: 'text-gray-400 hover:bg-[#1a1a1a] hover:text-white'
									}`}
								>
									{item.icon}
									<span>{item.label}</span>
								</Link>
							)
						})}
					</div>
				</nav>

				{/* User Section */}
				<div className="p-4 border-t border-[#1a1a1a]">
					<div className="flex items-center gap-3 px-4 py-3">
						<div className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center">
							{user?.avatar ? (
								<img src={user.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
							) : (
								<span className="text-white font-bold text-sm">
									{user?.firstName?.charAt(0).toUpperCase() || 'U'}
								</span>
							)}
						</div>
						<div className="flex-1 min-w-0">
							<p className="text-white font-medium text-sm truncate">
								{user ? `${user.firstName} ${user.lastName || ''}`.trim() : 'Pengguna'}
							</p>
							<p className="text-gray-500 text-xs truncate">
								{user?.email || 'Loading...'}
							</p>
						</div>
						<button
							onClick={handleLogout}
							className="text-gray-500 hover:text-white transition-colors"
							title="Logout"
						>
							<svg
								className="w-5 h-5"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2"
							>
								<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4m16 16v-5a1 1 0 00-1-1h-4a1 1 0 00-1 1v5m-8 0h8" />
							</svg>
						</button>
					</div>
				</div>
			</aside>
		</>
	)
}
