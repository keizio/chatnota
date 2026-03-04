'use client';

import React from 'react';
import { InstagramIcon, WhatsAppIcon, TwitterIcon } from '@/components/icons/SocialIcons';

interface Platform {
  id: string;
  name: string;
  connected: boolean;
  category: 'social' | 'payment' | 'accounting';
}

const platforms: Platform[] = [
  { id: 'instagram', name: 'Instagram Business', connected: true, category: 'social' },
  { id: 'whatsapp', name: 'WhatsApp Business', connected: true, category: 'social' },
  { id: 'tiktok', name: 'TikTok Shop', connected: false, category: 'social' },
  { id: 'twitter', name: 'X (Twitter)', connected: true, category: 'social' },
  { id: 'stripe', name: 'Stripe', connected: true, category: 'payment' },
  { id: 'quickbooks', name: 'QuickBooks', connected: false, category: 'accounting' },
];

const PlatformIcon = ({ platform }: { platform: Platform }) => {
  const baseClasses = `w-24 h-24 flex items-center justify-center rounded-2xl transition-all duration-200 shadow-sm`;
  const connectedClasses = 'bg-[#0f0f0f] text-[#00E6B8] border-2 border-[#00E6B8]';
  const disconnectedClasses = 'bg-white text-gray-400 border-2 border-gray-100';
  
  const iconClasses = platform.connected ? connectedClasses : disconnectedClasses;

  const getIcon = () => {
    switch (platform.id) {
      case 'instagram':
        return <InstagramIcon className="w-12 h-12" />;
      case 'whatsapp':
        return <WhatsAppIcon className="w-12 h-12" />;
      case 'twitter':
        return <TwitterIcon className="w-12 h-12" />;
      case 'stripe':
        return (
          <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.476 6.636c0-.496.433-1.075.945-1.075 2.455 0 4.432 1.94 4.432 4.495 0 2.524-1.974 4.494-4.432 4.494-.512 0-.945-.58-.945-1.075v-6.84zM5.12 11.475h2.88v6.84c0 .496-.433 1.076-.945 1.076H4.175c-.512 0-.945-.58-.945-1.076v-6.84zm0-4.84h2.88V3.795c0-.496-.433-1.075-.945-1.075H4.175c-.512 0-.945.579-.945 1.075v2.84z" />
          </svg>
        );
      case 'quickbooks':
        return (
          <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm1 8h2v2H7v-2zm4 0h2v2h-2v-2zm4 0h2v2h-2v-2zM7 5h2v2H7V5zm4 0h2v2h-2V5zm4 0h2v2h-2V5z" />
          </svg>
        );
      default:
        return <div className="text-sm font-bold">{platform.name.charAt(0)}</div>;
    }
  };

  return (
    <button
      className={`${baseClasses} ${iconClasses} hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00E6B8]`}
      title={`${platform.name} - ${platform.connected ? 'Terhubung' : 'Terputus'}`}
    >
      {getIcon()}
    </button>
  );
};

export default function Integrations() {
  const connectedCount = platforms.filter(p => p.connected).length;
  
  return (
    <main className="p-8 space-y-8 relative z-10">
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-bold text-[#0f0f0f] mb-2">Integrasi</h1>
        <p className="text-sm text-gray-500">
          Kelola platform dan sumber data yang terhubung
        </p>
      </div>

      {/* Sync Status Banner */}
      <div className="bg-[#0f0f0f] text-white rounded-2xl p-6 border-2 border-[#00E6B8]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#00E6B8] rounded-full animate-pulse"></div>
            <div>
              <p className="font-bold text-sm">Status Sinkronisasi: Aktif</p>
              <p className="text-xs opacity-80">Terakhir disinkronkan 2 menit lalu</p>
            </div>
          </div>
          <div className="text-sm font-bold">
            {connectedCount}/{platforms.length} Terhubung
          </div>
        </div>
      </div>

      {/* Platform Categories */}
      <div className="space-y-8">
        {/* Social Platforms */}
        <section>
          <h2 className="text-xl font-bold text-[#0f0f0f] mb-4">Saluran Sosial & Penjualan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {platforms
              .filter(p => p.category === 'social')
              .map(platform => (
                <div key={platform.id} className="flex flex-col items-center gap-3">
                  <PlatformIcon platform={platform} />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#0f0f0f]">{platform.name}</p>
                    <p className={`text-xs font-semibold tracking-wider ${platform.connected ? 'text-[#00CC99]' : 'text-gray-400'}`}>
                      {platform.connected ? 'TERHUBUNG' : 'TERPUTUS'}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Payment Platforms */}
        <section>
          <h2 className="text-xl font-bold text-[#0f0f0f] mb-4">Pembayaran & Tagihan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {platforms
              .filter(p => p.category === 'payment')
              .map(platform => (
                <div key={platform.id} className="flex flex-col items-center gap-3">
                  <PlatformIcon platform={platform} />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#0f0f0f]">{platform.name}</p>
                    <p className={`text-xs font-semibold tracking-wider ${platform.connected ? 'text-[#00CC99]' : 'text-gray-400'}`}>
                      {platform.connected ? 'TERHUBUNG' : 'TERPUTUS'}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Accounting Platforms */}
        <section>
          <h2 className="text-xl font-bold text-[#0f0f0f] mb-4">Akuntansi & Keuangan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {platforms
              .filter(p => p.category === 'accounting')
              .map(platform => (
                <div key={platform.id} className="flex flex-col items-center gap-3">
                  <PlatformIcon platform={platform} />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#0f0f0f]">{platform.name}</p>
                    <p className={`text-xs font-semibold tracking-wider ${platform.connected ? 'text-[#00CC99]' : 'text-gray-400'}`}>
                      {platform.connected ? 'TERHUBUNG' : 'TERPUTUS'}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </section>
      </div>

      {/* Footer Info */}
      <footer className="border-t border-gray-100 pt-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Keamanan Data</p>
            <p className="text-gray-400">Semua koneksi menggunakan enkripsi OAuth 2.0 standar industri</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Sinkronisasi Otomatis</p>
            <p className="text-gray-400">Data disinkronkan setiap 5 menit secara otomatis</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Dukungan</p>
            <p className="text-gray-400">Butuh bantuan? Hubungi tim integrasi kami</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
