import { apiClient } from "@/shared/apis/apiClient";
import {
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis/apiResponse";

export type CreateExpressionRequest = {
  baby_id: number;
  sentence_text: string;
  played_tts?: boolean;
  avatar_image_url?: string | null;
  avatar_audio_url?: string | null;
};

export type ExpressionRecord = {
  sentence_id: number;
  baby_id: number;
  sentence_text: string;
  played_tts: boolean;
  avatar_image_url: string | null;
  avatar_audio_url: string | null;
  created_at: string;
};

export type CreateExpressionResponse = ApiSuccessResponse<ExpressionRecord>;

export async function createExpression(
  payload: CreateExpressionRequest,
): Promise<ExpressionRecord> {
  const response = await apiClient.post<CreateExpressionResponse>(
    "/expressions",
    payload,
  );

  return unwrapApiResponse(response.data);
}
