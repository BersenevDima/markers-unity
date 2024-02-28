import styled from 'styled-components';
import _get from 'lodash/get';

const pathToCard = ['cards'];

const Wrapper = styled.div`
  display: flex;
  flex-direction: ${({ theme }) => _get(theme, [...pathToCard, 'flexDirection'])};
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;

  width: 100%;
`;

export { Wrapper };
