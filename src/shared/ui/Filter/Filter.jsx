import React from 'react';
import * as styles from './Filter.styles';
import { MarkerIcon } from './constants';

export const Filter = ({ id, name, text, cover = null, checked, onChange, defaultChecked }) => (
  <>
    <styles.Input
      id={id}
      name={name}
      type="radio"
      value={text}
      defaultChecked={defaultChecked}
      checked={checked}
      onChange={() => onChange(id)}
    />
    <styles.Wrapper htmlFor={id}>
      <styles.Label htmlFor={id}>
        {cover && <MarkerIcon cover={cover} />}
        {text}
      </styles.Label>
    </styles.Wrapper>
  </>
);
