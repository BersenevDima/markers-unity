import styled from 'styled-components';
import { Colors } from '@/shared';

export const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  svg {
    transform: scaleX(-1);
  }

  font-size: 24px;
  font-family: 'Inter';
  font-weight: 600;
  line-height: 28.8px;
`;

export const TextBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
`;

export const Abbreviation = styled.strong`
  color: ${Colors.Dune};
`;

export const Title = styled.span`
  color: ${Colors.Dune}80;
`;

export const InfoBlock = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;
