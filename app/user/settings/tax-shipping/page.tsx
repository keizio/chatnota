'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function TaxShippingSettings() {
  const router = useRouter();
  const [taxProvider, setTaxProvider] = React.useState('avalara');
  const [autoCalculate, setAutoCalculate] = React.useState(true);

  const providers = [
    { id: 'avalara', name: 'Avalara', status: 'connected', lastSync: '2 min ago' },
    { id: 'stripe', name: 'Stripe Tax', status: 'available', lastSync: null },
    { id: 'manual', name: 'Manual Entry', status: 'available', lastSync: null },
  ];

  const taxZones = [
    { zone: 'US Domestic', rate: '8.5%', status: 'Active' },
    { zone: 'EU VAT', rate: '20%', status: 'Active' },
    { zone: 'UK VAT', rate: '20%', status: 'Active' },
    { zone: 'Canada GST', rate: '5%', status: 'Active' },
  ];

  const shippingRules = [
    { name: 'Free Shipping', threshold: '$100+', rate: '$0', active: true },
    { name: 'Standard Shipping', threshold: 'Any', rate: '$12.50', active: true },
    { name: 'Express Shipping', threshold: 'Any', rate: '$25.00', active: false },
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
      <button onClick={() => router.back()} className="text-sm font-bold text-text-secondary hover:text-text mb-4 flex items-center gap-2">
        ← Back to Settings
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Tax & Shipping Rules</h1>
        <p className="text-sm text-text-secondary">
          Configure tax calculations and shipping rates
        </p>
      </div>

      <div className="space-y-8">
        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Tax Provider</h2>
              <p className="text-xs text-text-secondary mt-1">Select your tax calculation service</p>
            </div>
            <span className="text-xs font-bold text-success">● Connected</span>
          </div>

          <div className="space-y-3">
            {providers.map((provider) => (
              <button
                key={provider.id}
                onClick={() => setTaxProvider(provider.id)}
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
                      {provider.status === 'connected' && (
                        <p className="text-xs text-success">Last sync: {provider.lastSync}</p>
                      )}
                    </div>
                  </div>
                  {provider.status === 'connected' && (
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

          <div className="space-y-2">
            {taxZones.map((zone, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-surface">
                <div>
                  <p className="font-bold text-text">{zone.zone}</p>
                  <p className="text-xs text-text-secondary">{zone.rate}</p>
                </div>
                <span className="text-xs font-bold text-success px-3 py-1 bg-success/10 rounded">{zone.status}</span>
              </div>
            ))}
          </div>

          <button className="mt-4 text-sm font-bold text-primary hover:underline">+ Add Tax Zone</button>
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Shipping Rules</h2>
              <p className="text-xs text-text-secondary mt-1">Set up shipping rates and thresholds</p>
            </div>
          </div>

          <div className="space-y-3">
            {shippingRules.map((rule, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-surface">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => rule.active = !rule.active}
                    className={`relative w-10 h-6 rounded-full transition-colors ${
                      rule.active ? 'bg-black' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                        rule.active ? 'translate-x-5' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  <div>
                    <p className="font-bold text-text">{rule.name}</p>
                    <p className="text-xs text-text-secondary">Min order: {rule.threshold}</p>
                  </div>
                </div>
                <span className="font-bold text-text">{rule.rate}</span>
              </div>
            ))}
          </div>

          <button className="mt-4 text-sm font-bold text-primary hover:underline">+ Add Shipping Rule</button>
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-bold text-lg text-text">Auto-Calculate Taxes</h2>
              <p className="text-xs text-text-secondary mt-1">Automatically calculate taxes at checkout</p>
            </div>
            <button
              onClick={() => setAutoCalculate(!autoCalculate)}
              className={`relative w-14 h-8 rounded-full transition-colors ${
                autoCalculate ? 'bg-black' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                  autoCalculate ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="btn-outline flex-1">Sync Now</button>
          <button className="btn-primary flex-1">Save Changes</button>
        </div>
      </div>
    </main>
  );
}
