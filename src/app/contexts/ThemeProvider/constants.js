import { Themes as ThemeTypes } from '@/shared/constants';

export const Themes = {
  [ThemeTypes.Row]: {
    card: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    cards: {
      gridTemplateColumns: 'none',
    },
  },
  [ThemeTypes.Tiles]: {
    card: {
      flexDirection: 'column',
      justifyContent: 'flex-start',
    },
    cards: {
      gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))',
    },
  },
};
