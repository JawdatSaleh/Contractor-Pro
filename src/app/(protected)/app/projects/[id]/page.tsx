'use client';

import { useState, useMemo, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  ArrowRight,
  Calendar,
  MapPin,
  DollarSign,
  Users,
  Clock,
  FileText,
  CheckCircle,
  AlertTriangle,
  Edit,
  Trash2,
  Plus,
  Download,
  Upload,
  MessageSquare,
  Milestone,
  TrendingUp,
  Building2,
  Phone,
  Mail,
  User,
  Briefcase,
  Target,
  ChevronLeft,
  MoreVertical,
} from 'lucide-react';
import { projects, employees, invoices, expenses, milestones } from '@/data';
import { formatCurrency, formatDate, cn, getStatusColor } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const statusLabels: Record<string, string> = {
  planning: 'تخطيط',
  in_progress: 'قيد التنفيذ',
  on_hold: 'متوقف',
  completed: 'مكتمل',
  cancelled: 'ملغي',
};

const milestoneStatusLabels: Record<string, string> = {
  pending: 'معلق',
  in_progress: 'قيد التنفيذ',
  completed: 'مكتمل',
  delayed: 'متأخر',
};

export default function ProjectDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'overview' | 'milestones' | 'team' | 'finance' | 'documents'>('overview');
  
  const project = useMemo(() => {
    return projects.find(p => p.id === params.id);
  }, [params.id]);

  const projectTeam = useMemo(() => {
    if (!project) return [];
    return employees.filter(emp => project.teamIds.includes(emp.id));
  }, [project]);

  const projectInvoices = useMemo(() => {
    if (!project) return [];
    return invoices.filter(inv => inv.projectId === project.id);
  }, [project]);

  const projectExpenses = useMemo(() => {
    if (!project) return [];
    return expenses.filter(exp => exp.projectId === project.id);
  }, [project]);

  const projectMilestones = useMemo(() => {
    if (!project) return [];
    return milestones.filter(m => m.projectId === project.id);
  }, [project]);

  const financialStats = useMemo(() => {
    if (!project) return { totalInvoiced: 0, totalPaid: 0, totalExpenses: 0, profit: 0 };
    
    const totalInvoiced = projectInvoices.reduce((sum, inv) => sum + inv.total, 0);
    const totalPaid = projectInvoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.total, 0);
    const totalExpenses = projectExpenses.reduce((sum, exp) => sum + exp.amount, 0);
    const profit = totalPaid - totalExpenses;
    
    return { totalInvoiced, totalPaid, totalExpenses, profit };
  }, [project, projectInvoices, projectExpenses]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">المشروع غير موجود</h2>
          <p className="text-slate-600 mb-4">لم يتم العثور على المشروع المطلوب</p>
          <button
            onClick={() => router.push('/app/projects')}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            العودة للمشاريع
          </button>
        </div>
      </div>
    );
  }

  const completedMilestones = projectMilestones.filter(m => m.status === 'completed').length;
  const totalMilestones = projectMilestones.length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button
          onClick={() => router.push('/app/projects')}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-slate-900">{project.name}</h1>
            <Badge variant={project.status === 'completed' ? 'success' : project.status === 'in_progress' ? 'info' : project.status === 'on_hold' ? 'warning' : 'default'}>
              {statusLabels[project.status]}
            </Badge>
          </div>
          <p className="text-slate-600">{project.description}</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <Edit className="w-5 h-5 text-slate-600" />
          </button>
          <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
            <Trash2 className="w-5 h-5 text-red-600" />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <DollarSign className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">الميزانية</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(project.budgetApproved)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-50 rounded-lg">
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">المصروفات</p>
              <p className="text-lg font-bold text-slate-900">{formatCurrency(financialStats.totalExpenses)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-50 rounded-lg">
              <Target className="w-5 h-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">نسبة الإنجاز</p>
              <p className="text-lg font-bold text-slate-900">{project.progress}%</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-4 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-50 rounded-lg">
              <Milestone className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500">المراحل</p>
              <p className="text-lg font-bold text-slate-900">{completedMilestones}/{totalMilestones}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100">
          {[
            { id: 'overview', label: 'نظرة عامة', icon: FileText },
            { id: 'milestones', label: 'المراحل', icon: Milestone },
            { id: 'team', label: 'الفريق', icon: Users },
            { id: 'finance', label: 'المالية', icon: DollarSign },
            { id: 'documents', label: 'المستندات', icon: Upload },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                'flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors',
                activeTab === tab.id
                  ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/50'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="grid md:grid-cols-2 gap-6">
              {/* Project Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">معلومات المشروع</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-slate-600">
                    <MapPin className="w-5 h-5 text-slate-400" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <span>تاريخ البدء: {formatDate(project.startDate)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Calendar className="w-5 h-5 text-slate-400" />
                    <span>تاريخ الانتهاء المتوقع: {formatDate(project.endDate)}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Users className="w-5 h-5 text-slate-400" />
                    <span>عدد أعضاء الفريق: {project.teamIds.length}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-slate-600">التقدم</span>
                    <span className="font-medium text-slate-900">{project.progress}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-l from-blue-600 to-blue-400 rounded-full transition-all"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                {/* Budget vs Actual */}
                <div className="mt-6 p-4 bg-slate-50 rounded-xl">
                  <h4 className="text-sm font-medium text-slate-700 mb-3">الميزانية مقابل المصروفات</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-slate-600">الميزانية المخصصة</span>
                      <span className="font-medium">{formatCurrency(project.budgetApproved)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">المصروفات الفعلية</span>
                      <span className="font-medium">{formatCurrency(financialStats.totalExpenses)}</span>
                    </div>
                    <div className="border-t border-slate-200 pt-2 mt-2">
                      <div className="flex justify-between">
                        <span className="text-slate-600">المتبقي</span>
                        <span className={cn(
                          'font-bold',
                          project.budgetApproved - financialStats.totalExpenses >= 0 ? 'text-green-600' : 'text-red-600'
                        )}>
                          {formatCurrency(project.budgetApproved - financialStats.totalExpenses)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Client Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-slate-900">معلومات العميل</h3>
                <div className="bg-slate-50 rounded-xl p-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{project.client}</h4>
                      <p className="text-sm text-slate-500">العميل</p>
                    </div>
                  </div>
                  {project.clientPhone && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-slate-600">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <span className="text-sm" dir="ltr">{project.clientPhone}</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Recent Activity */}
                <div className="mt-6">
                  <h4 className="text-sm font-medium text-slate-700 mb-3">آخر الأنشطة</h4>
                  <div className="space-y-3">
                    {projectMilestones.slice(0, 3).map((milestone, idx) => (
                      <div key={idx} className="flex items-start gap-3 p-3 bg-white border border-slate-100 rounded-lg">
                        <div className={cn(
                          'p-1.5 rounded-lg',
                          milestone.status === 'completed' ? 'bg-green-50' : milestone.status === 'in_progress' ? 'bg-blue-50' : 'bg-slate-50'
                        )}>
                          {milestone.status === 'completed' ? (
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          ) : milestone.status === 'in_progress' ? (
                            <Clock className="w-4 h-4 text-blue-600" />
                          ) : (
                            <Target className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-slate-900">{milestone.title}</p>
                          <p className="text-xs text-slate-500">{formatDate(milestone.dueDate)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Milestones Tab */}
          {activeTab === 'milestones' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">مراحل المشروع</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="w-4 h-4" />
                  إضافة مرحلة
                </button>
              </div>
              <div className="space-y-3">
                {projectMilestones.map((milestone, idx) => (
                  <div
                    key={idx}
                    className={cn(
                      'p-4 border rounded-xl transition-all',
                      milestone.status === 'completed'
                        ? 'bg-green-50 border-green-200'
                        : milestone.status === 'in_progress'
                        ? 'bg-blue-50 border-blue-200'
                        : milestone.status === 'delayed'
                        ? 'bg-red-50 border-red-200'
                        : 'bg-white border-slate-200'
                    )}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className={cn(
                          'p-2 rounded-lg',
                          milestone.status === 'completed'
                            ? 'bg-green-100'
                            : milestone.status === 'in_progress'
                            ? 'bg-blue-100'
                            : milestone.status === 'delayed'
                            ? 'bg-red-100'
                            : 'bg-slate-100'
                        )}>
                          {milestone.status === 'completed' ? (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          ) : milestone.status === 'in_progress' ? (
                            <Clock className="w-5 h-5 text-blue-600" />
                          ) : milestone.status === 'delayed' ? (
                            <AlertTriangle className="w-5 h-5 text-red-600" />
                          ) : (
                            <Target className="w-5 h-5 text-slate-400" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-900">{milestone.title}</h4>
                          <p className="text-sm text-slate-600 mt-1">{milestone.description}</p>
                          <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDate(milestone.dueDate)}
                            </span>
                          </div>
                        </div>
                      </div>
                      <Badge variant={
                        milestone.status === 'completed' ? 'success' :
                        milestone.status === 'in_progress' ? 'info' :
                        milestone.status === 'delayed' ? 'danger' : 'default'
                      }>
                        {milestoneStatusLabels[milestone.status]}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Team Tab */}
          {activeTab === 'team' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">فريق العمل ({projectTeam.length})</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Plus className="w-4 h-4" />
                  إضافة عضو
                </button>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {projectTeam.map((member) => (
                  <div key={member.id} className="bg-white border border-slate-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-900">{member.name}</h4>
                        <p className="text-sm text-slate-500">{member.position}</p>
                      </div>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Mail className="w-4 h-4 text-slate-400" />
                        <span className="truncate">{member.email}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-600">
                        <Phone className="w-4 h-4 text-slate-400" />
                        <span dir="ltr">{member.phone}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Finance Tab */}
          {activeTab === 'finance' && (
            <div className="space-y-6">
              {/* Finance Stats */}
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-blue-50 rounded-xl p-4">
                  <p className="text-sm text-blue-600 mb-1">إجمالي الفواتير</p>
                  <p className="text-xl font-bold text-blue-900">{formatCurrency(financialStats.totalInvoiced)}</p>
                </div>
                <div className="bg-green-50 rounded-xl p-4">
                  <p className="text-sm text-green-600 mb-1">المحصّل</p>
                  <p className="text-xl font-bold text-green-900">{formatCurrency(financialStats.totalPaid)}</p>
                </div>
                <div className="bg-red-50 rounded-xl p-4">
                  <p className="text-sm text-red-600 mb-1">المصروفات</p>
                  <p className="text-xl font-bold text-red-900">{formatCurrency(financialStats.totalExpenses)}</p>
                </div>
                <div className={cn(
                  'rounded-xl p-4',
                  financialStats.profit >= 0 ? 'bg-emerald-50' : 'bg-red-50'
                )}>
                  <p className={cn(
                    'text-sm mb-1',
                    financialStats.profit >= 0 ? 'text-emerald-600' : 'text-red-600'
                  )}>الربح</p>
                  <p className={cn(
                    'text-xl font-bold',
                    financialStats.profit >= 0 ? 'text-emerald-900' : 'text-red-900'
                  )}>{formatCurrency(financialStats.profit)}</p>
                </div>
              </div>

              {/* Invoices */}
              <div>
                <h4 className="text-md font-semibold text-slate-900 mb-3">الفواتير</h4>
                {projectInvoices.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">رقم الفاتورة</th>
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">التاريخ</th>
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">المبلغ</th>
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">الحالة</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectInvoices.map((invoice) => (
                          <tr key={invoice.id} className="border-b border-slate-50 hover:bg-slate-50">
                            <td className="py-3 px-4 text-sm font-medium text-slate-900">{invoice.invoiceNumber}</td>
                            <td className="py-3 px-4 text-sm text-slate-600">{formatDate(invoice.issuedAt)}</td>
                            <td className="py-3 px-4 text-sm font-medium text-slate-900">{formatCurrency(invoice.total)}</td>
                            <td className="py-3 px-4">
                              <Badge variant={
                                invoice.status === 'paid' ? 'success' :
                                invoice.status === 'sent' || invoice.status === 'approved' ? 'info' :
                                invoice.status === 'overdue' ? 'danger' : 'default'
                              }>
                                {invoice.status === 'paid' ? 'مدفوعة' :
                                 invoice.status === 'sent' ? 'مرسلة' :
                                 invoice.status === 'approved' ? 'معتمدة' :
                                 invoice.status === 'overdue' ? 'متأخرة' :
                                 invoice.status === 'draft' ? 'مسودة' : 'ملغاة'}
                              </Badge>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-slate-500 text-center py-8">لا توجد فواتير لهذا المشروع</p>
                )}
              </div>

              {/* Expenses */}
              <div>
                <h4 className="text-md font-semibold text-slate-900 mb-3">المصروفات</h4>
                {projectExpenses.length > 0 ? (
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-slate-100">
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">الوصف</th>
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">الفئة</th>
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">التاريخ</th>
                          <th className="text-right py-3 px-4 text-sm font-medium text-slate-600">المبلغ</th>
                        </tr>
                      </thead>
                      <tbody>
                        {projectExpenses.map((expense) => (
                          <tr key={expense.id} className="border-b border-slate-50 hover:bg-slate-50">
                            <td className="py-3 px-4 text-sm font-medium text-slate-900">{expense.description}</td>
                            <td className="py-3 px-4 text-sm text-slate-600">{expense.category}</td>
                            <td className="py-3 px-4 text-sm text-slate-600">{formatDate(expense.date)}</td>
                            <td className="py-3 px-4 text-sm font-medium text-slate-900">{formatCurrency(expense.amount)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <p className="text-slate-500 text-center py-8">لا توجد مصروفات لهذا المشروع</p>
                )}
              </div>
            </div>
          )}

          {/* Documents Tab */}
          {activeTab === 'documents' && (
            <div className="space-y-4">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-slate-900">المستندات</h3>
                <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Upload className="w-4 h-4" />
                  رفع مستند
                </button>
              </div>
              
              {/* Upload Zone */}
              <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-blue-300 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-slate-700 mb-2">اسحب الملفات هنا أو انقر للرفع</h4>
                <p className="text-sm text-slate-500">PDF, DOC, XLS, PNG, JPG (حد أقصى 10MB)</p>
              </div>

              {/* Document Categories */}
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                {[
                  { name: 'العقود', count: 3, icon: FileText, color: 'blue' },
                  { name: 'الرسومات', count: 8, icon: FileText, color: 'green' },
                  { name: 'التقارير', count: 5, icon: FileText, color: 'purple' },
                ].map((category, idx) => (
                  <div key={idx} className="bg-white border border-slate-100 rounded-xl p-4 hover:shadow-md transition-shadow cursor-pointer">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        'p-2 rounded-lg',
                        category.color === 'blue' ? 'bg-blue-50' :
                        category.color === 'green' ? 'bg-green-50' : 'bg-purple-50'
                      )}>
                        <category.icon className={cn(
                          'w-5 h-5',
                          category.color === 'blue' ? 'text-blue-600' :
                          category.color === 'green' ? 'text-green-600' : 'text-purple-600'
                        )} />
                      </div>
                      <div>
                        <h4 className="font-medium text-slate-900">{category.name}</h4>
                        <p className="text-sm text-slate-500">{category.count} ملفات</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
