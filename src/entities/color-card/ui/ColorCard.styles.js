import _get from 'lodash/get';

import styled from 'styled-components';

const pathToCard = ['card'];
const getCardFlexDirection = ({ theme }) => _get(theme, [...pathToCard, 'flexDirection']);
const getCardMinWidth = ({ theme }) => _get(theme, [...pathToCard, 'minWidth']);

const Wrapper = styled.div`
  display: flex;
  flex-direction: ${getCardFlexDirection};
  gap: 4px 16px;
  align-items: center;
  min-width: ${getCardMinWidth};
  font-family: 'Inter';
`;

const Preview = styled.img`
  width: 172px;
  height: 76px;
  radius: 8px;
`;

const InfoBlock = styled.div`
  display: flex;
  justify-content: space-between;
  width: 172px;
  height: 38px;
`;

const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
`;
const Abbreviation = styled.strong`
  line-height: 20px;
  font-weight: 500px;
  font-size: 17px;
`;

const Title = styled.span`
  opacity: 50%;
`;

export { Wrapper };
export { Preview };
export { InfoBlock };
export { TextBlock };
export { Abbreviation };
export { Title };
