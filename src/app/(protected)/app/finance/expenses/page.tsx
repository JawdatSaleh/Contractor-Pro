'use client';

import { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Plus,
  Download,
  Receipt,
  DollarSign,
  Calendar,
  Building2,
  Trash2,
  Edit,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  TrendingUp,
  TrendingDown,
  MoreVertical,
} from 'lucide-react';
import { expenses, projects } from '@/data';
import { formatCurrency, formatDate, cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const categoryLabels: Record<string, string> = {
  materials: 'مواد',
  labor: 'عمالة',
  equipment: 'معدات',
  transport: 'نقل',
  utilities: 'خدمات',
  other: 'أخرى',
};

const statusLabels: Record<string, string> = {
  pending: 'معلق',
  approved: 'معتمد',
  rejected: 'مرفوض',
};

export default function ExpensesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredExpenses = useMemo(() => {
    return expenses.filter(expense => {
      const matchesSearch =
        expense.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        expense.vendor?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'all' || expense.status === statusFilter;
      const matchesCategory = categoryFilter === 'all' || expense.category === categoryFilter;
      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [searchQuery, statusFilter, categoryFilter]);

  const stats = useMemo(() => {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const approved = expenses.filter(e => e.status === 'approved').reduce((sum, exp) => sum + exp.amount, 0);
    const pending = expenses.filter(e => e.status === 'pending').reduce((sum, exp) => sum + exp.amount, 0);
    const thisMonth = expenses.filter(e => {
      const expDate = new Date(e.date);
      const now = new Date();
      return expDate.getMonth() === now.getMonth() && expDate.getFullYear() === now.getFullYear();
    }).reduce((sum, exp) => sum + exp.amount, 0);
    return { total, approved, pending, thisMonth };
  }, []);

  const getProjectName = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    return project?.name || 'غير محدد';
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-amber-600" />;
      case 'rejected':
        return <XCircle className="w-4 h-4 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">المصروفات</h1>
          <p className="text-slate-600">إدارة ومتابعة مصروفات المشاريع</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <Download className="w-4 h-4" />
            تصدير
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors">
            <Plus className="w-4 h-4" />
            إضافة مصروف
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">إجمالي المصروفات</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(stats.total)}</p>
            </div>
            <div className="p-3 bg-slate-100 rounded-xl">
              <Receipt className="w-6 h-6 text-slate-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">المعتمد</p>
              <p className="text-2xl font-bold text-green-600 mt-1">{formatCurrency(stats.approved)}</p>
            </div>
            <div className="p-3 bg-green-50 rounded-xl">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">في الانتظار</p>
              <p className="text-2xl font-bold text-amber-600 mt-1">{formatCurrency(stats.pending)}</p>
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
              placeholder="ابحث عن مصروف..."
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
              <option value="pending">معلق</option>
              <option value="approved">معتمد</option>
              <option value="paid">مدفوع</option>
              <option value="rejected">مرفوض</option>
            </select>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="all">جميع الفئات</option>
              <option value="materials">مواد</option>
              <option value="labor">عمالة</option>
              <option value="equipment">معدات</option>
              <option value="transport">نقل</option>
              <option value="utilities">خدمات</option>
              <option value="other">أخرى</option>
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
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">الوصف</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">المشروع</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">الفئة</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">التاريخ</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">المبلغ</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">الحالة</th>
                <th className="text-right py-4 px-4 text-sm font-medium text-slate-600">إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filteredExpenses.map((expense) => (
                <tr key={expense.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-4">
                    <div>
                      <p className="font-medium text-slate-900">{expense.description}</p>
                      {expense.vendor && <p className="text-sm text-slate-500">{expense.vendor}</p>}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-sm text-slate-600">{getProjectName(expense.projectId)}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700">
                      {categoryLabels[expense.category]}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-600">{formatDate(expense.date)}</td>
                  <td className="py-4 px-4">
                    <span className="font-semibold text-slate-900">{formatCurrency(expense.amount)}</span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(expense.status)}
                      <Badge variant={
                        expense.status === 'approved' ? 'success' :
                        expense.status === 'pending' ? 'warning' : 'danger'
                      }>
                        {statusLabels[expense.status]}
                      </Badge>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="عرض">
                        <Eye className="w-4 h-4 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" title="تعديل">
                        <Edit className="w-4 h-4 text-slate-600" />
                      </button>
                      <button className="p-2 hover:bg-red-50 rounded-lg transition-colors" title="حذف">
                        <Trash2 className="w-4 h-4 text-red-600" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredExpenses.length === 0 && (
          <div className="text-center py-12">
            <Receipt className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-700 mb-2">لا توجد مصروفات</h3>
            <p className="text-slate-500">لم يتم العثور على مصروفات تطابق معايير البحث</p>
          </div>
        )}
      </div>
    </div>
  );
}
