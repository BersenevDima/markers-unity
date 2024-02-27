import React from 'react';
import * as shared from '@/shared';
import { useLocation } from 'react-router';
import { NavItemWrapper } from './NavItem.styles';
import { Icons } from './constants';

export const NavItem = ({ label, route }) => {
  const { pathname } = useLocation();

  const color = pathname === route ? shared.Colors.FuscousGrey : shared.Colors.Dune;

  const Icon = Icons[route];

  return (
    <shared.Link to={route}>
      <NavItemWrapper color={color}>
        <Icon fill={color} />
        <span>{label}</span>
      </NavItemWrapper>
    </shared.Link>
  );
};
