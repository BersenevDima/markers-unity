import React, { useState, useRef } from 'react';
import { ThemeSwitcherCheckbox, ThemeSwitcherContainer } from './ThemeSwitcher.styles';
import { Tiles } from '../ui/Icons/Tile/index';
import { Row } from '../ui/Icons/Rows/index';

export const ThemeSwitcher = () => {
  const [isChecked, setIsChecked] = useState(false);
  const checkboxRef = useRef(null);

  const handleCheckboxChange = (event) => {
    setIsChecked(event.target.checked);
  };

  return (
    <ThemeSwitcherContainer>
      <ThemeSwitcherCheckbox ref={checkboxRef} type="checkbox" checked={isChecked} onChange={handleCheckboxChange} />
      {/* <ThemeSwitcherIcon src={isChecked ? Tiles : Row} alt="ThemeSwitcher" /> */}
      {isChecked && <Tiles />}
      {!isChecked && <Row />}
    </ThemeSwitcherContainer>
  );
};
