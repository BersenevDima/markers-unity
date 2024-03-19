import React from 'react';
import { Wrapper } from './Button.styles';

export const Button = ({ children, onClick }) => <Wrapper onClick={onClick}>{children}</Wrapper>;
