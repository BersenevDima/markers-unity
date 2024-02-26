import React, {
  /* eslint-disable-next-line object-curly-newline */
  createContext,
  useContext,
  useMemo,
  useState,
} from 'react';

import { Themes as ThemeTypes } from '@/shared/constants';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';

const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

const Themes = {
  [ThemeTypes.Row]: {
    flexdirection: 'row',
  },
  [ThemeTypes.Tiles]: {
    flexdirection: 'column',
  },
};
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(ThemeTypes.Row);

  const value = useMemo(() => ({
    theme,
    setTheme,
  }));

  return (
    <ThemeContext.Provider value={value}>
      <StyledThemeProvider theme={Themes[theme]}>{children}</StyledThemeProvider>
    </ThemeContext.Provider>
  );
};
