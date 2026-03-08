'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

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

export default function InvoicePreview() {
  const router = useRouter();
  const [customerData, setCustomerData] = useState<CustomerData | null>(null);
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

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

  if (!customerData || !invoiceData) {
    return (
      <main className="max-w-2xl mx-auto px-4 py-8 relative z-10">
        <Card className="text-center py-12">
          <p className="text-text-secondary">No invoice data found. Please start from Social Inbox.</p>
        </Card>
      </main>
    );
  }

  const invoiceNumber = invoiceData.invoiceNumber || `INV-${Date.now()}`;
  const date = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  
  const subtotal = invoiceData.quantity * invoiceData.unitPrice;
  const taxRate = 0.085;
  const tax = subtotal * taxRate;
  const shippingCost = 12.50;
  const total = subtotal + tax + shippingCost;

  const handleGenerateLink = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      router.push('/user/invoice-detail');
    }, 2000);
  };

  return (
    <main className="max-w-2xl mx-auto px-4 py-8 relative z-10">
      <Card className="overflow-hidden">
        <div className="grid grid-cols-2 gap-6 p-8 border-b">
          <div>
            <div className="w-12 h-12 bg-secondary rounded-[4px] flex items-center justify-center mb-4">
              <span className="text-primary font-bold text-xl">⚡</span>
            </div>
            <h2 className="font-bold text-text text-lg mb-3">Chat Nota</h2>
            <p className="text-xs text-text-secondary leading-relaxed">
              123 Commerce St, Jakarta, Indonesia
            </p>
            <p className="text-xs text-text-secondary mt-2">
              hello@solutip.com
            </p>
          </div>

          <div className="text-right">
            <h1 className="text-3xl font-bold text-text mb-6">INVOICE</h1>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Invoice No.</span>
                <span className="font-bold text-text">{invoiceNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Date</span>
                <span className="font-bold text-text">{date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Due Date</span>
                <span className="font-bold text-text">{dueDate}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 p-8 border-b">
          <div>
            <p className="text-xs text-text-secondary mb-2">Bill To</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-surface border border-border rounded-[4px] flex items-center justify-center">
                <span className="text-xs font-bold">📷</span>
              </div>
              <div>
                <p className="font-bold text-text text-sm">
                  @{customerData.username}
                </p>
                <p className="text-xs text-text-secondary">
                  {customerData.platform}
                </p>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="inline-flex items-center px-4 py-2 bg-primary rounded-[4px]">
              <span className="text-secondary font-bold text-sm">
                PENDING PAYMENT
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 border-b">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="text-left">Description</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Unit Price</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium text-text">
                  {invoiceData.product}
                </TableCell>
                <TableCell className="text-right text-text">
                  {invoiceData.quantity}
                </TableCell>
                <TableCell className="text-right text-text">
                  ${invoiceData.unitPrice.toFixed(2)}
                </TableCell>
                <TableCell className="text-right font-bold text-text">
                  ${subtotal.toFixed(2)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        <div className="p-8 grid grid-cols-2 gap-8">
          <div>
            <p className="text-xs text-text-secondary mb-2">Payment Method</p>
            <p className="text-sm text-text">
              Secure payment link via Stripe. No setup fees or hidden charges.
            </p>
            <p className="text-xs text-text-secondary mt-6 mb-2">Tax Provider</p>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-surface rounded-[4px] flex items-center justify-center">
                <span className="text-xs">🔗</span>
              </div>
              <p className="text-sm font-medium text-text">Stripe Tax</p>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-text-secondary">Subtotal</span>
              <span className="font-bold text-text">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Tax (8.5%)</span>
              <span className="font-bold text-text">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-text-secondary">Shipping</span>
              <span className="font-bold text-text">
                ${shippingCost.toFixed(2)}
              </span>
            </div>

            <div className="mt-4 pt-4 border-t-2 border-primary flex justify-between bg-primary bg-opacity-10 p-4 rounded-[4px]">
              <span className="font-bold text-text">TOTAL</span>
              <span className="text-2xl font-bold text-primary">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        <div className="p-8 bg-surface border-t border-border">
          <Button
            onClick={handleGenerateLink}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating
              ? 'Generating Secure Link...'
              : 'Generate Secure Link & DM User'}
          </Button>
          <p className="text-xs text-text-secondary text-center mt-4">
            A unique payment link will be generated and sent via DM to @
            {customerData.username} on {customerData.platform}
          </p>
        </div>
      </Card>

      <Card className="mt-8 p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-text mb-2">
          Security & Privacy
        </p>
        <p className="text-xs text-text-secondary">
          All invoices are encrypted and stored securely. Payment processing
          handled by Stripe. Invoice links expire after 30 days.
        </p>
      </Card>
    </main>
  );
}
