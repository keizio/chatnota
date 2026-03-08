'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { InstagramIcon, WhatsAppIcon, TwitterIcon } from '@/components/icons/SocialIcons';
import { StripeIcon, QuickBooksIcon } from '@/components/icons/Icons';
import { Button } from '@/components/ui/button';
import { api } from '@/lib/api';
import { Loader2 } from 'lucide-react';

interface Platform {
  id: string;
  name: string;
  connected: boolean;
  category: 'social' | 'payment' | 'accounting';
  authUrl?: string;
}

const defaultPlatforms: Platform[] = [
  { id: 'instagram', name: 'Instagram Business', connected: false, category: 'social' },
  { id: 'whatsapp', name: 'WhatsApp Business', connected: false, category: 'social' },
  { id: 'tiktok', name: 'TikTok Shop', connected: false, category: 'social' },
  { id: 'twitter', name: 'X (Twitter)', connected: false, category: 'social' },
  { id: 'facebook', name: 'Facebook', connected: false, category: 'social' },
  { id: 'stripe', name: 'Stripe', connected: false, category: 'payment' },
  { id: 'quickbooks', name: 'QuickBooks', connected: false, category: 'accounting' },
];

const PlatformIcon = ({ platform, onClick, loading }: { platform: Platform; onClick?: () => void; loading?: boolean }) => {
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
      case 'facebook':
        return <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
      case 'stripe':
        return <StripeIcon className="w-12 h-12" />;
      case 'quickbooks':
        return <QuickBooksIcon className="w-12 h-12" />;
      default:
        return <div className="text-sm font-bold">{platform.name.charAt(0)}</div>;
    }
  };

  return (
    <Button
      variant="ghost"
      className={`${baseClasses} ${iconClasses} hover:scale-105 active:scale-95`}
      title={`${platform.name} - ${platform.connected ? 'Terhubung' : 'Terputus'}`}
      onClick={onClick}
      disabled={loading}
    >
      {loading ? <Loader2 className="w-12 h-12 animate-spin" /> : getIcon()}
    </Button>
  );
};

export default function Integrations() {
  const router = useRouter();
  const [platforms, setPlatforms] = useState<Platform[]>(defaultPlatforms);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [connectedCount, setConnectedCount] = useState(0);

  useEffect(() => {
    loadIntegrations();
  }, []);

  useEffect(() => {
    setConnectedCount(platforms.filter(p => p.connected).length);
  }, [platforms]);

  const loadIntegrations = async () => {
    try {
      const integrations = await api.integrations.getAll();
      setPlatforms(prev => prev.map(p => {
        const integration = integrations.find((i: { provider: string; connected: boolean }) => i.provider === p.id);
        return integration ? { ...p, connected: integration.connected } : p;
      }));
    } catch (error) {
      console.error('Failed to load integrations:', error);
    }
  };

  const handleConnect = async (platformId: string) => {
    setLoading(prev => ({ ...prev, [platformId]: true }));
    try {
      let url = '';
      if (platformId === 'instagram') {
        const response = await api.integrations.getInstagramAuthUrl();
        url = response.url;
      } else if (platformId === 'facebook') {
        const response = await api.integrations.getFacebookAuthUrl();
        url = response.url;
      }
      
      if (url) {
        router.push(url);
      }
    } catch (error) {
      console.error('Failed to get auth URL:', error);
    } finally {
      setLoading(prev => ({ ...prev, [platformId]: false }));
    }
  };
  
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
                  <PlatformIcon 
                    platform={platform} 
                    onClick={() => !platform.connected && handleConnect(platform.id)}
                    loading={loading[platform.id]}
                  />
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
                  <PlatformIcon 
                    platform={platform} 
                    onClick={() => !platform.connected && handleConnect(platform.id)}
                    loading={loading[platform.id]}
                  />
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
                  <PlatformIcon 
                    platform={platform} 
                    onClick={() => !platform.connected && handleConnect(platform.id)}
                    loading={loading[platform.id]}
                  />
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
