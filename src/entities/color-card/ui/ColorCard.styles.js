import _get from 'lodash/get';

import styled from 'styled-components';

const pathToCard = ['card'];

const Card = styled.div`
  display: flex;
  flex-direction: ${({ theme }) => _get(theme, [...pathToCard, 'flexDirection'])};
  min-width: ${({ theme }) => _get(theme, [...pathToCard, 'minWidth'])};
  font-family: 'Inter';
  gap: 4px 16px;
  align-items: center;
  justify-content: center;
`;

const Preview = styled.img`
  width: 172px;
  height: 76px;
  radius: 8px;
`;

const InfoBlock = styled.div`
  width: 172px;
  height: 38px;
  display: flex;
  justify-content: space-between;
`;

const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
`;
const Title = styled.strong`
  font-size: 17px;
  line-height: 20px;
  font-weight: 500px;
`;

const Description = styled.span`
  color: #333333;
  opacity: 50%;
`;

export { Card, Preview, InfoBlock, TextBlock, Title, Description };
