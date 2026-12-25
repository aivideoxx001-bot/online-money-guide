import { useCallback, useEffect, useState } from 'react';

function normalizePath(rawPath: string): string {
  const withoutQuery = rawPath.split('?')[0].split('#')[0] || '/';
  if (withoutQuery === '/') return '/';
  return withoutQuery.endsWith('/') ? withoutQuery.slice(0, -1) : withoutQuery;
}

export function useRouter() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [searchQueryParam, setSearchQueryParam] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    return new URLSearchParams(window.location.search).get('q') ?? '';
  });

  useEffect(() => {
    const handlePopState = () => {
      setPathname(normalizePath(window.location.pathname));
      setSearchQueryParam(new URLSearchParams(window.location.search).get('q') ?? '');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [pathPart, hashPart] = to.split('#');
    const [cleanPathPart, queryPart] = (pathPart || '/').split('?');
    const nextPath = normalizePath(cleanPathPart || '/');
    const nextUrl = `${nextPath}${queryPart ? `?${queryPart}` : ''}${hashPart ? `#${hashPart}` : ''}`;

    const currentUrl = `${normalizePath(window.location.pathname)}${window.location.search}`;
    if (currentUrl !== `${nextPath}${queryPart ? `?${queryPart}` : ''}`) {
      window.history.pushState({}, '', nextUrl);
    }

    setPathname(nextPath);
    setSearchQueryParam(new URLSearchParams(queryPart ?? '').get('q') ?? '');

    if (hashPart) {
      requestAnimationFrame(() => {
        const target = document.getElementById(hashPart);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return { pathname, searchQueryParam, navigate };
}
