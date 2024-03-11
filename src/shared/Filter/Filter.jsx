import React from 'react';
import * as styles from './Filter.styles';

export const Filter = ({ text, children, defaultChecked }) => (
  <>
    <styles.Input
      id={text}
      name="filter"
      type="radio"
      value={text}
      defaultChecked={defaultChecked}
    />
    <styles.Wrapper htmlFor={text}>
      <styles.Label htmlFor={text}>
        {children}
        {text}
      </styles.Label>
    </styles.Wrapper>
  </>
);
