import styled from 'styled-components';
import { Colors } from '@/shared/styles';

export const Wrapper = styled.label`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 100px;
  border: 1px solid ${Colors.Black};
  padding: 8px 16px;

  cursor: pointer;

  input[type='radio']:checked + && {
    background-color: ${Colors.Black};

    Label {
      color: ${Colors.White};
    }

    svg {
      fill: ${Colors.White};
    }
  }
`;

export const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 4px;

  font-family: 'Inter';
  cursor: pointer;
  color: ${Colors.Black};

  svg {
    fill: ${Colors.Black};
  }
`;

export const Input = styled.input`
  display: none;
`;
