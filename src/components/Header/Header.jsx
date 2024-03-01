import React from 'react';
import { ThemeSwitcher } from '@/shared';
import * as style from './Header.styled';

export const Header = () => (
  <style.Wrapper>
    <style.Title>Цветовые группы</style.Title>
    <ThemeSwitcher />
  </style.Wrapper>
);
