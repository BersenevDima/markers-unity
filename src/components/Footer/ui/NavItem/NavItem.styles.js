import { Colors } from '@/shared';
import styled from 'styled-components';

export const NavItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  padding-top: 7px;
  padding-bottom: 16px;

  cursor: pointer;

  font-size: 12px;
  font-weight: 500;

  color: ${(props) => (props.isActive ? `${Colors.FuscousGrey}` : `${Colors.Dune}`)};
`;

export const IconWrapper = styled.div`
  color: ${(props) => (props.isActive ? `${Colors.FuscousGrey}` : `${Colors.Dune}`)};
`;
