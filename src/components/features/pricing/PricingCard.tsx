"use client";

import React from "react";
import { Check, Star } from "lucide-react";
import { cn } from "@/lib/cn";
import Button from "@/components/ui/Button";

interface PricingCardProps {
  tier: "Starter" | "Basic" | "Professional" | "Ultimate" | "Enterprise";
  price: { monthly: number; yearly: number };
  features: string[];
  isPopular?: boolean;
  billingPeriod: "monthly" | "yearly";
  onSelectPlan: () => void;
}

export default function PricingCard({
  tier,
  price,
  features,
  isPopular = false,
  billingPeriod,
  onSelectPlan,
}: PricingCardProps) {
  const currentPrice =
    billingPeriod === "monthly" ? price.monthly : price.yearly;

  return (
    <div
      className={cn(
        "relative rounded-2xl border bg-white p-8 transition-all duration-300",
        "hover:shadow-xl hover:-translate-y-1",
        isPopular
          ? "border-blue-500 shadow-lg shadow-blue-100 ring-1 ring-blue-500"
          : "border-slate-200 shadow-sm",
      )}
    >
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-600 text-white text-xs font-semibold shadow-md">
          <Star className="h-3.5 w-3.5 fill-current" /> Most Popular
        </div>
      )}

      <h3 className="text-xl font-bold text-slate-900 mb-2">{tier}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold text-slate-900">
          ${currentPrice}
        </span>
        <span className="text-slate-400 text-sm">
          /{billingPeriod === "monthly" ? "mo" : "yr"}
        </span>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-sm text-slate-600"
          >
            <Check className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
            {feature}
          </li>
        ))}
      </ul>

      <Button
        variant={isPopular ? "primary" : "outline"}
        size="lg"
        onClick={onSelectPlan}
        className="w-full"
      >
        {tier === "Enterprise" || tier === "Ultimate"
          ? "Contact Sales"
          : "Get Started"}
      </Button>
    </div>
  );
}
