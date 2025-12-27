'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import { useFinanceStore, useProjectsStore } from '@/store';
import { STATUS_LABELS, InvoiceStatus } from '@/types';
import {
  Search,
  Filter,
  Plus,
  FileText,
  Download,
  Send,
  Eye,
  Edit,
  Trash2,
  MoreVertical,
  CheckCircle,
  Clock,
  AlertTriangle,
  XCircle,
} from 'lucide-react';

export default function InvoicesPage() {
  const { invoices, deleteInvoice, updateInvoice } = useFinanceStore();
  const { projects } = useProjectsStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | 'all'>('all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredInvoices = useMemo(() => {
    return invoices.filter((invoice) => {
      const project = projects.find((p) => p.id === invoice.projectId);
      const matchesSearch =
        invoice.invoiceNumber.toLowerCase().includes(search.toLowerCase()) ||
        project?.name.toLowerCase().includes(search.toLowerCase()) ||
        project?.client.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || invoice.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [invoices, projects, search, statusFilter]);

  const stats = useMemo(() => {
    const total = invoices.reduce((sum, i) => sum + i.total, 0);
    const paid = invoices.filter((i) => i.status === 'paid').reduce((sum, i) => sum + i.total, 0);
    const pending = invoices.filter((i) => ['sent', 'approved'].includes(i.status)).reduce((sum, i) => sum + i.total, 0);
    const overdue = invoices.filter((i) => i.status === 'overdue').reduce((sum, i) => sum + i.total, 0);
    return { total, paid, pending, overdue };
  }, [invoices]);

  const getStatusIcon = (status: InvoiceStatus) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'sent':
      case 'approved':
        return <Clock className="w-4 h-4 text-amber-500" />;
      case 'overdue':
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4 text-gray-400" />;
      default:
        return <FileText className="w-4 h-4 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">إجمالي الفواتير</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{formatCurrency(stats.total)}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">المحصل</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(stats.paid)}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">قيد الانتظار</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{formatCurrency(stats.pending)}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">متأخرة</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{formatCurrency(stats.overdue)}</p>
        </div>
      </div>

      {/* Header Actions */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md w-full">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="بحث عن فاتورة..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            {/* Filter */}
            <div className="relative">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 border rounded-xl transition-colors',
                  showFilters
                    ? 'bg-primary text-white border-primary'
                    : 'border-slate-200 hover:bg-slate-50'
                )}
              >
                <Filter className="w-4 h-4" />
                <span className="text-sm">تصفية</span>
              </button>
              {showFilters && (
                <div className="absolute left-0 top-full mt-2 bg-white rounded-xl shadow-lg border border-slate-200 p-3 z-10 min-w-[200px]">
                  <p className="text-xs text-slate-500 mb-2">حالة الفاتورة</p>
                  <div className="space-y-1">
                    <button
                      onClick={() => setStatusFilter('all')}
                      className={cn(
                        'w-full text-right px-3 py-2 rounded-lg text-sm transition-colors',
                        statusFilter === 'all' ? 'bg-primary text-white' : 'hover:bg-slate-100'
                      )}
                    >
                      الكل
                    </button>
                    {(['draft', 'approved', 'sent', 'paid', 'overdue', 'cancelled'] as InvoiceStatus[]).map(
                      (status) => (
                        <button
                          key={status}
                          onClick={() => setStatusFilter(status)}
                          className={cn(
                            'w-full text-right px-3 py-2 rounded-lg text-sm transition-colors',
                            statusFilter === status ? 'bg-primary text-white' : 'hover:bg-slate-100'
                          )}
                        >
                          {STATUS_LABELS[status]}
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Add Invoice */}
            <button className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl hover:bg-primary/90 transition-colors">
              <Plus className="w-4 h-4" />
              <span className="text-sm hidden sm:inline">فاتورة جديدة</span>
            </button>
          </div>
        </div>
      </div>

      {/* Invoices Table */}
      {filteredInvoices.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-100">
          <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">لا توجد فواتير</h3>
          <p className="text-slate-500 mb-6">
            {search || statusFilter !== 'all'
              ? 'لا توجد فواتير تطابق معايير البحث'
              : 'ابدأ بإنشاء فاتورتك الأولى'}
          </p>
          <button className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors">
            <Plus className="w-5 h-5" />
            <span>إنشاء فاتورة</span>
          </button>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">رقم الفاتورة</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">المشروع</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600 hidden md:table-cell">
                    تاريخ الإصدار
                  </th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600 hidden lg:table-cell">
                    تاريخ الاستحقاق
                  </th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">المبلغ</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">الحالة</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">إجراءات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInvoices.map((invoice) => {
                  const project = projects.find((p) => p.id === invoice.projectId);
                  return (
                    <tr key={invoice.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(invoice.status)}
                          <span className="font-medium text-slate-800">{invoice.invoiceNumber}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="text-sm text-slate-800">{project?.name}</p>
                          <p className="text-xs text-slate-500">{project?.client}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 hidden md:table-cell">
                        {formatDate(invoice.issuedAt)}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-600 hidden lg:table-cell">
                        {formatDate(invoice.dueDate)}
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-medium text-slate-800">{formatCurrency(invoice.total)}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={cn(
                            'inline-block px-2 py-1 rounded-full text-xs font-medium',
                            getStatusColor(invoice.status)
                          )}
                        >
                          {STATUS_LABELS[invoice.status]}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                            <Eye className="w-4 h-4 text-slate-500" />
                          </button>
                          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                            <Download className="w-4 h-4 text-slate-500" />
                          </button>
                          {invoice.status === 'approved' && (
                            <button
                              onClick={() => updateInvoice(invoice.id, { status: 'sent' })}
                              className="p-2 hover:bg-blue-50 rounded-lg transition-colors"
                            >
                              <Send className="w-4 h-4 text-blue-500" />
                            </button>
                          )}
                          <button
                            onClick={() => {
                              if (confirm('هل أنت متأكد من حذف هذه الفاتورة؟')) {
                                deleteInvoice(invoice.id);
                              }
                            }}
                            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
