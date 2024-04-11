import styled from 'styled-components';

export const Wrapper = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  justify-content: space-between;
  gap: 8px;
  padding: 16px 0;
  max-width: 393px;
  max-height: 64px;
`;

export const TitleBlock = styled.div`
  display: flex;
  align-items: center;
  max-width: 89px;
  gap: 4px;
`;
export const Title = styled.p`
  font-family: 'Inter';
  font-weight: 500;
  font-size: 17px;
`;

export const ButtonsBlock = styled.div`
  display: flex;
  gap: 4px;
`;
