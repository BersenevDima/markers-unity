import React, { useMemo, useState } from 'react';

import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { Themes as ThemeTypes } from '@/shared/constants';
import { ThemeContext } from './context';
import { Themes } from './constants';

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(ThemeTypes.Row);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
    }),
    [theme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={Themes[theme]}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
};
