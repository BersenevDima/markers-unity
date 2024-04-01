import React from 'react';
import { ComponentThemes } from '@/shared/constants';
import { Button } from '../Button';
import { Wrapper } from './SearchHistory.styles';
import { Cross, History } from '../Icons';

export const SearchHistory = ({ children, onClick, onDelete }) => (
  <Wrapper onClick={onClick}>
    <History />
    {children}
    <Button theme={ComponentThemes.Transparent} onClick={onDelete}>
      <Cross />
    </Button>
  </Wrapper>
);
