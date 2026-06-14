'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { ButtonProps } from '@/types/components';

const variantClasses: Record<string, string> = {
  primary:
    'bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg active:bg-blue-800',
  secondary:
    'bg-slate-700 hover:bg-slate-800 text-white shadow-md hover:shadow-lg active:bg-slate-900',
  outline:
    'border-2 border-blue-600 text-blue-600 hover:bg-blue-50 active:bg-blue-100',
  ghost:
    'text-slate-700 hover:bg-slate-100 active:bg-slate-200',
  danger:
    'bg-red-600 hover:bg-red-700 text-white shadow-md hover:shadow-lg active:bg-red-800',
};

const sizeClasses: Record<string, string> = {
  sm: 'px-3 py-1.5 text-sm rounded-md gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-lg gap-2',
  lg: 'px-7 py-3.5 text-base rounded-lg gap-2.5',
};

const iconOnlySizeClasses: Record<string, string> = {
  sm: 'p-1.5',
  md: 'p-2.5',
  lg: 'p-3.5',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  iconPosition = 'left',
  children,
  className,
  disabled,
  type = 'button',
  ...props
}: ButtonProps) {
  const isDisabled = disabled || isLoading;
  const isIconOnly = iconPosition === 'icon-only';

  if (process.env.NODE_ENV !== 'production' && isIconOnly && !props['aria-label']) {
    console.warn(
      '[Button] Icon-only buttons must have an aria-label for accessibility. ' +
      'Pass aria-label="<description>" to the Button component.'
    );
  }

  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 ease-in-out',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
        'disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none disabled:shadow-none',
        variantClasses[variant],
        isIconOnly ? iconOnlySizeClasses[size] : sizeClasses[size],
        className
      )}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      {...props}
    >
      {isLoading && (
        <Loader2 className="h-4 w-4 animate-spin" role="status" aria-label="Loading" />
      )}
      {!isLoading && icon && iconPosition === 'left' && icon}
      {!isIconOnly && children}
      {!isLoading && icon && iconPosition === 'right' && icon}
    </button>
  );
}
