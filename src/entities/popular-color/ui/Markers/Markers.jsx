import React from 'react';
import * as styles from './Markers.styles';
import { Marker } from '../Marker';

export const Markers = ({ markers }) => (
  <styles.Markers>
    {markers.map(({ id, cover, state }) => (
      <Marker key={id} cover={cover} state={state} />
    ))}
  </styles.Markers>
);
