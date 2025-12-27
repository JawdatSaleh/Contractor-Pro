'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { useFinanceStore } from '@/store';
import { formatCurrency } from '@/lib/utils';
import { 
  FileText, Receipt, CreditCard, DollarSign, AlertTriangle,
  TrendingUp, TrendingDown, ArrowUpLeft, ArrowDownRight,
  ChevronLeft, PieChart, BarChart3, Wallet, Building2
} from 'lucide-react';

export default function FinancePage() {
  const { invoices, expenses, payments, quotes, liabilities } = useFinanceStore();

  // Calculate financial summary
  const summary = useMemo(() => {
    // Invoices
    const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0);
    const paidInvoices = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.total, 0);
    const overdueInvoices = invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.total, 0);
    const pendingInvoices = invoices.filter(inv => ['approved', 'sent'].includes(inv.status)).reduce((sum, inv) => sum + inv.total, 0);

    // Expenses
    const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const approvedExpenses = expenses.filter(exp => exp.status === 'approved').reduce((sum, exp) => sum + exp.amount, 0);
    const pendingExpensesAmount = expenses.filter(exp => exp.status === 'pending').reduce((sum, exp) => sum + exp.amount, 0);

    // Payments
    const incomingPayments = payments.filter(p => p.direction === 'in').reduce((sum, p) => sum + p.amount, 0);
    const outgoingPayments = payments.filter(p => p.direction === 'out').reduce((sum, p) => sum + p.amount, 0);

    // Liabilities
    const activeLiabilities = liabilities.filter(l => l.status === 'active').reduce((sum, l) => sum + (l.amount - l.paidAmount), 0);
    const overdueLiabilities = liabilities.filter(l => l.status === 'overdue').reduce((sum, l) => sum + (l.amount - l.paidAmount), 0);

    // Quotes
    const pendingQuotes = quotes.filter(q => q.status === 'sent' || q.status === 'draft').length;
    const acceptedQuotes = quotes.filter(q => q.status === 'accepted').reduce((sum, q) => sum + q.total, 0);

    // Net Position
    const netPosition = paidInvoices + incomingPayments - totalExpenses - outgoingPayments;

    return {
      totalInvoiced,
      paidInvoices,
      overdueInvoices,
      pendingInvoices,
      totalExpenses,
      approvedExpenses,
      pendingExpensesAmount,
      incomingPayments,
      outgoingPayments,
      activeLiabilities,
      overdueLiabilities,
      pendingQuotes,
      acceptedQuotes,
      netPosition,
    };
  }, [invoices, expenses, payments, quotes, liabilities]);

  const sections = [
    {
      title: 'الفواتير',
      description: 'إدارة فواتير المشاريع والعملاء',
      href: '/app/finance/invoices',
      icon: FileText,
      color: 'bg-blue-500',
      stats: [
        { label: 'إجمالي الفواتير', value: formatCurrency(summary.totalInvoiced) },
        { label: 'المحصلة', value: formatCurrency(summary.paidInvoices), color: 'text-green-600' },
        { label: 'المتأخرة', value: formatCurrency(summary.overdueInvoices), color: 'text-red-600' },
      ],
    },
    {
      title: 'عروض الأسعار',
      description: 'إعداد ومتابعة عروض الأسعار',
      href: '/app/finance/quotes',
      icon: Receipt,
      color: 'bg-purple-500',
      stats: [
        { label: 'عروض معلقة', value: summary.pendingQuotes.toString() },
        { label: 'قيمة المقبولة', value: formatCurrency(summary.acceptedQuotes), color: 'text-green-600' },
      ],
    },
    {
      title: 'المدفوعات',
      description: 'تتبع المدفوعات الواردة والصادرة',
      href: '/app/finance/payments',
      icon: CreditCard,
      color: 'bg-emerald-500',
      stats: [
        { label: 'الواردة', value: formatCurrency(summary.incomingPayments), color: 'text-green-600' },
        { label: 'الصادرة', value: formatCurrency(summary.outgoingPayments), color: 'text-red-600' },
      ],
    },
    {
      title: 'المصروفات',
      description: 'إدارة مصروفات المشاريع والتشغيل',
      href: '/app/finance/expenses',
      icon: DollarSign,
      color: 'bg-amber-500',
      stats: [
        { label: 'إجمالي المصروفات', value: formatCurrency(summary.totalExpenses) },
        { label: 'المعتمدة', value: formatCurrency(summary.approvedExpenses), color: 'text-green-600' },
      ],
    },
    {
      title: 'الالتزامات',
      description: 'متابعة الالتزامات والمستحقات',
      href: '/app/finance/liabilities',
      icon: AlertTriangle,
      color: 'bg-red-500',
      stats: [
        { label: 'التزامات نشطة', value: formatCurrency(summary.activeLiabilities) },
        { label: 'متأخرة', value: formatCurrency(summary.overdueLiabilities), color: 'text-red-600' },
      ],
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">الإدارة المالية</h1>
        <p className="text-gray-500 mt-1">نظرة شاملة على الوضع المالي للمؤسسة</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Net Position */}
        <div className="bg-gradient-to-l from-primary/10 via-primary/5 to-transparent rounded-xl p-5 border border-primary/20">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">صافي المركز المالي</span>
            <div className="w-10 h-10 bg-primary/20 rounded-xl flex items-center justify-center">
              <Wallet className="w-5 h-5 text-primary" />
            </div>
          </div>
          <p className={`text-2xl font-bold ${summary.netPosition >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(Math.abs(summary.netPosition))}
          </p>
          <div className="flex items-center gap-1 mt-1 text-sm">
            {summary.netPosition >= 0 ? (
              <>
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-green-600">إيجابي</span>
              </>
            ) : (
              <>
                <TrendingDown className="w-4 h-4 text-red-500" />
                <span className="text-red-600">سلبي</span>
              </>
            )}
          </div>
        </div>

        {/* Total Incoming */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">إجمالي الإيرادات</span>
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <ArrowDownRight className="w-5 h-5 text-green-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(summary.paidInvoices + summary.incomingPayments)}
          </p>
          <p className="text-sm text-gray-500 mt-1">من الفواتير والمدفوعات</p>
        </div>

        {/* Total Outgoing */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">إجمالي المصروفات</span>
            <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center">
              <ArrowUpLeft className="w-5 h-5 text-red-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(summary.totalExpenses + summary.outgoingPayments)}
          </p>
          <p className="text-sm text-gray-500 mt-1">المصروفات والمدفوعات</p>
        </div>

        {/* Pending Amount */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-600">المبالغ المعلقة</span>
            <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
            </div>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(summary.pendingInvoices + summary.overdueInvoices)}
          </p>
          <p className="text-sm text-gray-500 mt-1">فواتير غير محصلة</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/app/finance/invoices?action=new"
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors"
        >
          <FileText className="w-4 h-4" />
          فاتورة جديدة
        </Link>
        <Link
          href="/app/finance/quotes?action=new"
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-xl hover:bg-purple-700 transition-colors"
        >
          <Receipt className="w-4 h-4" />
          عرض سعر جديد
        </Link>
        <Link
          href="/app/finance/expenses?action=new"
          className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-xl hover:bg-amber-700 transition-colors"
        >
          <DollarSign className="w-4 h-4" />
          تسجيل مصروف
        </Link>
        <Link
          href="/app/finance/payments?action=new"
          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors"
        >
          <CreditCard className="w-4 h-4" />
          تسجيل دفعة
        </Link>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map((section) => (
          <Link
            key={section.href}
            href={section.href}
            className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md hover:border-primary/30 transition-all group"
          >
            <div className="p-5">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 ${section.color} rounded-xl flex items-center justify-center`}>
                  <section.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-sm text-gray-500">{section.description}</p>
                </div>
              </div>

              <div className="space-y-2">
                {section.stats.map((stat, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{stat.label}</span>
                    <span className={`font-medium ${stat.color || 'text-gray-900'}`}>
                      {stat.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="px-5 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-sm">
              <span className="text-primary font-medium">عرض التفاصيل</span>
              <ChevronLeft className="w-4 h-4 text-primary group-hover:-translate-x-1 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Invoices */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              أحدث الفواتير
            </h3>
            <Link href="/app/finance/invoices" className="text-sm text-primary hover:underline">
              عرض الكل
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {invoices.slice(0, 5).map((invoice) => (
              <div key={invoice.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-medium text-gray-900">{invoice.clientName}</p>
                  <p className="text-sm text-gray-500">#{invoice.invoiceNumber}</p>
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-900">{formatCurrency(invoice.total)}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    invoice.status === 'paid' ? 'bg-green-100 text-green-700' :
                    invoice.status === 'overdue' ? 'bg-red-100 text-red-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {invoice.status === 'paid' ? 'مدفوعة' : invoice.status === 'overdue' ? 'متأخرة' : 'معلقة'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Expenses */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-amber-500" />
              أحدث المصروفات
            </h3>
            <Link href="/app/finance/expenses" className="text-sm text-primary hover:underline">
              عرض الكل
            </Link>
          </div>
          <div className="divide-y divide-gray-100">
            {expenses.slice(0, 5).map((expense) => (
              <div key={expense.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <p className="font-medium text-gray-900">{expense.description}</p>
                  <p className="text-sm text-gray-500">{expense.category}</p>
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-900">{formatCurrency(expense.amount)}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    expense.status === 'approved' ? 'bg-green-100 text-green-700' :
                    expense.status === 'rejected' ? 'bg-red-100 text-red-700' :
                    'bg-amber-100 text-amber-700'
                  }`}>
                    {expense.status === 'approved' ? 'معتمد' : expense.status === 'rejected' ? 'مرفوض' : 'معلق'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
