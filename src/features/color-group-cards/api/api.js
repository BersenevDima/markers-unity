import { API_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: `${API_PREFIX}/ColorGroups`,
});

export const api = {
  getColorGroups: () => apiClient.get(),
};
