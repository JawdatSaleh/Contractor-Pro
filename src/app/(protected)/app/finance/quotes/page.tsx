'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Download,
  FileText,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  Send,
  Eye,
  Edit,
  Trash2,
  Copy,
  ArrowRight,
  Building2,
  DollarSign,
} from 'lucide-react';
import { projects } from '@/data';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

// Mock quotes data
const quotes = [
  {
    id: 'q-1',
    quoteNumber: 'QT-2024-001',
    projectId: 'proj-1',
    clientName: 'شركة البناء الحديث',
    title: 'عرض سعر - أعمال الهيكل الإنشائي',
    totalAmount: 2500000,
    validUntil: '2024-12-30',
    createdAt: '2024-11-15',
    status: 'sent' as const,
    items: 12,
  },
  {
    id: 'q-2',
    quoteNumber: 'QT-2024-002',
    projectId: 'proj-2',
    clientName: 'مؤسسة النخبة للتطوير',
    title: 'عرض سعر - أعمال التشطيبات',
    totalAmount: 850000,
    validUntil: '2024-12-25',
    createdAt: '2024-11-20',
    status: 'approved' as const,
    items: 8,
  },
  {
    id: 'q-3',
    quoteNumber: 'QT-2024-003',
    projectId: 'proj-3',
    clientName: 'شركة الواحة العقارية',
    title: 'عرض سعر - أعمال الكهرباء',
    totalAmount: 450000,
    validUntil: '2024-12-20',
    createdAt: '2024-11-22',
    status: 'draft' as const,
    items: 15,
  },
  {
    id: 'q-4',
    quoteNumber: 'QT-2024-004',
    projectId: 'proj-4',
    clientName: 'مجموعة الفيصل',
    title: 'عرض سعر - أعمال السباكة والصرف',
    totalAmount: 320000,
    validUntil: '2024-11-15',
    createdAt: '2024-10-25',
    status: 'expired' as const,
    items: 10,
  },
  {
    id: 'q-5',
    quoteNumber: 'QT-2024-005',
    projectId: 'proj-5',
    clientName: 'شركة المستقبل للمقاولات',
    title: 'عرض سعر - أعمال التكييف',
    totalAmount: 680000,
    validUntil: '2024-12-28',
    createdAt: '2024-11-25',
    status: 'rejected' as const,
    items: 6,
  },
  {
    id: 'q-6',
    quoteNumber: 'QT-2024-006',
    projectId: 'proj-1',
    clientName: 'شركة البناء الحديث',
    title: 'عرض سعر - أعمال اللاندسكيب',
    totalAmount: 180000,
    validUntil: '2025-01-15',
    createdAt: '2024-11-28',
    status: 'sent' as const,
    items: 9,
  },
];

const statusLabels: Record<string, string> = {
  draft: 'مسودة',
  sent: 'مُرسل',
  approved: 'موافق عليه',
  rejected: 'مرفوض',
  expired: 'منتهي الصلاحية',
  converted: 'تم تحويله',
};

export default function QuotesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredQuotes = useMemo(() => {
    return quotes.filter(quote => {
      const matchesSearch =
        quote.quoteNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        quote.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        quote.clientName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || quote.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = quotes.length;
    const totalValue = quotes.reduce((sum, q) => sum + q.totalAmount, 0);
    const approved = quotes.filter(q => q.status === 'approved').length;
    const pending = quotes.filter(q => q.status === 'sent').length;
    const approvalRate = total > 0 ? Math.round((approved / total) * 100) : 0;
    return { total, totalValue, approved, pending, approvalRate };
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'sent':
        return <Send className="w-4 h-4 text-blue-600" />;
      case 'draft':
        return <FileText className="w-4 h-4 text-slate-400" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      case 'expired':
        return <Clock className="w-4 h-4 text-amber-600" />;
      default:
        return null;
    }
  };

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'approved':
        return 'success';
      case 'sent':
        return 'primary';
      case 'draft':
        return 'default';
      case 'rejected':
        return 'danger';
      case 'expired':
        return 'warning';
      default:
        return 'default';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">عروض الأسعار</h1>
          <p className="text-slate-600">إنشاء وإدارة عروض الأسعار للعملاء</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            تصدير
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            عرض سعر جديد
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">إجمالي العروض</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p>
            </div>
            <div className="p-3 bg-slate-100 rounded-xl">
              <FileText className="w-6 h-6 text-slate-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">القيمة الإجمالية</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{formatCurrency(stats.totalValue)}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">موافق عليها</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{stats.approved}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-xl">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">نسبة القبول</p>
              <p className="text-2xl font-bold text-purple-600 mt-1">{stats.approvalRate}%</p>
            </div>
            <div className="p-3 bg-purple-50 rounded-xl">
              <ArrowRight className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن عرض سعر..."
              className="w-full pr-10 pl-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            <option value="all">جميع الحالات</option>
            <option value="draft">مسودة</option>
            <option value="sent">مُرسل</option>
            <option value="approved">موافق عليه</option>
            <option value="rejected">مرفوض</option>
            <option value="expired">منتهي الصلاحية</option>
          </select>
        </div>
      </div>

      {/* Quotes Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredQuotes.map((quote) => (
          <div key={quote.id} className="bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="p-4 border-b border-slate-100">
              <div className="flex items-start justify-between mb-3">
                <span className="text-sm font-mono text-blue-600">{quote.quoteNumber}</span>
                <Badge variant={getStatusVariant(quote.status) as any}>
                  {statusLabels[quote.status]}
                </Badge>
              </div>
              <h3 className="font-semibold text-slate-900 mb-2 line-clamp-2">{quote.title}</h3>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Building2 className="w-4 h-4" />
                <span className="truncate">{quote.clientName}</span>
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-xs text-slate-500">القيمة</p>
                  <p className="text-lg font-bold text-slate-900">{formatCurrency(quote.totalAmount)}</p>
                </div>
                <div className="text-left">
                  <p className="text-xs text-slate-500">البنود</p>
                  <p className="text-lg font-bold text-slate-900">{quote.items}</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  صالح حتى: {formatDate(quote.validUntil)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                  <Eye className="w-4 h-4" />
                  عرض
                </button>
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="تعديل">
                  <Edit className="w-4 h-4 text-slate-600" />
                </button>
                <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="نسخ">
                  <Copy className="w-4 h-4 text-slate-600" />
                </button>
                {quote.status === 'draft' && (
                  <button className="p-2 hover:bg-blue-50 rounded-lg transition-colors" title="إرسال">
                    <Send className="w-4 h-4 text-blue-600" />
                  </button>
                )}
                {quote.status === 'approved' && (
                  <button className="p-2 hover:bg-green-50 rounded-lg transition-colors" title="تحويل لفاتورة">
                    <ArrowRight className="w-4 h-4 text-green-600" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredQuotes.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-100">
          <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-700 mb-2">لا توجد عروض أسعار</h3>
          <p className="text-slate-500 mb-4">لم يتم العثور على عروض أسعار تطابق معايير البحث</p>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            إنشاء عرض سعر جديد
          </button>
        </div>
      )}
    </div>
  );
}
