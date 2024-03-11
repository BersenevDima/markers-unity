export const Routes = {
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
