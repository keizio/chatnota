'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle, XCircle, CreditCard, Clock, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { api } from '@/lib/api';
import {
  PaymentMethodPicker,
  PaymentProvider,
} from '@/components/payment-method-picker';

interface Plan {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  description: string;
  features: string[];
  cta: string;
  popular: boolean;
  isActive: boolean;
  billingPeriod: string;
}

interface Subscription {
  id: string;
  userId: string;
  planId: string;
  status: 'active' | 'trialing' | 'cancelled' | 'expired' | 'past_due' | 'canceled';
  startDate: string;
  endDate?: string;
  nextBillingDate?: string;
  amount: number;
  canceledAt?: string;
  cancelAtPeriodEnd: boolean;
  plan: {
    id: string;
    name: string;
    price: number;
    priceDisplay: string;
  };
}

interface SubscriptionHistory {
  id: string;
  userId: string;
  plan: string;
  status: string;
  startDate: string;
  amount: number;
  eventType?: string;
  createdAt?: string;
}

interface PaymentMethod {
  id: string;
  userId: string;
  type: string;
  provider: string;
  last4: string;
  brand: string;
  expiryMonth: number;
  expiryYear: number;
  isDefault: boolean;
  isActive: boolean;
}

interface AddPaymentMethodData {
  provider: 'XENDIT' | 'MIDTRANS';
  xenditChannelCode?: string;
  xenditChannelProperties?: {
    cardDetails?: {
      cardNumber: string;
      expiryMonth: string;
      expiryYear: string;
      cvn: string;
      cardholderFirstName: string;
      cardholderLastName: string;
      cardholderEmail: string;
    };
  };
  customer?: {
    referenceId?: string;
    type?: 'INDIVIDUAL' | 'BUSINESS';
    givenNames?: string;
    surname?: string;
    email?: string;
    mobileNumber?: string;
  };
  country?: string;
  currency?: string;
  cardNumber?: string;
  cardExpMonth?: string;
  cardExpYear?: string;
  setAsDefault?: boolean;
}

export default function BillingPage() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [history, setHistory] = useState<SubscriptionHistory[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingAction, setIsLoadingAction] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showPaymentPicker, setShowPaymentPicker] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<PaymentProvider>('XENDIT');
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<string>('');
  const [selectedBankCode, setSelectedBankCode] = useState<string>('');
  const [showAddPaymentMethod, setShowAddPaymentMethod] = useState(false);
  const [newCardNumber, setNewCardNumber] = useState('');
  const [newCardExpMonth, setNewCardExpMonth] = useState('');
  const [newCardExpYear, setNewCardExpYear] = useState('');
  const [newCardCvv, setNewCardCvv] = useState('');
  const [newCardName, setNewCardName] = useState('');
  const [setAsDefault, setSetAsDefault] = useState(false);
  const [removingMethodId, setRemovingMethodId] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    setError(null);
    try {
        const [plansData, subscriptionData, historyData, paymentMethodsData] = await Promise.all([
        api.billing.getPlans().catch(() => []),
        api.billing.getSubscription().catch(() => null),
        api.billing.getHistory().catch(() => []),
        api.billing.getPaymentMethods().catch(() => []),
      ]);
      setPlans(plansData);
      setSubscription(subscriptionData);
      setHistory(historyData);
      setPaymentMethods(paymentMethodsData);
    } catch (err) {
      console.error('Failed to fetch billing data:', err);
      setError('Failed to load billing data');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    setIsLoadingAction(true);
    try {
      const updated = await api.billing.cancelSubscription(true);
      setSubscription(prev => prev ? { ...prev, status: updated.status as Subscription['status'], cancelAtPeriodEnd: updated.cancelAtPeriodEnd, canceledAt: updated.canceledAt } : null);
      setShowCancelModal(false);
    } catch (err) {
      console.error('Failed to cancel subscription:', err);
      setError('Failed to cancel subscription');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleReactivateSubscription = async () => {
    setIsLoadingAction(true);
    try {
      const updated = await api.billing.reactivateSubscription();
      setSubscription(prev => prev ? { ...prev, status: updated.status as Subscription['status'], cancelAtPeriodEnd: updated.cancelAtPeriodEnd } : null);
    } catch (err) {
      console.error('Failed to reactivate subscription:', err);
      setError('Failed to reactivate subscription');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleAddPaymentMethod = async () => {
    setIsLoadingAction(true);
    try {
      await api.billing.savePaymentMethod({
        provider: selectedProvider,
        cardNumber: newCardNumber.replace(/\s/g, ''),
        cardExpMonth: newCardExpMonth,
        cardExpYear: newCardExpYear,
        setAsDefault,
      });
      setShowAddPaymentMethod(false);
      setNewCardNumber('');
      setNewCardExpMonth('');
      setNewCardExpYear('');
      setNewCardCvv('');
      setNewCardName('');
      setSetAsDefault(false);
      await fetchData();
    } catch (err) {
      console.error('Failed to add payment method:', err);
      setError('Failed to add payment method');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleRemovePaymentMethod = async (id: string) => {
    setRemovingMethodId(id);
    try {
      await api.billing.removePaymentMethod(id);
      await fetchData();
    } catch (err) {
      console.error('Failed to remove payment method:', err);
      setError('Failed to remove payment method');
    } finally {
      setRemovingMethodId(null);
    }
  };

  const handleSetDefaultPaymentMethod = async (id: string) => {
    setIsLoadingAction(true);
    try {
      await api.billing.setDefaultPaymentMethod(id);
      await fetchData();
    } catch (err) {
      console.error('Failed to set default payment method:', err);
      setError('Failed to set default payment method');
    } finally {
      setIsLoadingAction(false);
    }
  };

  const handleUpgradePlan = async () => {
    if (!selectedPlan) return;
    if (selectedPlan.price === 0) {
      setError(null);
      await fetchData();
      setShowUpgradeModal(false);
      return;
    }
    setShowPaymentPicker(true);
  };

  const handlePaymentConfirm = async (provider: PaymentProvider, method: string, bankCode?: string) => {
    if (!selectedPlan) return;
    setIsLoadingAction(true);
    try {
      let result;
      if (provider === 'XENDIT') {
        result = await api.billing.createPaymentSubscription({
          planId: selectedPlan.id,
          provider: 'XENDIT',
          xenditPaymentMethod: method,
        });
      } else {
        result = await api.billing.createPaymentSubscription({
          planId: selectedPlan.id,
          provider: 'MIDTRANS',
          midtransPaymentMethod: method,
          midtransBankCode: bankCode,
        });
      }
      if (result.checkoutUrl) {
        window.location.href = result.checkoutUrl;
      } else {
        await fetchData();
      }
    } catch (err) {
      console.error('Failed to upgrade plan:', err);
      setError('Failed to upgrade plan');
    } finally {
      setIsLoadingAction(false);
      setShowPaymentPicker(false);
      setShowUpgradeModal(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'trialing':
        return { bg: 'bg-emerald-50', text: 'text-emerald-700', icon: CheckCircle };
      case 'cancelled':
      case 'canceled':
        return { bg: 'bg-amber-50', text: 'text-amber-700', icon: AlertCircle };
      case 'expired':
      case 'past_due':
        return { bg: 'bg-gray-50', text: 'text-gray-600', icon: XCircle };
      default:
        return { bg: 'bg-gray-50', text: 'text-gray-600', icon: Clock };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'active':
        return 'Aktif';
      case 'trialing':
        return 'Trial';
      case 'cancelled':
      case 'canceled':
        return 'Dibatalkan';
      case 'expired':
        return 'Kedaluwarsa';
      case 'past_due':
        return 'Terlambat Bayar';
      default:
        return status;
    }
  };

  const getDefaultPaymentMethod = () => {
    const defaultMethod = paymentMethods.find(pm => pm.isDefault);
    if (!defaultMethod) return 'Belum ada metode pembayaran';
    return `${defaultMethod.brand || defaultMethod.provider} ending in ${defaultMethod.last4}`;
  };

  if (isLoading) {
    return (
      <main className="p-6 lg:p-8">
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 animate-spin text-[#00E6B8]" />
        </div>
      </main>
    );
  }

  return (
    <main className="p-6 lg:p-8 space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold">Billing & Langganan</h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Kelola langganan dan metode pembayaran Anda
        </p>
      </div>

      {/* Current Subscription */}
      <section className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
        <h2 className="text-lg font-semibold mb-4">Paket Saat Ini</h2>
        {subscription ? (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#0f0f0f] rounded-xl flex items-center justify-center">
                  <CreditCard className="w-7 h-7 text-[#00E6B8]" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold">{subscription.plan?.name || 'Free'}</h3>
                    <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${
                      subscription.status === 'active' || subscription.status === 'trialing'
                        ? 'bg-emerald-50 text-emerald-700'
                        : subscription.cancelAtPeriodEnd
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-gray-50 text-gray-600'
                    }`}>
                      {subscription.cancelAtPeriodEnd ? 'Akan Dibatalkan' : getStatusLabel(subscription.status)}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500">
                    Berlangsung sejak {new Date(subscription.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">{formatCurrency(subscription.amount)}</p>
                <p className="text-sm text-gray-500">per bulan</p>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <CreditCard className="w-4 h-4" />
                <span>{getDefaultPaymentMethod()}</span>
                {subscription.nextBillingDate && (
                  <>
                    <span className="text-gray-300">•</span>
                    <span>Tagihan berikutnya: {new Date(subscription.nextBillingDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
                  </>
                )}
              </div>
              <div className="flex gap-2">
                {subscription.status === 'active' || subscription.status === 'trialing' ? (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        const currentPlan = plans.find(p => p.id === subscription.planId);
                        if (currentPlan) {
                          setSelectedPlan(currentPlan);
                          setShowUpgradeModal(true);
                        }
                      }}
                      disabled={isLoadingAction}
                    >
                      Ubah Paket
                    </Button>
                    {subscription.cancelAtPeriodEnd ? (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-green-600 hover:text-green-700 hover:bg-green-50"
                        onClick={handleReactivateSubscription}
                        disabled={isLoadingAction}
                      >
                        {isLoadingAction ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Aktifkan Kembali'}
                      </Button>
                    ) : (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => setShowCancelModal(true)}
                        disabled={isLoadingAction}
                      >
                        Batalkan Langganan
                      </Button>
                    )}
                  </>
                ) : (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => {
                      const freePlan = plans.find(p => p.price === 0) || plans[0];
                      if (freePlan) {
                        setSelectedPlan(freePlan);
                        setShowUpgradeModal(true);
                      }
                    }}
                    disabled={isLoadingAction || plans.length === 0}
                  >
                    Aktivasi Langganan
                  </Button>
                )}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500 mb-4">Anda belum memiliki langganan aktif</p>
            <Button 
              className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00d4a5]"
              onClick={() => {
                const freePlan = plans.find(p => p.price === 0) || plans[0];
                if (freePlan) {
                  setSelectedPlan(freePlan);
                  setShowUpgradeModal(true);
                }
              }}
              disabled={plans.length === 0}
            >
              Mulai Sekarang
            </Button>
          </div>
        )}
      </section>

      {/* Available Packages */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Paket Tersedia</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const isCurrentPlan = subscription?.planId === plan.id;
            return (
              <div
                key={plan.id}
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
                    {plan.price === 0 ? 'Gratis' : plan.priceDisplay.replace('/month', '')}
                  </span>
                  {plan.price > 0 && (
                    <span className={plan.popular ? 'text-gray-400' : 'text-gray-500'}>
                      /bulan
                    </span>
                  )}
                </div>
                <p className={`text-sm mb-4 ${plan.popular ? 'text-gray-400' : 'text-gray-500'}`}>
                  {plan.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <svg
                        className={`w-4 h-4 flex-shrink-0 text-[#00E6B8]`}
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
                  disabled={isCurrentPlan || isLoadingAction}
                  onClick={() => {
                    setSelectedPlan(plan);
                    setShowUpgradeModal(true);
                  }}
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
          {history.length > 0 ? (
            history.map((item) => {
              const statusConfig = getStatusColor(item.status);
              const StatusIcon = statusConfig.icon;
              return (
                <div key={item.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${statusConfig.bg}`}>
                      <StatusIcon className={`w-5 h-5 ${statusConfig.text}`} />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{item.plan}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(item.startDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm">{formatCurrency(item.amount)}</p>
                    <span className={`text-xs font-medium ${statusConfig.text}`}>
                      {getStatusLabel(item.status)}
                    </span>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-gray-500">
              Belum ada riwayat langganan
            </div>
          )}
        </div>
      </section>

      {/* Payment Methods */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Metode Pembayaran</h2>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setShowAddPaymentMethod(true)}
          >
            Tambah Kartu
          </Button>
        </div>
        <div className="divide-y divide-gray-50">
          {paymentMethods.length > 0 ? (
            paymentMethods.map((method) => (
              <div key={method.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-gray-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-sm">
                        {method.brand || method.provider} •••• {method.last4}
                      </p>
                      {method.isDefault && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-[#00E6B8]/20 text-[#0f0f0f] rounded-full">
                          Utama
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">
                      Kadaluarsa {method.expiryMonth.toString().padStart(2, '0')}/{method.expiryYear}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {!method.isDefault && (
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleSetDefaultPaymentMethod(method.id)}
                      disabled={isLoadingAction}
                    >
                      Jadikan Utama
                    </Button>
                  )}
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={() => handleRemovePaymentMethod(method.id)}
                    disabled={removingMethodId === method.id}
                  >
                    {removingMethodId === method.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      'Hapus'
                    )}
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              Belum ada metode pembayaran tersimpan
            </div>
          )}
        </div>
      </section>

      {/* Cancel Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">Batalkan Langganan?</h3>
            <p className="text-gray-500 text-sm mb-6">
              Langganan Anda akan tetap aktif hingga akhir periode billing saat ini. Setelah itu, Anda akan downgraded ke paket gratis.
            </p>
            <div className="flex gap-2 justify-end">
              <Button 
                variant="outline" 
                onClick={() => setShowCancelModal(false)}
                disabled={isLoadingAction}
              >
                Tidak, Pertahankan
              </Button>
              <Button 
                className="bg-red-600 text-white hover:bg-red-700"
                onClick={handleCancelSubscription}
                disabled={isLoadingAction}
              >
                {isLoadingAction ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Ya, Batalkan'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Upgrade Modal */}
      {showUpgradeModal && selectedPlan && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-2">
              {subscription ? 'Ubah ke' : 'Pilih'} {selectedPlan.name}
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              {selectedPlan.price === 0 
                ? 'Anda akan mengaktifkan paket gratis.'
                : `Anda akan upgrade ke paket ${selectedPlan.name} dengan harga ${selectedPlan.priceDisplay}`
              }
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <p className="text-sm font-medium mb-2">Fitur paket:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                {selectedPlan.features.slice(0, 4).map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[#00E6B8]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-2 justify-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowUpgradeModal(false);
                  setSelectedPlan(null);
                }}
                disabled={isLoadingAction}
              >
                Batal
              </Button>
              <Button 
                className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00d4a5]"
                onClick={handleUpgradePlan}
                disabled={isLoadingAction}
              >
                {selectedPlan && selectedPlan.price > 0 ? 'Pilih Pembayaran' : 'Konfirmasi'}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Method Picker */}
      {showPaymentPicker && selectedPlan && (
        <PaymentMethodPicker
          open={showPaymentPicker}
          onOpenChange={setShowPaymentPicker}
          onConfirm={handlePaymentConfirm}
          isLoading={isLoadingAction}
          selectedPlanName={selectedPlan.name}
          selectedPlanPrice={selectedPlan.priceDisplay}
        />
      )}

      {/* Add Payment Method Modal */}
      {showAddPaymentMethod && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold mb-4">Tambah Kartu Pembayaran</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Penyedia Pembayaran</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['XENDIT', 'MIDTRANS'] as PaymentProvider[]).map((p) => (
                    <button
                      key={p}
                      onClick={() => setSelectedProvider(p)}
                      className={`flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all ${
                        selectedProvider === p
                          ? "border-[#00E6B8] bg-[#00E6B8]/10 text-[#0f0f0f]"
                          : "border-gray-200 hover:border-gray-300 text-gray-600"
                      }`}
                    >
                      <span className="font-medium">{p}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Nomor Kartu</label>
                <input
                  type="text"
                  value={newCardNumber}
                  onChange={(e) => setNewCardNumber(e.target.value.replace(/\D/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                  placeholder="1234 5678 9012 3456"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#00E6B8] focus:ring-1 focus:ring-[#00E6B8] outline-none"
                  maxLength={19}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Bulan</label>
                  <input
                    type="text"
                    value={newCardExpMonth}
                    onChange={(e) => setNewCardExpMonth(e.target.value.replace(/\D/g, '').slice(0, 2))}
                    placeholder="MM"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#00E6B8] focus:ring-1 focus:ring-[#00E6B8] outline-none"
                    maxLength={2}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">Tahun</label>
                  <input
                    type="text"
                    value={newCardExpYear}
                    onChange={(e) => setNewCardExpYear(e.target.value.replace(/\D/g, '').slice(0, 2))}
                    placeholder="YY"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#00E6B8] focus:ring-1 focus:ring-[#00E6B8] outline-none"
                    maxLength={2}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">CVV</label>
                  <input
                    type="text"
                    value={newCardCvv}
                    onChange={(e) => setNewCardCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
                    placeholder="123"
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#00E6B8] focus:ring-1 focus:ring-[#00E6B8] outline-none"
                    maxLength={4}
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-2 block">Nama Pemegang Kartu</label>
                <input
                  type="text"
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  placeholder="JOHN DOE"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#00E6B8] focus:ring-1 focus:ring-[#00E6B8] outline-none uppercase"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={setAsDefault}
                  onChange={(e) => setSetAsDefault(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#00E6B8] focus:ring-[#00E6B8]"
                />
                <span className="text-sm text-gray-600">Jadikan metode pembayaran utama</span>
              </label>
            </div>

            <div className="flex gap-2 justify-end mt-6">
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowAddPaymentMethod(false);
                  setNewCardNumber('');
                  setNewCardExpMonth('');
                  setNewCardExpYear('');
                  setNewCardCvv('');
                  setNewCardName('');
                  setSetAsDefault(false);
                }}
                disabled={isLoadingAction}
              >
                Batal
              </Button>
              <Button 
                className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00d4a5]"
                onClick={handleAddPaymentMethod}
                disabled={isLoadingAction || !newCardNumber || !newCardExpMonth || !newCardExpYear || !newCardCvv || !newCardName}
              >
                {isLoadingAction ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  'Simpan Kartu'
                )}
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
