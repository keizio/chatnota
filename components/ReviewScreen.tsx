'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';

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

export default function ReviewScreen() {
  const router = useRouter();
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [formData, setFormData] = useState<InvoiceData>({
    product: 'Premium Package',
    quantity: 1,
    unitPrice: 199,
  });
  const [isApproving, setIsApproving] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('customerData');
    if (stored) {
      setCustomerData(JSON.parse(stored));
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : 
              name === 'unitPrice' ? parseFloat(value) || 0 :
              value,
    }));
  };

  const handleApprove = async () => {
    setIsApproving(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const invoiceData: InvoiceData = {
      ...formData,
      invoiceNumber: `INV-${Date.now()}`,
    };
    
    localStorage.setItem('invoiceData', JSON.stringify(invoiceData));
    router.push('/user/invoice');
    
    setIsApproving(false);
  };

  const totalAmount = (formData.quantity * formData.unitPrice).toFixed(2);

  if (!customerData) {
    return (
      <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
        <Card className="text-center py-12">
          <p className="text-text-secondary">No customer data found. Please select a conversation from Social Inbox.</p>
        </Card>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-8 relative z-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-text mb-2">Review & Approve</h1>
        <p className="text-sm text-text-secondary">
          Review AI-extracted invoice details before sending
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="mb-4">
            <h2 className="text-xl font-bold text-text mb-2">Original Message</h2>
            <div className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-4">
              From: {customerData.username} • {customerData.platform} • Just now
            </div>
          </div>

          <div className="bg-surface border-2 border-border rounded-[4px] p-6 min-h-[300px] flex flex-col">
            <p className="text-base leading-relaxed text-text">
              {customerData.message}
            </p>
            <div className="mt-auto pt-4 border-t border-border">
              <span className="text-xs text-text-secondary">Raw DM Text</span>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-border text-xs text-text-secondary space-y-2">
            <div className="flex justify-between">
              <span>Platform</span>
              <span className="text-text font-medium">{customerData.platform}</span>
            </div>
            <div className="flex justify-between">
              <span>Confidence</span>
              <span className="text-text font-medium">98%</span>
            </div>
            <div className="flex justify-between">
              <span>Intent</span>
              <span className="text-text font-medium">{customerData.aiTag}</span>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-text mb-2">AI Interpretation</h2>
            <div className="text-xs font-bold uppercase tracking-wider text-success mb-4">
              ✓ Auto-populated from DM
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <Label htmlFor="product">Product</Label>
              <Input
                id="product"
                type="text"
                name="product"
                value={formData.product}
                onChange={handleInputChange}
                placeholder="Product name"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="quantity">Quantity</Label>
              <Input
                id="quantity"
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                placeholder="0"
                className="mt-2"
              />
            </div>

            <div>
              <Label htmlFor="unitPrice">Unit Price</Label>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm font-bold text-text-secondary">$</span>
                <Input
                  id="unitPrice"
                  type="number"
                  name="unitPrice"
                  value={formData.unitPrice}
                  onChange={handleInputChange}
                  placeholder="0.00"
                  step="0.01"
                />
              </div>
            </div>

            <div className="bg-surface border-2 border-primary rounded-[4px] p-4 mt-6">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-text-secondary uppercase tracking-wider">
                  Total Amount
                </span>
                <span className="stat-value text-primary">
                  ${totalAmount}
                </span>
              </div>
            </div>

            <Button
              onClick={handleApprove}
              disabled={isApproving}
              className="w-full mt-8"
            >
              {isApproving ? 'Generating Invoice...' : 'Approve & Generate Invoice'}
            </Button>
          </div>
        </Card>
      </div>

      <footer className="border-t border-border pt-6 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-text-secondary">
          <div>
            <p className="font-bold text-text mb-1">Customer</p>
            <p>@{customerData.username}</p>
          </div>
          <div>
            <p className="font-bold text-text mb-1">Next Step</p>
            <p>Invoice will be sent to customer</p>
          </div>
          <div>
            <p className="font-bold text-text mb-1">Status</p>
            <p className="text-primary">Ready to generate</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
