'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function BankingSettings() {
  const router = useRouter();

  const paymentGateways = [
    { 
      id: 'stripe', 
      name: 'Stripe', 
      status: 'active',
      accountId: 'acct_1ABC123XYZ',
      volume: '$24,500/mo',
      fees: '2.9% + 30¢'
    },
    { 
      id: 'paypal', 
      name: 'PayPal', 
      status: 'active',
      accountId: 'business@company.com',
      volume: '$8,200/mo',
      fees: '2.5% + 30¢'
    },
  ];

  const bankAccounts = [
    { id: '1', name: 'Chase Business', last4: '4521', type: 'Checking', status: 'primary' },
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
      <button onClick={() => router.back()} className="text-sm font-bold text-text-secondary hover:text-text mb-4 flex items-center gap-2">
        ← Back to Settings
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text mb-2">Connected Banking</h1>
        <p className="text-sm text-text-secondary">
          Manage payment gateways and bank accounts
        </p>
      </div>

      <div className="space-y-8">
        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Payment Gateways</h2>
              <p className="text-xs text-text-secondary mt-1">Process customer payments</p>
            </div>
            <button className="text-sm font-bold text-primary hover:underline">+ Add Gateway</button>
          </div>

          <div className="space-y-4">
            {paymentGateways.map((gateway) => (
              <div key={gateway.id} className="border border-border p-4">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-black flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{gateway.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="font-bold text-text">{gateway.name}</p>
                      <p className="text-xs text-text-secondary">{gateway.accountId}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-success px-3 py-1 bg-success/10 rounded">{gateway.status}</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-surface p-3">
                    <p className="text-xs text-text-secondary">Monthly Volume</p>
                    <p className="font-bold text-text">{gateway.volume}</p>
                  </div>
                  <div className="bg-surface p-3">
                    <p className="text-xs text-text-secondary">Processing Fees</p>
                    <p className="font-bold text-text">{gateway.fees}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-border p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-bold text-lg text-text">Bank Accounts</h2>
              <p className="text-xs text-text-secondary mt-1">Where payments are deposited</p>
            </div>
            <button className="text-sm font-bold text-primary hover:underline">+ Add Bank</button>
          </div>

          <div className="space-y-3">
            {bankAccounts.map((account) => (
              <div key={account.id} className="flex items-center justify-between p-4 bg-surface">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-black flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="1" y="4" width="22" height="16" rx="2" />
                      <path d="M1 10h22" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-text">{account.name}</p>
                    <p className="text-xs text-text-secondary">••••{account.last4} • {account.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded">{account.status}</span>
                  <button className="text-xs text-text-secondary hover:text-text">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-4">Payout Schedule</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-surface">
              <div>
                <p className="font-bold text-text">Next Payout</p>
                <p className="text-xs text-text-secondary">Friday, Mar 8, 2024</p>
              </div>
              <div className="text-right">
                <p className="font-bold text-text">$4,250.00</p>
                <p className="text-xs text-success">Available</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-surface">
              <div>
                <p className="font-bold text-text">Payout Frequency</p>
                <p className="text-xs text-text-secondary">Daily automatic transfers</p>
              </div>
              <button className="text-xs font-bold text-primary hover:underline">Change</button>
            </div>
          </div>
        </div>

        <div className="border border-border p-6">
          <h2 className="font-bold text-lg text-text mb-4">Transaction Fees</h2>
          <div className="space-y-3">
            <div className="flex justify-between p-3">
              <span className="text-text-secondary">Stripe Processing</span>
              <span className="font-bold text-text">$712.50</span>
            </div>
            <div className="flex justify-between p-3">
              <span className="text-text-secondary">PayPal Processing</span>
              <span className="font-bold text-text">$210.00</span>
            </div>
            <div className="flex justify-between p-3 border-t border-border">
              <span className="font-bold text-text">Total This Month</span>
              <span className="font-bold text-text">$922.50</span>
            </div>
          </div>
        </div>

        <button className="btn-primary w-full">Save Changes</button>
      </div>
    </main>
  );
}
