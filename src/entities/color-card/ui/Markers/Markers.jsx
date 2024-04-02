import React from 'react';
import { Marker } from '../Marker/Marker';
import * as styles from './Markers.styles';

export const Markers = ({ markers }) => (
  <styles.Markers>
    {markers.map(({ id, cover, state }) => (
      <Marker key={id} cover={cover} state={state} />
    ))}
  </styles.Markers>
);
