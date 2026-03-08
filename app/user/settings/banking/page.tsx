'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError, type Integration } from '@/lib/api';
import { formatCurrency } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface BankingSettings {
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
  swiftCode?: string;
}

const PAYMENT_PROVIDERS = ['stripe', 'xendit', 'midtrans'];

export default function BankingSettings() {
  const router = useRouter();
  const [integrations, setIntegrations] = React.useState<Integration[]>([]);
  const [banking, setBanking] = React.useState<BankingSettings>({});
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [showAddBankModal, setShowAddBankModal] = React.useState(false);
  
  const [bankName, setBankName] = React.useState('');
  const [accountNumber, setAccountNumber] = React.useState('');
  const [accountName, setAccountName] = React.useState('');
  const [swiftCode, setSwiftCode] = React.useState('');

  React.useEffect(() => {
    async function fetchData() {
      try {
        const [integrationsData, settingsData] = await Promise.all([
          api.integrations.getAll(),
          api.settings.get(),
        ]);
        setIntegrations(integrationsData);
        setBanking(settingsData.banking || {});
      } catch (err) {
        console.error('Failed to fetch banking data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleSaveBanking = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    try {
      await api.settings.updateBanking({
        bankName,
        accountNumber,
        accountName,
        swiftCode,
      });
      setBanking({ bankName, accountNumber, accountName, swiftCode });
      setMessage({ type: 'success', text: 'Banking information saved' });
      setShowAddBankModal(false);
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to save banking info' });
    } finally {
      setSaving(false);
    }
  };

  const handleDisconnect = async (provider: string) => {
    try {
      await api.integrations.disconnect(provider);
      setIntegrations(integrations.map(i => 
        i.provider === provider ? { ...i, status: 'disconnected' as const } : i
      ));
      setMessage({ type: 'success', text: `${provider} disconnected` });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to disconnect' });
    }
  };

  const handleConnect = async (provider: string) => {
    try {
      await api.integrations.connect(provider);
      const updated = await api.integrations.getByProvider(provider);
      setIntegrations(integrations.map(i => 
        i.provider === provider ? { ...i, status: 'connected' as const, ...updated } : i
      ));
      setMessage({ type: 'success', text: `${provider} connected` });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to connect' });
    }
  };

  const paymentGateways = integrations.filter(i => 
    PAYMENT_PROVIDERS.includes(i.provider)
  );

  if (loading) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#0f0f0f]"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
      <Button variant="ghost" onClick={() => router.back()} className="mb-4">
        ← Back to Settings
      </Button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Connected Banking</h1>
        <p className="text-sm text-text-secondary">
          Manage payment gateways and bank accounts
        </p>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-[4px] ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message.text}
        </div>
      )}

      <div className="space-y-8">
        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Payment Gateways</h2>
              <p className="text-xs text-text-secondary mt-1">Process customer payments</p>
            </div>
          </div>

          {paymentGateways.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">
              <p>No payment gateways configured</p>
              <div className="flex gap-2 justify-center mt-4">
                <Button variant="link" onClick={() => handleConnect('stripe')}>Connect Stripe</Button>
                <Button variant="link" onClick={() => handleConnect('xendit')}>Connect Xendit</Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {paymentGateways.map((gateway) => (
                <div key={gateway.provider} className="border border-border p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-black flex items-center justify-center">
                        <span className="text-white font-bold text-sm">{gateway.provider.charAt(0).toUpperCase()}</span>
                      </div>
                      <div>
                        <p className="font-bold text-text">{gateway.provider.charAt(0).toUpperCase() + gateway.provider.slice(1)}</p>
                        <p className="text-xs text-text-secondary">{(gateway.settings as any)?.accountId || 'Not connected'}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {gateway.status === 'connected' ? (
                        <>
                          <span className="text-xs font-bold text-success px-3 py-1 bg-success/10 rounded">Connected</span>
                          <Button 
                            variant="link" 
                            onClick={() => handleDisconnect(gateway.provider)}
                            className="text-error p-0 h-auto"
                          >
                            Disconnect
                          </Button>
                        </>
                      ) : (
                        <Button 
                          variant="link" 
                          onClick={() => handleConnect(gateway.provider)}
                          className="p-0"
                        >
                          Connect
                        </Button>
                      )}
                    </div>
                  </div>
                  {gateway.status === 'connected' && gateway.settings && (
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="bg-surface p-3">
                        <p className="text-xs text-text-secondary">Monthly Volume</p>
                        <p className="font-bold text-text">{(gateway.settings as any)?.volume ? formatCurrency((gateway.settings as any)?.volume) : formatCurrency(0)}</p>
                      </div>
                      <div className="bg-surface p-3">
                        <p className="text-xs text-text-secondary">Processing Fees</p>
                        <p className="font-bold text-text">{(gateway.settings as any)?.fees || '0%'}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Bank Accounts</h2>
              <p className="text-xs text-text-secondary mt-1">Where payments are deposited</p>
            </div>
            <Button 
              variant="link" 
              onClick={() => setShowAddBankModal(true)}
            >
              {banking.bankName ? 'Edit Bank' : '+ Add Bank'}
            </Button>
          </div>

          {banking.bankName ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-surface">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="4" width="22" height="16" rx="2" />
                      <path d="M1 10h22" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-text">{banking.bankName}</p>
                    <p className="text-xs text-text-secondary">
                      ••••{banking.accountNumber?.slice(-4)} • {banking.accountName}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded">Primary</span>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-text-secondary">
              <p>No bank account configured</p>
            </div>
          )}
        </div>

        {banking.bankName && (
          <div className="border border-border p-6">
            <h2 className="font-bold text-lg text-text mb-4">Payout Schedule</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface">
                <div>
                  <p className="font-bold text-text">Next Payout</p>
                  <p className="text-xs text-text-secondary">Processing...</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-text">-</p>
                  <p className="text-xs text-success">Pending</p>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface">
                <div>
                  <p className="font-bold text-text">Payout Frequency</p>
                  <p className="text-xs text-text-secondary">Daily automatic transfers</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <Dialog open={showAddBankModal} onOpenChange={setShowAddBankModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{banking.bankName ? 'Edit Bank Account' : 'Add Bank Account'}</DialogTitle>
            <DialogDescription>
              Enter your bank account details
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveBanking}>
            <div className="space-y-4">
              <div>
                <Label htmlFor="bank-name">Bank Name</Label>
                <Input
                  id="bank-name"
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="Bank Central Asia"
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="account-number">Account Number</Label>
                <Input
                  id="account-number"
                  type="text"
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                  placeholder="1234567890"
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="account-name">Account Name</Label>
                <Input
                  id="account-name"
                  type="text"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                  placeholder="PT Chat Nota"
                  required
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="swift-code">SWIFT Code</Label>
                <Input
                  id="swift-code"
                  type="text"
                  value={swiftCode}
                  onChange={(e) => setSwiftCode(e.target.value)}
                  placeholder="BCAIDJA"
                  className="mt-2"
                />
              </div>
            </div>
            <DialogFooter className="mt-6">
              <Button type="button" variant="outline" onClick={() => setShowAddBankModal(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? 'Saving...' : 'Save'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </main>
  );
}
