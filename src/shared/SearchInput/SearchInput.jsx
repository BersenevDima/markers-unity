import React from 'react';
import { Loupe } from '@/shared/ui';
import { Input, SearchContainer } from './SearchInput.styles';

export const SearchInput = ({ placeholder = 'Поиск', value, ref, onChange }) => (
  <SearchContainer>
    <Loupe />
    <Input type="text" placeholder={placeholder} value={value} ref={ref} onChange={onChange} />
  </SearchContainer>
);
