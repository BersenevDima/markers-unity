import { useContext } from 'react';
import { ColorCardsContext } from '../context';

export const useColorCards = () => useContext(ColorCardsContext);
