'use client';

import { cn } from '@/lib/utils';
import { FileQuestion, Inbox, Search, FolderOpen, Users, Receipt, Building2 } from 'lucide-react';
import { Button } from './button';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  variant?: 'default' | 'search' | 'projects' | 'invoices' | 'employees' | 'notifications';
  className?: string;
}

const defaultIcons = {
  default: Inbox,
  search: Search,
  projects: Building2,
  invoices: Receipt,
  employees: Users,
  notifications: FileQuestion,
};

const EmptyState = ({
  icon,
  title,
  description,
  action,
  variant = 'default',
  className,
}: EmptyStateProps) => {
  const DefaultIcon = defaultIcons[variant];

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center py-16 px-4 text-center',
        className
      )}
    >
      <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
        {icon || <DefaultIcon className="h-8 w-8 text-gray-400" />}
      </div>
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-gray-500 max-w-sm mb-6">{description}</p>
      )}
      {action && (
        <Button variant="primary" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </div>
  );
};

// Pre-configured empty states
const NoDataState = ({ onAction }: { onAction?: () => void }) => (
  <EmptyState
    title="لا توجد بيانات"
    description="لم يتم العثور على أي بيانات. ابدأ بإضافة بيانات جديدة."
    action={onAction ? { label: 'إضافة جديد', onClick: onAction } : undefined}
  />
);

const NoSearchResultsState = ({ query }: { query?: string }) => (
  <EmptyState
    variant="search"
    title="لا توجد نتائج"
    description={
      query
        ? `لم يتم العثور على نتائج تطابق "${query}". جرب البحث بكلمات مختلفة.`
        : 'لم يتم العثور على نتائج. جرب البحث بكلمات مختلفة.'
    }
  />
);

const NoProjectsState = ({ onAction }: { onAction?: () => void }) => (
  <EmptyState
    variant="projects"
    title="لا توجد مشاريع"
    description="لم تقم بإنشاء أي مشاريع بعد. ابدأ بإنشاء مشروعك الأول."
    action={onAction ? { label: 'إنشاء مشروع', onClick: onAction } : undefined}
  />
);

const NoInvoicesState = ({ onAction }: { onAction?: () => void }) => (
  <EmptyState
    variant="invoices"
    title="لا توجد فواتير"
    description="لم تقم بإنشاء أي فواتير بعد. ابدأ بإنشاء فاتورتك الأولى."
    action={onAction ? { label: 'إنشاء فاتورة', onClick: onAction } : undefined}
  />
);

const NoEmployeesState = ({ onAction }: { onAction?: () => void }) => (
  <EmptyState
    variant="employees"
    title="لا يوجد موظفون"
    description="لم تقم بإضافة أي موظفين بعد. ابدأ بإضافة موظفك الأول."
    action={onAction ? { label: 'إضافة موظف', onClick: onAction } : undefined}
  />
);

const NoNotificationsState = () => (
  <EmptyState
    variant="notifications"
    title="لا توجد إشعارات"
    description="أنت على اطلاع! لا توجد إشعارات جديدة في الوقت الحالي."
  />
);

export {
  EmptyState,
  NoDataState,
  NoSearchResultsState,
  NoProjectsState,
  NoInvoicesState,
  NoEmployeesState,
  NoNotificationsState,
};
