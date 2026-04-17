import { apiClient } from "@/shared/apis/apiClient";
import {
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis/apiResponse";

export type WordUsageContext = Record<string, unknown>;

export type CreateWordUsageLogRequest = {
  baby_id: number;
  baby_card_id?: number | null;
  card_id?: number | null;
  text_snapshot: string;
  context_json?: WordUsageContext | null;
  used_at: string;
};

export type WordUsageLog = {
  log_id: number;
  baby_id: number;
  baby_card_id: number | null;
  card_id: number | null;
  text_snapshot: string;
  context_json: WordUsageContext | null;
  used_at: string;
  created_at: string;
};

export type CreateWordUsageLogResponse = ApiSuccessResponse<WordUsageLog>;

export async function createWordUsageLog(
  payload: CreateWordUsageLogRequest,
): Promise<WordUsageLog> {
  const response = await apiClient.post<CreateWordUsageLogResponse>(
    "/logs",
    payload,
  );

  return unwrapApiResponse(response.data);
}
