import { css } from 'styled-components';
import { Colors } from '../../styles';

export const Types = {
  medium: css`
    border-radius: 8px;
    padding: 8px;
    font-size: 13px;
  `,
  large: css`
    border-radius: 12px;
    padding: 18px 24px;
    font-size: 17px;
  `,
  circular: css`
    border-radius: 100px;
    aspect-ratio: 1;
  `,
};

export const Themes = {
  dark: css`
    background-color: ${Colors.Dune};
    color: ${Colors.White};
  `,
  light: css`
    border: 1px solid ${Colors.Dune};
    background-color: ${Colors.White};
    color: ${Colors.Dune};
  `,
  transparent: css`
    color: ${Colors.Dune}80;
    background-color: transparent;
  `,
};
