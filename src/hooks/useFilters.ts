'use client';

import { useState, useCallback } from 'react';
import type { FilterState, FilterConfig } from '@/types/filters';

export interface FilterBadge {
  key: string;
  label: string;
  value: string;
}

export function useFilters(initialState: FilterState = {}, filterConfigs?: FilterConfig[]) {
  const [filters, setFilters] = useState<FilterState>(initialState);

  const setFilter = useCallback((key: string, value: string | string[] | undefined) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const removeFilter = useCallback((key: string) => {
    setFilters((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    setFilters({});
  }, []);

  const activeFilterCount = Object.keys(filters).filter(
    (key) => filters[key] !== undefined && filters[key] !== ''
  ).length;

  const hasActiveFilters = activeFilterCount > 0;

  const getActiveFiltersAsBadges = useCallback((): FilterBadge[] => {
    return Object.keys(filters)
      .filter((key) => filters[key] !== undefined && filters[key] !== '')
      .flatMap((key) => {
        const rawValue = filters[key];
        const config = filterConfigs?.find((c) => c.key === key);
        const label = config?.label ?? key;

        if (Array.isArray(rawValue)) {
          return rawValue.map((v) => {
            const optionLabel = config?.options?.find((o) => o.value === v)?.label ?? v;
            return { key, label, value: optionLabel };
          });
        }

        const stringValue = String(rawValue);
        const optionLabel =
          config?.options?.find((o) => o.value === stringValue)?.label ?? stringValue;

        return [{ key, label, value: optionLabel }];
      });
  }, [filters, filterConfigs]);

  return {
    filters,
    setFilter,
    removeFilter,
    clearAll,
    activeFilterCount,
    hasActiveFilters,
    getActiveFiltersAsBadges,
  };
}
