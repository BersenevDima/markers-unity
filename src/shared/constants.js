export const Paths = {
  Root: {
    path: '/',
  },
  Catalog: {
    path: '/catalog',
    subroutes: {
      id: {
        path: ':id',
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

// Пока так
export const HTTP_PREFIX = `http://localhost:${process.env.PORT}`;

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
