'use client';

import { createContext, useContext, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface TabsContextValue {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

const useTabs = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error('Tabs components must be used within a Tabs provider');
  }
  return context;
};

interface TabsProps {
  defaultTab: string;
  children: React.ReactNode;
  className?: string;
  onChange?: (tab: string) => void;
}

const Tabs = ({ defaultTab, children, className, onChange }: TabsProps) => {
  const [activeTab, setActiveTabState] = useState(defaultTab);

  const setActiveTab = useCallback(
    (tab: string) => {
      setActiveTabState(tab);
      onChange?.(tab);
    },
    [onChange]
  );

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div className={cn('w-full', className)}>{children}</div>
    </TabsContext.Provider>
  );
};

interface TabsListProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'pills' | 'underline';
}

const TabsList = ({ children, className, variant = 'default' }: TabsListProps) => {
  const variants = {
    default: 'bg-gray-100 p-1 rounded-lg',
    pills: 'gap-2',
    underline: 'border-b border-gray-200 gap-4',
  };

  return (
    <div
      className={cn(
        'flex items-center',
        variants[variant],
        className
      )}
      role="tablist"
    >
      {children}
    </div>
  );
};

interface TabsTriggerProps {
  value: string;
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
  icon?: React.ReactNode;
  badge?: string | number;
  variant?: 'default' | 'pills' | 'underline';
}

const TabsTrigger = ({
  value,
  children,
  className,
  disabled = false,
  icon,
  badge,
  variant = 'default',
}: TabsTriggerProps) => {
  const { activeTab, setActiveTab } = useTabs();
  const isActive = activeTab === value;

  const baseStyles = 'flex items-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    default: cn(
      'px-4 py-2 rounded-md text-sm',
      isActive
        ? 'bg-white text-gray-900 shadow-sm'
        : 'text-gray-600 hover:text-gray-900'
    ),
    pills: cn(
      'px-4 py-2 rounded-full text-sm',
      isActive
        ? 'bg-primary-600 text-white'
        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
    ),
    underline: cn(
      'px-1 py-3 text-sm border-b-2 -mb-px',
      isActive
        ? 'border-primary-600 text-primary-600'
        : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
    ),
  };

  return (
    <button
      role="tab"
      aria-selected={isActive}
      aria-controls={`panel-${value}`}
      tabIndex={isActive ? 0 : -1}
      disabled={disabled}
      onClick={() => setActiveTab(value)}
      className={cn(baseStyles, variants[variant], className)}
    >
      {icon}
      {children}
      {badge !== undefined && (
        <span
          className={cn(
            'px-2 py-0.5 text-xs font-medium rounded-full',
            isActive
              ? variant === 'pills'
                ? 'bg-white/20 text-white'
                : 'bg-primary-100 text-primary-700'
              : 'bg-gray-200 text-gray-600'
          )}
        >
          {badge}
        </span>
      )}
    </button>
  );
};

interface TabsContentProps {
  value: string;
  children: React.ReactNode;
  className?: string;
}

const TabsContent = ({ value, children, className }: TabsContentProps) => {
  const { activeTab } = useTabs();

  if (activeTab !== value) return null;

  return (
    <div
      role="tabpanel"
      id={`panel-${value}`}
      aria-labelledby={`tab-${value}`}
      tabIndex={0}
      className={cn('mt-4 focus:outline-none animate-fade-in', className)}
    >
      {children}
    </div>
  );
};

export { Tabs, TabsList, TabsTrigger, TabsContent };
