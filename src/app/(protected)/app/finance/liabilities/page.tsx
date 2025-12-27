'use client';

import { useState, useMemo } from 'react';
import { useFinanceStore } from '@/store';
import { formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import { 
  AlertTriangle, Search, Filter, Plus, ChevronDown, 
  Calendar, Building2, FileText, Clock, CheckCircle,
  XCircle, AlertCircle, TrendingUp, TrendingDown,
  MoreVertical, Edit, Trash2, Eye, DollarSign
} from 'lucide-react';

type LiabilityStatus = 'active' | 'paid' | 'overdue' | 'disputed';

export default function LiabilitiesPage() {
  const { liabilities } = useFinanceStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<LiabilityStatus | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  // Calculate statistics
  const stats = useMemo(() => {
    const total = liabilities.reduce((sum, l) => sum + l.amount, 0);
    const paid = liabilities.filter(l => l.status === 'paid').reduce((sum, l) => sum + l.amount, 0);
    const active = liabilities.filter(l => l.status === 'active').reduce((sum, l) => sum + l.amount, 0);
    const overdue = liabilities.filter(l => l.status === 'overdue').reduce((sum, l) => sum + l.amount, 0);
    
    return { total, paid, active, overdue };
  }, [liabilities]);

  // Filter liabilities
  const filteredLiabilities = useMemo(() => {
    return liabilities.filter(liability => {
      const matchesSearch = 
        liability.creditor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (liability.notes?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
      const matchesStatus = statusFilter === 'all' || liability.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [liabilities, searchQuery, statusFilter]);

  const getStatusBadge = (status: LiabilityStatus) => {
    const badges: Record<LiabilityStatus, { label: string; color: string; icon: any }> = {
      active: { label: 'نشط', color: 'bg-blue-100 text-blue-700', icon: Clock },
      paid: { label: 'مسدد', color: 'bg-green-100 text-green-700', icon: CheckCircle },
      overdue: { label: 'متأخر', color: 'bg-red-100 text-red-700', icon: AlertCircle },
      disputed: { label: 'متنازع عليه', color: 'bg-amber-100 text-amber-700', icon: AlertTriangle },
    };
    return badges[status] || badges.active;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">الالتزامات المالية</h1>
          <p className="text-gray-500 mt-1">إدارة ومتابعة الالتزامات والمستحقات المالية</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-5 h-5" />
          إضافة التزام جديد
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">إجمالي الالتزامات</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(stats.total)}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">الالتزامات النشطة</p>
              <p className="text-2xl font-bold text-amber-600">{formatCurrency(stats.active)}</p>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">المتأخرة</p>
              <p className="text-2xl font-bold text-red-600">{formatCurrency(stats.overdue)}</p>
            </div>
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">المسددة</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(stats.paid)}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="البحث في الالتزامات..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>

          {/* Status Filter */}
          <div className="flex gap-2">
            {[
              { value: 'all', label: 'الكل' },
              { value: 'active', label: 'نشط' },
              { value: 'overdue', label: 'متأخر' },
              { value: 'paid', label: 'مسدد' },
            ].map((option) => (
              <button
                key={option.value}
                onClick={() => setStatusFilter(option.value as any)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === option.value
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Liabilities List */}
      <div className="space-y-4">
        {filteredLiabilities.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center border border-gray-100">
            <AlertTriangle className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد التزامات</h3>
            <p className="text-gray-500">لم يتم العثور على أي التزامات مطابقة للبحث</p>
          </div>
        ) : (
          filteredLiabilities.map((liability) => {
            const badge = getStatusBadge(liability.status as LiabilityStatus);
            const StatusIcon = badge.icon;
            
            return (
              <div
                key={liability.id}
                className={`bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden border-r-4 ${
                  liability.status === 'overdue' ? 'border-r-red-500' : 
                  liability.status === 'active' ? 'border-r-amber-500' : 'border-r-green-500'
                }`}
              >
                <div className="p-5">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    {/* Main Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-gray-900">{liability.creditor}</h3>
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center gap-1 ${badge.color}`}>
                          <StatusIcon className="w-3.5 h-3.5" />
                          {badge.label}
                        </span>
                      </div>
                      <p className="text-gray-500 text-sm mb-3">{liability.notes || 'بدون ملاحظات'}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4" />
                          {liability.projectId ? `مشروع #${liability.projectId}` : 'عام'}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          تاريخ الاستحقاق: {formatDate(liability.dueDate)}
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" />
                          {liability.type === 'loan' ? 'قرض' : liability.type === 'supplier_credit' ? 'موردين' : 'أخرى'}
                        </span>
                      </div>
                    </div>

                    {/* Amount & Actions */}
                    <div className="flex items-center gap-4">
                      <div className="text-left">
                        <p className="text-2xl font-bold text-gray-900">{formatCurrency(liability.amount)}</p>
                        {liability.paidAmount > 0 && (
                          <p className="text-sm text-green-600">
                            مسدد: {formatCurrency(liability.paidAmount)}
                          </p>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <Eye className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <Edit className="w-5 h-5" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Progress Bar for partial payments */}
                  {liability.paidAmount > 0 && liability.paidAmount < liability.amount && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="text-gray-500">نسبة السداد</span>
                        <span className="font-medium text-gray-900">
                          {Math.round((liability.paidAmount / liability.amount) * 100)}%
                        </span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500 rounded-full transition-all"
                          style={{ width: `${(liability.paidAmount / liability.amount) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Upcoming Payments Section */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            الدفعات القادمة
          </h2>
        </div>
        <div className="divide-y divide-gray-100">
          {filteredLiabilities
            .filter(l => l.status === 'active')
            .slice(0, 5)
            .map((liability) => (
              <div key={liability.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-5 h-5 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{liability.creditor}</p>
                    <p className="text-sm text-gray-500">{formatDate(liability.dueDate)}</p>
                  </div>
                </div>
                <div className="text-left">
                  <p className="font-semibold text-gray-900">{formatCurrency(liability.amount - liability.paidAmount)}</p>
                  <p className="text-xs text-gray-500">المتبقي</p>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
