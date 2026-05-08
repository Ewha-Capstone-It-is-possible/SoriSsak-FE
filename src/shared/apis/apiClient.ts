import axios from "axios";
import { API_BASE_URL } from "./apiConfig";
import { createApiRequestError } from "./apiError";

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 10_000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const normalizedError = createApiRequestError(error);

    if (__DEV__ && axios.isAxiosError(error)) {
      console.error("API Request Error", {
        method: error.config?.method?.toUpperCase(),
        url: `${error.config?.baseURL ?? ""}${error.config?.url ?? ""}`,
        status: error.response?.status,
        responseData: error.response?.data,
        message: normalizedError.message,
      });
    }

    return Promise.reject(normalizedError);
  },
);
