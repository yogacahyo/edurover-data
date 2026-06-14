'use client';

import React, { useState, useMemo } from 'react';
import { Filter, Calendar, BookOpen, Tag, Clock } from 'lucide-react';
import Jumbotron from '@/components/ui/Jumbotron';
import Searchbar from '@/components/ui/Searchbar';
import FilterBadge from '@/components/ui/FilterBadge';
import DataCard from '@/components/ui/DataCard';
import Card from '@/components/ui/Card';
import Drawer from '@/components/ui/Drawer';
import FilterPanel from '@/components/features/data/FilterPanel';
import Button from '@/components/ui/Button';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useDrawer } from '@/hooks/useDrawer';
import { MEDIA_QUERIES } from '@/constants/breakpoints';
import type { FilterConfig, FilterState } from '@/types/filters';

const filterConfigs: FilterConfig[] = [
  {
    key: 'category',
    label: 'Category',
    type: 'checkbox',
    options: [
      { label: 'Technology', value: 'technology' },
      { label: 'Finance', value: 'finance' },
      { label: 'Healthcare', value: 'healthcare' },
      { label: 'Retail', value: 'retail' },
      { label: 'Energy', value: 'energy' },
    ],
  },
  {
    key: 'readTime',
    label: 'Read Time',
    type: 'radio',
    options: [
      { label: 'Under 5 min', value: 'short' },
      { label: '5-15 min', value: 'medium' },
      { label: 'Over 15 min', value: 'long' },
    ],
  },
];

const mockInsights = [
  { id: '1', title: 'AI-Driven Market Analysis Trends for 2024', excerpt: 'Discover how artificial intelligence is reshaping market analysis with real-time pattern detection and predictive modeling.', category: 'technology', publishedDate: '2024-03-15', readTime: 8 },
  { id: '2', title: 'Global Fintech Investment Surge', excerpt: 'Fintech investments reached $78B globally, with significant growth in embedded finance and digital banking sectors.', category: 'finance', publishedDate: '2024-03-10', readTime: 12 },
  { id: '3', title: 'Healthcare Data Analytics Revolution', excerpt: 'How hospitals are leveraging big data analytics to improve patient outcomes and operational efficiency.', category: 'healthcare', publishedDate: '2024-03-08', readTime: 6 },
  { id: '4', title: 'E-commerce Personalization at Scale', excerpt: 'Retail giants are using ML-powered recommendation engines to achieve 35% higher conversion rates.', category: 'retail', publishedDate: '2024-03-05', readTime: 10 },
  { id: '5', title: 'Renewable Energy Data Dashboards', excerpt: 'Advanced monitoring systems now provide real-time analytics for solar and wind farm performance optimization.', category: 'energy', publishedDate: '2024-03-01', readTime: 7 },
  { id: '6', title: 'Blockchain Analytics in Supply Chain', excerpt: 'Enterprise blockchain solutions are providing unprecedented transparency in global supply chain operations.', category: 'technology', publishedDate: '2024-02-28', readTime: 15 },
  { id: '7', title: 'Consumer Spending Patterns Post-2023', excerpt: 'Analysis of shifting consumer behavior reveals new opportunities in sustainable and local products.', category: 'retail', publishedDate: '2024-02-25', readTime: 9 },
  { id: '8', title: 'Quantitative Trading Strategy Insights', excerpt: 'New quantitative models show promising results with alternative data integration for alpha generation.', category: 'finance', publishedDate: '2024-02-20', readTime: 14 },
  { id: '9', title: 'Telemedicine Data Analytics Growth', excerpt: 'Remote healthcare platforms generated 2.5B data points, enabling predictive health monitoring at scale.', category: 'healthcare', publishedDate: '2024-02-18', readTime: 5 },
];

const categoryColors: Record<string, string> = {
  technology: 'bg-blue-100 text-blue-700',
  finance: 'bg-emerald-100 text-emerald-700',
  healthcare: 'bg-rose-100 text-rose-700',
  retail: 'bg-violet-100 text-violet-700',
  energy: 'bg-amber-100 text-amber-700',
};

export default function DataInsightPage() {
  const isMobile = useMediaQuery(MEDIA_QUERIES.mobile);
  const drawer = useDrawer();
  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState<FilterState>({});

  const handleFilterChange = (key: string, value: string | string[]) => {
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearAll = () => setActiveFilters({});

  const removeFilter = (key: string) => {
    setActiveFilters((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const filteredInsights = useMemo(() => {
    return mockInsights.filter((insight) => {
      // Search
      if (search && !insight.title.toLowerCase().includes(search.toLowerCase()) && !insight.excerpt.toLowerCase().includes(search.toLowerCase())) {
        return false;
      }
      // Category filter
      const cats = activeFilters.category;
      if (Array.isArray(cats) && cats.length > 0 && !cats.includes(insight.category)) {
        return false;
      }
      // Read time filter
      const rt = activeFilters.readTime;
      if (rt === 'short' && insight.readTime >= 5) return false;
      if (rt === 'medium' && (insight.readTime < 5 || insight.readTime > 15)) return false;
      if (rt === 'long' && insight.readTime <= 15) return false;
      return true;
    });
  }, [search, activeFilters]);

  // Build active filter badges
  const badges: { key: string; label: string; value: string }[] = [];
  const cats = activeFilters.category;
  if (Array.isArray(cats)) {
    cats.forEach((c) => badges.push({ key: 'category', label: 'Category', value: c }));
  }
  if (activeFilters.readTime && typeof activeFilters.readTime === 'string') {
    badges.push({ key: 'readTime', label: 'Read Time', value: activeFilters.readTime });
  }

  const filterPanel = (
    <FilterPanel
      filters={filterConfigs}
      activeFilters={activeFilters}
      onFilterChange={handleFilterChange}
      onClearAll={clearAll}
    />
  );

  return (
    <div className="pb-20">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mb-8">
        <Jumbotron
          title="Data Insights"
          description="Browse curated analytics reports, industry trends, and actionable data insights."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Data', href: '#' },
            { label: 'Insights' },
          ]}
          badge={{ text: `${filteredInsights.length} insights available`, variant: 'default' }}
        />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Sidebar — desktop only */}
          {!isMobile && (
            <div className="shrink-0 hidden md:block">
              {filterPanel}
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Mobile filter button + Search */}
            <div className="flex items-center gap-3 mb-4">
              {isMobile && (
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Filter className="h-4 w-4" />}
                  onClick={drawer.open}
                >
                  Filters
                </Button>
              )}
              <Searchbar
                value={search}
                onChange={setSearch}
                onClear={() => setSearch('')}
                placeholder="Search insights..."
                className="flex-1"
              />
            </div>

            {/* Active filter badges */}
            {badges.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {badges.map((b, i) => (
                  <FilterBadge
                    key={`${b.key}-${b.value}-${i}`}
                    label={b.label}
                    value={b.value}
                    onRemove={() => {
                      if (b.key === 'category') {
                        const current = Array.isArray(activeFilters.category) ? activeFilters.category : [];
                        handleFilterChange(b.key, current.filter((v) => v !== b.value));
                      } else {
                        removeFilter(b.key);
                      }
                    }}
                  />
                ))}
              </div>
            )}

            {/* Results count */}
            <div aria-live="polite" className="mb-4">
              <p className="text-sm text-slate-400">
                Showing {filteredInsights.length} of {mockInsights.length} insights
              </p>
            </div>

            {/* Data Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredInsights.map((insight) => (
                <Card key={insight.id} hoverable>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${categoryColors[insight.category] || 'bg-slate-100 text-slate-600'}`}>
                      {insight.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-3 w-3" /> {insight.readTime} min
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-slate-900 mb-2 line-clamp-2">
                    {insight.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                    {insight.excerpt}
                  </p>
                  <p className="text-xs text-slate-400 mt-3">
                    {new Date(insight.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </Card>
              ))}
            </div>

            {filteredInsights.length === 0 && (
              <div className="text-center py-16">
                <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-slate-700 mb-2">No insights found</h3>
                <p className="text-sm text-slate-400">Try adjusting your filters or search terms.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer isOpen={drawer.isOpen} onClose={drawer.close} title="Filters">
        {filterPanel}
      </Drawer>
    </div>
  );
}
