import React from 'react';
import { Link } from '@/shared/ui/Link';
import { NavItemWrapper } from './NavItem.styles';

export const NavItem = ({ icon: Icon, label, to }) => (
  <Link to={to}>
    <NavItemWrapper>
      <Icon />
      <span>{label}</span>
    </NavItemWrapper>
  </Link>
);
