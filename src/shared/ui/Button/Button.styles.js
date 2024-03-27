import styled from 'styled-components';

export const Wrapper = styled.button`
  border: 0;

  width: ${({ width }) => width || 'auto'};

  font-family: 'Inter';

  cursor: pointer;

  ${({ theme }) => theme};
  ${({ types }) => types};
`;
