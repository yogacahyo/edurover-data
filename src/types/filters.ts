export type FilterType = 'checkbox' | 'radio' | 'range' | 'date' | 'select';

export interface Filter {
  key: string;
  label: string;
  type: FilterType;
  value: string | string[] | [number, number] | undefined;
}

export interface FilterConfig {
  key: string;
  label: string;
  type: FilterType;
  options?: Array<{ label: string; value: string }>;
}

export type FilterState = Record<string, string | string[] | undefined>;
