import { Colors } from '@/shared/styles';

import styled from 'styled-components';

export const Wrapper = styled.div`
  max-width: 344px;
  height: 76px;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 16px;

  z-index: 2;

  align-items: center;
  font-family: 'Inter';
`;

export const Cover = styled.img`
  max-width: 172px;
  height: 100%;
  border-radius: 8px;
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
  color: ${Colors.Dune};
  line-height: 20px;
  font-weight: 500px;
  padding: 8px 0 2px 0;
  font-size: 17px;
`;

export const Title = styled.span`
  color: ${Colors.Dune}80;
  font-size: 13px;
`;
