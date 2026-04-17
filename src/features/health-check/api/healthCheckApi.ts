import { apiClient } from "@/shared/apis/apiClient";
import {
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis/apiResponse";

export type HealthCheck = {
  status: "ok";
};

export type HealthCheckResponse = ApiSuccessResponse<HealthCheck>;

export async function fetchHealthCheck(): Promise<HealthCheck> {
  const response = await apiClient.get<HealthCheckResponse>("/health");

  return unwrapApiResponse(response.data);
}
