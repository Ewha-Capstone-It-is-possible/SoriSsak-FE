import {
  apiClient,
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis";

export const CARD_PART_OF_SPEECH = {
  NOUN: "noun",
  VERB: "verb",
  ADJECTIVE: "adjective",
} as const;

export type CardPartOfSpeech =
  (typeof CARD_PART_OF_SPEECH)[keyof typeof CARD_PART_OF_SPEECH];

export const CARD_SOURCE = {
  SYSTEM_DEFAULT: "system_default",
  PARENT_CUSTOM: "parent_custom",
} as const;

export type CardSource = (typeof CARD_SOURCE)[keyof typeof CARD_SOURCE];

export const CARD_STATUS = {
  ACTIVE: "active",
  DEFAULT: "default",
  OFF: "off",
} as const;

export type CardStatus = (typeof CARD_STATUS)[keyof typeof CARD_STATUS];

export const WORD_CARD_KIND = {
  ASSIGNED_DEFAULT: "assigned_default",
  PARENT_CUSTOM: "parent_custom",
  UNASSIGNED_DEFAULT: "unassigned_default",
} as const;

export type WordCardKind = (typeof WORD_CARD_KIND)[keyof typeof WORD_CARD_KIND];

export type WordCardCategory = {
  baby_category_id: number | null;
  category_id: number | null;
  icon_url: string | null;
  name: string;
};

export type WordCard = {
  baby_card_id: number | null;
  card_id: number | null;
  text: string;
  part_of_speech: CardPartOfSpeech | null;
  image_url: string | null;
  is_favorite: boolean;
  source: CardSource;
  status: CardStatus;
  usage_count: number;
  category?: WordCardCategory | null;
};

export type WordCardsResponse = ApiSuccessResponse<WordCard[]>;

export function getWordCardKind(card: WordCard): WordCardKind {
  if (card.baby_card_id !== null && card.card_id !== null) {
    return WORD_CARD_KIND.ASSIGNED_DEFAULT;
  }

  if (card.baby_card_id !== null && card.card_id === null) {
    return WORD_CARD_KIND.PARENT_CUSTOM;
  }

  return WORD_CARD_KIND.UNASSIGNED_DEFAULT;
}

export async function fetchWordCards(babyId: number): Promise<WordCard[]> {
  const response = await apiClient.get<WordCardsResponse>(`/cards/${babyId}`);

  return unwrapApiResponse(response.data);
}
