import styled from 'styled-components';
import { Colors } from '../../styles';

export const Wrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;

  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;

  width: 100%;
  height: 100%;

  background-color: ${Colors.White};

  gap: 32px;
`;
