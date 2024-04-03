import styled from 'styled-components';
import { Colors } from '../../shared/styles';

export const Wrapper = styled.label`
  display: flex;
  justify-content: center;
  align-items: center;

  gap: 8px;
  padding: 8px 12px;
  border: 1px solid ${Colors.Dune};
  border-radius: 8px;
  cursor: pointer;

  ${({ theme }) => theme};
`;

export const Checkbox = styled.input`
  display: none;
`;

export const Text = styled.span`
  font-family: 'Inter';
  font-size: 13px;
  font-weight: 400;
`;
