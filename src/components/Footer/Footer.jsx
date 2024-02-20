import React from 'react';
import { Paths } from '@/utils';
import { Catalog } from '@/components/icons/Catalog';
import { Window } from '@/components/icons/Window';
import { Palette } from '@/components/icons/Palette';
import { Portrait } from '@/components/icons/Portrait';
import { Hearth } from '@/components/icons/Hearth';
import { NavItem } from '../NavItem';
import { FooterWrapper } from './Footer.styles';

const icons = [
  { label: 'Каталог', icon: <Catalog />, route: Paths.Catalog },
  { label: 'Палитры', icon: <Palette />, route: Paths.Palette },
  { label: 'Избранное', icon: <Hearth />, route: Paths.Favorite },
  { label: 'Моя коллекция', icon: <Window />, route: Paths.Collection },
  { label: 'Профиль', icon: <Portrait />, route: Paths.User },
];

export const Footer = () => (
  <FooterWrapper>
    {icons.map((item) => (
      <NavItem icon={item.icon} label={item.label} to={item.route} />
    ))}
  </FooterWrapper>
);
