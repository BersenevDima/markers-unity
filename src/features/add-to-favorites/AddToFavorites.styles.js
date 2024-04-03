import { Colors } from '@/shared';
import styled from 'styled-components';

export const Wrapper = styled.label`
  display: flex;
  justify-content: center;
  align-items: center;

  max-width: 100%;
  padding: 8px;
  height: auto;
  background-color: ${Colors.White};
  border: 1px solid ${Colors.Dune};
  border-radius: 8px;
  cursor: pointer;
`;

export const Checkbox = styled.input`
  display: none;
`;
