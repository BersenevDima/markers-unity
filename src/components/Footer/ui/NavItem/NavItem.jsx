import React from 'react';
import * as shared from '@/shared';
import { NavItemWrapper } from './NavItem.styles';
import { Icons } from './constants';

export const NavItem = ({ label, to, isActive }) => {
  const color = isActive ? shared.Colors.FuscousGrey : shared.Colors.Dune;

  const Icon = Icons[to];
  return (
    <shared.Link to={to}>
      <NavItemWrapper color={color}>
        <Icon fill={color} />
        <span>{label}</span>
      </NavItemWrapper>
    </shared.Link>
  );
};
