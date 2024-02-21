import React, { useState } from 'react';

import { Themes } from '@/shared/constants';

import { Icons } from './constants';

import * as styles from './ThemeSwitcher.styles';

export const ThemeSwitcher = () => {
  const [theme, setTheme] = useState(Themes.Row);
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
