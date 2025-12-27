'use client';

import { useState, useMemo } from 'react';
import { cn, formatRelativeTime, getNotificationTypeColor } from '@/lib/utils';
import { useNotificationsStore } from '@/store';
import { Notification } from '@/types';
import {
  Bell,
  BellOff,
  Check,
  CheckCheck,
  Trash2,
  Filter,
  Info,
  AlertTriangle,
  AlertCircle,
  CheckCircle,
  Search,
} from 'lucide-react';

type NotificationType = 'all' | 'info' | 'warning' | 'error' | 'success';

export default function NotificationsPage() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, deleteNotification } =
    useNotificationsStore();
  const [filter, setFilter] = useState<NotificationType>('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [search, setSearch] = useState('');

  const filteredNotifications = useMemo(() => {
    return notifications.filter((notification) => {
      const matchesFilter = filter === 'all' || notification.type === filter;
      const matchesUnread = !showUnreadOnly || !notification.readAt;
      const matchesSearch =
        search === '' ||
        notification.title.toLowerCase().includes(search.toLowerCase()) ||
        notification.message.toLowerCase().includes(search.toLowerCase());
      return matchesFilter && matchesUnread && matchesSearch;
    });
  }, [notifications, filter, showUnreadOnly, search]);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const stats = useMemo(() => {
    return {
      total: notifications.length,
      unread: unreadCount,
      info: notifications.filter((n) => n.type === 'info').length,
      warning: notifications.filter((n) => n.type === 'warning').length,
      error: notifications.filter((n) => n.type === 'error').length,
      success: notifications.filter((n) => n.type === 'success').length,
    };
  }, [notifications, unreadCount]);

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">إجمالي الإشعارات</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">غير مقروءة</p>
          <p className="text-2xl font-bold text-primary mt-1">{stats.unread}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">تحذيرات</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{stats.warning}</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
          <p className="text-sm text-slate-500">أخطاء</p>
          <p className="text-2xl font-bold text-red-600 mt-1">{stats.error}</p>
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
              placeholder="بحث في الإشعارات..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-10 pl-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 w-full sm:w-auto flex-wrap">
            {/* Filter Buttons */}
            <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden">
              {(['all', 'info', 'warning', 'error', 'success'] as NotificationType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={cn(
                    'px-3 py-2 text-sm transition-colors',
                    filter === type ? 'bg-primary text-white' : 'hover:bg-slate-50'
                  )}
                >
                  {type === 'all'
                    ? 'الكل'
                    : type === 'info'
                    ? 'معلومات'
                    : type === 'warning'
                    ? 'تحذير'
                    : type === 'error'
                    ? 'خطأ'
                    : 'نجاح'}
                </button>
              ))}
            </div>

            {/* Unread Toggle */}
            <button
              onClick={() => setShowUnreadOnly(!showUnreadOnly)}
              className={cn(
                'flex items-center gap-2 px-4 py-2.5 border rounded-xl transition-colors',
                showUnreadOnly
                  ? 'bg-primary text-white border-primary'
                  : 'border-slate-200 hover:bg-slate-50'
              )}
            >
              {showUnreadOnly ? <BellOff className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
              <span className="text-sm">غير مقروء</span>
            </button>

            {/* Mark All as Read */}
            {unreadCount > 0 && (
              <button
                onClick={() => markAllAsRead()}
                className="flex items-center gap-2 px-4 py-2.5 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
              >
                <CheckCheck className="w-4 h-4" />
                <span className="text-sm">تحديد الكل كمقروء</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-100">
          <Bell className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-slate-800 mb-2">لا توجد إشعارات</h3>
          <p className="text-slate-500">
            {search || filter !== 'all' || showUnreadOnly
              ? 'لا توجد إشعارات تطابق معايير البحث'
              : 'صندوق الإشعارات فارغ'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden divide-y divide-slate-100">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={cn(
                'p-4 hover:bg-slate-50 transition-colors',
                !notification.readAt && 'bg-primary/5'
              )}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0',
                    notification.type === 'info' && 'bg-blue-100',
                    notification.type === 'warning' && 'bg-amber-100',
                    notification.type === 'error' && 'bg-red-100',
                    notification.type === 'success' && 'bg-green-100'
                  )}
                >
                  {getTypeIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="font-medium text-slate-800">{notification.title}</h4>
                      <p className="text-sm text-slate-600 mt-1">{notification.message}</p>
                      <p className="text-xs text-slate-400 mt-2">
                        {formatRelativeTime(notification.createdAt)}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {!notification.readAt && (
                        <button
                          onClick={() => markAsRead(notification.id)}
                          className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                          title="تحديد كمقروء"
                        >
                          <Check className="w-4 h-4 text-slate-500" />
                        </button>
                      )}
                      <button
                        onClick={() => deleteNotification(notification.id)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="حذف"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Unread Indicator */}
                {!notification.readAt && (
                  <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2" />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
