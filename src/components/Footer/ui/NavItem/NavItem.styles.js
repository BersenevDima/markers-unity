import styled from 'styled-components';
import { Colors } from '@/utils/styles';

export const NavItemWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  padding-top: 7px;
  padding-bottom: 16px;

  cursor: pointer;

  font-size: 12px;
  font-weight: 500;
  color: ${Colors.Dune};
`;
