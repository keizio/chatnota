'use client';

import React from 'react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { InstagramIcon, WhatsAppIcon, TwitterIcon } from '@/components/icons/SocialIcons';
import { TikTokIcon, FacebookIcon, TrendingUpIcon } from '@/components/icons/Icons';
import { formatCurrency } from '@/lib/utils';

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
          <p className="text-4xl font-bold text-[#0f0f0f]">{formatCurrency(305000000)}</p>
          <p className="text-xs text-[#00CC99] mt-2 font-semibold">+12.5% from last month</p>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Most Frequent Platform</p>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#0f0f0f] flex items-center justify-center">
              <InstagramIcon className="w-6 h-6 text-[#00E6B8]" />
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
                  {item.platform === 'Instagram' && <InstagramIcon />}
                  {item.platform === 'WhatsApp' && <WhatsAppIcon />}
                  {item.platform === 'Twitter' && <TwitterIcon />}
                  {item.platform === 'TikTok' && <TikTokIcon />}
                  {item.platform === 'Facebook' && <FacebookIcon />}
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
            <p className="text-gray-400">{formatCurrency(3050000)}</p>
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
