import { API_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: API_PREFIX,
});

export const api = {
  getPopularColors: () => apiClient.get('Popular/colors'),
  getSearch: ({ searchQuery }) => apiClient.get(`Search/catalog?Search=${searchQuery}`),
};
