import { Colors } from '@/shared';
import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 4px 16px;
  align-items: center;
  font-family: 'Inter';
`;

export const Preview = styled.img`
  width: 100%;
  max-width: 100px;
  height: auto;
  border-radius: 8px;
`;

export const InfoBlock = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`;

export const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
`;
export const Abbreviation = styled.strong`
  color: ${Colors.Dune};
  line-height: 20px;
  font-weight: 500px;
  font-size: 17px;
`;

export const Title = styled.span`
  color: ${Colors.Dune}80;
`;
