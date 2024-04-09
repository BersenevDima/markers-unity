import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  gap: 8px;

  overflow-y: auto;

  width: 100%;

  &::-webkit-scrollbar {
    width: 0;
    height: 0;
  }
`;
