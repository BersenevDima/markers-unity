import { useContext } from 'react';
import { ColorContext } from '../context';

export const useColorCards = () => useContext(ColorContext);
