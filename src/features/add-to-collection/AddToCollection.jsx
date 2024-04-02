import React, { useState } from 'react';
import { Themes } from '@/shared/ui/Button/Button.mixins';
import { BlackFolders, Folders } from '@/shared';
import { Checkbox, Text, Wrapper } from './AddToCollection.styles';

export const AddToCollection = ({ theme }) => {
  const [checked, setCheked] = useState(false);

  const buttonText = checked ? 'В коллекции' : 'В мою коллекцию';

  return (
    <Wrapper theme={Themes[theme]}>
      <Checkbox type="checkbox" onChange={() => setCheked(!checked)} />
      {checked ? <BlackFolders /> : <Folders width={16} height={16} />}
      <Text>{buttonText}</Text>
    </Wrapper>
  );
};
