'use client';

import React, { useState } from 'react';
import { Check, Minus, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { MEDIA_QUERIES } from '@/constants/breakpoints';

const comparisonFeatures = [
  { name: 'Data Sources', starter: '10', pro: '50', enterprise: 'Unlimited' },
  { name: 'API Calls/month', starter: '1,000', pro: '50,000', enterprise: 'Unlimited' },
  { name: 'Team Members', starter: '2', pro: '10', enterprise: 'Unlimited' },
  { name: 'Custom Dashboards', starter: '3', pro: '25', enterprise: 'Unlimited' },
  { name: 'Data Retention', starter: '30 days', pro: '1 year', enterprise: '5 years' },
  { name: 'Real-time Data', starter: false, pro: true, enterprise: true },
  { name: 'Custom Reports', starter: false, pro: true, enterprise: true },
  { name: 'Priority Support', starter: false, pro: false, enterprise: true },
  { name: 'SLA Guarantee', starter: false, pro: false, enterprise: true },
  { name: 'Dedicated Account Manager', starter: false, pro: false, enterprise: true },
];

function FeatureValue({ value }: { value: string | boolean }) {
  if (typeof value === 'boolean') {
    return value ? (
      <Check className="h-5 w-5 text-emerald-500 mx-auto" />
    ) : (
      <Minus className="h-5 w-5 text-slate-300 mx-auto" />
    );
  }
  return <span className="text-sm font-medium text-slate-700">{value}</span>;
}

export default function FeatureComparison() {
  const isMobile = useMediaQuery(MEDIA_QUERIES.mobile);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (isMobile) {
    // Accordion view for mobile
    return (
      <div className="space-y-2">
        {comparisonFeatures.map((feature, i) => (
          <div key={feature.name} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-slate-700"
              aria-expanded={openIndex === i}
            >
              {feature.name}
              <ChevronDown className={cn('h-4 w-4 transition-transform', openIndex === i && 'rotate-180')} />
            </button>
            {openIndex === i && (
              <div className="px-4 pb-3 space-y-2 border-t border-slate-100 pt-3">
                {(['Starter', 'Professional', 'Enterprise'] as const).map((tier) => {
                  const key = tier === 'Starter' ? 'starter' : tier === 'Professional' ? 'pro' : 'enterprise';
                  return (
                    <div key={tier} className="flex justify-between items-center text-sm">
                      <span className="text-slate-500">{tier}</span>
                      <FeatureValue value={feature[key]} />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // Table view for desktop
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="text-left px-6 py-4 text-sm font-semibold text-slate-700">Feature</th>
            <th className="text-center px-6 py-4 text-sm font-semibold text-slate-700">Starter</th>
            <th className="text-center px-6 py-4 text-sm font-semibold text-blue-600 bg-blue-50/50">Professional</th>
            <th className="text-center px-6 py-4 text-sm font-semibold text-slate-700">Enterprise</th>
          </tr>
        </thead>
        <tbody>
          {comparisonFeatures.map((feature, i) => (
            <tr key={feature.name} className={cn('border-b border-slate-100', i % 2 === 0 && 'bg-slate-50/30')}>
              <td className="px-6 py-3 text-sm text-slate-600">{feature.name}</td>
              <td className="px-6 py-3 text-center"><FeatureValue value={feature.starter} /></td>
              <td className="px-6 py-3 text-center bg-blue-50/20"><FeatureValue value={feature.pro} /></td>
              <td className="px-6 py-3 text-center"><FeatureValue value={feature.enterprise} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
