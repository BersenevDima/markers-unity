import React, { useMemo, useState } from 'react';
import { SearchContext } from './context';

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState(null);

  const value = useMemo(
    () => ({
      searchQuery,
      setSearchQuery,
    }),
    [searchQuery, setSearchQuery],
  );

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};
