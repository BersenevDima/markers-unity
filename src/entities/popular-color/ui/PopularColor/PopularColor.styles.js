import { Colors } from '@/shared';
import styled from 'styled-components';

export const Wrapper = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;

  gap: 4px 16px;

  font-family: 'Inter';
`;

export const Cover = styled.img`
  border-radius: 8px;
  width: 100%;
  max-width: 50px;
  height: 50px;
`;

export const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;

  width: 100%;
`;

export const TextBlock = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Number = styled.strong`
  padding: 8px 0 2px 0;

  font-size: 17px;
  line-height: 20px;
  font-weight: 500px;
  color: ${Colors.Dune};
`;

export const Title = styled.span`
  font-size: 13px;

  color: ${Colors.Dune}80;
`;
