'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { InstagramIcon } from '@/components/icons/SocialIcons';
import { SendIcon, RefreshIcon, CheckIcon } from '@/components/icons/Icons';

interface CustomerData {
  username: string;
  platform: string;
  message: string;
  aiTag: string;
  isPurchaseIntent: boolean;
}

interface InvoiceData {
  product: string;
  quantity: number;
  unitPrice: number;
  invoiceNumber?: string;
}

export default function InvoiceDetail() {
  const router = useRouter();
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);
  const [isResending, setIsResending] = useState(false);

  useEffect(() => {
    const storedCustomer = localStorage.getItem('customerData');
    const storedInvoice = localStorage.getItem('invoiceData');
    
    if (storedCustomer) {
      setCustomerData(JSON.parse(storedCustomer));
    }
    if (storedInvoice) {
      setInvoiceData(JSON.parse(storedInvoice));
    }
  }, []);

  const handleResendLink = () => {
    setIsResending(true);
    setTimeout(() => {
      setIsResending(false);
      alert(`Invoice link resent via DM to @${customerData?.username}`);
    }, 1500);
  };

  const handleBack = () => {
    router.push('/user/inbox');
  };

  if (!customerData || !invoiceData) {
    return (
      <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
        <div className="card-sharp text-center py-12">
          <p className="text-text-secondary">No invoice data found. Please start from Social Inbox.</p>
        </div>
      </main>
    );
  }

  const invoiceNumber = invoiceData.invoiceNumber || 'INV-2024-001847';
  const subtotal = invoiceData.quantity * invoiceData.unitPrice;
  const taxRate = 0.085;
  const tax = subtotal * taxRate;
  const shippingCost = 12.50;
  const total = subtotal + tax + shippingCost;

  const milestones = [
    { id: 'created', label: 'Invoice Created', completed: true, time: '2h ago' },
    { id: 'sent', label: 'Invoice Sent', completed: true, time: '2h ago' },
    { id: 'clicked', label: 'Link Clicked', completed: true, time: '45m ago' },
    { id: 'method', label: 'Payment Method Added', completed: true, time: '12m ago' },
    { id: 'paid', label: 'Payment Complete', completed: false, time: null },
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-8 relative z-10">
      <div className="mb-6">
        <button onClick={handleBack} className="text-sm font-bold text-text-secondary hover:text-text mb-4 flex items-center gap-2">
          ← Back to Inbox
        </button>
        <h1 className="text-3xl font-bold text-text">Invoice Details</h1>
      </div>

      <div className="bg-white border border-border rounded-[4px] overflow-hidden mb-6">
        <div className="bg-[#FFF3CD] border-b border-border p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 rounded-full bg-[#FFB800]"></div>
            <span className="text-lg font-bold text-text">Awaiting Payment</span>
          </div>
          <p className="text-sm text-text-secondary">Sent 2h ago</p>
        </div>

        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-1">Invoice Number</p>
              <p className="text-xl font-bold text-text">{invoiceNumber}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-1">Total Amount</p>
              <p className="text-2xl font-bold text-text">${total.toFixed(2)}</p>
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <p className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-4">Customer</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 flex items-center justify-center">
                <InstagramIcon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-bold text-text">@{customerData.username}</p>
                <p className="text-xs text-text-secondary">{customerData.platform}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-4">Activity Timeline</p>
        <div className="space-y-0">
          {milestones.map((milestone, index) => (
            <div key={milestone.id} className="flex items-start gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-4 h-4 rounded-full flex items-center justify-center ${milestone.completed ? 'bg-success' : 'bg-surface border-2 border-border'}`}>
                  {milestone.completed && (
                    <CheckIcon className="w-2.5 h-2.5 text-white" />
                  )}
                </div>
                {index < milestones.length - 1 && (
                  <div className={`w-0.5 h-8 ${milestone.completed ? 'bg-success' : 'bg-border'}`}></div>
                )}
              </div>
              <div className="pb-4">
                <p className={`font-bold text-sm ${milestone.completed ? 'text-text' : 'text-text-secondary'}`}>
                  {milestone.label}
                </p>
                {milestone.time && (
                  <p className="text-xs text-text-secondary">{milestone.time}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={handleResendLink}
        disabled={isResending}
        className="w-full bg-primary text-primary-foreground font-bold py-4 px-6 rounded-[4px] transition-all duration-200 hover:bg-primary-dark active:scale-95 disabled:opacity-50 text-base flex items-center justify-center gap-3"
      >
        {isResending ? (
          <>
            <RefreshIcon className="w-5 h-5 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <SendIcon />
            Resend Invoice Link via DM
          </>
        )}
      </button>

      <footer className="border-t border-border pt-6 mt-12">
        <div className="grid grid-cols-2 gap-4 text-xs text-text-secondary">
          <div>
            <p className="font-bold text-text mb-1">Created</p>
            <p>{new Date().toLocaleDateString()}</p>
          </div>
          <div>
            <p className="font-bold text-text mb-1">Due Date</p>
            <p>{new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
