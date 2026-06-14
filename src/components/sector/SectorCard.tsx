"use client";

import Link from "next/link";
import type { SectorListItem } from "@/lib/sectors";

interface SectorCardProps {
  item: SectorListItem;
  href: string;
}

export default function SectorCard({ item, href }: SectorCardProps) {
  return (
    <Link
      href={href}
      className="block group overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-md"
    >
      <div className="flex items-start justify-between gap-6">
        <div className="max-w-[70%]">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600">
            {item.topic}
          </div>
          <h3 className="mt-4 text-xl font-semibold text-slate-950">
            {item.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            {item.summary}
          </p>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-blue-50 text-blue-700 transition group-hover:bg-blue-100">
          <span className="text-xl font-semibold">→</span>
        </div>
      </div>

      <div className="mt-6 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <p>{item.updated}</p>
        <p className="flex items-center gap-2 font-semibold text-slate-900">
          <span
            className={
              item.trend === "up" ? "text-emerald-600" : "text-rose-600"
            }
          >
            {item.value}
          </span>
          <span>{item.trend === "up" ? "↑" : "↓"}</span>
        </p>
      </div>
    </Link>
  );
}
