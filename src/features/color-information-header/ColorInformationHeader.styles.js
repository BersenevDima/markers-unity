import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  svg {
    transform: scaleX(-1);
  }
  font-family: 'Inter';
  padding-bottom: 24px;
`;

export const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const Number = styled.strong`
  font-size: 24px;
`;

export const Title = styled.span`
  font-size: 13px;
  opacity: 50%;
`;
