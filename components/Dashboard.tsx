'use client';

import React from 'react';

interface SocialLead {
  id: string;
  platform: 'instagram' | 'whatsapp' | 'twitter';
  author: string;
  message: string;
  timestamp: string;
  intent: string;
}

const socialLeads: SocialLead[] = [
  {
    id: '1',
    platform: 'instagram',
    author: 'Sarah Chen',
    message: 'Your product looks perfect for our startup needs',
    timestamp: '2 min ago',
    intent: 'High-intent inquiry',
  },
  {
    id: '2',
    platform: 'whatsapp',
    author: 'Marcus Rodriguez',
    message: 'How much for a 3-month contract?',
    timestamp: '15 min ago',
    intent: 'Pricing request',
  },
  {
    id: '3',
    platform: 'twitter',
    author: 'Alex Kumar',
    message: '@company your solution would solve our workflow issues',
    timestamp: '47 min ago',
    intent: 'Problem match',
  },
  {
    id: '4',
    platform: 'instagram',
    author: 'Jordan Blake',
    message: 'Is this available for enterprise use?',
    timestamp: '1h ago',
    intent: 'Enterprise inquiry',
  },
];

export default function Dashboard() {
  const platformIcons: Record<string, React.ReactNode> = {
    instagram: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110-2.88 1.44 1.44 0 010 2.88z" />
      </svg>
    ),
    whatsapp: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.47-.148-.67.15-.23.297-.921.967-1.129 1.167-.168.199-.337.223-.634.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-5.031 1.378c-3.055 2.289-5.044 5.933-5.044 9.869 0 1.193.147 2.366.428 3.491L2 22l3.585-.897a9.875 9.875 0 004.614 1.176h.005c5.487 0 9.975-4.488 9.975-9.975 0-2.665-1.035-5.171-2.914-7.055-1.879-1.883-4.37-2.919-7.006-2.92zm7.897 17.76h.005c-.6 0-1.193-.15-1.738-.434l-.124-.067-4.804 1.266.287-4.401-.028-.045a9.926 9.926 0 01-1.512-5.228c0-5.487 4.487-9.974 9.974-9.974 2.661 0 5.147 1.029 7.021 2.904 1.875 1.876 2.905 4.362 2.905 7.021 0 5.487-4.487 9.975-9.975 9.975z" />
      </svg>
    ),
    twitter: (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.953 4.57a10 10 0 002.856-3.215 10.007 10.007 0 01-2.857 2.859c.042-.45.038-.902 0-1.35A10.007 10.007 0 0023 4.57z" />
        <path d="M23.953 4.57a10 10 0 01-2.825 2.834c-1.396 1.397-2.758 2.763-4.116 4.133 1.359-1.371 2.722-2.738 4.117-4.134.988-.989 1.98-1.976 2.824-2.833zM12.46 5c-4.552 0-8.666 2.127-11.357 5.364.68-.133 1.37-.195 2.069-.195 4.552 0 8.668-2.127 11.357-5.364-.68.132-1.371.194-2.069.194z" />
        <path d="M1.103 11.364C1.035 10.91 1 10.45 1 9.98c0-4.552 2.127-8.668 5.364-11.357-.132.68-.194 1.371-.194 2.069 0 4.552 2.127 8.668 5.364 11.357.68-.132 1.371-.194 2.069-.194 4.552 0 8.668-2.127 11.357-5.364-.68.132-1.371.194-2.069.194-4.552 0-8.668 2.127-11.357 5.364-.68-.132-1.371-.194-2.069-.194z" />
      </svg>
    ),
  };

  const getPlatformColor = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return 'bg-pink-50 text-pink-600';
      case 'whatsapp':
        return 'bg-green-50 text-green-600';
      case 'twitter':
        return 'bg-blue-50 text-blue-600';
      default:
        return 'bg-gray-50 text-gray-600';
    }
  };

  const getPlatformLabel = (platform: string) => {
    const labels: Record<string, string> = {
      instagram: 'IG',
      whatsapp: 'WA',
      twitter: 'X',
    };
    return labels[platform] || platform;
  };

  return (
    <div className="min-h-screen bg-[#fafafa] relative">
      {/* Main Content */}
      <main className="p-8 relative z-10">
        {/* Greeting Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-[#0f0f0f] mb-2">AI Business Assistant</h1>
          <p className="text-sm text-gray-500">
            Smart lead identification and invoice management powered by AI
          </p>
        </div>

        {/* Status Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Awaiting Payment Card */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Awaiting Payment</p>
                <p className="text-4xl font-bold text-[#0f0f0f]">$12,450</p>
              </div>
              <div className="w-3 h-3 rounded-full bg-[#00FFCC]"></div>
            </div>
            <p className="text-xs text-gray-400">
              3 invoices pending · Last payment 5 days ago
            </p>
          </div>

          {/* Draft Invoices Card */}
          <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Draft Invoices</p>
                <p className="text-4xl font-bold text-[#0f0f0f]">8</p>
              </div>
              <div className="w-3 h-3 rounded-full bg-gray-200"></div>
            </div>
            <p className="text-xs text-gray-400">
              Ready to send · Total value: $18,200
            </p>
          </div>
        </div>

        {/* Social Intent Pipeline */}
        <div>
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#0f0f0f] mb-1">Social Intent Pipeline</h2>
            <p className="text-sm text-gray-500">
              Recent social DMs identified as sales leads
            </p>
          </div>

          {/* Lead Items */}
          <div className="space-y-3">
            {socialLeads.map((lead) => (
              <div
                key={lead.id}
                className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm flex items-center justify-between group hover:border-[#00FFCC] hover:shadow-md transition-all duration-200"
              >
                {/* Left Section - Platform & Lead Info */}
                <div className="flex items-start gap-4 flex-1">
                  {/* Platform Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${getPlatformColor(lead.platform)}`}>
                    {platformIcons[lead.platform]}
                  </div>

                  {/* Lead Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-sm text-[#0f0f0f]">{lead.author}</p>
                      <span className="text-xs text-gray-400">@{getPlatformLabel(lead.platform)}</span>
                    </div>
                    <p className="text-sm text-gray-500 mb-2 truncate">
                      {lead.message}
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-semibold text-[#00FFCC] uppercase tracking-wider bg-[#0f0f0f] px-2 py-1 rounded">
                        {lead.intent}
                      </span>
                      <span className="text-xs text-gray-400">{lead.timestamp}</span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button className="flex-shrink-0 ml-4 whitespace-nowrap px-6 py-3 bg-[#00FFCC] text-[#0f0f0f] font-bold rounded-lg hover:bg-[#00e6b8] transition-colors">
                  Draft Invoice
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Info */}
        <footer className="border-t border-gray-100 pt-6 mt-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="font-semibold text-[#0f0f0f] mb-1">Active Leads</p>
              <p className="text-gray-400">4 qualified prospects</p>
            </div>
            <div>
              <p className="font-semibold text-[#0f0f0f] mb-1">Last Sync</p>
              <p className="text-gray-400">Just now</p>
            </div>
            <div>
              <p className="font-semibold text-[#0f0f0f] mb-1">Status</p>
              <p className="text-[#00CC99] font-semibold">AI Assistant Active</p>
            </div>
          </div>
        </footer>
      </main>

      {/* Floating Action Button */}
      <button
        className="fixed bottom-8 right-8 w-16 h-16 rounded-2xl bg-[#00FFCC] text-[#0f0f0f] font-bold text-3xl flex items-center justify-center hover:bg-[#00e6b8] transition-all duration-200 active:scale-95 shadow-xl z-50"
        aria-label="Create new invoice"
      >
        +
      </button>
    </div>
  );
}
