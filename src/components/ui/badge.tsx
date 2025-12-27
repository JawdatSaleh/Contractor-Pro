'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', dot = false, children, ...props }, ref) => {
    const variants = {
      default: 'bg-gray-100 text-gray-700 border-gray-200',
      success: 'bg-green-100 text-green-700 border-green-200',
      warning: 'bg-amber-100 text-amber-700 border-amber-200',
      danger: 'bg-red-100 text-red-700 border-red-200',
      info: 'bg-blue-100 text-blue-700 border-blue-200',
      outline: 'bg-transparent border-gray-300 text-gray-700',
    };

    const dotColors = {
      default: 'bg-gray-500',
      success: 'bg-green-500',
      warning: 'bg-amber-500',
      danger: 'bg-red-500',
      info: 'bg-blue-500',
      outline: 'bg-gray-500',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-xs',
      md: 'px-2.5 py-1 text-xs',
      lg: 'px-3 py-1.5 text-sm',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center gap-1.5 font-medium rounded-full border transition-colors',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span className={cn('w-1.5 h-1.5 rounded-full', dotColors[variant])} />
        )}
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

// Status Badge specifically for project/invoice statuses
interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md' | 'lg';
}

const statusConfig: Record<string, { variant: BadgeProps['variant']; label: string }> = {
  // Project statuses
  planning: { variant: 'info', label: 'تخطيط' },
  in_progress: { variant: 'warning', label: 'قيد التنفيذ' },
  completed: { variant: 'success', label: 'مكتمل' },
  on_hold: { variant: 'default', label: 'متوقف' },
  delayed: { variant: 'danger', label: 'متأخر' },
  
  // Invoice statuses
  draft: { variant: 'default', label: 'مسودة' },
  approved: { variant: 'info', label: 'معتمدة' },
  sent: { variant: 'info', label: 'مرسلة' },
  paid: { variant: 'success', label: 'مدفوعة' },
  overdue: { variant: 'danger', label: 'متأخرة' },
  cancelled: { variant: 'default', label: 'ملغاة' },
  
  // Quote statuses
  pending: { variant: 'warning', label: 'معلق' },
  accepted: { variant: 'success', label: 'مقبول' },
  rejected: { variant: 'danger', label: 'مرفوض' },
  expired: { variant: 'default', label: 'منتهي' },
  
  // Payment statuses
  failed: { variant: 'danger', label: 'فشل' },
  refunded: { variant: 'info', label: 'مسترد' },
  
  // Employee statuses
  active: { variant: 'success', label: 'نشط' },
  inactive: { variant: 'default', label: 'غير نشط' },
  on_leave: { variant: 'info', label: 'في إجازة' },
  
  // Risk levels
  low: { variant: 'success', label: 'منخفض' },
  medium: { variant: 'warning', label: 'متوسط' },
  high: { variant: 'danger', label: 'مرتفع' },
};

const StatusBadge = ({ status, size = 'md' }: StatusBadgeProps) => {
  const config = statusConfig[status] || { variant: 'default', label: status };
  
  return (
    <Badge variant={config.variant} size={size} dot>
      {config.label}
    </Badge>
  );
};

export { Badge, StatusBadge };
