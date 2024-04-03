import * as shared from '@/shared';

export const NAVIGATION = [
  {
    label: 'Каталог',
    route: shared.Paths.Catalog.path,
    getStyles: ({ isActive }) => ({
      fill: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
      stroke: 'none',
      color: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
    }),
  },
  {
    label: 'Палитры',
    route: shared.Paths.Palette.path,
    getStyles: ({ isActive }) => ({
      fill: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
      stroke: 'none',
      color: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
    }),
  },
  {
    label: 'Избранное',
    route: shared.Paths.Favorite.path,

    getStyles: ({ isActive }) => ({
      fill: 'none',
      stroke: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
      color: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
    }),
  },
  {
    label: 'Моя коллекция',
    route: shared.Paths.Collection.path,
    getStyles: ({ isActive }) => ({
      fill: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
      stroke: 'none',
      color: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
    }),
  },
  {
    label: 'Профиль ',
    route: shared.Paths.Profile.path,
    getStyles: ({ isActive }) => ({
      fill: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
      stroke: 'none',
      color: isActive ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass,
    }),
  },
];
