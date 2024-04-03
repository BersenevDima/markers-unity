import React, { useId } from 'react';
import { CheckMarkIcon as Icon } from '@/shared/ui/Icons';
import * as styles from './Checkmark.styles';

export const CheckMark = () => {
  const id = useId();
  return (
    <>
      <styles.CheckBox id={id} type="checkbox" />
      <styles.Wrapper htmlFor={id}>
        <Icon />
      </styles.Wrapper>
    </>
  );
};
