'use client';

import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  lines?: number;
}

const Skeleton = ({
  className,
  variant = 'rectangular',
  width,
  height,
  lines = 1,
  ...props
}: SkeletonProps) => {
  const baseStyles = 'bg-gray-200 animate-shimmer bg-gradient-to-l from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%]';

  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
  };

  const style: React.CSSProperties = {
    width: width,
    height: height,
  };

  if (variant === 'text' && lines > 1) {
    return (
      <div className={cn('space-y-2', className)} {...props}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(baseStyles, variants.text)}
            style={{
              width: i === lines - 1 ? '75%' : '100%',
              height: height || undefined,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(baseStyles, variants[variant], className)}
      style={style}
      {...props}
    />
  );
};

// Skeleton presets
const CardSkeleton = ({ className }: { className?: string }) => (
  <div className={cn('p-6 rounded-xl border border-gray-200 bg-white', className)}>
    <div className="flex items-center gap-4 mb-4">
      <Skeleton variant="circular" width={48} height={48} />
      <div className="flex-1 space-y-2">
        <Skeleton variant="text" width="60%" />
        <Skeleton variant="text" width="40%" />
      </div>
    </div>
    <Skeleton variant="text" lines={3} />
  </div>
);

const TableRowSkeleton = ({ columns = 5 }: { columns?: number }) => (
  <tr className="border-b border-gray-100">
    {Array.from({ length: columns }).map((_, i) => (
      <td key={i} className="p-4">
        <Skeleton variant="text" width={i === 0 ? '80%' : '60%'} />
      </td>
    ))}
  </tr>
);

const TableSkeleton = ({
  rows = 5,
  columns = 5,
}: {
  rows?: number;
  columns?: number;
}) => (
  <div className="rounded-xl border border-gray-200 overflow-hidden">
    <table className="w-full">
      <thead className="bg-gray-50">
        <tr>
          {Array.from({ length: columns }).map((_, i) => (
            <th key={i} className="p-4 text-right">
              <Skeleton variant="text" width="60%" />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, i) => (
          <TableRowSkeleton key={i} columns={columns} />
        ))}
      </tbody>
    </table>
  </div>
);

const KPICardSkeleton = () => (
  <div className="p-6 rounded-xl border border-gray-200 bg-white">
    <div className="flex items-center justify-between mb-4">
      <Skeleton variant="circular" width={40} height={40} />
      <Skeleton variant="text" width={60} />
    </div>
    <Skeleton variant="text" width="40%" className="h-8 mb-2" />
    <Skeleton variant="text" width="60%" />
  </div>
);

export { Skeleton, CardSkeleton, TableSkeleton, TableRowSkeleton, KPICardSkeleton };
