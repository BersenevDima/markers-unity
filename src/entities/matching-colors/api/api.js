import { API_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: `${API_PREFIX}/Colors`,
});

export const api = {
  getMatchingColors: (id) => apiClient.get(`/${id}`),
};
