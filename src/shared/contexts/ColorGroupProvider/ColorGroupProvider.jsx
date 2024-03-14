import React, { useMemo, useReducer } from 'react';
import { ColorGroupContext } from './context';
import { colorReducer, initialState } from './reducer';

export const ColorGroupProvider = ({ children }) => {
  const [state] = useReducer(colorReducer, initialState);

  const value = useMemo(
    () => ({
      ...state,
    }),
    [state],
  );

  return <ColorGroupContext.Provider value={value}>{children}</ColorGroupContext.Provider>;
};
