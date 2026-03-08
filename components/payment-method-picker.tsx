'use client';

import React, { useState } from 'react';
import { Check, ChevronDown, CreditCard, Building2, Wallet, QrCode, Store, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';

export type PaymentProvider = 'XENDIT' | 'MIDTRANS';

export type XenditPaymentMethod = 
  | 'BCA' | 'BRI' | 'BNI' | 'MANDIRI' | 'PERMATA' | 'CIMB' | 'DANAMON' | 'BSI'
  | 'OVO' | 'DANA' | 'LINKAJA' | 'SHOPEEPAY' | 'GRABPAY' | 'PAYMAYA'
  | 'CARD' | 'QRIS';

export type MidtransPaymentMethod = 
  | 'bank_transfer' | 'gopay' | 'shopeepay' | 'qris' | 'dana' | 'credit_card'
  | 'indomaret' | 'alfamart' | 'akulaku' | 'kredivo';

export type MidtransBankCode = 
  | 'bca' | 'bni' | 'bri' | 'mandiri' | 'permata' | 'cimb' | 'danamon' | 'bsi';

export interface PaymentMethodOption {
  id: string;
  name: string;
  icon: React.ReactNode;
}

export interface PaymentCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  methods: PaymentMethodOption[];
}

export const XENDIT_BANK_TRANSFER: PaymentMethodOption[] = [
  { id: 'BCA', name: 'BCA', icon: <Building2 className="w-5 h-5" /> },
  { id: 'BRI', name: 'BRI', icon: <Building2 className="w-5 h-5" /> },
  { id: 'BNI', name: 'BNI', icon: <Building2 className="w-5 h-5" /> },
  { id: 'MANDIRI', name: 'Mandiri', icon: <Building2 className="w-5 h-5" /> },
  { id: 'PERMATA', name: 'Permata', icon: <Building2 className="w-5 h-5" /> },
  { id: 'CIMB', name: 'CIMB Niaga', icon: <Building2 className="w-5 h-5" /> },
  { id: 'DANAMON', name: 'Danamon', icon: <Building2 className="w-5 h-5" /> },
  { id: 'BSI', name: 'BSI', icon: <Building2 className="w-5 h-5" /> },
];

export const XENDIT_E_WALLET: PaymentMethodOption[] = [
  { id: 'OVO', name: 'OVO', icon: <Wallet className="w-5 h-5" /> },
  { id: 'DANA', name: 'DANA', icon: <Wallet className="w-5 h-5" /> },
  { id: 'LINKAJA', name: 'LinkAja', icon: <Wallet className="w-5 h-5" /> },
  { id: 'SHOPEEPAY', name: 'ShopeePay', icon: <Wallet className="w-5 h-5" /> },
  { id: 'GRABPAY', name: 'GrabPay', icon: <Wallet className="w-5 h-5" /> },
  { id: 'PAYMAYA', name: 'PayMaya', icon: <Wallet className="w-5 h-5" /> },
];

export const MIDTRANS_BANK_TRANSFER: PaymentMethodOption[] = [
  { id: 'bca', name: 'BCA', icon: <Building2 className="w-5 h-5" /> },
  { id: 'bni', name: 'BNI', icon: <Building2 className="w-5 h-5" /> },
  { id: 'bri', name: 'BRI', icon: <Building2 className="w-5 h-5" /> },
  { id: 'mandiri', name: 'Mandiri', icon: <Building2 className="w-5 h-5" /> },
  { id: 'permata', name: 'Permata', icon: <Building2 className="w-5 h-5" /> },
  { id: 'cimb', name: 'CIMB Niaga', icon: <Building2 className="w-5 h-5" /> },
  { id: 'danamon', name: 'Danamon', icon: <Building2 className="w-5 h-5" /> },
  { id: 'bsi', name: 'BSI', icon: <Building2 className="w-5 h-5" /> },
];

export const MIDTRANS_E_WALLET: PaymentMethodOption[] = [
  { id: 'gopay', name: 'GoPay', icon: <Wallet className="w-5 h-5" /> },
  { id: 'shopeepay', name: 'ShopeePay', icon: <Wallet className="w-5 h-5" /> },
  { id: 'qris', name: 'QRIS', icon: <QrCode className="w-5 h-5" /> },
  { id: 'dana', name: 'DANA', icon: <Wallet className="w-5 h-5" /> },
];

export const MIDTRANS_OTC: PaymentMethodOption[] = [
  { id: 'indomaret', name: 'Indomaret', icon: <Store className="w-5 h-5" /> },
  { id: 'alfamart', name: 'Alfamart', icon: <Store className="w-5 h-5" /> },
];

export const MIDTRANS_CARDLESS: PaymentMethodOption[] = [
  { id: 'akulaku', name: 'Akulaku', icon: <CreditCard className="w-5 h-5" /> },
  { id: 'kredivo', name: 'Kredivo', icon: <CreditCard className="w-5 h-5" /> },
];

export interface PaymentMethodPickerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (provider: PaymentProvider, method: string, bankCode?: string) => Promise<void>;
  isLoading?: boolean;
  selectedPlanName?: string;
  selectedPlanPrice?: string;
}

export function PaymentMethodPicker({
  open,
  onOpenChange,
  onConfirm,
  isLoading = false,
  selectedPlanName,
  selectedPlanPrice,
}: PaymentMethodPickerProps) {
  const [provider, setProvider] = useState<PaymentProvider>('XENDIT');
  const [selectedCategory, setSelectedCategory] = useState<string>('bank_transfer');
  const [selectedMethod, setSelectedMethod] = useState<string>('');
  const [selectedBankCode, setSelectedBankCode] = useState<string>('');

  const getCategories = (): PaymentCategory[] => {
    if (provider === 'XENDIT') {
      return [
        {
          id: 'bank_transfer',
          name: 'Transfer Bank',
          icon: <Building2 className="w-5 h-5" />,
          methods: XENDIT_BANK_TRANSFER,
        },
        {
          id: 'e_wallet',
          name: 'E-Wallet',
          icon: <Wallet className="w-5 h-5" />,
          methods: XENDIT_E_WALLET,
        },
        {
          id: 'card',
          name: 'Kartu Kredit',
          icon: <CreditCard className="w-5 h-5" />,
          methods: [{ id: 'CARD', name: 'Kartu Kredit', icon: <CreditCard className="w-5 h-5" /> }],
        },
        {
          id: 'qris',
          name: 'QRIS',
          icon: <QrCode className="w-5 h-5" />,
          methods: [{ id: 'QRIS', name: 'QRIS', icon: <QrCode className="w-5 h-5" /> }],
        },
      ];
    }

    return [
      {
        id: 'bank_transfer',
        name: 'Transfer Bank',
        icon: <Building2 className="w-5 h-5" />,
        methods: MIDTRANS_BANK_TRANSFER,
      },
      {
        id: 'e_wallet',
        name: 'E-Wallet / QR',
        icon: <Wallet className="w-5 h-5" />,
        methods: MIDTRANS_E_WALLET,
      },
      {
        id: 'credit_card',
        name: 'Kartu Kredit',
        icon: <CreditCard className="w-5 h-5" />,
        methods: [{ id: 'credit_card', name: 'Kartu Kredit', icon: <CreditCard className="w-5 h-5" /> }],
      },
      {
        id: 'otc',
        name: 'Toko Offline',
        icon: <Store className="w-5 h-5" />,
        methods: MIDTRANS_OTC,
      },
      {
        id: 'cardless',
        name: 'Cicilan (Cardless)',
        icon: <CreditCard className="w-5 h-5" />,
        methods: MIDTRANS_CARDLESS,
      },
    ];
  };

  const categories = getCategories();
  const currentCategory = categories.find(c => c.id === selectedCategory);
  const currentMethods = currentCategory?.methods || [];

  const handleProviderChange = (newProvider: PaymentProvider) => {
    setProvider(newProvider);
    setSelectedCategory('bank_transfer');
    setSelectedMethod('');
    setSelectedBankCode('');
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setSelectedMethod('');
    setSelectedBankCode('');
  };

  const handleMethodSelect = (methodId: string) => {
    setSelectedMethod(methodId);
    if (provider === 'MIDTRANS' && selectedCategory === 'bank_transfer') {
      setSelectedBankCode(methodId);
    }
  };

  const handleConfirm = async () => {
    let method = selectedMethod;
    let bankCode: string | undefined;

    if (provider === 'MIDTRANS' && selectedCategory === 'bank_transfer') {
      bankCode = selectedBankCode;
      method = 'bank_transfer';
    }

    await onConfirm(provider, method, bankCode);
  };

  const canConfirm = selectedMethod !== '' || (provider === 'MIDTRANS' && selectedCategory === 'bank_transfer' && selectedBankCode !== '');

  const handleClose = () => {
    setProvider('XENDIT');
    setSelectedCategory('bank_transfer');
    setSelectedMethod('');
    setSelectedBankCode('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle>Pilih Metode Pembayaran</DialogTitle>
          <DialogDescription>
            {selectedPlanName && selectedPlanPrice && (
              <span className="text-[#00E6B8]">
                {selectedPlanName} - {selectedPlanPrice}
              </span>
            )}
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-y-auto space-y-6 py-4">
          {/* Provider Selection */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">Penyedia Pembayaran</label>
            <div className="grid grid-cols-2 gap-3">
              {(['XENDIT', 'MIDTRANS'] as PaymentProvider[]).map((p) => (
                <button
                  key={p}
                  onClick={() => handleProviderChange(p)}
                  className={cn(
                    "flex items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all",
                    provider === p
                      ? "border-[#00E6B8] bg-[#00E6B8]/10 text-[#0f0f0f]"
                      : "border-gray-200 hover:border-gray-300 text-gray-600"
                  )}
                >
                  {p === 'XENDIT' ? (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15.15 2.71 1.32 2.73 1.34.08.01.15-.05.17-.14.06-.27-.18-.54-.44-.62-.12-.04-.12-.12-.01-.19.11-.07.37-.26.62-.41.02-.14.12-.54-.35-.94zm-5.14.92c-.1.15-.33.38-.55.48-.06.03-.14.04-.2.03-.22-.03-.45-.16-.64-.32-.63-.53-1.12-1.49-1.09-2.51.06-1.83 1.51-2.83 2.59-2.83.32 0 .59.07.8.16.61.26 1.01.84 1.13 1.6.04.14.13.28.16.43.02.08-.02.14-.08.19z"/>
                    </svg>
                  )}
                  <span className="font-medium">{p}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Category Selection */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">Kategori Pembayaran</label>
            <div className="grid grid-cols-3 gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category.id)}
                  className={cn(
                    "flex flex-col items-center gap-1 p-3 rounded-lg border transition-all",
                    selectedCategory === category.id
                      ? "border-[#00E6B8] bg-[#00E6B8]/10 text-[#0f0f0f]"
                      : "border-gray-200 hover:border-gray-300 text-gray-600"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-full",
                    selectedCategory === category.id ? "bg-[#00E6B8]/20" : "bg-gray-100"
                  )}>
                    {category.icon}
                  </div>
                  <span className="text-xs font-medium">{category.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Method Selection */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-3 block">
              Pilih {currentCategory?.name || 'Metode'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {currentMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => handleMethodSelect(method.id)}
                  className={cn(
                    "flex items-center gap-3 p-3 rounded-lg border transition-all",
                    (selectedMethod === method.id || 
                      (provider === 'MIDTRANS' && selectedCategory === 'bank_transfer' && selectedBankCode === method.id))
                      ? "border-[#00E6B8] bg-[#00E6B8]/10 text-[#0f0f0f]"
                      : "border-gray-200 hover:border-gray-300 text-gray-600"
                  )}
                >
                  <div className={cn(
                    "p-1.5 rounded",
                    (selectedMethod === method.id ||
              (provider === 'MIDTRANS' && selectedCategory === 'bank_transfer' && selectedBankCode === method.id)) ? "bg-[#00E6B8]/20" : "bg-gray-100"
                  )}>
                    {method.icon}
                  </div>
                  <span className="text-sm font-medium">{method.name}</span>
                  {(selectedMethod === method.id ||
                    (provider === 'MIDTRANS' && selectedCategory === 'bank_transfer' && selectedBankCode === method.id)) && (
                    <Check className="w-4 h-4 ml-auto text-[#00E6B8]" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter className="sm:justify-between gap-2">
          <Button variant="outline" onClick={handleClose} disabled={isLoading}>
            Batal
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!canConfirm || isLoading}
            className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00d4a5]"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Memproses...
              </>
            ) : (
              'Lanjutkan Pembayaran'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
