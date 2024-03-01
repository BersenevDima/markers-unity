import React, { useMemo, useReducer } from 'react';
import { ColorCardsContext } from './context';
import { colorCardsReducer } from './reducer';

export const ColorCardsProvider = ({ children }) => {
  const [state, dispatch] = useReducer(colorCardsReducer, {
    cards: [],
  });

  const value = useMemo(() => ({
    ...state,
    dispatch,
  }));

  return <ColorCardsContext.Provider value={value}>{children}</ColorCardsContext.Provider>;
};
