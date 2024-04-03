import styled from 'styled-components';
import { Colors } from '@/shared/styles';

export const Wrapper = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  border-radius: 100px;
  border: 1px solid ${Colors.Dune};
  padding: 8px 16px;

  cursor: pointer;

  input[type='radio']:checked + && {
    background-color: ${Colors.Dune};

    Label {
      color: ${Colors.White};

      svg {
        path {
          fill: ${Colors.White};
          fill-opacity: 100;
        }
      }
    }
  }
`;

export const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 4px;

  font-family: 'Inter';
  cursor: pointer;
  color: ${Colors.Dune};
`;

export const Input = styled.input`
  display: none;
`;
