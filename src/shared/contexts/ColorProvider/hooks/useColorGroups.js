import { useContext } from 'react';
import { ColorContext } from '../context';

export const useColorGroups = () => useContext(ColorContext);
