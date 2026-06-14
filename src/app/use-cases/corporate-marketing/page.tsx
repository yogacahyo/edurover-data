import type { Metadata } from 'next';
import Link from 'next/link';
import { Search, BarChart3, TrendingUp, Target, ArrowRight, LineChart, PieChart, Zap } from 'lucide-react';
import Jumbotron from '@/components/ui/Jumbotron';
import Card from '@/components/ui/Card';
import DataCard from '@/components/ui/DataCard';
import Button from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export const metadata: Metadata = {
  title: 'Corporate & Marketing',
  description: 'Gain competitive edge with real-time market intelligence, campaign analytics, and trend forecasting.',
};

const features = [
  {
    icon: <Search className="h-7 w-7" />,
    title: 'Competitor Benchmarking',
    description: 'Track competitor performance across digital channels with automated monitoring, market share analysis, and pricing intelligence.',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    icon: <BarChart3 className="h-7 w-7" />,
    title: 'Campaign Analytics',
    description: 'Measure campaign ROI in real-time with multi-touch attribution, A/B test analysis, and cross-channel performance dashboards.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: <TrendingUp className="h-7 w-7" />,
    title: 'Trend Forecasting',
    description: 'Predict market movements with ML-powered trend detection, seasonal pattern analysis, and consumer sentiment tracking.',
    gradient: 'from-violet-500 to-purple-600',
  },
];

export default function CorporateMarketingPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Corporate & Marketing Analytics"
          description="Equip your strategy team with real-time competitive intelligence and data-driven campaign optimization."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Use Cases', href: ROUTES.useCases },
            { label: 'Corporate & Marketing' },
          ]}
          badge={{ text: 'Most Popular', variant: 'success' }}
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

      {/* Simulated Dashboard Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">Dashboard Preview</h2>
          <p className="mt-3 text-slate-500">A glimpse of your marketing intelligence command center.</p>
        </div>
        <div className="bg-slate-900 rounded-2xl p-6 md:p-10 border border-slate-700">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <DataCard title="Market Share" value="23.4%" trend={{ value: 2.1, direction: 'up' }} subtitle="vs Q3" className="bg-slate-800 border-slate-700" />
            <DataCard title="Campaign ROI" value="340%" trend={{ value: 15, direction: 'up' }} subtitle="avg across campaigns" className="bg-slate-800 border-slate-700" />
            <DataCard title="Brand Sentiment" value="78/100" trend={{ value: 5, direction: 'up' }} subtitle="positive score" className="bg-slate-800 border-slate-700" />
            <DataCard title="Market Growth" value="+12.3%" trend={{ value: 3.2, direction: 'up' }} subtitle="YoY" className="bg-slate-800 border-slate-700" />
          </div>
          {/* Simulated chart area */}
          <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 flex items-center justify-center min-h-[200px]">
            <div className="text-center">
              <LineChart className="h-12 w-12 text-blue-400 mx-auto mb-3" />
              <p className="text-sm text-slate-400">Interactive trend analysis chart</p>
              <p className="text-xs text-slate-500 mt-1">Data updates in real-time</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl px-8 py-14 text-center relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Outperform Your Competition?</h2>
            <p className="text-blue-100 mb-8 max-w-lg mx-auto">Start your 14-day free trial and see how marketing analytics can transform your strategy.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href={ROUTES.pricing} className="px-8 py-3.5 text-sm font-medium bg-white text-blue-700 rounded-lg hover:bg-blue-50 transition-colors shadow-lg">
                Start Free Trial
              </Link>
              <Link href={ROUTES.contact} className="px-8 py-3.5 text-sm font-medium text-white border-2 border-white/30 rounded-lg hover:bg-white/10 transition-colors">
                Schedule Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
