import React from 'react';
import * as shared from '@/shared';
import { useLocation } from 'react-router';
import { Wrapper } from './NavItem.styles';
import { Icons } from './constants';

export const NavItem = ({ label, route }) => {
  const { pathname } = useLocation();

  const color = pathname.includes(route) ? shared.Colors.FuscousGrey : shared.Colors.LemonGrass;

  const Icon = Icons[route];

  return (
    <shared.Link to={route}>
      <Wrapper color={color}>
        <Icon fill={color} />
        <span>{label}</span>
      </Wrapper>
    </shared.Link>
  );
};
