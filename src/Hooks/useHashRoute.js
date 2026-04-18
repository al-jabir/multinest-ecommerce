import { useEffect, useMemo, useState } from 'react';

const DEFAULT_HASH = '#/';

function normalizeHash(hash) {
  // খালি hash হলে home route use করি।
  if (!hash || hash === '#') {
    return DEFAULT_HASH;
  }

  return hash.startsWith('#/') ? hash : `#/${hash.replace(/^#?\/?/, '')}`;
}

function parseHash(hash) {
  // raw hash string কে page/productId structure-এ ভাঙি।
  const normalizedHash = normalizeHash(hash);
  const path = normalizedHash.replace(/^#\//, '');
  const segments = path.split('/').filter(Boolean);

  if (segments[0] === 'product' && segments[1]) {
    return {
      hash: normalizedHash,
      page: 'product',
      productId: segments[1],
    };
  }

  return {
    hash: normalizedHash,
    page: segments[0] ?? 'home',
    productId: null,
  };
}

export function useHashRoute() {
  const [hash, setHash] = useState(() =>
    typeof window === 'undefined'
      ? DEFAULT_HASH
      : normalizeHash(window.location.hash),
  );

  useEffect(() => {
    if (typeof window === 'undefined') {
      return undefined;
    }

    if (!window.location.hash) {
      window.location.hash = DEFAULT_HASH;
    }

    // browser-এর hash change event কে React state-এর সাথে sync রাখি।
    const syncHash = () => {
      setHash(normalizeHash(window.location.hash));
    };

    window.addEventListener('hashchange', syncHash);

    return () => {
      window.removeEventListener('hashchange', syncHash);
    };
  }, []);

  const route = useMemo(() => parseHash(hash), [hash]);

  const navigate = (nextRoute) => {
    // page component গুলো এই function call করে route change করে।
    const normalizedRoute = normalizeHash(nextRoute);

    if (typeof window === 'undefined') {
      setHash(normalizedRoute);
      return;
    }

    if (window.location.hash === normalizedRoute) {
      setHash(normalizedRoute);
      return;
    }

    window.location.hash = normalizedRoute;
  };

  return { route, navigate };
}
