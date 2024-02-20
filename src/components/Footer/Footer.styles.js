import styled from 'styled-components';

const borderColor = '#f1f1f3';

export const FooterWrapper = styled.footer`
  position: fixed;
  bottom: 0;
  left: 0;
  justify-content: space-around;

  display: flex;

  border-top: 1px solid ${borderColor};
  width: 100%;
`;
