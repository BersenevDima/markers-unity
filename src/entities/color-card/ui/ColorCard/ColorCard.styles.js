import { Colors } from '@/shared';

import styled from 'styled-components';
import _get from 'lodash/get';

const pathToCard = ['card'];
const getCardFlexDirection = ({ theme }) => _get(theme, [...pathToCard, 'flexDirection']);
const getCardJustifyContent = ({ theme }) => _get(theme, [...pathToCard, 'justifyContent']);

export const Wrapper = styled.div`
  display: flex;
  flex-direction: ${getCardFlexDirection};
  justify-content: ${getCardJustifyContent};
  gap: 4px 16px;
  align-items: center;
  font-family: 'Inter';
`;

export const Cover = styled.img`
  width: 100%;
  max-width: 172px;
  height: auto;
  border-radius: 8px;
`;

export const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;

export const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Number = styled.strong`
  color: ${Colors.Dune};
  line-height: 20px;
  font-weight: 500px;
  padding: 8px 0 2px 0;
  font-size: 17px;
`;

export const Title = styled.span`
  color: ${Colors.Dune}80;
  font-size: 13px;
`;
