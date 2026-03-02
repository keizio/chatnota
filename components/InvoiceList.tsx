'use client';

import React, { useState } from 'react';
import { 
  Search, 
  MoreVertical, 
  Download, 
  Send, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  FileText,
  Eye
} from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNumber: string;
  client: string;
  email: string;
  amount: number;
  status: 'paid' | 'pending' | 'draft' | 'overdue';
  date: string;
  dueDate: string;
}

const invoices: Invoice[] = [
  {
    id: '1',
    invoiceNumber: 'INV-2024-001',
    client: 'Sarah Chen',
    email: 'sarah@startup.io',
    amount: 2500,
    status: 'paid',
    date: '2024-01-15',
    dueDate: '2024-02-15',
  },
  {
    id: '2',
    invoiceNumber: 'INV-2024-002',
    client: 'Marcus Rodriguez',
    email: 'marcus@techcorp.com',
    amount: 4200,
    status: 'pending',
    date: '2024-01-20',
    dueDate: '2024-02-20',
  },
  {
    id: '3',
    invoiceNumber: 'INV-2024-003',
    client: 'Alex Kumar',
    email: 'alex@workflow.io',
    amount: 1800,
    status: 'overdue',
    date: '2024-01-10',
    dueDate: '2024-01-25',
  },
  {
    id: '4',
    invoiceNumber: 'INV-2024-004',
    client: 'Jordan Blake',
    email: 'jordan@enterprise.co',
    amount: 8500,
    status: 'pending',
    date: '2024-01-22',
    dueDate: '2024-02-22',
  },
  {
    id: '5',
    invoiceNumber: 'INV-2024-005',
    client: 'Emily Watson',
    email: 'emily@design.studio',
    amount: 1200,
    status: 'draft',
    date: '2024-01-25',
    dueDate: '2024-02-25',
  },
  {
    id: '6',
    invoiceNumber: 'INV-2024-006',
    client: 'David Kim',
    email: 'david@startup.io',
    amount: 3200,
    status: 'paid',
    date: '2024-01-18',
    dueDate: '2024-02-18',
  },
  {
    id: '7',
    invoiceNumber: 'INV-2024-007',
    client: 'Lisa Park',
    email: 'lisa@agency.com',
    amount: 2100,
    status: 'pending',
    date: '2024-01-23',
    dueDate: '2024-02-23',
  },
  {
    id: '8',
    invoiceNumber: 'INV-2024-008',
    client: 'Tom Wilson',
    email: 'tom@consulting.io',
    amount: 950,
    status: 'overdue',
    date: '2024-01-08',
    dueDate: '2024-01-23',
  },
];

const statusConfig = {
  paid: { label: 'Lunas', color: 'bg-emerald-50 text-emerald-700', icon: CheckCircle },
  pending: { label: 'Tertunda', color: 'bg-amber-50 text-amber-700', icon: Clock },
  draft: { label: 'Draft', color: 'bg-gray-50 text-gray-600', icon: FileText },
  overdue: { label: 'Jatuh Tempo', color: 'bg-rose-50 text-rose-700', icon: AlertCircle },
};

export default function InvoiceList() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedInvoices, setSelectedInvoices] = useState<string[]>([]);

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch = 
      invoice.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      invoice.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalAmount = invoices.reduce((sum, inv) => sum + inv.amount, 0);
  const paidAmount = invoices.filter(i => i.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0);
  const pendingAmount = invoices.filter(i => i.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0);
  const overdueAmount = invoices.filter(i => i.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0);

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
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari invoice..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00FFCC] focus:border-transparent text-sm"
            />
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 bg-gray-50 border border-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#00FFCC]"
            >
              <option value="all">Semua Status</option>
              <option value="paid">Lunas</option>
              <option value="pending">Tertunda</option>
              <option value="draft">Draft</option>
              <option value="overdue">Jatuh Tempo</option>
            </select>

            <button className="flex items-center gap-2 px-4 py-2.5 bg-[#00FFCC] text-[#0f0f0f] font-semibold rounded-lg hover:bg-[#00e6b8] transition-colors">
              <FileText className="w-4 h-4" />
              Invoice Baru
            </button>
          </div>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left p-4">
                  <input
                    type="checkbox"
                    checked={selectedInvoices.length === filteredInvoices.length && filteredInvoices.length > 0}
                    onChange={toggleSelectAll}
                    className="w-4 h-4 rounded border-gray-300"
                  />
                </th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Invoice</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Klien</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Jumlah</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Status</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Tanggal</th>
                <th className="text-left p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Jatuh Tempo</th>
                <th className="text-right p-4 text-xs font-semibold uppercase tracking-wider text-gray-400">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map((invoice) => {
                const StatusIcon = statusConfig[invoice.status].icon;
                return (
                  <tr 
                    key={invoice.id} 
                    className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedInvoices.includes(invoice.id)}
                        onChange={() => toggleSelect(invoice.id)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-sm text-[#0f0f0f]">{invoice.invoiceNumber}</span>
                    </td>
                    <td className="p-4">
                      <div>
                        <p className="font-medium text-sm text-[#0f0f0f]">{invoice.client}</p>
                        <p className="text-xs text-gray-400">{invoice.email}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-sm text-[#0f0f0f]">${invoice.amount.toLocaleString()}</span>
                    </td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold ${statusConfig[invoice.status].color}`}>
                        <StatusIcon className="w-3.5 h-3.5" />
                        {statusConfig[invoice.status].label}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-500">{invoice.date}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-gray-500">{invoice.dueDate}</span>
                    </td>
                    <td className="p-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-gray-400 hover:text-[#0f0f0f] hover:bg-gray-100 rounded-lg transition-colors" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-[#0f0f0f] hover:bg-gray-100 rounded-lg transition-colors" title="Download">
                          <Download className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-[#0f0f0f] hover:bg-gray-100 rounded-lg transition-colors" title="Send">
                          <Send className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-[#0f0f0f] hover:bg-gray-100 rounded-lg transition-colors" title="More">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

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
            <button className="px-3 py-1.5 text-sm text-gray-500 hover:text-[#0f0f0f] disabled:opacity-50" disabled>
              Sebelumnya
            </button>
            <button className="px-3 py-1.5 text-sm bg-[#00FFCC] text-[#0f0f0f] font-medium rounded-lg">
              1
            </button>
            <button className="px-3 py-1.5 text-sm text-gray-500 hover:text-[#0f0f0f]">
              Berikutnya
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
