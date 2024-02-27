import React from 'react';
import { FooterWrapper } from './Footer.styles';
import * as ui from './ui';

export const Footer = () => (
  <FooterWrapper>
    {ui.NAVIGATION.map(({ label, route }) => (
      <ui.NavItem key={route} label={label} route={route} />
    ))}
  </FooterWrapper>
);
