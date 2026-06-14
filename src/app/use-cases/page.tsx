import type { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp,
  BarChart3,
  Globe,
  ArrowRight,
  Users,
  Briefcase,
  ShoppingCart,
} from "lucide-react";
import Jumbotron from "@/components/ui/Jumbotron";
import DataCard from "@/components/ui/DataCard";
import { ROUTES } from "@/constants/routes";

export const metadata: Metadata = {
  title: "Use Cases",
  description:
    "Discover how Edurover Data empowers corporate strategy, financial analysis, and digital commerce with trusted data.",
};

const industries = [
  {
    title: "Corporate & Marketing",
    description:
      "Gain competitive edge with real-time market intelligence, campaign analytics, and predictive trend forecasting tailored for corporate strategists.",
    href: ROUTES.corporateMarketing,
    icon: <Briefcase className="h-10 w-10" />,
    gradient: "from-blue-500 to-indigo-600",
    features: [
      "Competitor Benchmarking",
      "Campaign Analytics",
      "Trend Forecasting",
    ],
  },
  {
    title: "Investors & Finance",
    description:
      "Access high-density financial data, alternative signals, and macro-level correlation analysis for informed investment decisions.",
    href: ROUTES.investorsFinance,
    icon: <TrendingUp className="h-10 w-10" />,
    gradient: "from-emerald-500 to-teal-600",
    features: ["Macro Correlation", "Alternative Data", "Quarterly Reports"],
  },
  {
    title: "Digital Business & Retail",
    description:
      "Optimize e-commerce performance with consumer behavior analytics, AOV tracking, and regional demand forecasting.",
    href: ROUTES.digitalRetail,
    icon: <ShoppingCart className="h-10 w-10" />,
    gradient: "from-violet-500 to-purple-600",
    features: ["Consumer Patterns", "AOV Analytics", "Regional Forecasting"],
  },
];

export default function UseCasesPage() {
  return (
    <div className="space-y-16 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Industry Use Cases"
          description="See how leading organizations leverage DataVizPro to make data-driven decisions across every vertical."
          badge={{ text: "Explore Industries", variant: "default" }}
        />
      </section>

      {/* Industry Selector – Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(200px,auto)]">
          {industries.map((ind, i) => (
            <Link
              key={ind.href}
              href={ind.href}
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:border-slate-300 ${
                i === 0 ? "md:col-span-8 md:row-span-2" : "md:col-span-4"
              }`}
            >
              <div
                className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${ind.gradient} text-white mb-6`}
              >
                {ind.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                {ind.title}
              </h3>
              <p className="text-slate-500 leading-relaxed mb-6 max-w-lg">
                {ind.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {ind.features.map((f) => (
                  <span
                    key={f}
                    className="px-3 py-1 text-xs font-medium bg-slate-100 text-slate-600 rounded-full"
                  >
                    {f}
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 group-hover:gap-2.5 transition-all">
                Explore <ArrowRight className="h-4 w-4" />
              </span>

              {/* Decorative gradient orb */}
              <div
                className={`absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-gradient-to-br ${ind.gradient} opacity-5 blur-2xl group-hover:opacity-10 transition-opacity`}
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Global Impact Metrics Ticker */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
          Global Impact
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <DataCard
            title="Industries Served"
            value="12+"
            subtitle="Across sectors"
            icon={<Globe className="h-5 w-5" />}
          />
          <DataCard
            title="Active Users"
            value="45K+"
            subtitle="Monthly active"
            trend={{ value: 32, direction: "up" }}
            icon={<Users className="h-5 w-5" />}
          />
          <DataCard
            title="Reports Generated"
            value="1.2M"
            subtitle="This year"
            trend={{ value: 18, direction: "up" }}
            icon={<BarChart3 className="h-5 w-5" />}
          />
          <DataCard
            title="Data Accuracy"
            value="99.7%"
            subtitle="Verified sources"
            trend={{ value: 0.3, direction: "up" }}
            icon={<TrendingUp className="h-5 w-5" />}
          />
        </div>
      </section>
    </div>
  );
}
