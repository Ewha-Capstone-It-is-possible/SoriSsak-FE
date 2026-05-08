const DEFAULT_API_BASE_URL = "http://localhost:8000/api/v1";

const createApiBaseUrl = () => {
  const configuredApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

  if (!configuredApiBaseUrl) {
    return DEFAULT_API_BASE_URL;
  }

  return configuredApiBaseUrl.replace(/\/+$/, "");
};

export const API_BASE_URL = createApiBaseUrl();
