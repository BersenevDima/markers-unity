import { Colors } from '@/shared/styles';
import styled from 'styled-components';

export const Wrapper = styled.a`
  display: flex;
  flex-direction: row;
  align-items: center;

  border-bottom: 1px solid ${Colors.Romance};
  padding: 14px 0;

  cursor: pointer;

  font-size: 17px;
  font-family: 'Inter';
  font-weight: 400;

  gap: 16px;

  button {
    display: flex;
    align-items: center;

    margin-left: auto;
  }
`;
