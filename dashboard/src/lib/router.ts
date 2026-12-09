import { useEffect, useState } from 'react';

/** Minimal hash router: #/explore/papers?q=sim → { path: ['explore','papers'], query } */
export interface Route {
  path: string[];
  query: URLSearchParams;
}

function parse(): Route {
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [p, q = ''] = raw.split('?');
  return { path: p.split('/').filter(Boolean).map(decodeURIComponent), query: new URLSearchParams(q) };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    let lastPath = parse().path.join('/');
    const on = () => {
      const next = parse();
      const path = next.path.join('/');
      setRoute(next);
      if (path !== lastPath) window.scrollTo({ top: 0, behavior: 'auto' });
      lastPath = path;
    };
    window.addEventListener('hashchange', on);
    return () => window.removeEventListener('hashchange', on);
  }, []);
  return route;
}

export function href(path: string[], query?: Record<string, string | undefined>): string {
  const qs = query
    ? new URLSearchParams(Object.entries(query).filter(([, v]) => v !== undefined && v !== '' && v !== 'All') as [string, string][]).toString()
    : '';
  return `#/${path.map(encodeURIComponent).join('/')}${qs ? `?${qs}` : ''}`;
}

export function navigate(path: string[], query?: Record<string, string | undefined>, replace = false) {
  const next = href(path, query);
  if (replace) {
    history.replaceState(null, '', next);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = next.slice(1);
  }
}
