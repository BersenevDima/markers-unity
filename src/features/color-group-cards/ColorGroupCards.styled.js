import styled from 'styled-components';
import _get from 'lodash/get';

const pathToCard = ['cards'];
const getGridTemplateColumns = ({ theme }) => _get(theme, [...pathToCard, 'gridTemplateColumns']);

export const Wrapper = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: ${getGridTemplateColumns};
  gap: 16px;
`;
