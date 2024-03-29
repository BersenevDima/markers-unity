import { Colors } from '@/shared';
import styled from 'styled-components';

export const Wrapper = styled.div`
  max-width: 202px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;
export const СoverWrapper = styled.div`
  display: flex;
  max-height: 157px;
  max-width: 202px;
  gap: 2px;
`;

export const ColorCovers = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 2px;
  overflow: auto;
`;

export const ColorCoverImage = styled.img`
  width: 100%;
  height: auto;
`;

export const CoverBlock = styled.div`
  display: flex;
`;
export const Cover = styled.img`
  width: 100%;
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
