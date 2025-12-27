'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { ChevronDown, Check } from 'lucide-react';

interface DropdownProps {
  trigger: React.ReactNode;
  children: React.ReactNode;
  align?: 'start' | 'end' | 'center';
  className?: string;
}

const Dropdown = ({ trigger, children, align = 'start', className }: DropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const alignments = {
    start: 'right-0',
    end: 'left-0',
    center: 'left-1/2 -translate-x-1/2',
  };

  return (
    <div ref={dropdownRef} className={cn('relative inline-block', className)}>
      <div onClick={() => setIsOpen(!isOpen)} className="cursor-pointer">
        {trigger}
      </div>
      {isOpen && (
        <div
          className={cn(
            'absolute top-full mt-2 min-w-[200px] bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-50 animate-fade-in',
            alignments[align]
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
};

interface DropdownItemProps {
  onClick?: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
  variant?: 'default' | 'danger';
  disabled?: boolean;
  selected?: boolean;
}

const DropdownItem = ({
  onClick,
  icon,
  children,
  variant = 'default',
  disabled = false,
  selected = false,
}: DropdownItemProps) => {
  const variants = {
    default: 'text-gray-700 hover:bg-gray-50',
    danger: 'text-red-600 hover:bg-red-50',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'w-full flex items-center gap-3 px-4 py-2.5 text-sm text-right transition-colors',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        selected && 'bg-primary-50 text-primary-700'
      )}
    >
      {icon && <span className="flex-shrink-0 w-5 h-5">{icon}</span>}
      <span className="flex-1">{children}</span>
      {selected && <Check className="h-4 w-4" />}
    </button>
  );
};

const DropdownDivider = () => (
  <div className="my-1 border-t border-gray-100" />
);

const DropdownLabel = ({ children }: { children: React.ReactNode }) => (
  <div className="px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider">
    {children}
  </div>
);

// Select Dropdown variant
interface SelectDropdownOption {
  value: string;
  label: string;
  icon?: React.ReactNode;
}

interface SelectDropdownProps {
  value: string;
  options: SelectDropdownOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

const SelectDropdown = ({
  value,
  options,
  onChange,
  placeholder = 'اختر...',
  className,
}: SelectDropdownProps) => {
  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <Dropdown
      align="start"
      className={className}
      trigger={
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 rounded-lg hover:border-gray-400 transition-colors">
          {selectedOption?.icon}
          <span className="text-sm text-gray-700">
            {selectedOption?.label || placeholder}
          </span>
          <ChevronDown className="h-4 w-4 text-gray-400" />
        </button>
      }
    >
      {options.map((option) => (
        <DropdownItem
          key={option.value}
          icon={option.icon}
          selected={option.value === value}
          onClick={() => onChange(option.value)}
        >
          {option.label}
        </DropdownItem>
      ))}
    </Dropdown>
  );
};

export {
  Dropdown,
  DropdownItem,
  DropdownDivider,
  DropdownLabel,
  SelectDropdown,
};
