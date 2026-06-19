import {
  apiClient,
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis";
import type { CardPartOfSpeech } from "./wordCardApi";

const CREATE_WORD_CARD_TIMEOUT_MS = 3_000;

export type CreateWordCardRequest = {
  baby_id: number;
  text: string;
  part_of_speech?: CardPartOfSpeech | null;
  image_url?: string | null;
  is_favorite?: boolean;
  category_name: string;
  baby_category_id?: number | null;
};

export const createWordCard = async (
  payload: CreateWordCardRequest,
): Promise<unknown> => {
  const response = await apiClient.post<ApiSuccessResponse<unknown>>(
    "/cards",
    payload,
    {
      timeout: CREATE_WORD_CARD_TIMEOUT_MS,
    },
  );

  return unwrapApiResponse(response.data);
};
