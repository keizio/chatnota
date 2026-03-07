'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  MoreVertical, 
  Download, 
  Send, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  FileText,
  Eye
} from 'lucide-react';
import { api } from '@/lib/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';

interface Invoice {
  id: string;
  invoiceNumber?: string;
  clientName: string;
  clientEmail: string;
  total: number;
  status: 'paid' | 'pending' | 'draft' | 'overdue' | 'cancelled';
  createdAt: string;
  dueDate: string;
}

const statusConfig = {
  paid: { label: 'Lunas', color: 'bg-emerald-50 text-emerald-700', icon: CheckCircle },
  pending: { label: 'Tertunda', color: 'bg-amber-50 text-amber-700', icon: Clock },
  draft: { label: 'Draft', color: 'bg-gray-50 text-gray-600', icon: FileText },
  overdue: { label: 'Jatuh Tempo', color: 'bg-rose-50 text-rose-700', icon: AlertCircle },
  cancelled: { label: 'Dibatalkan', color: 'bg-gray-50 text-gray-400', icon: FileText },
};

export default function InvoiceList() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  useEffect(() => {
    const fetchInvoices = async () => {
      try {
        const data = await api.invoices.getAll();
        setInvoices(data);
      } catch (error) {
        console.error('Failed to fetch invoices:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchInvoices();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch = 
      invoice.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (invoice.invoiceNumber || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.clientEmail.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalAmount = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const paidAmount = invoices.filter(i => i.status === 'paid').reduce((sum, inv) => sum + inv.total, 0);
  const pendingAmount = invoices.filter(i => i.status === 'pending').reduce((sum, inv) => sum + inv.total, 0);
  const overdueAmount = invoices.filter(i => i.status === 'overdue').reduce((sum, inv) => sum + inv.total, 0);

  const toggleSelectAll = () => {
    if (selectedInvoices.length === filteredInvoices.length) {
      setSelectedInvoices([]);
    } else {
      setSelectedInvoices(filteredInvoices.map(inv => inv.id));
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedInvoices(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSendInvoice = async (id: string) => {
    try {
      await api.invoices.send(id);
    } catch (error) {
      console.error('Failed to send invoice:', error);
    }
  };

  if (isLoading) {
    return (
      <main className="p-8 relative z-10">
        <div className="flex items-center justify-center h-[calc(100vh-150px)]">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#00E6B8]"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="p-8 relative z-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#0f0f0f] mb-2">Invoice</h1>
        <p className="text-sm text-gray-500">
          Kelola dan lacak semua invoice Anda
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Total Ditagihkan</p>
          <p className="text-2xl font-bold text-[#0f0f0f]">${totalAmount.toLocaleString()}</p>
          <p className="text-xs text-gray-400 mt-1">{invoices.length} invoice</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Lunas</p>
          <p className="text-2xl font-bold text-emerald-600">${paidAmount.toLocaleString()}</p>
          <p className="text-xs text-gray-400 mt-1">{invoices.filter(i => i.status === 'paid').length} invoice</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Tertunda</p>
          <p className="text-2xl font-bold text-amber-600">${pendingAmount.toLocaleString()}</p>
          <p className="text-xs text-gray-400 mt-1">{invoices.filter(i => i.status === 'pending').length} invoice</p>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Jatuh Tempo</p>
          <p className="text-2xl font-bold text-rose-600">${overdueAmount.toLocaleString()}</p>
          <p className="text-xs text-gray-400 mt-1">{invoices.filter(i => i.status === 'overdue').length} invoice</p>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm mb-6">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Input
              type="text"
              placeholder="Cari invoice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 bg-gray-50 border-gray-100"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[180px] bg-gray-50 border-gray-100">
                <SelectValue placeholder="Semua Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Semua Status</SelectItem>
                <SelectItem value="paid">Lunas</SelectItem>
                <SelectItem value="pending">Tertunda</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="overdue">Jatuh Tempo</SelectItem>
              </SelectContent>
            </Select>

            <Button className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00e6b8]">
              <FileText className="w-4 h-4" />
              Invoice Baru
            </Button>
          </div>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-gray-100 hover:bg-transparent">
              <TableHead className="p-4">
                <Checkbox
                  checked={selectedInvoices.length === filteredInvoices.length && filteredInvoices.length > 0}
                  onCheckedChange={toggleSelectAll}
                />
              </TableHead>
              <TableHead className="p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Invoice</TableHead>
              <TableHead className="p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Klien</TableHead>
              <TableHead className="p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Jumlah</TableHead>
              <TableHead className="p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Status</TableHead>
              <TableHead className="p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Tanggal</TableHead>
              <TableHead className="p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Jatuh Tempo</TableHead>
              <TableHead className="p-4 text-right text-xs font-semibold uppercase tracking-wider text-gray-400">Aksi</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvoices.map((invoice) => {
                const StatusIcon = statusConfig[invoice.status].icon;
                return (
                  <TableRow 
                    key={invoice.id} 
                    className="border-b border-gray-50 hover:bg-gray-50"
                  >
                    <TableCell className="p-4">
                      <Checkbox
                        checked={selectedInvoices.includes(invoice.id)}
                        onCheckedChange={() => toggleSelect(invoice.id)}
                      />
                    </TableCell>
                    <TableCell className="p-4">
                      <span className="font-semibold text-sm text-[#0f0f0f]">{invoice.invoiceNumber}</span>
                    </TableCell>
                    <TableCell className="p-4">
                      <div>
                        <p className="font-medium text-sm text-[#0f0f0f]">{invoice.clientName}</p>
                        <p className="text-xs text-gray-400">{invoice.clientEmail}</p>
                      </div>
                    </TableCell>
                    <TableCell className="p-4">
                      <span className="font-semibold text-sm text-[#0f0f0f]">{formatCurrency(invoice.total)}</span>
                    </TableCell>
                    <TableCell className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold ${statusConfig[invoice.status].color}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {statusConfig[invoice.status].label}
                      </span>
                    </TableCell>
                    <TableCell className="p-4">
                      <span className="text-sm text-gray-500">{new Date(invoice.createdAt).toLocaleDateString('id-ID')}</span>
                    </TableCell>
                    <TableCell className="p-4">
                      <span className="text-sm text-gray-500">{invoice.dueDate}</span>
                    </TableCell>
                    <TableCell className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon-sm" title="View">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title="Download">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title="Send">
                          <Send className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon-sm" title="More">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>

          {filteredInvoices.length === 0 && (
            <div className="p-12 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Tidak ada invoice ditemukan</p>
            </div>
          )}

        {/* Pagination */}
        <div className="p-4 border-t border-gray-100 flex items-center justify-between">
          <p className="text-sm text-gray-500">
            Menampilkan {filteredInvoices.length} dari {invoices.length} invoice
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" disabled>
              Sebelumnya
            </Button>
            <Button variant="default" size="sm" className="bg-[#00E6B8] text-[#0f0f0f] hover:bg-[#00e6b8]">
              1
            </Button>
            <Button variant="ghost" size="sm">
              Berikutnya
            </Button>
          </div>
        </div>
      </div>
    </main>
  );
}
