import React from 'react';
import { MatchingMarker } from '../MatchingMarker';
import * as styles from './MatchingMarkers.styles';

export const MatchingMarkers = ({ markers }) => (
  <styles.MatchingMarker>
    {markers.map(({ id, cover, state }) => (
      <MatchingMarker key={id} cover={cover} state={state} />
    ))}
  </styles.MatchingMarker>
);
