import React from 'react';
import * as styles from './ColorCard.styles';
import { Icons } from './constants';

const Marker = ({ state, cover }) => {
  const Icon = Icons[cover];

  const FillColors = {
    Accepted: '#000000',
  };

  const fill = FillColors[state];

  return (
    <li>
      <Icon fill={fill} />
    </li>
  );
};

const Markers = ({ markers }) => (
  <styles.Markers>
    {markers.map(({ id, cover, state }) => (
      <Marker key={id} cover={cover} state={state} />
    ))}
  </styles.Markers>
);

export const ColorCard = ({ markers, cover, number, title }) => (
  <styles.Wrapper>
    <styles.Cover src={cover} alt="Color card preview" />
    <styles.InfoBlock>
      <Markers markers={markers} />
      <styles.TextBlock>
        <styles.Number>{number}</styles.Number>
        <styles.Title>{title}</styles.Title>
      </styles.TextBlock>
    </styles.InfoBlock>
  </styles.Wrapper>
);
