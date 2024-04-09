import { API_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: `${API_PREFIX}MarkersSeries`,
});

export const api = {
  getMarkersSeries: () => apiClient.get(),
};
