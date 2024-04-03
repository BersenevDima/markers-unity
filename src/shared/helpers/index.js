import { API_SERVER } from '../constants';

export const getFileLink = (src) => (API_SERVER ? `${API_SERVER}/${src}` : src);
