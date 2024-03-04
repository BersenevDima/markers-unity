import React, { useMemo, useReducer } from 'react';
import { ColorContext } from './context';
import { colorReducer, initialState } from './reducer';

export const ColorProvider = ({ children }) => {
  const [state] = useReducer(colorReducer, initialState);

  const value = useMemo(
    () => ({
      ...state,
    }),
    [state],
  );

  return <ColorContext.Provider value={value}>{children}</ColorContext.Provider>;
};
