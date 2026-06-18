import {
  apiClient,
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis";
import {
  CARD_PART_OF_SPEECH,
  type CardPartOfSpeech,
} from "./wordCardApi";

const WORD_CARD_SUGGEST_TIMEOUT_MS = 3_000;

export type WordCardSuggestRequest = {
  baby_id: number;
  text: string;
  count?: number;
};

export type SuggestedWord = {
  baby_card_id: number | null;
  card_id: number | null;
  image_url: string | null;
  text: string;
  pos: CardPartOfSpeech | null;
  system_score: number;
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const getNullableNumber = (value: unknown) => {
  return typeof value === "number" ? value : null;
};

const getNullableString = (value: unknown) => {
  return typeof value === "string" ? value : null;
};

const getNullablePartOfSpeech = (value: unknown) => {
  return Object.values(CARD_PART_OF_SPEECH).includes(
    value as CardPartOfSpeech,
  )
    ? (value as CardPartOfSpeech)
    : null;
};

const createSuggestedWord = (value: unknown): SuggestedWord | null => {
  if (!isRecord(value) || typeof value.text !== "string") {
    return null;
  }

  const normalizedText = value.text.trim();

  if (!normalizedText) {
    return null;
  }

  return {
    baby_card_id: getNullableNumber(value.baby_card_id),
    card_id: getNullableNumber(value.card_id),
    image_url: getNullableString(value.image_url ?? value.imageUrl),
    pos: getNullablePartOfSpeech(value.pos),
    system_score: getNullableNumber(value.system_score) ?? 0,
    text: normalizedText,
  };
};

const getSuggestedWordsSource = (data: unknown) => {
  if (Array.isArray(data)) {
    return data;
  }

  if (!isRecord(data)) {
    return [];
  }

  const candidateKeys = [
    "recommended_words",
    "suggested_words",
    "suggestions",
    "words",
    "items",
  ];
  const matchedKey = candidateKeys.find((key) => Array.isArray(data[key]));

  if (!matchedKey) {
    return [];
  }

  return data[matchedKey] as unknown[];
};

export const fetchWordCardSuggestions = async ({
  count = 6,
  ...payload
}: WordCardSuggestRequest): Promise<SuggestedWord[]> => {
  const response = await apiClient.post<ApiSuccessResponse<unknown>>(
    "/cards/suggest",
    {
      ...payload,
      count,
    },
    {
      timeout: WORD_CARD_SUGGEST_TIMEOUT_MS,
    },
  );
  const data = unwrapApiResponse(response.data);

  return getSuggestedWordsSource(data)
    .map((word) => createSuggestedWord(word))
    .filter((word): word is SuggestedWord => Boolean(word));
};
