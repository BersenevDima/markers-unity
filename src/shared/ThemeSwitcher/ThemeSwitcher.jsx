import React, { useState } from 'react';

import { Tiles, Row } from '@/shared/ui';

import * as styles from './ThemeSwitcher.styles';

const Icons = {
  row: Row,
  tiles: Tiles,
};

const Themes = {
  Row: 'row',
  Tiles: 'tiles',
};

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
// styles.ThemeSwitcherContainer => styles.Container
