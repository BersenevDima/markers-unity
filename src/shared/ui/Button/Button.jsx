import React from 'react';
import { Wrapper } from './Button.styles';
import { Themes, Types } from './Button.mixins';

export const Button = ({ children, onClick, theme, types, width }) => (
  <Wrapper theme={Themes[theme]} types={Types[types]} width={width} onClick={onClick}>
    {children}
  </Wrapper>
);
