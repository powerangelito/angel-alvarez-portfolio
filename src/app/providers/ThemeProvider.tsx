import { useCallback, useLayoutEffect, useMemo, useState, useSyncExternalStore } from 'react';

import type { PropsWithChildren } from 'react';

import type { Theme } from '@/types/theme';

import { applyTheme, getStoredTheme, getSystemTheme, storeTheme, subscribeToSystemTheme } from '@/utils/theme';

import { ThemeContext } from './ThemeContext';

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setThemeState] = useState<Theme>(getStoredTheme);

  const systemTheme = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme);

  const resolvedTheme = theme === 'system' ? systemTheme : theme;

  const setTheme = useCallback((nextTheme: Theme) => {
    setThemeState(nextTheme);
    storeTheme(nextTheme);
  }, []);

  useLayoutEffect(() => {
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  const contextValue = useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
    }),
    [theme, resolvedTheme, setTheme],
  );

  return <ThemeContext.Provider value={contextValue}>{children}</ThemeContext.Provider>;
}
