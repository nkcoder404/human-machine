import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  response => response,
  error => {
    // Handle errors globally
    console.error('API call error:', error);
    return Promise.reject(error);
  }
);

export const get = (url: string) => apiClient.get(url);
export const post = (url: string, data: any) => apiClient.post(url, data);
export const put = (url: string, data: any) => apiClient.put(url, data);
export const del = (url: string) => apiClient.delete(url);