import { API_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: API_PREFIX,
});

export const api = {
  getPalette: (colorId) => apiClient.get(`Colors/${colorId}`),
};
