'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import Jumbotron from '@/components/ui/Jumbotron';
import BillingToggle from '@/components/features/pricing/BillingToggle';
import PricingCard from '@/components/features/pricing/PricingCard';
import FeatureComparison from '@/components/features/pricing/FeatureComparison';
import { cn } from '@/lib/cn';

const tiers = [
  {
    tier: 'Starter' as const,
    price: { monthly: 29, yearly: 278 },
    features: [
      '10 Data Sources',
      '1,000 API Calls/month',
      '2 Team Members',
      '3 Custom Dashboards',
      '30 days Data Retention',
      'Email Support',
    ],
    isPopular: false,
  },
  {
    tier: 'Professional' as const,
    price: { monthly: 99, yearly: 950 },
    features: [
      '50 Data Sources',
      '50,000 API Calls/month',
      '10 Team Members',
      '25 Custom Dashboards',
      '1 year Data Retention',
      'Real-time Data Access',
      'Custom Reports',
      'Priority Support',
    ],
    isPopular: true,
  },
  {
    tier: 'Enterprise' as const,
    price: { monthly: 299, yearly: 2870 },
    features: [
      'Unlimited Data Sources',
      'Unlimited API Calls',
      'Unlimited Team Members',
      'Unlimited Dashboards',
      '5 years Data Retention',
      'Real-time Data Access',
      'Custom Reports',
      'SLA Guarantee',
      'Dedicated Account Manager',
    ],
    isPopular: false,
  },
];

const faqs = [
  { q: 'Can I switch plans at any time?', a: 'Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately and billing is prorated.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards (Visa, Mastercard, American Express), ACH bank transfers, and wire transfers for Enterprise plans.' },
  { q: 'Is there a free trial?', a: 'Yes, all plans include a 14-day free trial. No credit card required to start.' },
  { q: 'What happens when I reach my API limit?', a: 'You\'ll receive notifications at 80% and 100% usage. Overage calls are billed at competitive per-call rates, or you can upgrade your plan.' },
  { q: 'Do you offer discounts for startups?', a: 'Yes! We offer a 50% discount for early-stage startups for the first 12 months. Contact our sales team to learn more.' },
];

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Simple, Transparent Pricing"
          description="Choose the plan that fits your needs. All plans include a 14-day free trial."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Pricing' },
          ]}
        />
      </section>

      {/* Billing Toggle */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <BillingToggle billingPeriod={billingPeriod} onChange={setBillingPeriod} />
      </section>

      {/* Pricing Tiers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {tiers.map((t) => (
            <PricingCard
              key={t.tier}
              tier={t.tier}
              price={t.price}
              features={t.features}
              isPopular={t.isPopular}
              billingPeriod={billingPeriod}
              onSelectPlan={() => {}}
            />
          ))}
        </div>
      </section>

      {/* Feature Comparison */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">
          Compare Features
        </h2>
        <p className="text-center text-slate-500 mb-8 max-w-2xl mx-auto">
          A detailed look at what each plan includes.
        </p>
        <FeatureComparison />
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-slate-500 mb-8">
          Got questions? We&apos;ve got answers.
        </p>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-slate-200 rounded-xl bg-white overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="flex items-center justify-between w-full px-6 py-4 text-left text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                aria-expanded={openFaq === i}
              >
                {faq.q}
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-slate-400 shrink-0 transition-transform duration-200',
                    openFaq === i && 'rotate-180'
                  )}
                />
              </button>
              {openFaq === i && (
                <div className="px-6 pb-4 text-sm text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
