import type { CardPartOfSpeech } from "@/features/word-card";
import { apiClient, type ApiSuccessResponse, unwrapApiResponse } from "@/shared/apis";

const GENERATE_EXPRESSION_TIMEOUT_MS = 120_000;

export type GenerateExpressionWord = {
  text: string;
  pos?: CardPartOfSpeech | null;
  baby_card_id?: number | null;
  card_id?: number | null;
};

export type GenerateExpressionRequest = {
  baby_id: number;
  words: GenerateExpressionWord[];
  emotion?: string | null;
  favorite_color?: string | null;
  save?: boolean;
};

export type GeneratedExpressionImage = {
  image_url: string | null;
  image_path?: string | null;
  prompt?: string | null;
  negative_prompt?: string | null;
  seed?: number | null;
  scene?: Record<string, unknown> | null;
  status?: string | null;
};

export type GeneratedExpressionAudio = {
  audio_url: string | null;
  audio_path?: string | null;
  params?: Record<string, unknown> | null;
  status?: string | null;
};

export type GeneratedExpressionAvatar = {
  emotion?: string | null;
  image_url?: string | null;
};

export type GeneratedExpression = {
  baby_id: number;
  sentence: string;
  image: GeneratedExpressionImage;
  audio: GeneratedExpressionAudio;
  avatar: GeneratedExpressionAvatar;
  saved: boolean;
  sentence_id: number | null;
};

export type GenerateExpressionResponse = ApiSuccessResponse<GeneratedExpression>;

export async function generateExpression(
  payload: GenerateExpressionRequest,
): Promise<GeneratedExpression> {
  const response = await apiClient.post<GenerateExpressionResponse>(
    "/expressions/generate",
    payload,
    {
      timeout: GENERATE_EXPRESSION_TIMEOUT_MS,
    },
  );

  return unwrapApiResponse(response.data);
}
