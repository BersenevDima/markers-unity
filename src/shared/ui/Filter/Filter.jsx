import React, { useId } from 'react';
import * as styles from './Filter.styles';
import { MarkerIcon } from './constants';

export const Filter = ({ name, text, cover = null, defaultChecked }) => {
  const id = useId();
  return (
    <>
      <styles.Input id={id} name={name} type="radio" value={text} defaultChecked={defaultChecked} />
      <styles.Wrapper htmlFor={id}>
        <styles.Label htmlFor={id}>
          {cover && <MarkerIcon cover={cover} />}
          {text}
        </styles.Label>
      </styles.Wrapper>
    </>
  );
};
