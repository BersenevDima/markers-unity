import { Colors } from '@/shared';
import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  min-width: 202px;
  min-height: 197px;
`;
export const СoverWrapper = styled.div`
  display: flex;
  gap: 2px;

  max-height: 157px;
  max-width: 202px;
`;

export const ColorCovers = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2px;

  overflow: auto;
  scrollbar-width: thin;

  &::-webkit-scrollbar {
    width: 1px;
  }
`;

export const ColorCoverImage = styled.img`
  width: auto;
  height: 100%;
`;

export const CoverBlock = styled.div`
  display: flex;
`;

export const Cover = styled.img`
  width: auto;
  height: auto;
`;

export const PaletteSubscribe = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const TextBlock = styled.div`
  font-family: 'Inter';
`;

export const Number = styled.span`
  color: ${Colors.Dune}80;
  font-size: 10px;
`;

export const Title = styled.p`
  font-size: 13px;
  color: ${Colors.Dune};
`;
