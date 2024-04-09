export const Paths = {
  Root: {
    path: '/',
  },
  Catalog: {
    path: '/catalog',
    subroutes: {
      id: {
        path: ':id',
        info: {
          path: 'info/:colorId',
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
  ColorInformation: {
    path: '/color-info/:colorid',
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
