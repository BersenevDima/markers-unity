import React from 'react';
import { Paths } from '@/utils';
import { Catalog } from '@/components/icons/catalog.icon';
import { Collection } from '@/components/icons/collection.icon';
import { Palette } from '@/components/icons/palette.icon';
import { User } from '@/components/icons/user.icon';
import { Favorite } from '@/components/icons/favorite.icon';
import { NavItem } from '../NavItem';
import { FooterWrapper } from './Footer.styles';

const icons = [
  { label: 'Каталог', icon: <Catalog />, route: Paths.Catalog },
  { label: 'Палитры', icon: <Palette />, route: Paths.Palette },
  { label: 'Избранное', icon: <Favorite />, route: Paths.Favorite },
  { label: 'Моя коллекция', icon: <Collection />, route: Paths.Collection },
  { label: 'Профиль', icon: <User />, route: Paths.User },
];

export const Footer = () => (
  <FooterWrapper>
    {icons.map((item) => (
      <NavItem icon={item.icon} label={item.label} to={item.route} />
    ))}
  </FooterWrapper>
);
