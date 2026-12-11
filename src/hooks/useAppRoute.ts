import {useCallback, useEffect, useState} from 'react';

export type AppRoute = '/' | '/w2' | '/w2/notice' | '/simulator' | '/reference';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'BOTTOMLINE — Interactive 2027 US Form W-2 & IRS Publication 15-T Guide',
  '/w2': 'US Form W-2 (2027) — BOTTOMLINE',
  '/w2/notice': 'Notice to Employee (Copy B · 2027) — BOTTOMLINE',
  '/simulator': '2027 IRS Pub 15-T & W-4 Simulator — BOTTOMLINE',
  '/reference': '2027 IRS Codes, Brackets & W-2 Copies — BOTTOMLINE',
};

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (
    cleaned === '/' ||
    cleaned === '/w2' ||
    cleaned === '/w2/notice' ||
    cleaned === '/simulator' ||
    cleaned === '/reference'
  ) {
    return cleaned;
  }
  return '/';
}

export function useAppRoute() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizeRoute(window.location.pathname);
  });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = ROUTE_TITLES[route];
    }
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute) => {
    const normalized = normalizeRoute(nextRoute);
    if (typeof window !== 'undefined' && window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    if (typeof window !== 'undefined') {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  return {route, navigate};
}
