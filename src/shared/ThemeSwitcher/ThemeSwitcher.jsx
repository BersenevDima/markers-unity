import React from 'react';
import { Themes } from '@/shared/constants';
import { useTheme } from '@/app/contexts/ThemeProvider/hooks/index';

import { Icons } from './constants';

import * as styles from './ThemeSwitcher.styles';

export const ThemeSwitcher = () => {
  const { theme, setTheme } = useTheme();

  const Icon = Icons[theme];

  const handleChange = () => {
    setTheme(theme === Themes.Row ? Themes.Tiles : Themes.Row);
  };

  return (
    <styles.Container>
      <styles.Checkbox type="checkbox" onChange={handleChange} />
      <Icon />
    </styles.Container>
  );
};
