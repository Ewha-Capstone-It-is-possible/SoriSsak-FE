import { apiClient, type ApiSuccessResponse, unwrapApiResponse } from "@/shared/apis";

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

// ── 멀티모달 '말하기' (AI 문장 보정 + 이미지 + 음성) ─────────────────────────

export type GenerateExpressionWord = {
  text: string;
  pos?: string | null;
  baby_card_id?: number | null;
  card_id?: number | null;
};

export type GenerateExpressionRequest = {
  baby_id: number;
  words: GenerateExpressionWord[];
  emotion?: string;
  save?: boolean;
};

export type GeneratedMedia = {
  image_url?: string | null;
  audio_url?: string | null;
  status?: string;
  [key: string]: unknown;
};

export type GeneratedExpression = {
  baby_id: number;
  sentence: string;
  image?: GeneratedMedia | null;
  audio?: GeneratedMedia | null;
  avatar?: { emotion?: string; image_url?: string | null } | null;
  saved: boolean;
  sentence_id?: number;
};

export type GenerateExpressionResponse = ApiSuccessResponse<GeneratedExpression>;

export async function generateExpression(
  payload: GenerateExpressionRequest,
): Promise<GeneratedExpression> {
  const response = await apiClient.post<GenerateExpressionResponse>(
    "/expressions/generate",
    payload,
  );

  return unwrapApiResponse(response.data);
}
