'use client';

import React from 'react';
import { CheckCircle, XCircle, CreditCard, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';

interface SubscriptionPlan {
  name: string;
  price: string;
  priceDisplay: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
}

const pricingPlans: SubscriptionPlan[] = [
  {
    name: 'Starter',
    price: '0',
    priceDisplay: 'Gratis',
    description: 'Sempurna untuk freelancer dan bisnis kecil',
    features: [
      ' hingga 10 klien',
      '5 invoice per bulan',
      'Analytics dasar',
      'Dukungan email'
    ],
    cta: 'Mulai Sekarang',
    popular: false
  },
  {
    name: 'Professional',
    price: '290000',
    priceDisplay: 'Rp 290.000',
    description: 'Terbaik untuk bisnis yang berkembang',
    features: [
      'Klien tak terbatas',
      'Invoice tak terbatas',
      'Analytics lanjutan',
      'Dukungan prioritas',
      'Branding kustom',
      'Akses API'
    ],
    cta: 'Mulai Gratis 14 Hari',
    popular: true
  },
  {
    name: 'Enterprise',
    price: '990000',
    priceDisplay: 'Rp 990.000',
    description: 'Untuk organisasi besar',
    features: [
      'Semua yang ada di Professional',
      'Manajer akun khusus',
      'Integrasi kustom',
      'Jaminan SLA',
      'Keamanan lanjutan',
      'Opsi on-premise'
    ],
    cta: 'Hubungi Sales',
    popular: false
  }
];

interface SubscriptionHistory {
  id: string;
  plan: string;
  status: 'active' | 'cancelled' | 'expired';
  startDate: string;
  endDate: string | null;
  amount: number;
}

const subscriptionHistory: SubscriptionHistory[] = [
  {
    id: '1',
    plan: 'Professional',
    status: 'active',
    startDate: '2026-02-01',
    endDate: null,
    amount: 290000
  },
  {
    id: '2',
    plan: 'Starter',
    status: 'cancelled',
    startDate: '2026-01-01',
    endDate: '2026-01-31',
    amount: 0
  },
  {
    id: '3',
    plan: 'Professional',
    status: 'expired',
    startDate: '2025-11-01',
    endDate: '2025-12-31',
    amount: 290000
  },
  {
    id: '4',
    plan: 'Starter',
    status: 'expired',
    startDate: '2025-10-01',
    endDate: '2025-10-31',
    amount: 0
  }
];

const currentSubscription = {
  plan: 'Professional',
  status: 'active',
  startDate: '2026-02-01',
  nextBillingDate: '2026-03-01',
  amount: 290000,
  paymentMethod: 'Visa ending in 4242'
};

export default function BillingPage() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle };
      case 'cancelled':
        return { bg: 'bg-amber-50', text: 'text-amber-700', icon: AlertCircle };
      case 'expired':
        return { bg: 'bg-gray-50', text: 'text-gray-600', icon: XCircle };
      default:
        return { bg: 'bg-gray-50', text: 'text-gray-600', icon: Clock };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Aktif';
      case 'cancelled':
        return 'Dibatalkan';
      case 'expired':
        return 'Kedaluwarsa';
      default:
        return status;
    }
  };

  return (
    <main className="p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Billing & Langganan</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Kelola langganan dan metode pembayaran Anda
        </p>
      </div>

      {/* Current Subscription */}
      <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Paket Saat Ini</h2>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
              <CreditCard className="w-7 h-7 text-[#00E6B8]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold">{currentSubscription.plan}</h3>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">
                  {getStatusLabel(currentSubscription.status)}
                </span>
              </div>
              <p className="text-sm text-gray-500">
                Berlangsung sejak {new Date(currentSubscription.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{formatCurrency(currentSubscription.amount)}</p>
            <p className="text-sm text-gray-500">per bulan</p>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <CreditCard className="w-4 h-4" />
            <span>{currentSubscription.paymentMethod}</span>
            <span className="text-gray-300">•</span>
            <span>Tagihan berikutnya: {new Date(currentSubscription.nextBillingDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Ubah Paket
            </Button>
            <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
              Batalkan Langganan
            </Button>
          </div>
        </div>
      </section>

      {/* Available Packages */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Paket Tersedia</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => {
            const isCurrentPlan = plan.name === currentSubscription.plan;
            return (
              <div
                key={index}
                className={`relative p-6 rounded-2xl border ${
                  plan.popular
                    ? 'border-[#00E6B8] bg-[#0f0f0f]'
                    : 'border-gray-200 bg-white'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#00E6B8] text-[#0f0f0f] text-xs font-bold rounded-full">
                    Paling Populer
                  </div>
                )}
                <h3 className={`text-lg font-bold mb-1 ${plan.popular ? 'text-white' : 'text-[#0f0f0f]'}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-3xl font-bold ${plan.popular ? 'text-white' : 'text-[#0f0f0f]'}`}>
                    {plan.priceDisplay}
                  </span>
                  <span className={plan.popular ? 'text-gray-400' : 'text-gray-500'}>
                    /bulan
                  </span>
                </div>
                <p className={`text-sm mb-4 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg
                        className={`w-4 h-4 flex-shrink-0 ${plan.popular ? 'text-[#00E6B8]' : 'text-[#00E6B8]'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className={`text-sm ${plan.popular ? 'text-gray-300' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    plan.popular
                      ? 'bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00d4a5]'
                      : 'bg-[#0f0f0f] text-white hover:bg-[#1a1a1a]'
                  }`}
                  disabled={isCurrentPlan}
                >
                  {isCurrentPlan ? 'Paket Saat Ini' : plan.cta}
                </Button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Subscription History */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold">Riwayat Langganan</h2>
        </div>
        <div className="divide-y divide-gray-50">
          {subscriptionHistory.map((history) => {
            const statusConfig = getStatusColor(history.status);
            const StatusIcon = statusConfig.icon;
            return (
              <div key={history.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${statusConfig.bg}`}>
                    <StatusIcon className={`w-5 h-5 ${statusConfig.text}`} />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{history.plan}</p>
                    <p className="text-xs text-gray-500">
                      {new Date(history.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      {history.endDate && ` - ${new Date(history.endDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-sm">{formatCurrency(history.amount)}</p>
                  <span className={`text-xs font-medium ${statusConfig.text}`}>
                    {getStatusLabel(history.status)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
