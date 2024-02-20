import styled from 'styled-components';

const textColor = '#33333380';

export const NavItemWrapper = styled.div`
  flex-direction: column;
  align-items: center;

  display: flex;

  padding-top: 7px;
  padding-bottom: 16px;

  cursor: pointer;

  font-size: 12px;
  font-weight: 500;
  color: ${textColor};
`;
