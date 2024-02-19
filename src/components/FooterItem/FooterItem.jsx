import React from 'react';
import { FooterItemWrapper } from './FooterItem.styles';

export const FooterItem = ({ icon, label, to }) => (
  <FooterItemWrapper to={to}>
    <img src={icon} alt={label} />
    <span>{label}</span>
  </FooterItemWrapper>
);
