'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { api, ApiError } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';

interface TaxZone {
  id: string;
  name: string;
  country: string;
  state?: string;
  postalCode?: string;
  rate: number;
  isActive: boolean;
}

interface ShippingRule {
  id: string;
  name: string;
  country: string;
  state?: string;
  postalCode?: string;
  method: string;
  rate: number;
  freeShippingThreshold?: number;
  estimatedDays: string;
  isActive: boolean;
}

const PROVIDERS = [
  { id: 'avalara', name: 'Avalara' },
  { id: 'stripe', name: 'Stripe Tax' },
  { id: 'taxjar', name: 'TaxJar' },
  { id: 'manual', name: 'Manual Entry' },
];

export default function TaxShippingSettings() {
  const router = useRouter();
  const [taxProvider, setTaxProvider] = React.useState<string>('manual');
  const [taxZones, setTaxZones] = React.useState<TaxZone[]>([]);
  const [shippingRules, setShippingRules] = React.useState<ShippingRule[]>([]);
  const [autoCalculate, setAutoCalculate] = React.useState(true);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [message, setMessage] = React.useState<{ type: 'success' | 'error'; text: string } | null>(null);

  React.useEffect(() => {
    async function fetchData() {
      try {
        const [taxZonesData, shippingRulesData, taxProviderData] = await Promise.all([
          api.settings.getTaxZones(),
          api.settings.getShippingRules(),
          api.settings.getTaxProvider().catch(() => ({ provider: 'manual', enabled: false })),
        ]);
        setTaxZones(taxZonesData);
        setShippingRules(shippingRulesData);
        setTaxProvider(taxProviderData.provider);
        setAutoCalculate(taxProviderData.enabled);
      } catch (err) {
        console.error('Failed to fetch tax/shipping data:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const handleProviderChange = async (providerId: string) => {
    setSaving(true);
    try {
      await api.settings.setTaxProvider({ provider: providerId, enabled: true });
      setTaxProvider(providerId);
      setMessage({ type: 'success', text: 'Tax provider updated' });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to update tax provider' });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleTaxZone = async (zoneId: string, currentStatus: boolean) => {
    try {
      await api.settings.updateTaxZone(zoneId, { isActive: !currentStatus });
      setTaxZones(taxZones.map(z => 
        z.id === zoneId ? { ...z, isActive: !currentStatus } : z
      ));
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to update tax zone' });
    }
  };

  const handleToggleShippingRule = async (ruleId: string, currentStatus: boolean) => {
    try {
      await api.settings.updateShippingRule(ruleId, { isActive: !currentStatus });
      setShippingRules(shippingRules.map(r => 
        r.id === ruleId ? { ...r, isActive: !currentStatus } : r
      ));
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to update shipping rule' });
    }
  };

  const handleDeleteTaxZone = async (zoneId: string) => {
    try {
      await api.settings.deleteTaxZone(zoneId);
      setTaxZones(taxZones.filter(z => z.id !== zoneId));
      setMessage({ type: 'success', text: 'Tax zone deleted' });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to delete tax zone' });
    }
  };

  const handleDeleteShippingRule = async (ruleId: string) => {
    try {
      await api.settings.deleteShippingRule(ruleId);
      setShippingRules(shippingRules.filter(r => r.id !== ruleId));
      setMessage({ type: 'success', text: 'Shipping rule deleted' });
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to delete shipping rule' });
    }
  };

  const handleAutoCalculateToggle = async () => {
    setSaving(true);
    try {
      await api.settings.setTaxProvider({ provider: taxProvider, enabled: !autoCalculate });
      setAutoCalculate(!autoCalculate);
    } catch (err) {
      const error = err as ApiError;
      setMessage({ type: 'error', text: error.message || 'Failed to update auto-calculate' });
    } finally {
      setSaving(false);
    }
  };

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
        <h1 className="text-3xl font-bold text-text mb-2">Tax & Shipping Rules</h1>
        <p className="text-sm text-text-secondary">
          Configure tax calculations and shipping rates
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
              <h2 className="font-bold text-lg text-text">Tax Provider</h2>
              <p className="text-xs text-text-secondary mt-1">Select your tax calculation service</p>
            </div>
            {taxProvider !== 'manual' && (
              <span className="text-xs font-bold text-success">● Connected</span>
            )}
          </div>

          <div className="space-y-3">
            {PROVIDERS.map((provider) => (
              <button
                key={provider.id}
                onClick={() => handleProviderChange(provider.id)}
                disabled={saving}
                className={`w-full p-4 border rounded-[4px] text-left transition-colors ${
                  taxProvider === provider.id 
                    ? 'border-black bg-black' 
                    : 'border-border hover:border-gray-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      taxProvider === provider.id ? 'border-white bg-white' : 'border-gray-400'
                    }`}>
                      {taxProvider === provider.id && (
                        <div className="w-full h-full rounded-full bg-black" />
                      )}
                    </div>
                    <div>
                      <p className={`font-bold ${taxProvider === provider.id ? 'text-white' : 'text-text'}`}>
                        {provider.name}
                      </p>
                    </div>
                  </div>
                  {taxProvider === provider.id && taxProvider !== 'manual' && (
                    <span className="text-xs font-bold text-success">Connected</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Tax Rates by Zone</h2>
              <p className="text-xs text-text-secondary mt-1">Configure tax rates for different regions</p>
            </div>
          </div>

          {taxZones.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">
              <p>No tax zones configured</p>
            </div>
          ) : (
            <div className="space-y-2">
              {taxZones.map((zone) => (
                <div key={zone.id} className="flex items-center justify-between p-4 bg-surface">
                  <div>
                    <p className="font-bold text-text">{zone.name}</p>
                    <p className="text-xs text-text-secondary">{zone.rate}% {zone.country}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={zone.isActive}
                      onCheckedChange={() => handleToggleTaxZone(zone.id, zone.isActive)}
                    />
                    <Button 
                      variant="ghost" 
                      onClick={() => handleDeleteTaxZone(zone.id)}
                      className="text-error h-auto p-0"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Shipping Rules</h2>
              <p className="text-xs text-text-secondary mt-1">Set up shipping rates and thresholds</p>
            </div>
          </div>

          {shippingRules.length === 0 ? (
            <div className="text-center py-8 text-text-secondary">
              <p>No shipping rules configured</p>
            </div>
          ) : (
            <div className="space-y-3">
              {shippingRules.map((rule) => (
                <div key={rule.id} className="flex items-center justify-between p-4 bg-surface">
                  <div className="flex items-center gap-3">
                    <Switch
                      checked={rule.isActive}
                      onCheckedChange={() => handleToggleShippingRule(rule.id, rule.isActive)}
                    />
                    <div>
                      <p className="font-bold text-text">{rule.name}</p>
                      <p className="text-xs text-text-secondary">
                        Min order: {rule.freeShippingThreshold ? `$${rule.freeShippingThreshold}+` : 'Any'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-text">${rule.rate.toFixed(2)}</span>
                    <Button 
                      variant="ghost" 
                      onClick={() => handleDeleteShippingRule(rule.id)}
                      className="text-error h-auto p-0"
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg text-text">Auto-Calculate Taxes</h2>
              <p className="text-xs text-text-secondary mt-1">Automatically calculate taxes at checkout</p>
            </div>
            <Switch
              checked={autoCalculate}
              onCheckedChange={handleAutoCalculateToggle}
              disabled={saving}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
