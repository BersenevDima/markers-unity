import React from 'react';
import { useLocation } from 'react-router';
import { FooterWrapper } from './Footer.styles';
import * as ui from './ui';

export const Footer = () => {
  const location = useLocation();

  return (
    <FooterWrapper>
      {ui.NAVIGATION.map(({ icon, label, route }) => (
        <ui.NavItem key={label} icon={icon} label={label} to={route} isActive={location.pathname === route} />
      ))}
    </FooterWrapper>
  );
};
