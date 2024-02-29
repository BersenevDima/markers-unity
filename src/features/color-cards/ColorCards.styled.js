import styled from 'styled-components';
import _get from 'lodash/get';

const pathToCard = ['cards'];
const CARD_FLEX_DIRECTION = ({ theme }) => _get(theme, [...pathToCard, 'flexDirection']);

const Wrapper = styled.div`
  display: flex;
  flex-direction: ${CARD_FLEX_DIRECTION};
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;

  width: 100%;
`;

export { Wrapper };
