import type { Metadata } from 'next';
import Link from 'next/link';
import { ShoppingCart, Users, MapPin, ArrowRight, LineChart, BarChart3, PieChart } from 'lucide-react';
import Jumbotron from '@/components/ui/Jumbotron';
import Card from '@/components/ui/Card';
import DataCard from '@/components/ui/DataCard';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = {
  title: 'Digital Business & Retail',
  description: 'Optimize e-commerce performance with consumer behavior analytics, AOV tracking, and demand forecasting.',
};

const features = [
  {
    icon: <Users className="h-7 w-7" />,
    title: 'Consumer Patterns',
    description: 'Analyze customer journey data, segment behaviors, and identify high-value personas with cohort analysis and RFM modeling.',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    icon: <ShoppingCart className="h-7 w-7" />,
    title: 'AOV Analytics',
    description: 'Track average order value trends, basket composition analysis, and cross-sell opportunity scoring across product categories.',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    icon: <MapPin className="h-7 w-7" />,
    title: 'Regional Forecasting',
    description: 'Predict demand patterns across geographies with seasonal adjustments, economic indicators, and local market intelligence.',
    gradient: 'from-amber-500 to-orange-600',
  },
];

export default function DigitalRetailPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Digital Business & Retail"
          description="Optimize every touchpoint of the e-commerce journey with advanced consumer analytics and demand intelligence."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Use Cases', href: ROUTES.useCases },
            { label: 'Digital & Retail' },
          ]}
          badge={{ text: 'High Growth', variant: 'warning' }}
        />
      </section>

      {/* Feature Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature) => (
            <Card key={feature.title} hoverable>
              <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${feature.gradient} text-white mb-5`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* E-commerce Dashboard Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Retail Analytics Dashboard</h2>
          <p className="mt-3 text-slate-500">Your e-commerce performance command center.</p>
        </div>
        <div className="bg-gradient-to-br from-slate-900 to-violet-950 rounded-2xl p-6 md:p-10 border border-slate-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <DataCard title="Avg Order Value" value="$142.80" trend={{ value: 8.3, direction: 'up' }} subtitle="vs last month" className="bg-white/5 border-white/10 backdrop-blur" />
            <DataCard title="Conversion Rate" value="3.42%" trend={{ value: 0.4, direction: 'up' }} subtitle="site-wide" className="bg-white/5 border-white/10 backdrop-blur" />
            <DataCard title="Cart Abandon" value="68.2%" trend={{ value: 2.1, direction: 'down' }} subtitle="improved" className="bg-white/5 border-white/10 backdrop-blur" />
            <DataCard title="Customer LTV" value="$890" trend={{ value: 12, direction: 'up' }} subtitle="12-month avg" className="bg-white/5 border-white/10 backdrop-blur" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10 flex items-center justify-center min-h-[160px]">
              <div className="text-center">
                <PieChart className="h-10 w-10 text-violet-400 mx-auto mb-3" />
                <p className="text-sm text-slate-400">Customer Segments</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10 flex items-center justify-center min-h-[160px]">
              <div className="text-center">
                <LineChart className="h-10 w-10 text-pink-400 mx-auto mb-3" />
                <p className="text-sm text-slate-400">AOV Trend Analysis</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur rounded-xl p-6 border border-white/10 flex items-center justify-center min-h-[160px]">
              <div className="text-center">
                <BarChart3 className="h-10 w-10 text-amber-400 mx-auto mb-3" />
                <p className="text-sm text-slate-400">Regional Demand Map</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl px-8 py-14 text-center relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Supercharge Your E-Commerce Growth</h2>
            <p className="text-violet-100 mb-8 max-w-lg mx-auto">Consumer analytics, AOV optimization, and demand forecasting — all in one platform.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={ROUTES.pricing} className="px-8 py-3.5 text-sm font-medium bg-white text-violet-700 rounded-lg hover:bg-violet-50 transition-colors shadow-lg">
                Start Free Trial
              </Link>
              <Link href={ROUTES.contact} className="px-8 py-3.5 text-sm font-medium text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-colors">
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
