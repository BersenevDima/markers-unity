import styled from 'styled-components';
import { Colors } from '@/shared/styles';

export const SearchContainer = styled.div`
  display: flex;
  align-items: center;

  border-radius: 10px;
  padding: 8px;

  background-color: ${Colors.Seashell};
`;

export const Input = styled.input`
  margin-left: 8px;
  border: none;
  outline: none;
  width: 100%;

  font-size: 17px;
  font-family: 'Inter';

  background-color: ${Colors.Seashell};
`;
