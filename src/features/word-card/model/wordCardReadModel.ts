import {
  PARENTS_WORD_ICON_KEY,
  type ParentsWordIconKey,
} from "./parentsWordVisuals";
import {
  CARD_SOURCE,
  CARD_STATUS,
  getWordCardKind,
  type WordCard,
  type WordCardKind,
} from "../api";
import type { RecommendedWord } from "@/features/word-recommendation/api/wordRecommendationApi";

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
  [WORD_CARD_CATEGORY_ID.ACTIVITY]: PARENTS_WORD_ICON_KEY.SPORTS,
  [WORD_CARD_CATEGORY_ID.EMOTION]: PARENTS_WORD_ICON_KEY.HAPPINESS,
  [WORD_CARD_CATEGORY_ID.FAMILY]: PARENTS_WORD_ICON_KEY.MOM,
  [WORD_CARD_CATEGORY_ID.FOOD]: PARENTS_WORD_ICON_KEY.APPLE,
  [WORD_CARD_CATEGORY_ID.OBJECT]: PARENTS_WORD_ICON_KEY.ROBOT,
  [WORD_CARD_CATEGORY_ID.PLACE]: PARENTS_WORD_ICON_KEY.HOME,
  [WORD_CARD_CATEGORY_ID.UNCATEGORIZED]: PARENTS_WORD_ICON_KEY.PENCIL,
};

const ICON_KEY_BY_WORD_TEXT: Record<string, ParentsWordIconKey> = {
  가다: PARENTS_WORD_ICON_KEY.BAG,
  가방: PARENTS_WORD_ICON_KEY.BAG,
  공원: PARENTS_WORD_ICON_KEY.SPORTS,
  과자: PARENTS_WORD_ICON_KEY.STRAWBERRY,
  누나: PARENTS_WORD_ICON_KEY.SISTER,
  놀다: PARENTS_WORD_ICON_KEY.SPORTS,
  놀이터: PARENTS_WORD_ICON_KEY.SPORTS,
  당근: PARENTS_WORD_ICON_KEY.CARROT,
  도시락: PARENTS_WORD_ICON_KEY.CARROT,
  동생: PARENTS_WORD_ICON_KEY.SON,
  딸기: PARENTS_WORD_ICON_KEY.STRAWBERRY,
  밥: PARENTS_WORD_ICON_KEY.RICE,
  마시다: PARENTS_WORD_ICON_KEY.APPLE,
  물병: PARENTS_WORD_ICON_KEY.WATER,
  무서워: PARENTS_WORD_ICON_KEY.CRYING,
  배고파: PARENTS_WORD_ICON_KEY.HUNGRY,
  배고프다: PARENTS_WORD_ICON_KEY.HUNGRY,
  빵: PARENTS_WORD_ICON_KEY.BREAD,
  블록: PARENTS_WORD_ICON_KEY.TOY,
  리모컨: PARENTS_WORD_ICON_KEY.ROBOT,
  만화영화: PARENTS_WORD_ICON_KEY.ROBOT,
  먹다: PARENTS_WORD_ICON_KEY.RICE,
  물: PARENTS_WORD_ICON_KEY.WATER,
  바나나: PARENTS_WORD_ICON_KEY.BANANA,
  보다: PARENTS_WORD_ICON_KEY.ROBOT,
  사랑: PARENTS_WORD_ICON_KEY.LOVE,
  선생님: PARENTS_WORD_ICON_KEY.WRITING,
  슬퍼: PARENTS_WORD_ICON_KEY.SAD,
  슬픔: PARENTS_WORD_ICON_KEY.CRYING,
  어린이집: PARENTS_WORD_ICON_KEY.HOME,
  아빠: PARENTS_WORD_ICON_KEY.DAD,
  아파: PARENTS_WORD_ICON_KEY.CRYING,
  인형: PARENTS_WORD_ICON_KEY.DOLL,
  엄마: PARENTS_WORD_ICON_KEY.MOM,
  오빠: PARENTS_WORD_ICON_KEY.SON,
  우유: PARENTS_WORD_ICON_KEY.BANANA,
  옷: PARENTS_WORD_ICON_KEY.CLOTHES,
  웃음: PARENTS_WORD_ICON_KEY.HAPPINESS,
  자다: PARENTS_WORD_ICON_KEY.TOOTH,
  집: PARENTS_WORD_ICON_KEY.HOME,
  좋아: PARENTS_WORD_ICON_KEY.LOVE,
  주스: PARENTS_WORD_ICON_KEY.JUICE,
  책: PARENTS_WORD_ICON_KEY.WRITING,
  컵: PARENTS_WORD_ICON_KEY.WRITING,
  크롱: PARENTS_WORD_ICON_KEY.ROBOT,
  학교: PARENTS_WORD_ICON_KEY.HOME,
  텔레비전: PARENTS_WORD_ICON_KEY.TV,
  돗자리: PARENTS_WORD_ICON_KEY.WRITING,
  할머니: PARENTS_WORD_ICON_KEY.MOM,
  할아버지: PARENTS_WORD_ICON_KEY.DAD,
  행복: PARENTS_WORD_ICON_KEY.HAPPINESS,
  화나: PARENTS_WORD_ICON_KEY.ANGRY,
  화나다: PARENTS_WORD_ICON_KEY.ANGRY,
  병원: PARENTS_WORD_ICON_KEY.HOME,
  장난감: PARENTS_WORD_ICON_KEY.TOY,
  졸려: PARENTS_WORD_ICON_KEY.SLEEPY,
  졸리다: PARENTS_WORD_ICON_KEY.SLEEPY,
  김밥: PARENTS_WORD_ICON_KEY.KIMBAP,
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

type WordCardCategorySource = {
  babyCategoryId: number | null;
  categoryId: number | null;
  iconUrl: string | null;
  name: string;
};

const normalizeText = (value: string) => {
  return value.trim().replace(/\s+/g, " ");
};

const getRecordValue = (
  source: Record<string, unknown>,
  keys: string[],
): unknown => {
  const matchedKey = keys.find((key) => key in source);

  if (!matchedKey) {
    return undefined;
  }

  return source[matchedKey];
};

const getNullableNumber = (value: unknown) => {
  return typeof value === "number" ? value : null;
};

const getNullableString = (value: unknown) => {
  return typeof value === "string" ? value : null;
};

const getWordCardCategorySource = (
  wordCard: WordCard,
): WordCardCategorySource => {
  const { category } = wordCard;

  if (typeof category === "string") {
    return {
      babyCategoryId: null,
      categoryId: null,
      iconUrl: null,
      name: normalizeText(category),
    };
  }

  if (!category || typeof category !== "object") {
    return {
      babyCategoryId: null,
      categoryId: null,
      iconUrl: null,
      name: "",
    };
  }

  const categoryRecord = category as Record<string, unknown>;
  const name =
    getNullableString(
      getRecordValue(categoryRecord, [
        "name",
        "label",
        "title",
        "category_name",
        "categoryName",
      ]),
    ) ?? "";

  return {
    babyCategoryId: getNullableNumber(
      getRecordValue(categoryRecord, ["baby_category_id", "babyCategoryId"]),
    ),
    categoryId: getNullableNumber(
      getRecordValue(categoryRecord, ["category_id", "categoryId"]),
    ),
    iconUrl: getNullableString(
      getRecordValue(categoryRecord, ["icon_url", "iconUrl"]),
    ),
    name: normalizeText(name),
  };
};

const getDefaultCategoryLabel = (categoryId: string) => {
  if (categoryId === WORD_CARD_CATEGORY_ID.FAMILY) {
    return "가족";
  }

  if (categoryId === WORD_CARD_CATEGORY_ID.FOOD) {
    return "음식";
  }

  if (categoryId === WORD_CARD_CATEGORY_ID.EMOTION) {
    return "감정";
  }

  if (categoryId === WORD_CARD_CATEGORY_ID.ACTIVITY) {
    return "활동";
  }

  if (categoryId === WORD_CARD_CATEGORY_ID.PLACE) {
    return "장소";
  }

  if (categoryId === WORD_CARD_CATEGORY_ID.OBJECT) {
    return "물건";
  }

  return "미분류";
};

const getWordCardCategoryId = (wordCard: WordCard) => {
  const { babyCategoryId, categoryId, name } =
    getWordCardCategorySource(wordCard);
  const normalizedCategoryName = normalizeText(name);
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
  const resolvedCategoryId = getWordCardCategoryId(wordCard);
  const { babyCategoryId, categoryId, iconUrl, name } =
    getWordCardCategorySource(wordCard);

  return {
    babyCategoryId,
    categoryId,
    iconUrl,
    id: resolvedCategoryId,
    label: name || getDefaultCategoryLabel(resolvedCategoryId),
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

export const createReadableWordCard = (
  wordCard: WordCard,
): ReadableWordCard => {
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

export const createReadableRecommendedWordCard = (
  recommendedWord: RecommendedWord,
): ReadableWordCard => {
  return createReadableWordCard({
    baby_card_id: recommendedWord.baby_card_id,
    card_id: recommendedWord.card_id,
    category: null,
    image_url: recommendedWord.image_url ?? null,
    is_favorite: false,
    part_of_speech: recommendedWord.pos,
    source:
      recommendedWord.card_id !== null
        ? CARD_SOURCE.SYSTEM_DEFAULT
        : CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: recommendedWord.text,
    usage_count: 0,
  });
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
