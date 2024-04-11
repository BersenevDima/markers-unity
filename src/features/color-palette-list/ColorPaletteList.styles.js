import styled from 'styled-components';

export const TitleWrapper = styled.div`
  max-width: 100%;
  height: 72px;
  display: flex;
  align-items: center;
`;
export const Title = styled.p`
  font-family: 'Inter';
  font-size: 20px;
  line-height: 24px;
  font-weight: 600;
`;
export const Wrapper = styled.div`
  width: auto;
  scrollbar-width: thin;
  &::-webkit-scrollbar {
    width: 1px;
  }
`;
export const PaletteWrapper = styled.div`
  display: flex;
  overflow-x: auto;
  gap: 24px;
  scrollbar-width: thin;
  &::-webkit-scrollbar {
    width: 1px;
  }
`;
