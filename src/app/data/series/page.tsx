'use client';

import React, { useState, useMemo } from 'react';
import { Filter, Database, FileText, RefreshCw, Lock, Eye } from 'lucide-react';
import Jumbotron from '@/components/ui/Jumbotron';
import Searchbar from '@/components/ui/Searchbar';
import FilterBadge from '@/components/ui/FilterBadge';
import Drawer from '@/components/ui/Drawer';
import FilterPanel from '@/components/features/data/FilterPanel';
import DataPreviewModal from '@/components/features/data/DataPreviewModal';
import Button from '@/components/ui/Button';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { useDrawer } from '@/hooks/useDrawer';
import { MEDIA_QUERIES } from '@/constants/breakpoints';
import type { FilterConfig, FilterState } from '@/types/filters';
import type { DataSeries } from '@/types/data';
import { cn } from '@/lib/cn';

const filterConfigs: FilterConfig[] = [
  {
    key: 'format',
    label: 'Data Format',
    type: 'checkbox',
    options: [
      { label: 'CSV', value: 'CSV' },
      { label: 'JSON', value: 'JSON' },
      { label: 'XML', value: 'XML' },
      { label: 'Parquet', value: 'Parquet' },
    ],
  },
  {
    key: 'frequency',
    label: 'Update Frequency',
    type: 'checkbox',
    options: [
      { label: 'Real-time', value: 'Real-time' },
      { label: 'Daily', value: 'Daily' },
      { label: 'Weekly', value: 'Weekly' },
      { label: 'Monthly', value: 'Monthly' },
    ],
  },
  {
    key: 'access',
    label: 'Access Type',
    type: 'checkbox',
    options: [
      { label: 'Free', value: 'Free' },
      { label: 'Premium', value: 'Premium' },
      { label: 'Enterprise', value: 'Enterprise' },
    ],
  },
];

const mockSeries: DataSeries[] = [
  { id: '1', name: 'Global Stock Market Indices', description: 'Real-time data for major global stock indices including S&P 500, FTSE 100, Nikkei 225.', format: 'JSON', updateFrequency: 'Real-time', accessType: 'Premium', lastUpdated: '2024-03-15', recordCount: 2450000 },
  { id: '2', name: 'US Consumer Price Index', description: 'Monthly CPI data for all urban consumers, seasonally adjusted and non-adjusted.', format: 'CSV', updateFrequency: 'Monthly', accessType: 'Free', lastUpdated: '2024-03-01', recordCount: 845000 },
  { id: '3', name: 'E-commerce Transaction Analytics', description: 'Anonymized e-commerce transaction data with product categories, pricing, and conversion metrics.', format: 'Parquet', updateFrequency: 'Daily', accessType: 'Enterprise', lastUpdated: '2024-03-14', recordCount: 12500000 },
  { id: '4', name: 'Weather Station Network Data', description: 'Global weather station readings including temperature, humidity, wind speed, and precipitation.', format: 'JSON', updateFrequency: 'Real-time', accessType: 'Free', lastUpdated: '2024-03-15', recordCount: 98000000 },
  { id: '5', name: 'Social Media Sentiment Index', description: 'Aggregated sentiment analysis scores from major social platforms across 50+ topics.', format: 'CSV', updateFrequency: 'Daily', accessType: 'Premium', lastUpdated: '2024-03-14', recordCount: 5600000 },
  { id: '6', name: 'Healthcare Facility Statistics', description: 'Operational data from 10,000+ healthcare facilities including capacity, utilization, and outcomes.', format: 'XML', updateFrequency: 'Weekly', accessType: 'Premium', lastUpdated: '2024-03-10', recordCount: 3200000 },
  { id: '7', name: 'Renewable Energy Production', description: 'Solar and wind energy production data from global installations with capacity and output metrics.', format: 'CSV', updateFrequency: 'Daily', accessType: 'Free', lastUpdated: '2024-03-14', recordCount: 7800000 },
  { id: '8', name: 'Cryptocurrency Market Data', description: 'Real-time pricing, volume, and market cap data for 500+ cryptocurrencies.', format: 'JSON', updateFrequency: 'Real-time', accessType: 'Premium', lastUpdated: '2024-03-15', recordCount: 45000000 },
];

const sampleDataForPreview = [
  { date: '2024-03-15', symbol: 'SPX', open: 5150.23, close: 5165.31, volume: 3450000 },
  { date: '2024-03-15', symbol: 'FTSE', open: 7722.55, close: 7748.10, volume: 1200000 },
  { date: '2024-03-15', symbol: 'N225', open: 38450.00, close: 38520.75, volume: 890000 },
  { date: '2024-03-14', symbol: 'SPX', open: 5130.10, close: 5150.23, volume: 3280000 },
  { date: '2024-03-14', symbol: 'FTSE', open: 7698.30, close: 7722.55, volume: 1150000 },
];

const accessColors: Record<string, string> = {
  Free: 'bg-emerald-100 text-emerald-700',
  Premium: 'bg-blue-100 text-blue-700',
  Enterprise: 'bg-violet-100 text-violet-700',
};

const formatIcons: Record<string, React.ReactNode> = {
  CSV: <FileText className="h-4 w-4" />,
  JSON: <Database className="h-4 w-4" />,
  XML: <FileText className="h-4 w-4" />,
  Parquet: <Database className="h-4 w-4" />,
};

export default function DataSeriesPage() {
  const isMobile = useMediaQuery(MEDIA_QUERIES.mobile);
  const drawer = useDrawer();
  const [search, setSearch] = useState('');
  const [activeFilters, setActiveFilters] = useState<FilterState>({});
  const [selectedSeries, setSelectedSeries] = useState<DataSeries | null>(null);

  const handleFilterChange = (key: string, value: string | string[]) => {
    setActiveFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearAll = () => setActiveFilters({});

  const removeFilter = (key: string, value?: string) => {
    if (value) {
      const current = activeFilters[key];
      if (Array.isArray(current)) {
        const next = current.filter((v) => v !== value);
        setActiveFilters((prev) => ({ ...prev, [key]: next.length > 0 ? next : undefined }));
        return;
      }
    }
    setActiveFilters((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const filtered = useMemo(() => {
    return mockSeries.filter((s) => {
      if (search && !s.name.toLowerCase().includes(search.toLowerCase()) && !s.description.toLowerCase().includes(search.toLowerCase())) return false;
      const fmts = activeFilters.format;
      if (Array.isArray(fmts) && fmts.length > 0 && !fmts.includes(s.format)) return false;
      const freqs = activeFilters.frequency;
      if (Array.isArray(freqs) && freqs.length > 0 && !freqs.includes(s.updateFrequency)) return false;
      const accs = activeFilters.access;
      if (Array.isArray(accs) && accs.length > 0 && !accs.includes(s.accessType)) return false;
      return true;
    });
  }, [search, activeFilters]);

  // Build badges
  const badges: { key: string; label: string; value: string }[] = [];
  (['format', 'frequency', 'access'] as const).forEach((key) => {
    const vals = activeFilters[key];
    if (Array.isArray(vals)) {
      vals.forEach((v) => badges.push({ key, label: key.charAt(0).toUpperCase() + key.slice(1), value: v }));
    }
  });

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
          title="Data Series"
          description="Browse and explore structured datasets with flexible filtering. Click any series to preview sample data."
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Data', href: '#' },
            { label: 'Series' },
          ]}
          badge={{ text: `${filtered.length} series available`, variant: 'default' }}
        />
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {!isMobile && (
            <div className="shrink-0 hidden md:block">{filterPanel}</div>
          )}

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-4">
              {isMobile && (
                <Button variant="outline" size="sm" icon={<Filter className="h-4 w-4" />} onClick={drawer.open}>
                  Filters
                </Button>
              )}
              <Searchbar
                value={search}
                onChange={setSearch}
                onClear={() => setSearch('')}
                placeholder="Search data series..."
                className="flex-1"
              />
            </div>

            {badges.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-6">
                {badges.map((b, i) => (
                  <FilterBadge
                    key={`${b.key}-${b.value}-${i}`}
                    label={b.label}
                    value={b.value}
                    onRemove={() => removeFilter(b.key, b.value)}
                  />
                ))}
              </div>
            )}

            <div aria-live="polite" className="mb-4">
              <p className="text-sm text-slate-400">
                Showing {filtered.length} of {mockSeries.length} series
              </p>
            </div>

            {/* Data Series Table/List */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">Name</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Format</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase hidden lg:table-cell">Frequency</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase">Access</th>
                      <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase hidden md:table-cell">Records</th>
                      <th className="text-center px-5 py-3 text-xs font-semibold text-slate-500 uppercase">Preview</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((series) => (
                      <tr key={series.id} className="border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-colors">
                        <td className="px-5 py-4">
                          <p className="font-medium text-slate-900">{series.name}</p>
                          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{series.description}</p>
                        </td>
                        <td className="px-5 py-4 hidden md:table-cell">
                          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-md">
                            {formatIcons[series.format]}
                            {series.format}
                          </span>
                        </td>
                        <td className="px-5 py-4 hidden lg:table-cell">
                          <span className="inline-flex items-center gap-1 text-xs text-slate-600">
                            <RefreshCw className="h-3 w-3" /> {series.updateFrequency}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <span className={cn('text-xs font-medium px-2.5 py-1 rounded-full', accessColors[series.accessType])}>
                            {series.accessType}
                          </span>
                        </td>
                        <td className="px-5 py-4 hidden md:table-cell text-xs text-slate-500">
                          {series.recordCount.toLocaleString()}
                        </td>
                        <td className="px-5 py-4 text-center">
                          <button
                            onClick={() => setSelectedSeries(series)}
                            className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors"
                            aria-label={`Preview ${series.name}`}
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-16">
                  <Database className="h-12 w-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-700 mb-2">No data series found</h3>
                  <p className="text-sm text-slate-400">Try adjusting your filters or search terms.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer isOpen={drawer.isOpen} onClose={drawer.close} title="Filters">
        {filterPanel}
      </Drawer>

      {/* Data Preview Modal */}
      <DataPreviewModal
        isOpen={!!selectedSeries}
        onClose={() => setSelectedSeries(null)}
        title={selectedSeries?.name || ''}
        metadata={{
          format: selectedSeries?.format || '',
          updateFrequency: selectedSeries?.updateFrequency || '',
          lastUpdated: selectedSeries?.lastUpdated || '',
          recordCount: selectedSeries?.recordCount || 0,
        }}
        sampleData={sampleDataForPreview}
      />
    </div>
  );
}
