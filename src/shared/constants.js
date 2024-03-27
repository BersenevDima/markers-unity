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

export const API_PREFIX = 'api/v1/mobile/';
export const API_SERVER = process.env.API_URL;
