import { Colors } from '@/shared/styles';
import styled from 'styled-components';

export const CheckBox = styled.input`
  display: none;
`;

export const Wrapper = styled.label`
  display: inline-block;

  cursor: pointer;

  ${CheckBox}:checked + && {
    svg {
      fill: ${Colors.Dune};
    }
  }
`;
