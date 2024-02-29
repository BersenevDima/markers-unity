import styled from 'styled-components';
import _get from 'lodash/get';

const pathToCard = ['cards'];
const getCardFlexDirection = ({ theme }) => _get(theme, [...pathToCard, 'flexDirection']);

const Wrapper = styled.div`
  display: flex;
  flex-direction: ${getCardFlexDirection};
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;

  width: 100%;
`;

export { Wrapper };
