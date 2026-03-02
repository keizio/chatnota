'use client';

import React from 'react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const revenueData = [
  { platform: 'Instagram', revenue: 12450, fill: '#1A1A1A' },
  { platform: 'WhatsApp', revenue: 8200, fill: '#1A1A1A' },
  { platform: 'Twitter', revenue: 4800, fill: '#1A1A1A' },
  { platform: 'TikTok', revenue: 3200, fill: '#1A1A1A' },
  { platform: 'Facebook', revenue: 1850, fill: '#1A1A1A' },
];

const chartConfig = {
  revenue: {
    label: 'Revenue',
  },
  Instagram: {
    label: 'Instagram',
    color: '#1A1A1A',
  },
  WhatsApp: {
    label: 'WhatsApp',
    color: '#1A1A1A',
  },
  Twitter: {
    label: 'Twitter',
    color: '#1A1A1A',
  },
  TikTok: {
    label: 'TikTok',
    color: '#1A1A1A',
  },
  Facebook: {
    label: 'Facebook',
    color: '#1A1A1A',
  },
};

function BarChart() {
  const maxRevenue = Math.max(...revenueData.map(d => d.revenue));

  return (
    <div className="flex items-end justify-between gap-4 h-64">
      {revenueData.map((item) => (
        <div key={item.platform} className="flex flex-col items-center flex-1">
          <div className="w-full flex flex-col items-center">
            <span className="text-xs font-semibold text-[#0f0f0f] mb-2">${item.revenue.toLocaleString()}</span>
            <div
              className="w-full max-w-[60px] rounded-t-lg transition-all duration-500"
              style={{
                height: `${(item.revenue / maxRevenue) * 200}px`,
                backgroundColor: '#1A1A1A',
              }}
            />
          </div>
          <span className="text-xs font-semibold text-gray-500 mt-3">{item.platform}</span>
        </div>
      ))}
    </div>
  );
}

export default function Analytics() {
  const totalRevenue = revenueData.reduce((sum, d) => sum + d.revenue, 0);
  const platformCounts = [
    { platform: 'Instagram', count: 47 },
    { platform: 'WhatsApp', count: 28 },
    { platform: 'Twitter', count: 15 },
    { platform: 'TikTok', count: 8 },
    { platform: 'Facebook', count: 2 },
  ];
  const mostFrequent = platformCounts.reduce((max, p) => p.count > max.count ? p : max, platformCounts[0]);

  return (
    <main className="p-8 relative z-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0f0f0f] mb-2">Analytics</h1>
        <p className="text-sm text-gray-500">
          Financial performance and platform insights
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Social Revenue This Month</p>
          <p className="text-4xl font-bold text-[#0f0f0f]">$30,500</p>
          <p className="text-xs text-[#00CC99] mt-2 font-semibold">+12.5% from last month</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Most Frequent Platform</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#0f0f0f] flex items-center justify-center">
              <svg className="w-6 h-6 text-[#00FFCC]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.322a1.44 1.44 0 110-2.88 1.44 1.44 0 010 2.88z" />
              </svg>
            </div>
            <div>
              <p className="text-xl font-bold text-[#0f0f0f]">{mostFrequent.platform}</p>
              <p className="text-xs text-gray-400">{mostFrequent.count} transactions</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">AI Efficiency Rate</p>
          <p className="text-4xl font-bold text-[#0f0f0f]">94.2%</p>
          <p className="text-xs text-gray-400 mt-2">Auto-categorized leads</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#0f0f0f]">Revenue by Platform</h2>
          <p className="text-sm text-gray-500">Distribution of social commerce income</p>
        </div>

        <BarChart />

        <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#1A1A1A' }}></div>
            <span className="text-xs font-semibold text-[#0f0f0f]">Matte Black</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#00FFCC' }}></div>
            <span className="text-xs font-semibold text-[#0f0f0f]">Neon Mint</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <h2 className="text-xl font-bold text-[#0f0f0f] mb-4">Platform Breakdown</h2>
        <div className="space-y-4">
          {revenueData.map((item) => (
            <div key={item.platform} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center">
                  {item.platform === 'Instagram' && (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                    </svg>
                  )}
                  {item.platform === 'WhatsApp' && (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.272-.099-.47-.148-.67.15-.23.297-.921.967-1.129 1.167-.168.199-.337.223-.634.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371 0-.57 0-.198 0-.52.075-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                    </svg>
                  )}
                  {item.platform === 'Twitter' && (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23.953 4.57a10 10 0 01-2.825 2.834c-1.396 1.397-2.758 2.763-4.116 4.133 1.359-1.371 2.722-2.738 4.117-4.134.988-.989 1.98-1.976 2.824-2.833z" />
                    </svg>
                  )}
                  {item.platform === 'TikTok' && (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
                    </svg>
                  )}
                  {item.platform === 'Facebook' && (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  )}
                </div>
                <span className="font-semibold text-sm text-[#0f0f0f]">{item.platform}</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-32 h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(item.revenue / totalRevenue) * 100}%`,
                      backgroundColor: '#00FFCC',
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-[#0f0f0f] w-20 text-right">${item.revenue.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-gray-100 pt-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Total Transactions</p>
            <p className="text-gray-400">100 invoices processed</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Avg. Invoice Value</p>
            <p className="text-gray-400">$305.00</p>
          </div>
          <div>
            <p className="font-semibold text-[#0f0f0f] mb-1">Collection Rate</p>
            <p className="text-[#00CC99] font-semibold">87% paid</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
