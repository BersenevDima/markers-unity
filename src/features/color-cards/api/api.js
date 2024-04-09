import { API_PREFIX } from '@/shared/constants';
import axios from 'axios';

const apiClient = axios.create({
  baseURL: API_PREFIX,
});

export const api = {
  getColorCards: ({ id, seriesId }) => {
    const url = seriesId ? `ColorGroups/${id}?seriesId=${seriesId}` : `ColorGroups/${id}`;
    return apiClient.get(url);
  },
};
