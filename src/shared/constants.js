export const Paths = {
  Root: {
    path: '/',
  },
  Catalog: {
    path: '/catalog',
    subroutes: {
      id: {
        path: ':id',
        subroutes: {
          id: {
            path: ':id/:colorid',
          },
        },
      },
    },
  },
  Palette: {
    path: '/palette',
  },
  Favorite: {
    path: '/favorite',
  },
  Collection: {
    path: '/collection',
  },
  Profile: {
    path: '/profile',
  },
};

export const Themes = {
  Row: 'row',
  Tiles: 'tiles',
};

export const UiTypes = {
  Medium: 'medium',
  Large: 'large',
  Circular: 'circular',
};

export const ComponentThemes = {
  Light: 'light',
  Dark: 'dark',
  Transparent: 'transparent',
};

export const API_PREFIX = '/api/v1/mobile/';
export const API_SERVER = process.env.API_URL;

export const PluralSuffixes = {
  one: '',
  two: 'а',
  few: 'а',
  other: 'ов',
  many: 'ов',
};
