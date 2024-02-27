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

  color: ${({ color }) => color};
`;

export const IconWrapper = styled.div`
  color: ${({ color }) => color};
`;
