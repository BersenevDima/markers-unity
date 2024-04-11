// eslint-disable-next-line import/no-cycle
import { Colors } from '@/shared';
import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 202px;
  max-height: 100%;
`;
export const СoverWrapper = styled.div`
  display: flex;
  gap: 2px;

  height: 100%;
  max-width: auto;
`;

export const ColorCovers = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2px;
  min-width: 100px;
  min-height: 150px;
  overflow: auto;
  scrollbar-width: thin;
  &::-webkit-scrollbar {
    width: 1px;
  }
`;

export const ColorCoverImage = styled.img`
  border-radius: 5px;
  height: 100%;
  width: 100%;
`;

export const CoverBlock = styled.div`
  display: flex;
  min-width: 100px;
  min-height: 157px;
`;

export const Cover = styled.img`
  width: 100%;
  height: auto;
  border-radius: 8px;
  object-fit: cover;
`;

export const PaletteSubscribe = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const TextBlock = styled.div`
  font-family: 'Inter';
`;

export const Number = styled.span`
  display: flex;
  gap: 2px;
  color: ${Colors.Dune}80;
  font-size: 10px;
`;

export const Title = styled.p`
  font-size: 13px;
  color: ${Colors.Dune};
`;

export const ColorCountText = styled.p``;
