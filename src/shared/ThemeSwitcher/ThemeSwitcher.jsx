import React, { useState, useRef } from 'react';
import { Tiles } from '@/shared/ui/Icons/Tile/index';
import { Row } from '@/shared/ui/Icons/Rows/index';
import * as styles from './ThemeSwitcher.styles';

export const ThemeSwitcher = () => {
  const [isChecked, setIsChecked] = useState(false);
  const checkboxRef = useRef(null);

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  return (
    <styles.ThemeSwitcherContainer>
      <styles.ThemeSwitcherCheckbox
        ref={checkboxRef}
        type="checkbox"
        checked={isChecked}
        onChange={handleCheckboxChange}
      />
      {isChecked && <Tiles />}
      {!isChecked && <Row />}
    </styles.ThemeSwitcherContainer>
  );
};
