import React from 'react';
import { Placehoder, Wrapper } from './Footer.styles';
import * as ui from './ui';
import { useElement } from './hooks';

export const Footer = () => {
  const { elementRef, element } = useElement();

  return (
    <>
      <Wrapper ref={elementRef}>
        {ui.NAVIGATION.map(({ label, route }) => (
          <ui.NavItem key={route} label={label} route={route} />
        ))}
      </Wrapper>
      <Placehoder height={element?.offsetHeight} />
    </>
  );
};
