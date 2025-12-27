'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn, formatRelativeTime } from '@/lib/utils';
import { useUIStore, useAuthStore, useNotificationsStore } from '@/store';
import {
  Menu,
  Bell,
  Search,
  User,
  Settings,
  LogOut,
  ChevronDown,
  Moon,
  Sun,
  Check,
  X,
} from 'lucide-react';

const pathTitles: Record<string, string> = {
  '/app/dashboard': 'لوحة التحكم',
  '/app/projects': 'المشاريع',
  '/app/projects/new': 'مشروع جديد',
  '/app/finance': 'المالية',
  '/app/finance/invoices': 'الفواتير',
  '/app/finance/quotes': 'عروض الأسعار',
  '/app/finance/payments': 'المدفوعات',
  '/app/finance/expenses': 'المصروفات',
  '/app/finance/liabilities': 'الالتزامات',
  '/app/hr': 'الموارد البشرية',
  '/app/notifications': 'الإشعارات',
  '/app/settings': 'الإعدادات',
  '/app/profile': 'الملف الشخصي',
};

export function Header() {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarOpen } = useUIStore();
  const { session, logout } = useAuthStore();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotificationsStore();
  
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const pageTitle = pathTitles[pathname] || 'ContractorPro';
  const recentNotifications = notifications.slice(0, 5);

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 h-16 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 z-30 transition-all duration-300',
        sidebarCollapsed ? 'right-20' : 'right-72',
        'max-lg:right-0'
      )}
    >
      <div className="h-full px-4 lg:px-6 flex items-center justify-between gap-4">
        {/* Right side - Menu & Title */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <Menu className="w-5 h-5 text-slate-600" />
          </button>
          
          <div>
            <h1 className="text-lg font-bold text-slate-800">{pageTitle}</h1>
            <p className="text-xs text-slate-500 hidden sm:block">
              {new Date().toLocaleDateString('ar-SA', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
        </div>

        {/* Left side - Actions */}
        <div className="flex items-center gap-2">
          {/* Search */}
          <div className="relative">
            {showSearch ? (
              <div className="flex items-center gap-2 bg-slate-100 rounded-xl px-3 py-2">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث..."
                  className="bg-transparent border-none outline-none text-sm w-40 lg:w-60"
                  autoFocus
                />
                <button onClick={() => setShowSearch(false)}>
                  <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowSearch(true)}
                className="p-2.5 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <Search className="w-5 h-5 text-slate-600" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              className="relative p-2.5 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <Bell className="w-5 h-5 text-slate-600" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowNotifications(false)}
                />
                <div className="absolute left-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                  <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                    <h3 className="font-bold text-slate-800">الإشعارات</h3>
                    {unreadCount > 0 && (
                      <button
                        onClick={() => markAllAsRead()}
                        className="text-xs text-primary hover:underline"
                      >
                        تحديد الكل كمقروء
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {recentNotifications.length === 0 ? (
                      <div className="p-8 text-center text-slate-500">
                        <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">لا توجد إشعارات</p>
                      </div>
                    ) : (
                      recentNotifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={cn(
                            'p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer',
                            !notification.readAt && 'bg-primary/5'
                          )}
                          onClick={() => markAsRead(notification.id)}
                        >
                          <div className="flex items-start gap-3">
                            <div
                              className={cn(
                                'w-2 h-2 rounded-full mt-2 flex-shrink-0',
                                notification.type === 'info' && 'bg-blue-500',
                                notification.type === 'warning' && 'bg-amber-500',
                                notification.type === 'error' && 'bg-red-500',
                                notification.type === 'success' && 'bg-green-500'
                              )}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-slate-800 truncate">
                                {notification.title}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">
                                {notification.message}
                              </p>
                              <p className="text-xs text-slate-400 mt-1">
                                {formatRelativeTime(notification.createdAt)}
                              </p>
                            </div>
                            {!notification.readAt && (
                              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <Link
                    href="/app/notifications"
                    className="block p-3 text-center text-sm text-primary font-medium hover:bg-slate-50 transition-colors"
                    onClick={() => setShowNotifications(false)}
                  >
                    عرض جميع الإشعارات
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
              className="flex items-center gap-2 p-1.5 hover:bg-slate-100 rounded-xl transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/70 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {session?.name?.charAt(0) || 'U'}
              </div>
              <ChevronDown className="w-4 h-4 text-slate-400 hidden sm:block" />
            </button>

            {/* User Dropdown */}
            {showUserMenu && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setShowUserMenu(false)}
                />
                <div className="absolute left-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-200 z-50 overflow-hidden">
                  <div className="p-4 border-b border-slate-100">
                    <p className="font-bold text-slate-800">{session?.name}</p>
                    <p className="text-xs text-slate-500">{session?.email}</p>
                  </div>
                  <div className="p-2">
                    <Link
                      href="/app/profile"
                      className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <User className="w-4 h-4" />
                      <span className="text-sm">الملف الشخصي</span>
                    </Link>
                    <Link
                      href="/app/settings"
                      className="flex items-center gap-3 px-3 py-2.5 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
                      onClick={() => setShowUserMenu(false)}
                    >
                      <Settings className="w-4 h-4" />
                      <span className="text-sm">الإعدادات</span>
                    </Link>
                  </div>
                  <div className="p-2 border-t border-slate-100">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-3 py-2.5 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span className="text-sm">تسجيل الخروج</span>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
