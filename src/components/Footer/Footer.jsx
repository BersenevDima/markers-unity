import React from 'react';
import { Wrapper } from './Footer.styles';
import * as ui from './ui';

export const Footer = () => (
  <Wrapper>
    {ui.NAVIGATION.map(({ label, route }) => (
      <ui.NavItem key={route} label={label} route={route} />
    ))}
  </Wrapper>
);
