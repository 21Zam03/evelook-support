import axios from "axios";
import { API_BASE_URL } from "../config";
import { useUiStore } from "../store/ui";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  timeout: 10000,
});

apiClient.interceptors.request.use((config) => {
  const ui = useUiStore();
  ui.showSpinner();
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    const ui = useUiStore();
    ui.hideSpinner();
    return response;
  },
  (error) => {
    const ui = useUiStore();
    ui.hideSpinner();
    return Promise.reject(error);
  }
);

export default apiClient;