import React from 'react';
import { Title } from '../Title';
import { Subtitle } from '../Subtitle';
import { Flex } from '../Flex';

export const Content = () => (
  <Flex gap="8px" flexdirection="column">
    <Title>Что-то пошло не так</Title>
    <Subtitle>
      Вашей вины в этом нет,
      <br />
      попробуйте обновить страницу
    </Subtitle>
  </Flex>
);
