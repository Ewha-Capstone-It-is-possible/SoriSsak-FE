import { apiClient, type ApiSuccessResponse, unwrapApiResponse } from "@/shared/apis";
import type { CardPartOfSpeech } from "./wordCardApi";

export type SuggestWordsRequest = {
  text: string;
  baby_id?: number | null;
  count?: number;
};

export type SuggestedWord = {
  text: string;
  pos: CardPartOfSpeech | null;
};

export type SuggestWordsResult = {
  text: string;
  suggestions: SuggestedWord[];
};

export type SuggestWordsResponse = ApiSuccessResponse<SuggestWordsResult>;

/**
 * 부모 '단어 추가'용 관련 단어 추천.
 * 입력 텍스트와 관련된, DB 에 아직 없는 새 단어를 백엔드(→AI/GPT)에서 받아온다.
 */
export async function fetchSuggestedWords(
  payload: SuggestWordsRequest,
): Promise<SuggestWordsResult> {
  const response = await apiClient.post<SuggestWordsResponse>(
    "/cards/suggest",
    payload,
  );

  return unwrapApiResponse(response.data);
}
