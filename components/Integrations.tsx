'use client';

import React from 'react';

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
  const connectedClasses = 'bg-[#0f0f0f] text-[#00FFCC] border-2 border-[#00FFCC]';
  const disconnectedClasses = 'bg-white text-gray-400 border-2 border-gray-100';
  
  const iconClasses = platform.connected ? connectedClasses : disconnectedClasses;

  const getIcon = () => {
    switch (platform.id) {
      case 'instagram':
        return (
          <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.057-1.645.069-4.849.069-3.204 0-3.584-.012-4.849-.069-3.259-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.015-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1 1 12.324 0 6.162 6.162 0 0 1-12.324 0zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm4.965-10.322a1.44 1.44 0 1 1 2.881.001 1.44 1.44 0 0 1-2.881-.001z" />
          </svg>
        );
      case 'whatsapp':
        return (
          <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.471 16.624c-.632-.316-3.75-1.855-4.332-2.066-.581-.211-1.004-.316-1.427.316-.422.632-1.639 2.066-2.005 2.487-.366.421-.731.474-1.363.158-.632-.316-2.668-0.984-5.08-3.137-1.878-1.675-3.147-3.742-3.514-4.374-.366-.632-.04-1.004.274-1.329.282-.281.632-.737.948-1.1.316-.363.421-.632.632-.948.211-.316.105-.632-.053-1.048-.158-.316-1.427-3.438-1.953-4.704-.506-1.215-.946-1.05-1.427-1.05-.366 0-.789 0-1.212 0-.422 0-1.108.158-1.689.789-.581.632-2.219 2.172-2.219 5.294 0 3.122 2.272 6.137 2.589 6.559.316.422 4.476 6.859 10.845 9.609 1.516.658 2.701.99 3.619 1.268 1.521.484 2.904.416 3.997.252 1.22-.18 3.75-1.533 4.276-3.012.526-1.478.526-2.743.368-3.012-.158-.269-.579-.424-1.212-.739z" />
          </svg>
        );
      case 'tiktok':
        return (
          <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19.321 5.562a5.123 5.123 0 0 1-2.929-.917v4.594c0 3.07-2.499 5.569-5.57 5.569-3.07 0-5.569-2.498-5.569-5.569 0-3.071 2.498-5.569 5.569-5.569v-3.04c-4.749 0-8.609 3.859-8.609 8.608 0 4.75 3.86 8.609 8.609 8.609 4.749 0 8.609-3.859 8.609-8.609V6.482a8.578 8.578 0 0 0 4.89 1.538V5.01c-1.145 0-2.219-.229-3.2-.486z" />
          </svg>
        );
      case 'twitter':
        return (
          <svg className="w-12 h-12" viewBox="0 0 24 24" fill="currentColor">
            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75-2.35 2.75-9.5 1-11.5z" />
          </svg>
        );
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
      className={`${baseClasses} ${iconClasses} hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00FFCC]`}
      title={`${platform.name} - ${platform.connected ? 'Connected' : 'Disconnected'}`}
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
        <h1 className="text-3xl font-bold text-[#0f0f0f] mb-2">Integrations</h1>
        <p className="text-sm text-gray-500">
          Manage your connected platforms and data sources
        </p>
      </div>

      {/* Sync Status Banner */}
      <div className="bg-[#0f0f0f] text-white rounded-2xl p-6 border-2 border-[#00FFCC]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-[#00FFCC] rounded-full animate-pulse"></div>
            <div>
              <p className="font-bold text-sm">Sync Status: Active</p>
              <p className="text-xs opacity-80">Last synced 2 minutes ago</p>
            </div>
          </div>
          <div className="text-sm font-bold">
            {connectedCount}/{platforms.length} Connected
          </div>
        </div>
      </div>

      {/* Platform Categories */}
      <div className="space-y-8">
        {/* Social Platforms */}
        <section>
          <h2 className="text-xl font-bold text-[#0f0f0f] mb-4">Social & Sales Channels</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {platforms
              .filter(p => p.category === 'social')
              .map(platform => (
                <div key={platform.id} className="flex flex-col items-center gap-3">
                  <PlatformIcon platform={platform} />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#0f0f0f]">{platform.name}</p>
                    <p className={`text-xs font-semibold tracking-wider ${platform.connected ? 'text-[#00CC99]' : 'text-gray-400'}`}>
                      {platform.connected ? 'CONNECTED' : 'DISCONNECTED'}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Payment Platforms */}
        <section>
          <h2 className="text-xl font-bold text-[#0f0f0f] mb-4">Payment & Billing</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {platforms
              .filter(p => p.category === 'payment')
              .map(platform => (
                <div key={platform.id} className="flex flex-col items-center gap-3">
                  <PlatformIcon platform={platform} />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#0f0f0f]">{platform.name}</p>
                    <p className={`text-xs font-semibold tracking-wider ${platform.connected ? 'text-[#00CC99]' : 'text-gray-400'}`}>
                      {platform.connected ? 'CONNECTED' : 'DISCONNECTED'}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Accounting Platforms */}
        <section>
          <h2 className="text-xl font-bold text-[#0f0f0f] mb-4">Accounting & Finance</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {platforms
              .filter(p => p.category === 'accounting')
              .map(platform => (
                <div key={platform.id} className="flex flex-col items-center gap-3">
                  <PlatformIcon platform={platform} />
                  <div className="text-center">
                    <p className="text-sm font-semibold text-[#0f0f0f]">{platform.name}</p>
                    <p className={`text-xs font-semibold tracking-wider ${platform.connected ? 'text-[#00CC99]' : 'text-gray-400'}`}>
                      {platform.connected ? 'CONNECTED' : 'DISCONNECTED'}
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
            <p className="font-semibold text-[#0f0f0f] mb-1">Data Security</p>
            <p className="text-gray-400">All connections use industry-standard OAuth 2.0 encryption</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Auto-Sync</p>
            <p className="text-gray-400">Data synchronizes every 5 minutes automatically</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Support</p>
            <p className="text-gray-400">Need help? Contact our integration team</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
