import { Colors } from '@/shared';
import styled from 'styled-components';

export const Wrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;

  gap: 16px;
`;
export const Title = styled.h2`
  font-size: 13px;
  line-height: 15.6px;
  font-family: 'Inter';
  font-weight: 400;
  color: ${Colors.Dune};
`;
