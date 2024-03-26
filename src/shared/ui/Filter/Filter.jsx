import React from 'react';
import * as styles from './Filter.styles';
import { Icons } from './constants';

const MarkerIcon = ({ cover, fill }) => {
  const Icon = Icons[cover];
  return <Icon fill={fill} width={7} height={6} />;
};

export const Filter = ({ id, name, text, cover = null, defaultChecked }) => (
  <>
    <styles.Input id={id} name={name} type="radio" value={text} defaultChecked={defaultChecked} />
    <styles.Wrapper rapper htmlFor={id}>
      <styles.Label htmlFor={id}>
        {cover && <MarkerIcon cover={cover} />}
        {text}
      </styles.Label>
    </styles.Wrapper>
  </>
);
