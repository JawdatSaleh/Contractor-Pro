'use client';

import { forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Check, Minus } from 'lucide-react';

// Checkbox Component
interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  description?: string;
  error?: string;
  indeterminate?: boolean;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, description, error, indeterminate, id, ...props }, ref) => {
    const checkboxId = id || label?.replace(/\s+/g, '-').toLowerCase();

    return (
      <div className={cn('flex items-start gap-3', className)}>
        <div className="relative flex items-center">
          <input
            ref={ref}
            id={checkboxId}
            type="checkbox"
            className="peer sr-only"
            {...props}
          />
          <div
            className={cn(
              'h-5 w-5 rounded border-2 border-gray-300 transition-all duration-200',
              'peer-checked:bg-primary-600 peer-checked:border-primary-600',
              'peer-focus:ring-2 peer-focus:ring-primary-500/20',
              'peer-disabled:opacity-50 peer-disabled:cursor-not-allowed',
              error && 'border-red-500'
            )}
          >
            {indeterminate ? (
              <Minus className="h-full w-full p-0.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
            ) : (
              <Check className="h-full w-full p-0.5 text-white opacity-0 peer-checked:opacity-100 transition-opacity" />
            )}
          </div>
          <label
            htmlFor={checkboxId}
            className="absolute inset-0 cursor-pointer peer-disabled:cursor-not-allowed"
          />
        </div>
        {(label || description) && (
          <div className="flex-1 pt-0.5">
            {label && (
              <label
                htmlFor={checkboxId}
                className={cn(
                  'text-sm font-medium text-gray-700 cursor-pointer',
                  props.disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-sm text-gray-500 mt-0.5">{description}</p>
            )}
            {error && <p className="text-sm text-red-600 mt-0.5">{error}</p>}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

// Switch Component
interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  description?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Switch = forwardRef<HTMLInputElement, SwitchProps>(
  ({ className, label, description, size = 'md', id, ...props }, ref) => {
    const switchId = id || label?.replace(/\s+/g, '-').toLowerCase();

    const sizes = {
      sm: { track: 'h-5 w-9', thumb: 'h-4 w-4', translate: 'peer-checked:-translate-x-4' },
      md: { track: 'h-6 w-11', thumb: 'h-5 w-5', translate: 'peer-checked:-translate-x-5' },
      lg: { track: 'h-7 w-14', thumb: 'h-6 w-6', translate: 'peer-checked:-translate-x-7' },
    };

    return (
      <div className={cn('flex items-center justify-between gap-4', className)}>
        {(label || description) && (
          <div className="flex-1">
            {label && (
              <label
                htmlFor={switchId}
                className={cn(
                  'text-sm font-medium text-gray-700 cursor-pointer',
                  props.disabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {label}
              </label>
            )}
            {description && (
              <p className="text-sm text-gray-500 mt-0.5">{description}</p>
            )}
          </div>
        )}
        <div className="relative inline-flex items-center">
          <input
            ref={ref}
            id={switchId}
            type="checkbox"
            role="switch"
            className="peer sr-only"
            {...props}
          />
          <div
            className={cn(
              'rounded-full bg-gray-200 transition-colors duration-200',
              'peer-checked:bg-primary-600',
              'peer-focus:ring-2 peer-focus:ring-primary-500/20',
              'peer-disabled:opacity-50 peer-disabled:cursor-not-allowed',
              sizes[size].track
            )}
          />
          <div
            className={cn(
              'absolute right-0.5 bg-white rounded-full shadow-sm transition-transform duration-200',
              sizes[size].thumb,
              sizes[size].translate
            )}
          />
          <label
            htmlFor={switchId}
            className="absolute inset-0 cursor-pointer peer-disabled:cursor-not-allowed"
          />
        </div>
      </div>
    );
  }
);

Switch.displayName = 'Switch';

// Radio Group
interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

interface RadioGroupProps {
  name: string;
  value: string;
  options: RadioOption[];
  onChange: (value: string) => void;
  orientation?: 'horizontal' | 'vertical';
  className?: string;
}

const RadioGroup = ({
  name,
  value,
  options,
  onChange,
  orientation = 'vertical',
  className,
}: RadioGroupProps) => {
  return (
    <div
      className={cn(
        'flex gap-4',
        orientation === 'vertical' ? 'flex-col' : 'flex-row flex-wrap',
        className
      )}
      role="radiogroup"
    >
      {options.map((option) => (
        <div key={option.value} className="flex items-start gap-3">
          <div className="relative flex items-center">
            <input
              type="radio"
              id={`${name}-${option.value}`}
              name={name}
              value={option.value}
              checked={value === option.value}
              disabled={option.disabled}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <div
              className={cn(
                'h-5 w-5 rounded-full border-2 border-gray-300 transition-all duration-200',
                'peer-checked:border-primary-600',
                'peer-focus:ring-2 peer-focus:ring-primary-500/20',
                'peer-disabled:opacity-50 peer-disabled:cursor-not-allowed'
              )}
            >
              <div
                className={cn(
                  'h-full w-full rounded-full scale-0 bg-primary-600 transition-transform duration-200',
                  'peer-checked:scale-50'
                )}
              />
            </div>
            <label
              htmlFor={`${name}-${option.value}`}
              className="absolute inset-0 cursor-pointer peer-disabled:cursor-not-allowed"
            />
          </div>
          <div className="flex-1 pt-0.5">
            <label
              htmlFor={`${name}-${option.value}`}
              className={cn(
                'text-sm font-medium text-gray-700 cursor-pointer',
                option.disabled && 'opacity-50 cursor-not-allowed'
              )}
            >
              {option.label}
            </label>
            {option.description && (
              <p className="text-sm text-gray-500 mt-0.5">{option.description}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export { Checkbox, Switch, RadioGroup };
