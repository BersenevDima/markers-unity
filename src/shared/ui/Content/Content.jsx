import React from 'react';
import { Wrapper } from './Content.styles';
import { Title } from '../Title';
import { Subtitle } from '../Subtitle';

export const Content = () => (
  <Wrapper>
    <Title>Что-то пошло не так</Title>
    <Subtitle>
      Вашей вины в этом нет,
      <br />
      попробуйте обновить страницу
    </Subtitle>
  </Wrapper>
);
