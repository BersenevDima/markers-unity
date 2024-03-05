import _get from 'lodash/get';

import styled from 'styled-components';

const pathToCard = ['card'];
const getCardFlexDirection = ({ theme }) => _get(theme, [...pathToCard, 'flexDirection']);
const getCardMinWidth = ({ theme }) => _get(theme, [...pathToCard, 'minWidth']);
const getCardJustifyContent = ({ theme }) => _get(theme, [...pathToCard, 'justifyContent']);

export const Wrapper = styled.div`
  display: flex;
  flex-direction: ${getCardFlexDirection};
  justify-content: ${getCardJustifyContent};
  gap: 4px 16px;
  align-items: center;
  min-width: ${getCardMinWidth};
  font-family: 'Inter';
`;

export const Preview = styled.img`
  width: 172px;
  height: 76px;
  border-radius: 8px;
`;

export const InfoBlock = styled.div`
  display: flex;
  justify-content: space-between;
  width: 172px;
  height: 38px;
`;

export const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
`;
export const Abbreviation = styled.strong`
  line-height: 20px;
  font-weight: 500px;
  font-size: 17px;
`;

export const Title = styled.span`
  opacity: 50%;
`;
