import axios, { AxiosRequestConfig, AxiosResponse, AxiosError } from "axios";

const axiosClient = axios.create({

  /*
    Note:: Vite does not automatically expose process.env like Create React App (CRA) does.
  */

  // baseURL: process.env.VITE_API_BASE_URL, 
  baseURL: import.meta.env.VITE_API_BASE_URL, // Vite uses import.meta.env instead of process.env
});

// Request Interceptor
axiosClient.interceptors.request.use((config: AxiosRequestConfig) => {
  const token = localStorage.getItem("ACCESS_TOKEN");

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response Interceptor
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("ACCESS_TOKEN");
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
