import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Video endpoints
export const videoAPI = {
  listVideos: (page = 1, perPage = 10) =>
    api.get(`/videos?page=${page}&per_page=${perPage}`),
  
  getVideo: (id) => api.get(`/videos/${id}`),
  
  generateVideo: (data) => api.post('/videos/generate', data),
  
  getVideoStatus: (id) => api.get(`/videos/${id}/status`),
  
  deleteVideo: (id) => api.delete(`/videos/${id}`),
  
  downloadVideo: (id) => api.get(`/videos/${id}/download`, { responseType: 'blob' }),
  
  healthCheck: () => api.get('/health'),
};

export default api;
