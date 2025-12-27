'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart,
} from 'recharts';
import { cn, formatCurrency, formatNumber, formatRelativeTime, getStatusColor } from '@/lib/utils';
import { useProjectsStore, useFinanceStore, useHRStore, useNotificationsStore } from '@/store';
import { STATUS_LABELS } from '@/types';
import {
  FolderKanban,
  Receipt,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  AlertTriangle,
  CheckCircle2,
  Plus,
  ChevronLeft,
  Calendar,
  Wallet,
  FileText,
  Building2,
} from 'lucide-react';

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

export default function DashboardPage() {
  const { projects, milestones } = useProjectsStore();
  const { invoices, expenses, payments } = useFinanceStore();
  const { employees } = useHRStore();
  const { notifications, activityLogs } = useNotificationsStore();

  // Calculate KPIs
  const kpis = useMemo(() => {
    const activeProjects = projects.filter((p) => p.status === 'in_progress').length;
    const totalBudget = projects.reduce((sum, p) => sum + p.budgetApproved, 0);
    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
    const totalInvoiced = invoices
      .filter((i) => i.status !== 'cancelled' && i.status !== 'draft')
      .reduce((sum, i) => sum + i.total, 0);
    const paidInvoices = invoices
      .filter((i) => i.status === 'paid')
      .reduce((sum, i) => sum + i.total, 0);
    const overdueInvoices = invoices.filter((i) => i.status === 'overdue').length;
    const activeEmployees = employees.filter((e) => e.status === 'active').length;

    return {
      activeProjects,
      totalProjects: projects.length,
      totalBudget,
      totalSpent,
      budgetUtilization: totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0,
      totalInvoiced,
      paidInvoices,
      collectionRate: totalInvoiced > 0 ? (paidInvoices / totalInvoiced) * 100 : 0,
      overdueInvoices,
      activeEmployees,
      totalEmployees: employees.length,
    };
  }, [projects, invoices, employees, expenses]);

  // Project status distribution
  const projectStatusData = useMemo(() => {
    const statusCounts: Record<string, number> = {};
    projects.forEach((p) => {
      statusCounts[p.status] = (statusCounts[p.status] || 0) + 1;
    });
    return Object.entries(statusCounts).map(([status, count]) => ({
      name: STATUS_LABELS[status] || status,
      value: count,
    }));
  }, [projects]);

  // Monthly revenue data
  const monthlyData = useMemo(() => {
    const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو'];
    return months.map((month, index) => ({
      month,
      revenue: Math.floor(Math.random() * 5000000) + 2000000,
      expenses: Math.floor(Math.random() * 3000000) + 1000000,
    }));
  }, []);

  // Recent activity
  const recentActivity = useMemo(() => {
    return activityLogs.slice(0, 5);
  }, [activityLogs]);

  // Upcoming milestones
  const upcomingMilestones = useMemo(() => {
    return milestones
      .filter((m) => m.status !== 'completed' && new Date(m.dueDate) > new Date())
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
      .slice(0, 5);
  }, [milestones]);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Active Projects */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">المشاريع النشطة</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">{kpis.activeProjects}</p>
              <p className="text-sm text-slate-400 mt-1">
                من أصل {kpis.totalProjects} مشروع
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <FolderKanban className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <Link
              href="/app/projects"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              عرض المشاريع
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Budget */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">إجمالي الميزانية</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {formatCurrency(kpis.totalBudget)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <span
                  className={cn(
                    'text-sm',
                    kpis.budgetUtilization > 80 ? 'text-red-500' : 'text-green-500'
                  )}
                >
                  {kpis.budgetUtilization.toFixed(1)}% مستخدم
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6 text-emerald-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all',
                  kpis.budgetUtilization > 80 ? 'bg-red-500' : 'bg-emerald-500'
                )}
                style={{ width: `${Math.min(kpis.budgetUtilization, 100)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Invoices */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">الفواتير المحصلة</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">
                {formatCurrency(kpis.paidInvoices)}
              </p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-4 h-4 text-green-500" />
                <span className="text-sm text-green-500">
                  {kpis.collectionRate.toFixed(1)}% معدل التحصيل
                </span>
              </div>
            </div>
            <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
              <Receipt className="w-6 h-6 text-amber-600" />
            </div>
          </div>
          {kpis.overdueInvoices > 0 && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <div className="flex items-center gap-2 text-red-500">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm">{kpis.overdueInvoices} فواتير متأخرة</span>
              </div>
            </div>
          )}
        </div>

        {/* Employees */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-slate-500">الموظفين النشطين</p>
              <p className="text-3xl font-bold text-slate-800 mt-1">{kpis.activeEmployees}</p>
              <p className="text-sm text-slate-400 mt-1">
                من أصل {kpis.totalEmployees} موظف
              </p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-100">
            <Link
              href="/app/hr"
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              إدارة الموظفين
              <ChevronLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-slate-800">الإيرادات والمصروفات</h3>
            <select className="text-sm border border-slate-200 rounded-lg px-3 py-1.5 bg-white">
              <option>آخر 6 أشهر</option>
              <option>هذه السنة</option>
              <option>السنة الماضية</option>
            </select>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#94a3b8" />
                <YAxis
                  tick={{ fontSize: 12 }}
                  stroke="#94a3b8"
                  tickFormatter={(value) => `${(value / 1000000).toFixed(1)}م`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                  formatter={(value) => [formatCurrency(value as number), '']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="الإيرادات"
                  stroke="#3b82f6"
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="المصروفات"
                  stroke="#ef4444"
                  fillOpacity={1}
                  fill="url(#colorExpenses)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Status Pie */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <h3 className="font-bold text-slate-800 mb-6">حالة المشاريع</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {projectStatusData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
                <span className="font-medium text-slate-800">{item.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800">النشاط الأخير</h3>
            <Link href="/app/notifications" className="text-sm text-primary hover:underline">
              عرض الكل
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-bold text-slate-600">
                    {activity.actor.charAt(0)}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-800">
                    <span className="font-medium">{activity.actor}</span>{' '}
                    <span className="text-slate-500">{activity.action}</span>
                  </p>
                  {activity.details && (
                    <p className="text-xs text-slate-500 mt-0.5">{activity.details}</p>
                  )}
                  <p className="text-xs text-slate-400 mt-1">
                    {formatRelativeTime(activity.timestamp)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Milestones */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800">المراحل القادمة</h3>
            <Link href="/app/projects" className="text-sm text-primary hover:underline">
              عرض الكل
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingMilestones.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <Calendar className="w-10 h-10 mx-auto mb-2 opacity-50" />
                <p className="text-sm">لا توجد مراحل قادمة</p>
              </div>
            ) : (
              upcomingMilestones.map((milestone) => {
                const project = projects.find((p) => p.id === milestone.projectId);
                const daysLeft = Math.ceil(
                  (new Date(milestone.dueDate).getTime() - new Date().getTime()) / 86400000
                );
                return (
                  <div
                    key={milestone.id}
                    className="p-3 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-slate-800">{milestone.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{project?.name}</p>
                      </div>
                      <span
                        className={cn(
                          'text-xs px-2 py-1 rounded-full',
                          daysLeft <= 7 ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                        )}
                      >
                        {daysLeft} يوم متبقي
                      </span>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                        <span>التقدم</span>
                        <span>{milestone.progress}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${milestone.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-6 text-white">
        <h3 className="text-lg font-bold mb-4">إجراءات سريعة</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            href="/app/projects/new"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span className="text-sm font-medium">مشروع جديد</span>
          </Link>
          <Link
            href="/app/finance/invoices"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 transition-colors"
          >
            <FileText className="w-5 h-5" />
            <span className="text-sm font-medium">فاتورة جديدة</span>
          </Link>
          <Link
            href="/app/hr"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 transition-colors"
          >
            <Users className="w-5 h-5" />
            <span className="text-sm font-medium">إضافة موظف</span>
          </Link>
          <Link
            href="/app/finance/expenses"
            className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm rounded-xl p-4 transition-colors"
          >
            <Wallet className="w-5 h-5" />
            <span className="text-sm font-medium">تسجيل مصروف</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
