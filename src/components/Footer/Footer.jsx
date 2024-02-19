import React from 'react';
import { Paths } from '@/utils';
import Catalog from '../icons/catalog.svg';
import Palette from '../icons/palette.svg';
import User from '../icons/user.svg';
import Collection from '../icons/collection.svg';
import Favorite from '../icons/favorite.svg';
import { FooterItem } from '../FooterItem';
import { FooterWrapper } from './Footer.styles';

export const Footer = () => {
  const icons = [
    { label: 'Каталог', icon: Catalog, route: Paths.Catalog },
    { label: 'Палитры', icon: Palette, route: Paths.Palette },
    { label: 'Избранное', icon: Favorite, route: Paths.Favorite },
    { label: 'Моя коллекция', icon: Collection, route: Paths.Collection },
    { label: 'Профиль', icon: User, route: Paths.User },
  ];

  return (
    <FooterWrapper>
      {icons.map((item) => (
        <FooterItem icon={item.icon} label={item.label} to={item.route} />
      ))}
    </FooterWrapper>
  );
};
