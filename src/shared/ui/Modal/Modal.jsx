import React from 'react';
import { createPortal } from 'react-dom';
import { Wrapper } from './Modal.styles';

export const Modal = ({ children }) => createPortal(<Wrapper>{children}</Wrapper>, document.body);
