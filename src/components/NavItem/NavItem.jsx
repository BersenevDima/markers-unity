import React from 'react';
import { Link } from 'react-router-dom';
import { NavItemWrapper } from './NavItem.styles';

export const NavItem = ({ icon, label, to }) => (
  <Link to={to} style={{ textDecoration: 'none' }}>
    <NavItemWrapper>
      {icon}
      <span>{label}</span>
    </NavItemWrapper>
  </Link>
);
