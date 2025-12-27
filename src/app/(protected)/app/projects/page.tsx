'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { cn, formatCurrency, formatDate, getStatusColor } from '@/lib/utils';
import { useProjectsStore } from '@/store';
import { STATUS_LABELS, ProjectStatus } from '@/types';
import {
  Search,
  Filter,
  Plus,
  ChevronLeft,
  Building2,
  Calendar,
  Wallet,
  Users,
  TrendingUp,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  MapPin,
  Clock,
} from 'lucide-react';

type ViewMode = 'grid' | 'list';

export default function ProjectsPage() {
  const { projects, deleteProject } = useProjectsStore();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | 'all'>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.client.toLowerCase().includes(search.toLowerCase()) ||
        project.location.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [projects, search, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: projects.length,
      active: projects.filter((p) => p.status === 'in_progress').length,
      completed: projects.filter((p) => p.status === 'completed').length,
      totalBudget: projects.reduce((sum, p) => sum + p.budgetApproved, 0),
    };
  }, [projects]);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">إجمالي المشاريع</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">مشاريع نشطة</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{stats.active}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">مشاريع مكتملة</p>
          <p className="text-2xl font-bold text-green-600 mt-1">{stats.completed}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">إجمالي الميزانية</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{formatCurrency(stats.totalBudget)}</p>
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
              placeholder="بحث عن مشروع..."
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
                  <p className="text-xs text-slate-500 mb-2">حالة المشروع</p>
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
                    {(['planning', 'in_progress', 'completed', 'on_hold', 'delayed'] as ProjectStatus[]).map(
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

            {/* View Toggle */}
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-2.5 transition-colors',
                  viewMode === 'grid' ? 'bg-primary text-white' : 'hover:bg-slate-50'
                )}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5v-3zm8 0A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5v-3zm-8 8A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5v-3zm8 0A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5v-3z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-2.5 transition-colors',
                  viewMode === 'list' ? 'bg-primary text-white' : 'hover:bg-slate-50'
                )}
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 16 16">
                  <path
                    fillRule="evenodd"
                    d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z"
                  />
                </svg>
              </button>
            </div>

            {/* Add Project */}
            <Link
              href="/app/projects/new"
              className="flex items-center gap-2 bg-primary text-white px-4 py-2.5 rounded-xl hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm hidden sm:inline">مشروع جديد</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Projects Grid/List */}
      {filteredProjects.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-100">
          <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">لا توجد مشاريع</h3>
          <p className="text-slate-500 mb-6">
            {search || statusFilter !== 'all'
              ? 'لا توجد مشاريع تطابق معايير البحث'
              : 'ابدأ بإضافة مشروعك الأول'}
          </p>
          <Link
            href="/app/projects/new"
            className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary/90 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>إضافة مشروع</span>
          </Link>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-md transition-shadow group"
            >
              {/* Project Image/Header */}
              <div className="h-32 bg-gradient-to-br from-slate-800 to-slate-900 relative">
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-10" />
                <div className="absolute bottom-4 right-4 left-4">
                  <span
                    className={cn(
                      'inline-block px-3 py-1 rounded-full text-xs font-medium',
                      getStatusColor(project.status)
                    )}
                  >
                    {STATUS_LABELS[project.status]}
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-4">
                <h3 className="font-bold text-slate-800 text-lg mb-1 group-hover:text-primary transition-colors">
                  {project.name}
                </h3>
                <p className="text-sm text-slate-500 mb-4">{project.client}</p>

                {/* Project Meta */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4 text-slate-400" />
                    <span>{project.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Calendar className="w-4 h-4 text-slate-400" />
                    <span>
                      {formatDate(project.startDate)} - {formatDate(project.endDate)}
                    </span>
                  </div>
                </div>

                {/* Budget & Progress */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">الميزانية</span>
                    <span className="font-medium text-slate-800">{formatCurrency(project.budgetApproved)}</span>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span>التقدم</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all',
                          project.progress >= 100
                            ? 'bg-green-500'
                            : project.progress >= 50
                            ? 'bg-primary'
                            : 'bg-amber-500'
                        )}
                        style={{ width: `${Math.min(project.progress, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                  <Link
                    href={`/app/projects/${project.id}`}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors text-sm font-medium text-slate-700"
                  >
                    <Eye className="w-4 h-4" />
                    <span>عرض</span>
                  </Link>
                  <Link
                    href={`/app/projects/${project.id}/edit`}
                    className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    <Edit className="w-4 h-4 text-slate-500" />
                  </Link>
                  <button
                    onClick={() => {
                      if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
                        deleteProject(project.id);
                      }
                    }}
                    className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">المشروع</th>
                <th className="text-right px-4 py-3 text-sm font-medium text-slate-600 hidden md:table-cell">
                  العميل
                </th>
                <th className="text-right px-4 py-3 text-sm font-medium text-slate-600 hidden lg:table-cell">
                  الميزانية
                </th>
                <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">الحالة</th>
                <th className="text-right px-4 py-3 text-sm font-medium text-slate-600 hidden sm:table-cell">
                  التقدم
                </th>
                <th className="text-right px-4 py-3 text-sm font-medium text-slate-600">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.map((project) => (
                <tr key={project.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3">
                    <div>
                      <p className="font-medium text-slate-800">{project.name}</p>
                      <p className="text-xs text-slate-500 md:hidden">{project.client}</p>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600 hidden md:table-cell">
                    {project.client}
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-600 hidden lg:table-cell">
                    {formatCurrency(project.budgetApproved)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={cn(
                        'inline-block px-2 py-1 rounded-full text-xs font-medium',
                        getStatusColor(project.status)
                      )}
                    >
                      {STATUS_LABELS[project.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden max-w-[100px]">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">{project.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <Link
                        href={`/app/projects/${project.id}`}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4 text-slate-500" />
                      </Link>
                      <Link
                        href={`/app/projects/${project.id}/edit`}
                        className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4 text-slate-500" />
                      </Link>
                      <button
                        onClick={() => {
                          if (confirm('هل أنت متأكد من حذف هذا المشروع؟')) {
                            deleteProject(project.id);
                          }
                        }}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
