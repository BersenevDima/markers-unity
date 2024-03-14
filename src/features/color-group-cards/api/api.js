import { HTTP_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: `${HTTP_PREFIX}/api`,
});

export const api = {
  getColorGroups: async () => (await apiClient.get('/color_group')).data,
};
