import React from 'react';
import { Link } from '@/shared/ui/Link';
import { IconWrapper, NavItemWrapper } from './NavItem.styles';

export const NavItem = ({ icon: Icon, label, to, isActive }) => (
  <Link to={to}>
    <NavItemWrapper isActive={isActive}>
      <IconWrapper isActive={isActive}>
        <Icon />
      </IconWrapper>
      <span>{label}</span>
    </NavItemWrapper>
  </Link>
);
