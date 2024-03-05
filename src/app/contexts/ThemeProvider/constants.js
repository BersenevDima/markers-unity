import { Themes as ThemeTypes } from '@/shared/constants';

export const Themes = {
  [ThemeTypes.Row]: {
    card: {
      flexDirection: 'row',
      minWidth: '100%',
      justifyContent: 'space-between',
    },
    cards: {
      flexDirection: 'column',
    },
  },
  [ThemeTypes.Tiles]: {
    card: {
      flexDirection: 'column',
      minWidth: '172px',
      justifyContent: 'flex-start',
    },
    cards: {
      flexDirection: 'row',
    },
  },
};
