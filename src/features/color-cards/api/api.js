import { HTTP_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: `${HTTP_PREFIX}/api`,
});

export const api = {
  getColorGroups: async () => {
    try {
      const response = await apiClient.get('/color_group');
      return response.data;
    } catch (error) {
      throw new Error(error.message);
    }
  },
};
