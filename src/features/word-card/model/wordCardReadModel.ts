import {
  PARENTS_WORD_ICON_KEY,
  type ParentsWordIconKey,
} from "./parentsWordVisuals";
import { getWordCardKind, type WordCard, type WordCardKind } from "../api";

const WORD_CARD_CATEGORY_ID = {
  ACTIVITY: "activity",
  EMOTION: "emotion",
  FAMILY: "family",
  FOOD: "food",
  OBJECT: "object",
  PLACE: "place",
  UNCATEGORIZED: "uncategorized",
} as const;

const WORD_CARD_CATEGORY_ID_BY_NAME: Record<string, string> = {
  가족: WORD_CARD_CATEGORY_ID.FAMILY,
  감정: WORD_CARD_CATEGORY_ID.EMOTION,
  기분: WORD_CARD_CATEGORY_ID.EMOTION,
  놀이: WORD_CARD_CATEGORY_ID.ACTIVITY,
  물건: WORD_CARD_CATEGORY_ID.OBJECT,
  사람: WORD_CARD_CATEGORY_ID.FAMILY,
  사물: WORD_CARD_CATEGORY_ID.OBJECT,
  음료: WORD_CARD_CATEGORY_ID.FOOD,
  음식: WORD_CARD_CATEGORY_ID.FOOD,
  "음식/음료": WORD_CARD_CATEGORY_ID.FOOD,
  위치: WORD_CARD_CATEGORY_ID.PLACE,
  장소: WORD_CARD_CATEGORY_ID.PLACE,
  행동: WORD_CARD_CATEGORY_ID.ACTIVITY,
  활동: WORD_CARD_CATEGORY_ID.ACTIVITY,
};

const WORD_CARD_CATEGORY_ORDER: Record<string, number> = {
  [WORD_CARD_CATEGORY_ID.FAMILY]: 0,
  [WORD_CARD_CATEGORY_ID.FOOD]: 1,
  [WORD_CARD_CATEGORY_ID.EMOTION]: 2,
  [WORD_CARD_CATEGORY_ID.ACTIVITY]: 3,
  [WORD_CARD_CATEGORY_ID.PLACE]: 4,
  [WORD_CARD_CATEGORY_ID.OBJECT]: 5,
  [WORD_CARD_CATEGORY_ID.UNCATEGORIZED]: 98,
};

const DEFAULT_ICON_KEY_BY_CATEGORY_ID: Record<string, ParentsWordIconKey> = {
  [WORD_CARD_CATEGORY_ID.ACTIVITY]: PARENTS_WORD_ICON_KEY.PENCIL,
  [WORD_CARD_CATEGORY_ID.EMOTION]: PARENTS_WORD_ICON_KEY.HAPPINESS,
  [WORD_CARD_CATEGORY_ID.FAMILY]: PARENTS_WORD_ICON_KEY.MOM,
  [WORD_CARD_CATEGORY_ID.FOOD]: PARENTS_WORD_ICON_KEY.APPLE,
  [WORD_CARD_CATEGORY_ID.OBJECT]: PARENTS_WORD_ICON_KEY.ROBOT,
  [WORD_CARD_CATEGORY_ID.PLACE]: PARENTS_WORD_ICON_KEY.WRITING,
  [WORD_CARD_CATEGORY_ID.UNCATEGORIZED]: PARENTS_WORD_ICON_KEY.PENCIL,
};

const ICON_KEY_BY_WORD_TEXT: Record<string, ParentsWordIconKey> = {
  놀다: PARENTS_WORD_ICON_KEY.SISTER,
  누나: PARENTS_WORD_ICON_KEY.SISTER,
  당근: PARENTS_WORD_ICON_KEY.CARROT,
  동생: PARENTS_WORD_ICON_KEY.SON,
  딸기: PARENTS_WORD_ICON_KEY.STRAWBERRY,
  리모컨: PARENTS_WORD_ICON_KEY.WRITING,
  만화영화: PARENTS_WORD_ICON_KEY.ROBOT,
  먹다: PARENTS_WORD_ICON_KEY.CARROT,
  물: PARENTS_WORD_ICON_KEY.APPLE,
  바나나: PARENTS_WORD_ICON_KEY.BANANA,
  보다: PARENTS_WORD_ICON_KEY.PENCIL,
  사랑: PARENTS_WORD_ICON_KEY.LOVE,
  아빠: PARENTS_WORD_ICON_KEY.DAD,
  아파: PARENTS_WORD_ICON_KEY.CRYING,
  엄마: PARENTS_WORD_ICON_KEY.MOM,
  웃음: PARENTS_WORD_ICON_KEY.HAPPINESS,
  자다: PARENTS_WORD_ICON_KEY.TOOTH,
  좋아: PARENTS_WORD_ICON_KEY.LOVE,
  주스: PARENTS_WORD_ICON_KEY.APPLE,
  책: PARENTS_WORD_ICON_KEY.WRITING,
  텔레비전: PARENTS_WORD_ICON_KEY.ROBOT,
  행복: PARENTS_WORD_ICON_KEY.HAPPINESS,
};

export type ReadableWordCardCategory = {
  babyCategoryId: number | null;
  categoryId: number | null;
  iconUrl: string | null;
  id: string;
  label: string;
};

export type ReadableWordCard = WordCard & {
  categoryId: string;
  iconKey: ParentsWordIconKey;
  key: string;
  kind: WordCardKind;
};

export type WordCardsReadModel = {
  categories: ReadableWordCardCategory[];
  words: ReadableWordCard[];
};

export type WordCardSection = {
  key: string;
  title: string;
  words: ReadableWordCard[];
};

const normalizeText = (value: string) => {
  return value.trim().replace(/\s+/g, " ");
};

const getWordCardCategoryId = (wordCard: WordCard) => {
  const normalizedCategoryName = normalizeText(wordCard.category?.name ?? "");
  const babyCategoryId = wordCard.category?.baby_category_id ?? null;
  const categoryId = wordCard.category?.category_id ?? null;
  const matchedCategoryId =
    WORD_CARD_CATEGORY_ID_BY_NAME[normalizedCategoryName];

  if (matchedCategoryId) {
    return matchedCategoryId;
  }

  if (babyCategoryId !== null) {
    return `baby-category-${babyCategoryId}`;
  }

  if (categoryId !== null) {
    return `category-${categoryId}`;
  }

  return WORD_CARD_CATEGORY_ID.UNCATEGORIZED;
};

const createReadableWordCardCategory = (
  wordCard: WordCard,
): ReadableWordCardCategory => {
  return {
    babyCategoryId: wordCard.category?.baby_category_id ?? null,
    categoryId: wordCard.category?.category_id ?? null,
    iconUrl: wordCard.category?.icon_url ?? null,
    id: getWordCardCategoryId(wordCard),
    label: normalizeText(wordCard.category?.name ?? "") || "미분류",
  };
};

const getWordCardKey = (wordCard: WordCard, categoryId: string) => {
  if (wordCard.baby_card_id !== null) {
    return `baby-card-${wordCard.baby_card_id}`;
  }

  if (wordCard.card_id !== null) {
    return `card-${wordCard.card_id}`;
  }

  return `${categoryId}-${wordCard.source}-${normalizeText(wordCard.text) || "word-card"}`;
};

const getWordCardIconKey = ({
  categoryId,
  text,
}: {
  categoryId: string;
  text: string;
}) => {
  const normalizedText = normalizeText(text);
  const matchedIconKey = ICON_KEY_BY_WORD_TEXT[normalizedText];

  if (matchedIconKey) {
    return matchedIconKey;
  }

  return (
    DEFAULT_ICON_KEY_BY_CATEGORY_ID[categoryId] ?? PARENTS_WORD_ICON_KEY.PENCIL
  );
};

const createReadableWordCard = (wordCard: WordCard): ReadableWordCard => {
  const categoryId = getWordCardCategoryId(wordCard);

  return {
    ...wordCard,
    categoryId,
    iconKey: getWordCardIconKey({
      categoryId,
      text: wordCard.text,
    }),
    key: getWordCardKey(wordCard, categoryId),
    kind: getWordCardKind(wordCard),
  };
};

const sortReadableWordCardCategories = (
  categories: ReadableWordCardCategory[],
) => {
  return [...categories].sort((leftCategory, rightCategory) => {
    const leftOrder = WORD_CARD_CATEGORY_ORDER[leftCategory.id] ?? 99;
    const rightOrder = WORD_CARD_CATEGORY_ORDER[rightCategory.id] ?? 99;

    if (leftOrder !== rightOrder) {
      return leftOrder - rightOrder;
    }

    return leftCategory.label.localeCompare(rightCategory.label, "ko-KR");
  });
};

export const createWordCardsReadModel = (
  wordCards: WordCard[],
): WordCardsReadModel => {
  const categoriesById = new Map<string, ReadableWordCardCategory>();
  const words = wordCards.map((wordCard) => {
    const category = createReadableWordCardCategory(wordCard);

    if (!categoriesById.has(category.id)) {
      categoriesById.set(category.id, category);
    }

    return createReadableWordCard(wordCard);
  });

  return {
    categories: sortReadableWordCardCategories([...categoriesById.values()]),
    words,
  };
};

export const buildWordCardSections = ({
  categories,
  words,
}: WordCardsReadModel): WordCardSection[] => {
  return categories
    .map((category) => ({
      key: category.id,
      title: category.label,
      words: words.filter((word) => word.categoryId === category.id),
    }))
    .filter((section) => section.words.length > 0);
};
