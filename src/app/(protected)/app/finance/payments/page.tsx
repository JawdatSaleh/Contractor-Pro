'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Download,
  CreditCard,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Edit,
  Trash2,
  Building2,
  Wallet,
  TrendingUp,
} from 'lucide-react';
import { invoices, projects } from '@/data';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

// Mock payments data based on paid invoices
const payments = invoices
  .filter(inv => inv.status === 'paid')
  .map((inv, idx) => ({
    id: `pay-${idx + 1}`,
    invoiceId: inv.id,
    invoiceNumber: inv.invoiceNumber,
    projectId: inv.projectId,
    amount: inv.total,
    paymentDate: new Date(new Date(inv.dueDate).getTime() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    paymentMethod: ['bank_transfer', 'check', 'cash', 'credit_card'][Math.floor(Math.random() * 4)],
    reference: `REF-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    status: 'completed' as const,
  }));

// Add some pending payments
const pendingPayments = invoices
  .filter(inv => inv.status === 'sent' || inv.status === 'approved')
  .slice(0, 5)
  .map((inv, idx) => ({
    id: `pay-pending-${idx + 1}`,
    invoiceId: inv.id,
    invoiceNumber: inv.invoiceNumber,
    projectId: inv.projectId,
    amount: inv.total,
    paymentDate: '',
    paymentMethod: '',
    reference: '',
    status: 'pending' as const,
  }));

const allPayments = [...payments, ...pendingPayments];

const methodLabels: Record<string, string> = {
  bank_transfer: 'تحويل بنكي',
  check: 'شيك',
  cash: 'نقداً',
  credit_card: 'بطاقة ائتمان',
};

export default function PaymentsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');

  const filteredPayments = useMemo(() => {
    return allPayments.filter(payment => {
      const project = projects.find(p => p.id === payment.projectId);
      const matchesSearch =
        payment.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.reference?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project?.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || payment.status === statusFilter;
      const matchesMethod = methodFilter === 'all' || payment.paymentMethod === methodFilter;
      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [searchQuery, statusFilter, methodFilter]);

  const stats = useMemo(() => {
    const totalReceived = payments.reduce((sum, p) => sum + p.amount, 0);
    const totalPending = pendingPayments.reduce((sum, p) => sum + p.amount, 0);
    const thisMonth = payments.filter(p => {
      const payDate = new Date(p.paymentDate);
      const now = new Date();
      return payDate.getMonth() === now.getMonth() && payDate.getFullYear() === now.getFullYear();
    }).reduce((sum, p) => sum + p.amount, 0);
    return { totalReceived, totalPending, thisMonth, count: payments.length };
  }, []);

  const getProjectName = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    return project?.name || 'غير محدد';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">المدفوعات</h1>
          <p className="text-slate-600">متابعة المدفوعات الواردة والمستحقة</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            تصدير
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            تسجيل دفعة
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">إجمالي المحصّل</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(stats.totalReceived)}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-xl">
              <ArrowDownRight className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">في الانتظار</p>
              <p className="text-2xl font-bold text-amber-600 mt-1">{formatCurrency(stats.totalPending)}</p>
            </div>
            <div className="p-3 bg-amber-50 rounded-xl">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">هذا الشهر</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{formatCurrency(stats.thisMonth)}</p>
            </div>
            <div className="p-3 bg-blue-50 rounded-xl">
              <Calendar className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">عدد العمليات</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stats.count}</p>
            </div>
            <div className="p-3 bg-slate-100 rounded-xl">
              <CreditCard className="w-6 h-6 text-slate-600" />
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
              placeholder="ابحث برقم الفاتورة أو المرجع..."
              className="w-full pr-10 pl-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">جميع الحالات</option>
              <option value="completed">مكتملة</option>
              <option value="pending">معلقة</option>
            </select>
            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">جميع الطرق</option>
              <option value="bank_transfer">تحويل بنكي</option>
              <option value="check">شيك</option>
              <option value="cash">نقداً</option>
              <option value="credit_card">بطاقة ائتمان</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">الفاتورة</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">المشروع</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">المبلغ</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">تاريخ الدفع</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">طريقة الدفع</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">المرجع</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">الحالة</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-4">
                    <span className="font-medium text-blue-600">{payment.invoiceNumber}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-slate-600">{payment.projectId ? getProjectName(payment.projectId) : '-'}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="font-semibold text-slate-900">{formatCurrency(payment.amount)}</span>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">
                    {payment.paymentDate ? formatDate(payment.paymentDate) : '-'}
                  </td>
                  <td className="py-4 px-4">
                    {payment.paymentMethod ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                        {methodLabels[payment.paymentMethod]}
                      </span>
                    ) : '-'}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-500 font-mono">
                    {payment.reference || '-'}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {payment.status === 'completed' ? (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      ) : (
                        <Clock className="w-4 h-4 text-amber-600" />
                      )}
                      <Badge variant={payment.status === 'completed' ? 'success' : 'warning'}>
                        {payment.status === 'completed' ? 'مكتملة' : 'معلقة'}
                      </Badge>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="عرض">
                        <Eye className="w-4 h-4 text-slate-600" />
                      </button>
                      {payment.status === 'pending' && (
                        <button className="p-2 hover:bg-green-50 rounded-lg transition-colors" title="تسجيل دفعة">
                          <CreditCard className="w-4 h-4 text-green-600" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredPayments.length === 0 && (
          <div className="text-center py-12">
            <Wallet className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-700 mb-2">لا توجد مدفوعات</h3>
            <p className="text-slate-500">لم يتم العثور على مدفوعات تطابق معايير البحث</p>
          </div>
        )}
      </div>
    </div>
  );
}
