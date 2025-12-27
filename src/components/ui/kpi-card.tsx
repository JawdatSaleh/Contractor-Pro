'use client';

import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Card } from './card';

interface KPICardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    label?: string;
    direction?: 'up' | 'down' | 'neutral';
  };
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
  onClick?: () => void;
}

const KPICard = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  variant = 'default',
  className,
  onClick,
}: KPICardProps) => {
  const variants = {
    default: {
      bg: 'bg-gray-100',
      icon: 'text-gray-600',
      trendUp: 'text-green-600 bg-green-50',
      trendDown: 'text-red-600 bg-red-50',
    },
    primary: {
      bg: 'bg-primary-100',
      icon: 'text-primary-600',
      trendUp: 'text-green-600 bg-green-50',
      trendDown: 'text-red-600 bg-red-50',
    },
    success: {
      bg: 'bg-green-100',
      icon: 'text-green-600',
      trendUp: 'text-green-600 bg-green-50',
      trendDown: 'text-red-600 bg-red-50',
    },
    warning: {
      bg: 'bg-amber-100',
      icon: 'text-amber-600',
      trendUp: 'text-green-600 bg-green-50',
      trendDown: 'text-red-600 bg-red-50',
    },
    danger: {
      bg: 'bg-red-100',
      icon: 'text-red-600',
      trendUp: 'text-green-600 bg-green-50',
      trendDown: 'text-red-600 bg-red-50',
    },
  };

  const currentVariant = variants[variant];
  const trendDirection = trend?.direction || (trend?.value && trend.value > 0 ? 'up' : trend?.value && trend.value < 0 ? 'down' : 'neutral');

  return (
    <Card
      className={cn(
        'transition-all duration-200',
        onClick && 'cursor-pointer hover:shadow-md hover:border-primary-200',
        className
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between">
        {icon && (
          <div className={cn('p-3 rounded-xl', currentVariant.bg)}>
            <div className={cn('h-6 w-6', currentVariant.icon)}>{icon}</div>
          </div>
        )}
        {trend && (
          <div
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium',
              trendDirection === 'up' && currentVariant.trendUp,
              trendDirection === 'down' && currentVariant.trendDown,
              trendDirection === 'neutral' && 'text-gray-600 bg-gray-100'
            )}
          >
            {trendDirection === 'up' && <TrendingUp className="h-3 w-3" />}
            {trendDirection === 'down' && <TrendingDown className="h-3 w-3" />}
            {trendDirection === 'neutral' && <Minus className="h-3 w-3" />}
            <span>
              {trend.value > 0 ? '+' : ''}
              {trend.value}%
            </span>
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="mt-1 text-2xl font-bold text-gray-900">{value}</p>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
        {trend?.label && (
          <p className="mt-1 text-xs text-gray-400">{trend.label}</p>
        )}
      </div>
    </Card>
  );
};

// Mini KPI for sidebars or compact views
interface MiniKPIProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: number;
  className?: string;
}

const MiniKPI = ({ title, value, icon, trend, className }: MiniKPIProps) => {
  return (
    <div className={cn('flex items-center gap-3 p-3 rounded-lg bg-gray-50', className)}>
      {icon && <div className="text-gray-500">{icon}</div>}
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 truncate">{title}</p>
        <p className="text-sm font-semibold text-gray-900">{value}</p>
      </div>
      {trend !== undefined && (
        <div
          className={cn(
            'text-xs font-medium',
            trend > 0 ? 'text-green-600' : trend < 0 ? 'text-red-600' : 'text-gray-500'
          )}
        >
          {trend > 0 ? '+' : ''}
          {trend}%
        </div>
      )}
    </div>
  );
};

// Stats Grid for dashboard
interface StatItem {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: { value: number; label?: string };
  variant?: KPICardProps['variant'];
  onClick?: () => void;
}

interface StatsGridProps {
  stats: StatItem[];
  columns?: 2 | 3 | 4;
  className?: string;
}

const StatsGrid = ({ stats, columns = 4, className }: StatsGridProps) => {
  const gridCols = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-4', gridCols[columns], className)}>
      {stats.map((stat, index) => (
        <KPICard
          key={index}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          trend={stat.trend}
          variant={stat.variant}
          onClick={stat.onClick}
        />
      ))}
    </div>
  );
};

export { KPICard, MiniKPI, StatsGrid };
