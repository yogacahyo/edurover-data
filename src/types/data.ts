// Data Insight model
export interface DataInsight {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  publishedDate: string;
  readTime: number;
  imageUrl?: string;
}

// Data Series model
export interface DataSeries {
  id: string;
  name: string;
  description: string;
  format: 'CSV' | 'JSON' | 'XML' | 'Parquet';
  updateFrequency: 'Real-time' | 'Daily' | 'Weekly' | 'Monthly';
  accessType: 'Free' | 'Premium' | 'Enterprise';
  lastUpdated: string;
  recordCount: number;
}

// Pricing model
export interface PricingTier {
  id: string;
  name: 'Starter' | 'Professional' | 'Enterprise';
  monthlyPrice: number;
  yearlyPrice: number;
  features: string[];
  isPopular: boolean;
}

// Use Case model
export interface UseCase {
  id: string;
  industry: 'Corporate' | 'Investors' | 'Digital';
  title: string;
  description: string;
  features: UseCaseFeature[];
  imageUrl?: string;
}

export interface UseCaseFeature {
  title: string;
  description: string;
  icon: string;
}

// Contact form data
export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

// Navigation
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
}

// Page metadata
export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
}

// Data Series metadata
export interface DataSeriesMetadata {
  format: string;
  updateFrequency: string;
  lastUpdated: string;
  recordCount: number;
}

// MacroIndicator — used by the running macro-economic ticker on the Use Cases page
export interface MacroIndicator {
  id: string;
  label: string;
  value: string | number;
  unit?: string; // e.g. '%', 'IDR', 'index'
  change?: number; // numeric change from previous period
  direction?: 'up' | 'down' | 'neutral';
  source?: string;
}
