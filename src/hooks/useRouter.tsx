import { useState, useEffect, useCallback } from 'react';

export function useRouter() {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  useEffect(() => {
    // Sync with actual browser URL on mount
    const actualPath = window.location.pathname;
    if (actualPath !== currentPath) {
      setCurrentPath(actualPath);
    }

    // Handle browser back/forward buttons
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const push = useCallback((path: string) => {
    if (path !== currentPath) {
      console.log('Router: Navigating to', path);
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
  }, [currentPath]);

  const replace = useCallback((path: string) => {
    if (path !== currentPath) {
      console.log('Router: Replacing with', path);
      window.history.replaceState({}, '', path);
      setCurrentPath(path);
    }
  }, [currentPath]);

  return {
    pathname: currentPath,
    push,
    replace
  };
}