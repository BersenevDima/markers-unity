import styled from 'styled-components';
import _get from 'lodash/get';

const pathToCard = ['cards'];

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: ${({ theme }) => _get(theme, [...pathToCard, 'flexDirection'])};
  flex-wrap: wrap;
  gap: 16px;
  justify-content: center;
`;

export { Wrapper };
