import React, { forwardRef } from 'react';
import { useSearchContext } from '@/shared/contexts';
import { Loupe } from '../Icons/Loupe';
import { Input, Container } from './SearchInput.styles';

export const SearchInput = forwardRef(({ placeholder = 'Поиск' }, ref) => {
  const { searchQuery, setSearchQuery } = useSearchContext();

  const handleChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <Container>
      <Loupe />
      <Input
        type="text"
        placeholder={placeholder}
        value={searchQuery || ''}
        ref={ref}
        onChange={handleChange}
      />
    </Container>
  );
});
