import React from 'react';
import { ThemeSwitcher } from '@/shared';
import * as style from './card-header.styled';

export const CardHeader = () => (
  <style.Wrapper>
    <style.Title> Цветовые группы </style.Title>
    <ThemeSwitcher />
  </style.Wrapper>
);
