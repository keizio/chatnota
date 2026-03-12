'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Logo from '@/components/icons/Logo'
import { useAuth } from '@/hooks/useAuth';
import { GridIcon, MessageSquareIcon, FileTextIcon, SettingsIcon, MenuIcon, XIcon, LogoutIcon, CreditCardIcon } from '@/components/icons/Icons';
import { NetworkIcon } from 'lucide-react'

type ScreenType = 'dashboard' | 'inbox' | 'invoice-list' | 'billing' | 'integrations' | 'settings';

const navItems: {
	id: ScreenType
	label: string
	href: string
	icon: React.ReactNode
}[] = [
	{
		id: 'dashboard',
		label: 'Dashboard',
		href: '/user',
		icon: <GridIcon />,
	},
	{
		id: 'inbox',
		label: 'Kotak Masuk Sosial',
		href: '/user/inbox',
		icon: <MessageSquareIcon />,
	},
	{
		id: 'invoice-list',
		label: 'Invoice',
		href: '/user/invoice-list',
		icon: <FileTextIcon />,
	},
	{
		id: 'billing',
		label: 'Billing',
		href: '/user/billing',
		icon: <CreditCardIcon />,
	},
	{
		id: 'integrations',
		label: 'Integrasi',
		href: '/user/integrations',
		icon: <NetworkIcon />,
	},
	{
		id: 'settings',
		label: 'Pengaturan',
		href: '/user/settings',
		icon: <SettingsIcon />,
	},
]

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
				className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-gradient-to-br from-[#0C2340] to-[#1a3a5c] rounded-lg text-white"
			>
				<MenuIcon className="w-6 h-6" />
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
        fixed top-0 left-0 z-50 h-screen bg-gradient-to-b from-[#0C2340] via-[#0d2847] to-[#0C2340] flex flex-col transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0
        w-64
      `}
			>
				{/* Logo */}
				<div className="p-6 border-b border-white/10">
					<Link
						href="/user"
						className="flex items-center gap-3"
						onClick={closeMobileMenu}
					>
						<Logo
							width={240}
							height={120}
							color="#3b82f6"
							bgColor="transparent"
						/>
					</Link>
				</div>

				{/* Close Button (Mobile) */}
				<button
					onClick={closeMobileMenu}
					className="lg:hidden absolute top-4 right-4 p-2 text-gray-300 hover:text-[#00E6B8]"
				>
					<XIcon className="w-6 h-6" />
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
											? 'bg-gradient-to-r from-[#00E6B8]/20 to-[#00E6B8]/10 text-[#00E6B8] border-l-2 border-[#00E6B8]'
											: 'text-gray-300 hover:bg-white/10 hover:text-white'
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
				<div className="p-4 border-t border-white/10">
					<div className="flex items-center gap-3 px-4 py-3">
						<div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
							{user?.avatar ? (
								<img
									src={user.avatar}
									alt=""
									className="w-10 h-10 rounded-full object-cover"
								/>
							) : (
								<span className="text-white font-bold text-sm">
									{user?.firstName?.charAt(0).toUpperCase() || 'U'}
								</span>
							)}
						</div>
						<div className="flex-1 min-w-0">
							<p className="text-white font-medium text-sm truncate">
								{user
									? `${user.firstName} ${user.lastName || ''}`.trim()
									: 'Pengguna'}
							</p>
							<p className="text-gray-400 text-xs truncate">
								{user?.email || 'Loading...'}
							</p>
						</div>
						<button
							onClick={handleLogout}
							className="text-gray-400 hover:text-[#00E6B8] transition-colors"
							title="Logout"
						>
							<LogoutIcon />
						</button>
					</div>
				</div>
			</aside>
		</>
	)
}
