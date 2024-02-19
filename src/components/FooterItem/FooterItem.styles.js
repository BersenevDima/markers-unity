import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const FooterItemWrapper = styled(Link)`
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  text-decoration: none;
  color: #33333380;
  font-weight: 500;
  font-size: 12px;
  line-height: 12px;
  padding-top: 7px;
  padding-bottom: 16px;
`;
