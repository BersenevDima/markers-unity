import React from 'react';
import { FooterWrapper } from './Footer.styles';
import * as ui from './ui';

export const Footer = () => (
  <FooterWrapper>
    {ui.NAVIGATION.map(({ icon, label, route }) => (
      <ui.NavItem icon={icon} label={label} to={route} />
    ))}
  </FooterWrapper>
);
