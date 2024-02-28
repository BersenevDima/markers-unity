import React from 'react';
import { Loupe } from '@/shared/ui';
import { Input, Container } from './SearchInput.styles';

export const SearchInput = ({ placeholder = 'Поиск', value, ref, onChange }) => (
  <Container>
    <Loupe />
    <Input type="text" placeholder={placeholder} value={value} ref={ref} onChange={onChange} />
  </Container>
);
