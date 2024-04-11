import { API_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: API_PREFIX,
});

export const api = {
  getPopularColorGroups: () => apiClient.get('Popular/colorGroups'),
  getSearch: ({ searchQuery }) => apiClient.get(`Search/catalog?Search=${searchQuery}`),
};
