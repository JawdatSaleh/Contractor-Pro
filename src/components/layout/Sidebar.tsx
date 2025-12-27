'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUIStore, useAuthStore, useNotificationsStore } from '@/store';
import {
  LayoutDashboard,
  FolderKanban,
  Receipt,
  Users,
  Bell,
  Settings,
  LogOut,
  ChevronRight,
  Building2,
  FileText,
  CreditCard,
  Wallet,
  FileCheck,
  Scale,
  ChevronDown,
  X,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  badge?: number;
  children?: { label: string; href: string; icon: React.ElementType }[];
}

const navItems: NavItem[] = [
  {
    label: 'لوحة التحكم',
    href: '/app/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'المشاريع',
    href: '/app/projects',
    icon: FolderKanban,
  },
  {
    label: 'المالية',
    href: '/app/finance',
    icon: Receipt,
    children: [
      { label: 'الفواتير', href: '/app/finance/invoices', icon: FileText },
      { label: 'عروض الأسعار', href: '/app/finance/quotes', icon: FileCheck },
      { label: 'المدفوعات', href: '/app/finance/payments', icon: CreditCard },
      { label: 'المصروفات', href: '/app/finance/expenses', icon: Wallet },
      { label: 'الالتزامات', href: '/app/finance/liabilities', icon: Scale },
    ],
  },
  {
    label: 'الموارد البشرية',
    href: '/app/hr',
    icon: Users,
  },
  {
    label: 'الإشعارات',
    href: '/app/notifications',
    icon: Bell,
  },
  {
    label: 'الإعدادات',
    href: '/app/settings',
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, sidebarCollapsed, setSidebarOpen, toggleSidebarCollapse } = useUIStore();
  const { session, logout } = useAuthStore();
  const { unreadCount } = useNotificationsStore();
  const [expandedItems, setExpandedItems] = useState<string[]>(['/app/finance']);

  const toggleExpanded = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href) ? prev.filter((item) => item !== href) : [...prev, href]
    );
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <>
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed top-0 right-0 h-full bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white z-50 transition-all duration-300 flex flex-col',
          sidebarCollapsed ? 'w-20' : 'w-72',
          sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'
        )}
      >
        {/* Logo */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            <Link href="/app/dashboard" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center shadow-lg shadow-primary/25">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              {!sidebarCollapsed && (
                <div>
                  <h1 className="font-bold text-lg">ContractorPro</h1>
                  <p className="text-xs text-slate-400">إدارة المقاولات</p>
                </div>
              )}
            </Link>
            <button
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-2 hover:bg-white/10 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* User info */}
        {session && !sidebarCollapsed && (
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold">
                {session.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{session.name}</p>
                <p className="text-xs text-slate-400 truncate">{session.email}</p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 p-3 overflow-y-auto">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              const expanded = expandedItems.includes(item.href);
              const hasChildren = item.children && item.children.length > 0;
              const badge = item.label === 'الإشعارات' ? unreadCount : item.badge;

              return (
                <li key={item.href}>
                  {hasChildren ? (
                    <>
                      <button
                        onClick={() => toggleExpanded(item.href)}
                        className={cn(
                          'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200',
                          active
                            ? 'bg-primary text-white shadow-lg shadow-primary/25'
                            : 'text-slate-300 hover:bg-white/10 hover:text-white'
                        )}
                      >
                        <Icon className="w-5 h-5 flex-shrink-0" />
                        {!sidebarCollapsed && (
                          <>
                            <span className="flex-1 text-right">{item.label}</span>
                            <ChevronDown
                              className={cn(
                                'w-4 h-4 transition-transform duration-200',
                                expanded && 'rotate-180'
                              )}
                            />
                          </>
                        )}
                      </button>
                      {!sidebarCollapsed && expanded && (
                        <ul className="mt-1 mr-4 pr-4 border-r border-white/10 space-y-1">
                          {item.children?.map((child) => {
                            const ChildIcon = child.icon;
                            const childActive = pathname === child.href;
                            return (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  className={cn(
                                    'flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200',
                                    childActive
                                      ? 'bg-white/15 text-white'
                                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                  )}
                                >
                                  <ChildIcon className="w-4 h-4" />
                                  <span className="text-sm">{child.label}</span>
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative',
                        active
                          ? 'bg-primary text-white shadow-lg shadow-primary/25'
                          : 'text-slate-300 hover:bg-white/10 hover:text-white'
                      )}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {!sidebarCollapsed && (
                        <>
                          <span className="flex-1 text-right">{item.label}</span>
                          {badge && badge > 0 && (
                            <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                              {badge > 99 ? '99+' : badge}
                            </span>
                          )}
                        </>
                      )}
                      {sidebarCollapsed && badge && badge > 0 && (
                        <span className="absolute top-1 left-1 w-2 h-2 bg-red-500 rounded-full" />
                      )}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Collapse toggle & Logout */}
        <div className="p-3 border-t border-white/10 space-y-2">
          <button
            onClick={toggleSidebarCollapse}
            className="hidden lg:flex w-full items-center justify-center gap-2 px-3 py-2 text-slate-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors"
          >
            <ChevronRight
              className={cn(
                'w-5 h-5 transition-transform duration-300',
                sidebarCollapsed && 'rotate-180'
              )}
            />
            {!sidebarCollapsed && <span className="text-sm">تصغير القائمة</span>}
          </button>
          <button
            onClick={handleLogout}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-xl transition-colors',
              sidebarCollapsed && 'justify-center'
            )}
          >
            <LogOut className="w-5 h-5" />
            {!sidebarCollapsed && <span>تسجيل الخروج</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
