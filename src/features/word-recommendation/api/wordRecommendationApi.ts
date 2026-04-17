import type { CardPartOfSpeech } from "@/features/word-card/api/wordCardApi";
import { apiClient } from "@/shared/apis/apiClient";
import {
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis/apiResponse";

export type WordRecommendationRequest = {
  baby_id: number;
  selected_baby_card_id?: number | null;
};

export type RecommendedWord = {
  baby_card_id: number | null;
  card_id: number | null;
  text: string;
  pos: CardPartOfSpeech | null;
  system_score: number;
};

export type WordRecommendationResult = {
  baby_id: number;
  selected_word: string | null;
  recommended_words: RecommendedWord[];
};

export type WordRecommendationResponse =
  ApiSuccessResponse<WordRecommendationResult>;

export async function fetchWordRecommendations(
  payload: WordRecommendationRequest,
): Promise<WordRecommendationResult> {
  const response = await apiClient.post<WordRecommendationResponse>(
    "/recommendations",
    payload,
  );

  return unwrapApiResponse(response.data);
}
