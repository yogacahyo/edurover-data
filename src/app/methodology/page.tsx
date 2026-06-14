import type { Metadata } from 'next';
import { Database, Cpu, BarChart3, CheckCircle, Shield, FileCheck, Lock } from 'lucide-react';
import Jumbotron from '@/components/ui/Jumbotron';
import DataCard from '@/components/ui/DataCard';
import Card from '@/components/ui/Card';

export const metadata: Metadata = {
  title: 'Methodology & Data Sources',
  description: 'Understand our rigorous data pipeline, quality assurance methodology, and compliance standards.',
};

const pipelineSteps = [
  {
    step: 1,
    title: 'Data Collection',
    description: 'Aggregating data from 200+ verified sources including APIs, web scrapers, and partner feeds with real-time ingestion.',
    icon: <Database className="h-6 w-6" />,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    step: 2,
    title: 'Processing & Cleaning',
    description: 'Automated data cleaning with anomaly detection, deduplication, and normalization across multiple formats.',
    icon: <Cpu className="h-6 w-6" />,
    color: 'bg-indigo-100 text-indigo-600',
  },
  {
    step: 3,
    title: 'Validation & QA',
    description: 'Multi-layer quality assurance with statistical validation, cross-referencing, and human-in-the-loop review.',
    icon: <CheckCircle className="h-6 w-6" />,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    step: 4,
    title: 'Delivery & API',
    description: 'Secure delivery through REST APIs, webhooks, and direct database connections with sub-100ms latency.',
    icon: <BarChart3 className="h-6 w-6" />,
    color: 'bg-violet-100 text-violet-600',
  },
];

const certifications = [
  { name: 'GDPR Compliant', icon: <Shield className="h-8 w-8" />, description: 'Full compliance with EU General Data Protection Regulation.' },
  { name: 'ISO 27001', icon: <FileCheck className="h-8 w-8" />, description: 'Information security management system certified.' },
  { name: 'SOC 2 Type II', icon: <Lock className="h-8 w-8" />, description: 'Service Organization Control audit for security and availability.' },
];

export default function MethodologyPage() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <Jumbotron
          title="Methodology & Data Sources"
          description="Our rigorous data pipeline ensures accuracy, reliability, and compliance at every stage — from collection to delivery."
          badge={{ text: 'Transparent Process', variant: 'success' }}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Methodology' },
          ]}
        />
      </section>

      {/* Data Pipeline Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">Data Pipeline</h2>
        <p className="text-center text-slate-500 mb-12 max-w-2xl mx-auto">
          Every data point passes through our 4-stage pipeline to ensure the highest quality.
        </p>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {pipelineSteps.map((step, i) => (
              <div
                key={step.step}
                className={`relative flex flex-col md:flex-row items-start gap-6 ${
                  i % 2 === 1 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Step number indicator */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-blue-500 items-center justify-center text-blue-600 font-bold text-sm z-10">
                  {step.step}
                </div>

                {/* Content card */}
                <div className={`flex-1 ${i % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                  <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-shadow">
                    <div className={`inline-flex p-3 rounded-xl ${step.color} mb-4`}>
                      {step.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Step {step.step}: {step.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for opposite side */}
                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accuracy Dashboard */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">
          Accuracy & Reliability
        </h2>
        <p className="text-center text-slate-500 mb-12 max-w-2xl mx-auto">
          Our data quality metrics — continuously monitored and improved.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          <DataCard title="Data Accuracy" value="99.7%" trend={{ value: 0.2, direction: 'up' }} subtitle="vs last quarter" />
          <DataCard title="Freshness" value="< 5min" subtitle="Average delay" />
          <DataCard title="Coverage" value="200+" subtitle="Data sources" trend={{ value: 15, direction: 'up' }} />
          <DataCard title="Uptime" value="99.99%" subtitle="Service availability" />
        </div>
      </section>

      {/* Compliance & Trust */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-4">
          Compliance & Trust
        </h2>
        <p className="text-center text-slate-500 mb-12 max-w-2xl mx-auto">
          Enterprise-grade security and regulatory compliance you can rely on.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert) => (
            <Card key={cert.name} hoverable>
              <div className="flex flex-col items-center text-center py-4">
                <div className="p-4 rounded-2xl bg-slate-100 text-slate-700 mb-4">
                  {cert.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {cert.name}
                </h3>
                <p className="text-sm text-slate-500">{cert.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
