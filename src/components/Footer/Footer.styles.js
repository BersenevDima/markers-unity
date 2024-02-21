import { Colors } from '@/utils/styles';
import styled from 'styled-components';

export const FooterWrapper = styled.footer`
  position: fixed;
  bottom: 0;
  left: 0;

  justify-content: space-around;
  display: flex;
  justify-content: space-around;

  border-top: 1px solid ${Colors.Seashell};
  width: 100%;
`;
