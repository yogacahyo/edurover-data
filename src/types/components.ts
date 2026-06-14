import type React from 'react';

// Button
export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';
export type IconPosition = 'left' | 'right' | 'icon-only';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: IconPosition;
  children?: React.ReactNode;
}

// Card
export interface CardProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  hoverable?: boolean;
  onClick?: () => void;
  'aria-label'?: string;
}

// DataCard
export interface DataCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  trend?: {
    value: number;
    direction: 'up' | 'down' | 'neutral';
  };
  icon?: React.ReactNode;
  className?: string;
}

// Jumbotron
export interface JumbotronProps {
  title: string;
  description?: string;
  breadcrumbs?: Array<{ label: string; href?: string }>;
  badge?: {
    text: string;
    variant?: 'default' | 'success' | 'warning';
  };
  backgroundPattern?: 'grid' | 'dots' | 'none';
  actions?: React.ReactNode;
  className?: string;
}

// Searchbar
export interface SearchbarProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  placeholder?: string;
  showAdvancedFilters?: boolean;
  advancedFiltersContent?: React.ReactNode;
  className?: string;
}

// Sidebar
export interface NavigationItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  children?: NavigationItem[];
  isActive?: boolean;
}

export interface FilterGroup {
  title: string;
  key: string;
  type: 'checkbox' | 'radio' | 'range' | 'date' | 'select';
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
  onChange: (value: string | string[]) => void;
}

export interface SidebarProps {
  mode: 'navigation' | 'filter';
  items?: NavigationItem[];
  filterGroups?: FilterGroup[];
  onFilterChange?: (filters: FilterState) => void;
  activeValues?: Record<string, string | string[]>;
  onClearAll?: () => void;
  className?: string;
}

// Drawer
export interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  position?: 'left' | 'right';
  children: React.ReactNode;
  title?: string;
}

// FilterBadge
export interface FilterBadgeProps {
  label: string;
  value: string;
  onRemove: () => void;
  color?: 'blue' | 'green' | 'orange' | 'red';
  className?: string;
}

// Filter types
export type FilterType = 'checkbox' | 'radio' | 'range' | 'date' | 'select';
export type FilterState = Record<string, string | string[] | [number, number] | undefined>;

// MacroTicker — running marquee ticker for macro-economic indicators
export interface MacroTickerProps {
  items: import('./data').MacroIndicator[];
  speed?: number; // pixels per second, default 50
  direction?: 'left' | 'right';
  className?: string;
}
