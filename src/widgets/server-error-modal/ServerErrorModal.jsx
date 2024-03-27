import React from 'react';
import { Button, UiTypes, ComponentThemes, MarkersWithNotebook, Modal, Content } from '@/shared';

export const ServerErrorModal = () => (
  <Modal>
    <MarkersWithNotebook />
    <Content />
    <Button
      theme={ComponentThemes.Dark}
      types={UiTypes.Large}
      onClick={() => window.location.reload()}
    >
      Обновить
    </Button>
  </Modal>
);
