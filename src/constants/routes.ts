export const ROUTES = {
  home: '/',
  about: '/about',
  useCases: '/use-cases',
  corporateMarketing: '/use-cases/corporate-marketing',
  investorsFinance: '/use-cases/investors-finance',
  digitalRetail: '/use-cases/digital-retail',
  methodology: '/methodology',
  pricing: '/pricing',
  contact: '/contact',
  dataInsight: '/data/insight',
  dataSeries: '/data/series',
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
