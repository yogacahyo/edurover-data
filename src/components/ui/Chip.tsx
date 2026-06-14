"use client";

import React from "react";
import { cn } from "@/lib/cn";
import type { ButtonHTMLAttributes, HTMLAttributes } from "react";

type ChipProps = {
  label: string;
  variant?: "default" | "secondary" | "success" | "warning" | "outline";
  onClick?: () => void;
  className?: string;
};

const variants: Record<NonNullable<ChipProps["variant"]>, string> = {
  default: "bg-slate-100 text-slate-700 border border-slate-200",
  secondary: "bg-blue-50 text-blue-700 border border-blue-100",
  success: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  warning: "bg-amber-100 text-amber-700 border border-amber-200",
  outline: "bg-white text-slate-700 border border-slate-200",
};

export default function Chip({
  label,
  variant = "default",
  onClick,
  className,
}: ChipProps) {
  const common =
    "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium transition";

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          common,
          variants[variant],
          "hover:brightness-95",
          className,
        )}
      >
        {label}
      </button>
    );
  }

  return (
    <span className={cn(common, variants[variant], className)}>{label}</span>
  );
}
