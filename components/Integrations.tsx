'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { InstagramIcon, WhatsAppIcon, TwitterIcon } from '@/components/icons/SocialIcons';
import { StripeIcon, QuickBooksIcon } from '@/components/icons/Icons';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { api, type Integration } from '@/lib/api';
import { Loader2, CheckCircleIcon, XCircleIcon, AlertCircleIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Platform {
  id: string;
  name: string;
  category: 'social' | 'payment' | 'accounting';
}

const defaultPlatforms: Platform[] = [
  { id: 'instagram', name: 'Instagram Business', category: 'social' },
  { id: 'whatsapp', name: 'WhatsApp Business', category: 'social' },
  { id: 'tiktok', name: 'TikTok Shop', category: 'social' },
  { id: 'twitter', name: 'X (Twitter)', category: 'social' },
  { id: 'facebook', name: 'Facebook', category: 'social' },
  { id: 'stripe', name: 'Stripe', category: 'payment' },
  { id: 'quickbooks', name: 'QuickBooks', category: 'accounting' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'connected':
      return { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: 'text-emerald-500' };
    case 'error':
      return { bg: 'bg-red-50', text: 'text-red-700', icon: 'text-red-500' };
    default:
      return { bg: 'bg-muted', text: 'text-muted-foreground', icon: 'text-muted-foreground' };
  }
};

const PlatformIcon = ({ 
  platform, 
  integration, 
  onConnect, 
  onDisconnect,
  loading 
}: { 
  platform: Platform; 
  integration?: Integration;
  onConnect?: () => void; 
  onDisconnect?: () => void;
  loading?: boolean 
}) => {
  const isConnected = integration?.status === 'connected';
  const hasError = integration?.status === 'error';
  
  const baseClasses = `w-28 h-28 flex items-center justify-center rounded-2xl transition-all duration-200 shadow-sm`;
  const connectedClasses = 'bg-primary text-primary-foreground';
  const connectedDisabledClasses = 'bg-muted text-muted-foreground cursor-not-allowed';
  const disconnectedClasses = 'bg-muted text-muted-foreground';
  
  const iconSize = platform.category === 'social' ? 'w-16 h-16' : 'w-12 h-12';
  const loadingSize = platform.category === 'social' ? 'w-16 h-16' : 'w-12 h-12';
  
  const iconClasses = isConnected 
    ? (loading ? connectedDisabledClasses : connectedClasses)
    : disconnectedClasses;

  const getIcon = () => {
    switch (platform.id) {
      case 'instagram':
        return <InstagramIcon className={iconSize} />;
      case 'whatsapp':
        return <WhatsAppIcon className={iconSize} />;
      case 'twitter':
        return <TwitterIcon className={iconSize} />;
      case 'facebook':
        return <svg className={iconSize} viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>;
      case 'stripe':
        return <StripeIcon className={iconSize} />;
      case 'quickbooks':
        return <QuickBooksIcon className={iconSize} />;
      default:
        return <div className="text-sm font-bold">{platform.name.charAt(0)}</div>;
    }
  };

  const handleClick = () => {
    if (isConnected) {
      onDisconnect?.();
    } else {
      onConnect?.();
    }
  };

  return (
    <Button
      variant="ghost"
      className={cn(baseClasses, iconClasses, !isConnected && 'hover:scale-105 active:scale-95')}
      title={`${platform.name} - ${integration?.status || 'disconnected'}`}
      onClick={handleClick}
      disabled={loading}
    >
      {loading ? (
        <Loader2 className={cn(loadingSize, 'animate-spin')} />
      ) : (
        getIcon()
      )}
    </Button>
  );
};

export default function Integrations() {
  const router = useRouter();
  const [integrations, setIntegrations] = useState<Integration[]>([]);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [connectedCount, setConnectedCount] = useState(0);
  const [disconnectDialog, setDisconnectDialog] = useState<{ open: boolean; platformId: string | null; platformName: string }>({
    open: false,
    platformId: null,
    platformName: '',
  });

  useEffect(() => {
    loadIntegrations();
  }, []);

  useEffect(() => {
    setConnectedCount(integrations.filter(i => i.status === 'connected').length);
  }, [integrations]);

  const loadIntegrations = async () => {
    try {
      const data = await api.integrations.getAll();
      setIntegrations(data);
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

  const handleDisconnect = async (platformId: string) => {
    const platform = defaultPlatforms.find(p => p.id === platformId);
    setDisconnectDialog({ open: true, platformId, platformName: platform?.name || '' });
  };

  const confirmDisconnect = async () => {
    const platformId = disconnectDialog.platformId;
    if (!platformId) return;

    setDisconnectDialog({ open: false, platformId: null, platformName: '' });
    setLoading(prev => ({ ...prev, [platformId]: true }));
    try {
      await api.integrations.disconnect(platformId);
      setIntegrations(integrations.filter(i => i.provider !== platformId));
    } catch (error) {
      console.error('Failed to disconnect:', error);
    } finally {
      setLoading(prev => ({ ...prev, [platformId]: false }));
    }
  };

  const getIntegration = (platformId: string): Integration | undefined => {
    return integrations.find(i => i.provider === platformId);
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'connected':
        return 'TERHUBUNG';
      case 'error':
        return 'ERROR';
      default:
        return 'TERPUTUS';
    }
  };

  return (
    <main className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Integrasi</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Kelola platform dan sumber data yang terhubung
        </p>
      </div>

      <div className="bg-primary text-primary-foreground rounded-xl p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 bg-primary-foreground rounded-full animate-pulse"></div>
            <div>
              <p className="font-semibold text-sm">Status Sinkronisasi: Aktif</p>
              <p className="text-xs opacity-80">Terakhir disinkronkan beberapa menit lalu</p>
            </div>
          </div>
          <div className="text-sm font-semibold">
            {connectedCount}/{defaultPlatforms.length} Terhubung
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <section>
          <h2 className="text-lg font-semibold mb-4">Saluran Sosial & Penjualan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {defaultPlatforms
              .filter(p => p.category === 'social')
              .map(platform => {
                const integration = getIntegration(platform.id);
                const statusColors = getStatusColor(integration?.status || 'disconnected');
                return (
                  <div key={platform.id} className="flex flex-col items-center gap-3">
                    <PlatformIcon 
                      platform={platform} 
                      integration={integration}
                      onConnect={() => handleConnect(platform.id)}
                      onDisconnect={() => handleDisconnect(platform.id)}
                      loading={loading[platform.id]}
                    />
                    <div className="text-center">
                      <p className="text-sm font-medium">{platform.name}</p>
                      <div className={cn('flex items-center justify-center gap-1 mt-1', statusColors.text)}>
                        {integration?.status === 'connected' ? (
                          <CheckCircleIcon className="w-3 h-3" />
                        ) : integration?.status === 'error' ? (
                          <AlertCircleIcon className="w-3 h-3" />
                        ) : (
                          <XCircleIcon className="w-3 h-3" />
                        )}
                        <p className="text-xs font-semibold tracking-wider">
                          {getStatusLabel(integration?.status || 'disconnected')}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">Pembayaran & Tagihan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {defaultPlatforms
              .filter(p => p.category === 'payment')
              .map(platform => {
                const integration = getIntegration(platform.id);
                const statusColors = getStatusColor(integration?.status || 'disconnected');
                return (
                  <div key={platform.id} className="flex flex-col items-center gap-3">
                    <PlatformIcon 
                      platform={platform} 
                      integration={integration}
                      onConnect={() => handleConnect(platform.id)}
                      onDisconnect={() => handleDisconnect(platform.id)}
                      loading={loading[platform.id]}
                    />
                    <div className="text-center">
                      <p className="text-sm font-medium">{platform.name}</p>
                      <div className={cn('flex items-center justify-center gap-1 mt-1', statusColors.text)}>
                        {integration?.status === 'connected' ? (
                          <CheckCircleIcon className="w-3 h-3" />
                        ) : integration?.status === 'error' ? (
                          <AlertCircleIcon className="w-3 h-3" />
                        ) : (
                          <XCircleIcon className="w-3 h-3" />
                        )}
                        <p className="text-xs font-semibold tracking-wider">
                          {getStatusLabel(integration?.status || 'disconnected')}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>

        <section>
          <h2 className="text-lg font-semibold mb-4">Akuntansi & Keuangan</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {defaultPlatforms
              .filter(p => p.category === 'accounting')
              .map(platform => {
                const integration = getIntegration(platform.id);
                const statusColors = getStatusColor(integration?.status || 'disconnected');
                return (
                  <div key={platform.id} className="flex flex-col items-center gap-3">
                    <PlatformIcon 
                      platform={platform} 
                      integration={integration}
                      onConnect={() => handleConnect(platform.id)}
                      onDisconnect={() => handleDisconnect(platform.id)}
                      loading={loading[platform.id]}
                    />
                    <div className="text-center">
                      <p className="text-sm font-medium">{platform.name}</p>
                      <div className={cn('flex items-center justify-center gap-1 mt-1', statusColors.text)}>
                        {integration?.status === 'connected' ? (
                          <CheckCircleIcon className="w-3 h-3" />
                        ) : integration?.status === 'error' ? (
                          <AlertCircleIcon className="w-3 h-3" />
                        ) : (
                          <XCircleIcon className="w-3 h-3" />
                        )}
                        <p className="text-xs font-semibold tracking-wider">
                          {getStatusLabel(integration?.status || 'disconnected')}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>
        </section>
      </div>

      <footer className="border-t border-border pt-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-semibold mb-1">Keamanan Data</p>
            <p className="text-muted-foreground">Semua koneksi menggunakan enkripsi OAuth 2.0 standar industri</p>
          </div>
          <div>
            <p className="font-semibold mb-1">Sinkronisasi Otomatis</p>
            <p className="text-muted-foreground">Data disinkronkan setiap 5 menit secara otomatis</p>
          </div>
          <div>
            <p className="font-semibold mb-1">Dukungan</p>
            <p className="text-muted-foreground">Butuh bantuan? Hubungi tim integrasi kami</p>
          </div>
        </div>
      </footer>

      <Dialog open={disconnectDialog.open} onOpenChange={(open) => setDisconnectDialog({ open, platformId: null, platformName: '' })}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Putus Koneksi</DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin memutuskan koneksi dengan {disconnectDialog.platformName}? 
              Anda perlu menghubungkan kembali untuk menggunakan fitur ini.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDisconnectDialog({ open: false, platformId: null, platformName: '' })}>
              Batal
            </Button>
            <Button variant="destructive" onClick={confirmDisconnect}>
              Putus Koneksi
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
