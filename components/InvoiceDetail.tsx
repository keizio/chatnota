'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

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
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z" />
                </svg>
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
                    <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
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
        className="w-full bg-primary text-secondary font-bold py-4 px-6 rounded-[4px] transition-all duration-200 hover:bg-primary-dark active:scale-95 disabled:opacity-50 text-base flex items-center justify-center gap-3"
      >
        {isResending ? (
          <>
            <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v4m0 12v4m-10-10h4m12 0h4m-3.5-7.5l-2.8 2.8m-8.4 8.4l-2.8 2.8m0-13l2.8 2.8m8.4 8.4l2.8 2.8" />
            </svg>
            Sending...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
            </svg>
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
