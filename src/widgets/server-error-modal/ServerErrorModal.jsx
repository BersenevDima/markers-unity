import React from 'react';
import { Button, MarkersWithNotebook, Modal, Subtitle, Title } from '@/shared';

export const ServerErrorModal = () => (
  <Modal>
    <MarkersWithNotebook />
    <Title>Что-то пошло не так</Title>
    <Subtitle>
      Вашей вины в этом нет,
      <br />
      попробуйте обновить страницу
    </Subtitle>
    <Button onClick={() => window.location.reload()}>Обновить</Button>
  </Modal>
);
