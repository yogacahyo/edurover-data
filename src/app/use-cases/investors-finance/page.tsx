import type { Metadata } from 'next';
import Link from 'next/link';
import { TrendingUp, Database, FileText, ArrowRight, LineChart, BarChart3, PieChart } from 'lucide-react';
import Jumbotron from '@/components/ui/Jumbotron';
import Card from '@/components/ui/Card';
import DataCard from '@/components/ui/DataCard';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = {
  title: 'Investors & Financial Analysts',
  description: 'Access high-density financial data, alternative signals, and macro-level correlation analysis.',
};

const features = [
  {
    icon: <TrendingUp className="h-7 w-7" />,
    title: 'Macro Trend Correlation',
    description: 'Discover hidden correlations across economic indicators, sector performance, and geopolitical events with advanced statistical models.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: <Database className="h-7 w-7" />,
    title: 'Alternative Data',
    description: 'Gain alpha with non-traditional data sources including satellite imagery, social sentiment, web traffic, and supply chain signals.',
    gradient: 'from-blue-500 to-cyan-600',
  },
  {
    icon: <FileText className="h-7 w-7" />,
    title: 'Quarterly Reports',
    description: 'Automated quarterly analysis with earnings estimates, revision tracking, and consensus comparison across 5,000+ securities.',
    gradient: 'from-violet-500 to-purple-600',
  },
];

export default function InvestorsFinancePage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Investors & Financial Analysts"
          description="High-density data analytics for portfolio management, alternative signals, and macro-level investment research."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Use Cases', href: ROUTES.useCases },
            { label: 'Investors & Finance' },
          ]}
          badge={{ text: 'Enterprise-Grade', variant: 'warning' }}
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

      {/* High-Density Data Dashboard — Dark Theme */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Financial Analytics Dashboard</h2>
          <p className="mt-3 text-slate-500">Real-time financial intelligence at your fingertips.</p>
        </div>
        <div className="bg-slate-950 rounded-2xl p-6 md:p-10 border border-slate-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <DataCard title="S&P 500" value="5,165.31" trend={{ value: 0.29, direction: 'up' }} subtitle="+14.82" className="bg-slate-900 border-slate-800" />
            <DataCard title="10Y Treasury" value="4.31%" trend={{ value: 0.05, direction: 'down' }} subtitle="-2bps" className="bg-slate-900 border-slate-800" />
            <DataCard title="VIX Index" value="13.21" trend={{ value: 2.1, direction: 'down' }} subtitle="Low volatility" className="bg-slate-900 border-slate-800" />
            <DataCard title="Gold Spot" value="$2,168" trend={{ value: 1.4, direction: 'up' }} subtitle="$/oz" className="bg-slate-900 border-slate-800" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 flex items-center justify-center min-h-[180px]">
              <div className="text-center">
                <LineChart className="h-10 w-10 text-emerald-400 mx-auto mb-3" />
                <p className="text-sm text-slate-400">Macro Correlation Matrix</p>
              </div>
            </div>
            <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 flex items-center justify-center min-h-[180px]">
              <div className="text-center">
                <BarChart3 className="h-10 w-10 text-blue-400 mx-auto mb-3" />
                <p className="text-sm text-slate-400">Earnings Revision Tracker</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl px-8 py-14 text-center relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Unlock Institutional-Grade Analytics</h2>
            <p className="text-emerald-100 mb-8 max-w-lg mx-auto">Get access to alternative data, macro correlations, and automated reporting.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={ROUTES.pricing} className="px-8 py-3.5 text-sm font-medium bg-white text-emerald-700 rounded-lg hover:bg-emerald-50 transition-colors shadow-lg">
                View Plans
              </Link>
              <Link href={ROUTES.contact} className="px-8 py-3.5 text-sm font-medium text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-colors">
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
