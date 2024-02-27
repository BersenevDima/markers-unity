import React from 'react';
import { useLocation } from 'react-router';
import { FooterWrapper } from './Footer.styles';
import * as ui from './ui';

export const Footer = () => {
  const loc = useLocation();

  return (
    <FooterWrapper>
      {ui.NAVIGATION.map(({ icon, i, route }) => (
        <ui.NavItem key={i} icon={icon} label={i} to={route} isActive={loc.pathname === route} />
      ))}
    </FooterWrapper>
  );
};
