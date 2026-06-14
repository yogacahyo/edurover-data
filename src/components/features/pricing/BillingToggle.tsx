'use client';

import React from 'react';
import { cn } from '@/lib/cn';

interface BillingToggleProps {
  billingPeriod: 'monthly' | 'yearly';
  onChange: (period: 'monthly' | 'yearly') => void;
}

export default function BillingToggle({ billingPeriod, onChange }: BillingToggleProps) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span
        className={cn(
          'text-sm font-medium transition-colors',
          billingPeriod === 'monthly' ? 'text-slate-900' : 'text-slate-400'
        )}
      >
        Monthly
      </span>
      <button
        onClick={() => onChange(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
        className="relative w-14 h-7 rounded-full bg-blue-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
        role="switch"
        aria-checked={billingPeriod === 'yearly'}
        aria-label="Toggle billing period"
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white shadow-sm transition-transform duration-200',
            billingPeriod === 'yearly' && 'translate-x-7'
          )}
        />
      </button>
      <span
        className={cn(
          'text-sm font-medium transition-colors',
          billingPeriod === 'yearly' ? 'text-slate-900' : 'text-slate-400'
        )}
      >
        Yearly
      </span>
      {billingPeriod === 'yearly' && (
        <span className="px-2.5 py-0.5 text-xs font-semibold bg-emerald-100 text-emerald-700 rounded-full">
          Save 20%
        </span>
      )}
    </div>
  );
}
