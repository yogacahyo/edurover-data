'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { JumbotronProps } from '@/types/components';

const badgeVariants = {
  default: 'bg-blue-100 text-blue-700 border-blue-200',
  success: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-100 text-amber-700 border-amber-200',
};

export default function Jumbotron({
  title,
  description,
  breadcrumbs,
  badge,
  backgroundPattern = 'grid',
  actions,
  className,
}: JumbotronProps) {
  return (
    <section
      className={cn(
        'relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900',
        'px-6 py-12 md:px-12 md:py-20',
        className
      )}
    >
      {/* Background Pattern */}
      {backgroundPattern === 'grid' && (
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      )}
      {backgroundPattern === 'dots' && (
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,.6) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
      )}

      {/* Animated gradient shimmer */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          background:
            'linear-gradient(120deg, transparent 20%, rgba(99,179,237,0.5) 50%, transparent 80%)',
          backgroundSize: '200% 200%',
          animation: 'shimmer 8s ease-in-out infinite',
        }}
      />

      {/* Glassmorphism orbs */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 bg-indigo-500/15 rounded-full blur-3xl" />

      <div className="relative z-10">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex items-center gap-1.5 text-sm text-blue-200/80">
              {breadcrumbs.map((crumb, i) => {
                const isLast = i === breadcrumbs.length - 1;
                return (
                  <li key={i} className="flex items-center gap-1.5">
                    {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                    {crumb.href ? (
                      <Link
                        href={crumb.href}
                        className="hover:text-white transition-colors"
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        className="text-white font-medium"
                        {...(isLast ? { 'aria-current': 'page' as const } : {})}
                      >
                        {crumb.label}
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        {/* Badge */}
        {badge && (
          <span
            className={cn(
              'inline-block mb-4 px-3 py-1 text-xs font-semibold tracking-wide rounded-full border',
              badgeVariants[badge.variant || 'default']
            )}
          >
            {badge.text}
          </span>
        )}

        {/* Title */}
        <h1 className="text-3xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
          {title}
        </h1>

        {/* Description */}
        {description && (
          <p className="text-lg md:text-xl text-blue-100/80 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}

        {/* Actions slot */}
        {actions && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {actions}
          </div>
        )}
      </div>
    </section>
  );
}
