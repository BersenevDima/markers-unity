import React, { forwardRef } from 'react';
import { Loupe } from '../Icons/Loupe';
import { Input, Container } from './SearchInput.styles';

export const SearchInput = forwardRef(({ placeholder = 'Поиск', value, onChange }, ref) => (
  <Container>
    <Loupe />
    <Input type="text" placeholder={placeholder} value={value} ref={ref} onChange={onChange} />
  </Container>
));
