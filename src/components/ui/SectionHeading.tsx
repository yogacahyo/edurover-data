"use client";

import React from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
        {title}
      </p>
      {subtitle && (
        <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          {subtitle}
        </h2>
      )}
    </div>
  );
}
