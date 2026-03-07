'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/icons/Logo';

interface NavigationProps {
  showNavLinks?: boolean;
}

export default function Navigation({ showNavLinks = true }: NavigationProps): React.JSX.Element {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <Logo width={120} height={80} color="#0C2340" bgColor="white" />
          </Link>

          {showNavLinks && (
            <nav className="hidden md:flex items-center gap-8">
              <a
                href="#features"
                className="text-gray-600 hover:text-[#0f0f0f] transition-colors"
              >
                Fitur
              </a>
              <a
                href="#pricing"
                className="text-gray-600 hover:text-[#0f0f0f] transition-colors"
              >
                Harga
              </a>
              <a
                href="#about"
                className="text-gray-600 hover:text-[#0f0f0f] transition-colors"
              >
                Tentang
              </a>
            </nav>
          )}

          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button
                variant="ghost"
                className="text-[#0f0f0f] hover:text-[#00E6B8]"
              >
                Masuk
              </Button>
            </Link>
            <Link href="/register">
              <Button className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00e6b8] font-semibold hidden md:block">
                Daftar Gratis
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
