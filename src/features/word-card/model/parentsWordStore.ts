import { useSyncExternalStore } from "react";
import {
  CARD_PART_OF_SPEECH,
  CARD_SOURCE,
  CARD_STATUS,
  type CardPartOfSpeech,
  type WordCard,
} from "../api/wordCardApi";
import {
  PARENTS_WORD_ICON_KEY,
  type ParentsWordIconKey,
} from "./parentsWordVisuals";

export type ParentsWordCategory = {
  id: string;
  label: string;
};

export type ParentsManagedWord = WordCard & {
  key: string;
  categoryId: string;
  iconKey: ParentsWordIconKey;
};

export type ParentsWordSection = {
  key: string;
  title: string;
  words: ParentsManagedWord[];
};

type ParentsWordState = {
  categories: ParentsWordCategory[];
  words: ParentsManagedWord[];
  nextBabyCardId: number;
  nextCustomCategoryNumber: number;
};

type AddParentsManagedWordInput = {
  text: string;
  categoryIds: string[];
  customCategoryLabel?: string;
  iconKey?: ParentsWordIconKey;
  partOfSpeech?: CardPartOfSpeech | null;
};

type AddParentsManagedWordResult = {
  addedWords: ParentsManagedWord[];
  duplicateCategoryIds: string[];
  resolvedCategoryIds: string[];
};

export const INITIAL_PARENTS_WORD_CATEGORIES: ParentsWordCategory[] = [
  { id: "family", label: "가족" },
  { id: "food", label: "음식" },
  { id: "emotion", label: "감정" },
  { id: "activity", label: "활동" },
  { id: "place", label: "장소" },
  { id: "object", label: "물건" },
];

const INITIAL_PARENTS_MANAGED_WORDS: ParentsManagedWord[] = [
  {
    baby_card_id: 501,
    card_id: 10,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.CARROT,
    image_url: null,
    is_favorite: false,
    key: "carrot",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "당근",
    usage_count: 19,
  },
  {
    baby_card_id: 502,
    card_id: 13,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.BANANA,
    image_url: null,
    is_favorite: false,
    key: "banana",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "바나나",
    usage_count: 7,
  },
  {
    baby_card_id: 503,
    card_id: null,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.STRAWBERRY,
    image_url: null,
    is_favorite: false,
    key: "strawberry",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "딸기",
    usage_count: 4,
  },
  {
    baby_card_id: 510,
    card_id: 35,
    categoryId: "activity",
    iconKey: PARENTS_WORD_ICON_KEY.PENCIL,
    image_url: null,
    is_favorite: false,
    key: "watch",
    part_of_speech: CARD_PART_OF_SPEECH.VERB,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "보다",
    usage_count: 0,
  },
  {
    baby_card_id: 504,
    card_id: 22,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.MOM,
    image_url: null,
    is_favorite: true,
    key: "mom",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "엄마",
    usage_count: 21,
  },
  {
    baby_card_id: 505,
    card_id: 23,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.DAD,
    image_url: null,
    is_favorite: true,
    key: "dad",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "아빠",
    usage_count: 16,
  },
  {
    baby_card_id: null,
    card_id: 24,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.SON,
    image_url: null,
    is_favorite: false,
    key: "brother",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.DEFAULT,
    text: "오빠",
    usage_count: 0,
  },
  {
    baby_card_id: 506,
    card_id: null,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.SISTER,
    image_url: null,
    is_favorite: false,
    key: "sister",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "누나",
    usage_count: 5,
  },
  {
    baby_card_id: 507,
    card_id: 31,
    categoryId: "emotion",
    iconKey: PARENTS_WORD_ICON_KEY.CRYING,
    image_url: null,
    is_favorite: false,
    key: "sadness",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "슬픔",
    usage_count: 6,
  },
  {
    baby_card_id: 508,
    card_id: null,
    categoryId: "emotion",
    iconKey: PARENTS_WORD_ICON_KEY.LOVE,
    image_url: null,
    is_favorite: true,
    key: "like",
    part_of_speech: CARD_PART_OF_SPEECH.ADJECTIVE,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "좋아",
    usage_count: 8,
  },
  {
    baby_card_id: 509,
    card_id: null,
    categoryId: "emotion",
    iconKey: PARENTS_WORD_ICON_KEY.LOVE,
    image_url: null,
    is_favorite: false,
    key: "love",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "사랑",
    usage_count: 2,
  },
  {
    baby_card_id: 511,
    card_id: 36,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.MOM,
    image_url: null,
    is_favorite: false,
    key: "grandma",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "할머니",
    usage_count: 0,
  },
  {
    baby_card_id: 512,
    card_id: 37,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.DAD,
    image_url: null,
    is_favorite: false,
    key: "grandpa",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "할아버지",
    usage_count: 0,
  },
  {
    baby_card_id: 513,
    card_id: 38,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.SON,
    image_url: null,
    is_favorite: false,
    key: "younger-sibling",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "동생",
    usage_count: 0,
  },
  {
    baby_card_id: 514,
    card_id: 39,
    categoryId: "family",
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    image_url: null,
    is_favorite: false,
    key: "teacher",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "선생님",
    usage_count: 0,
  },
  {
    baby_card_id: 515,
    card_id: 40,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.BANANA,
    image_url: null,
    is_favorite: false,
    key: "milk",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "우유",
    usage_count: 0,
  },
  {
    baby_card_id: 516,
    card_id: 41,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.APPLE,
    image_url: null,
    is_favorite: false,
    key: "water",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "물",
    usage_count: 0,
  },
  {
    baby_card_id: 517,
    card_id: 42,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.APPLE,
    image_url: null,
    is_favorite: false,
    key: "juice",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "주스",
    usage_count: 0,
  },
  {
    baby_card_id: 518,
    card_id: 43,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.STRAWBERRY,
    image_url: null,
    is_favorite: false,
    key: "snack",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "과자",
    usage_count: 0,
  },
  {
    baby_card_id: 520,
    card_id: 45,
    categoryId: "food",
    iconKey: PARENTS_WORD_ICON_KEY.CARROT,
    image_url: null,
    is_favorite: false,
    key: "lunchbox",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "도시락",
    usage_count: 0,
  },
  {
    baby_card_id: 521,
    card_id: 46,
    categoryId: "emotion",
    iconKey: PARENTS_WORD_ICON_KEY.HAPPINESS,
    image_url: null,
    is_favorite: false,
    key: "happiness",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "행복",
    usage_count: 0,
  },
  {
    baby_card_id: 522,
    card_id: 47,
    categoryId: "emotion",
    iconKey: PARENTS_WORD_ICON_KEY.HAPPINESS,
    image_url: null,
    is_favorite: false,
    key: "smile",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "웃음",
    usage_count: 0,
  },
  {
    baby_card_id: 523,
    card_id: 48,
    categoryId: "emotion",
    iconKey: PARENTS_WORD_ICON_KEY.CRYING,
    image_url: null,
    is_favorite: false,
    key: "sick",
    part_of_speech: CARD_PART_OF_SPEECH.ADJECTIVE,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "아파",
    usage_count: 0,
  },
  {
    baby_card_id: 524,
    card_id: 49,
    categoryId: "emotion",
    iconKey: PARENTS_WORD_ICON_KEY.CRYING,
    image_url: null,
    is_favorite: false,
    key: "scared",
    part_of_speech: CARD_PART_OF_SPEECH.ADJECTIVE,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "무서워",
    usage_count: 0,
  },
  {
    baby_card_id: 525,
    card_id: 50,
    categoryId: "activity",
    iconKey: PARENTS_WORD_ICON_KEY.PENCIL,
    image_url: null,
    is_favorite: false,
    key: "drink",
    part_of_speech: CARD_PART_OF_SPEECH.VERB,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "마시다",
    usage_count: 0,
  },
  {
    baby_card_id: 526,
    card_id: 51,
    categoryId: "activity",
    iconKey: PARENTS_WORD_ICON_KEY.CARROT,
    image_url: null,
    is_favorite: false,
    key: "eat",
    part_of_speech: CARD_PART_OF_SPEECH.VERB,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "먹다",
    usage_count: 0,
  },
  {
    baby_card_id: 527,
    card_id: 52,
    categoryId: "activity",
    iconKey: PARENTS_WORD_ICON_KEY.SISTER,
    image_url: null,
    is_favorite: false,
    key: "play",
    part_of_speech: CARD_PART_OF_SPEECH.VERB,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "놀다",
    usage_count: 0,
  },
  {
    baby_card_id: 528,
    card_id: 53,
    categoryId: "activity",
    iconKey: PARENTS_WORD_ICON_KEY.TOOTH,
    image_url: null,
    is_favorite: false,
    key: "sleep",
    part_of_speech: CARD_PART_OF_SPEECH.VERB,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "자다",
    usage_count: 0,
  },
  {
    baby_card_id: 529,
    card_id: 54,
    categoryId: "activity",
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    image_url: null,
    is_favorite: false,
    key: "read",
    part_of_speech: CARD_PART_OF_SPEECH.VERB,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "읽다",
    usage_count: 0,
  },
  {
    baby_card_id: 530,
    card_id: 55,
    categoryId: "place",
    iconKey: PARENTS_WORD_ICON_KEY.MOM,
    image_url: null,
    is_favorite: false,
    key: "home-place",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "집",
    usage_count: 0,
  },
  {
    baby_card_id: 531,
    card_id: 56,
    categoryId: "place",
    iconKey: PARENTS_WORD_ICON_KEY.SISTER,
    image_url: null,
    is_favorite: false,
    key: "playground",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "놀이터",
    usage_count: 0,
  },
  {
    baby_card_id: 532,
    card_id: 57,
    categoryId: "place",
    iconKey: PARENTS_WORD_ICON_KEY.HAPPINESS,
    image_url: null,
    is_favorite: false,
    key: "park",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "공원",
    usage_count: 0,
  },
  {
    baby_card_id: 533,
    card_id: 58,
    categoryId: "place",
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    image_url: null,
    is_favorite: false,
    key: "daycare",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "어린이집",
    usage_count: 0,
  },
  {
    baby_card_id: 535,
    card_id: 60,
    categoryId: "object",
    iconKey: PARENTS_WORD_ICON_KEY.ROBOT,
    image_url: null,
    is_favorite: false,
    key: "television",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "텔레비전",
    usage_count: 0,
  },
  {
    baby_card_id: 536,
    card_id: 61,
    categoryId: "object",
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    image_url: null,
    is_favorite: false,
    key: "remote",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "리모컨",
    usage_count: 0,
  },
  {
    baby_card_id: 537,
    card_id: 62,
    categoryId: "object",
    iconKey: PARENTS_WORD_ICON_KEY.ROBOT,
    image_url: null,
    is_favorite: false,
    key: "cartoon",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "만화영화",
    usage_count: 0,
  },
  {
    baby_card_id: 538,
    card_id: 63,
    categoryId: "object",
    iconKey: PARENTS_WORD_ICON_KEY.APPLE,
    image_url: null,
    is_favorite: false,
    key: "cup",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "컵",
    usage_count: 0,
  },
  {
    baby_card_id: 539,
    card_id: 64,
    categoryId: "object",
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    image_url: null,
    is_favorite: false,
    key: "book",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "책",
    usage_count: 0,
  },
  {
    baby_card_id: 540,
    card_id: 65,
    categoryId: "object",
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    image_url: null,
    is_favorite: false,
    key: "mat",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "돗자리",
    usage_count: 0,
  },
  {
    baby_card_id: 541,
    card_id: 66,
    categoryId: "object",
    iconKey: PARENTS_WORD_ICON_KEY.ROBOT,
    image_url: null,
    is_favorite: false,
    key: "crong",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "크롱",
    usage_count: 0,
  },
];

const listeners = new Set<() => void>();

let parentsWordState: ParentsWordState = {
  categories: INITIAL_PARENTS_WORD_CATEGORIES,
  words: INITIAL_PARENTS_MANAGED_WORDS,
  nextBabyCardId: 1000,
  nextCustomCategoryNumber: 1,
};

function subscribe(listener: () => void) {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return parentsWordState;
}

function emitChange() {
  listeners.forEach((listener) => {
    listener();
  });
}

function normalizeText(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function normalizeComparisonText(value: string) {
  return normalizeText(value).toLowerCase();
}

function dedupeCategoryIds(categoryIds: string[]) {
  return Array.from(new Set(categoryIds));
}

function ensureParentsWordCategoryInternal(
  state: ParentsWordState,
  label: string,
): { category: ParentsWordCategory; nextState: ParentsWordState } {
  const trimmedLabel = normalizeText(label);

  if (!trimmedLabel) {
    return {
      category: { id: "", label: "" },
      nextState: state,
    };
  }

  const normalizedLabel = normalizeComparisonText(trimmedLabel);
  const existingCategory = state.categories.find(
    (category) => normalizeComparisonText(category.label) === normalizedLabel,
  );

  if (existingCategory) {
    return {
      category: existingCategory,
      nextState: state,
    };
  }

  const nextCategory: ParentsWordCategory = {
    id: `custom-${state.nextCustomCategoryNumber}`,
    label: trimmedLabel,
  };

  return {
    category: nextCategory,
    nextState: {
      ...state,
      categories: [...state.categories, nextCategory],
      nextCustomCategoryNumber: state.nextCustomCategoryNumber + 1,
    },
  };
}

function buildParentsManagedWord({
  babyCardId,
  categoryId,
  iconKey,
  index,
  partOfSpeech,
  text,
}: {
  babyCardId: number;
  categoryId: string;
  iconKey: ParentsWordIconKey;
  index: number;
  partOfSpeech: CardPartOfSpeech | null;
  text: string;
}): ParentsManagedWord {
  return {
    baby_card_id: babyCardId,
    card_id: null,
    categoryId,
    iconKey,
    image_url: null,
    is_favorite: false,
    key: `custom-${categoryId}-${babyCardId}-${index}`,
    part_of_speech: partOfSpeech,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text,
    usage_count: 0,
  };
}

export function useParentsWordStore() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function ensureParentsWordCategory(label: string) {
  const { category, nextState } = ensureParentsWordCategoryInternal(
    parentsWordState,
    label,
  );

  if (!category.id) {
    return null;
  }

  if (nextState !== parentsWordState) {
    parentsWordState = nextState;
    emitChange();
  }

  return category;
}

export function addParentsManagedWord({
  text,
  categoryIds,
  customCategoryLabel,
  iconKey = PARENTS_WORD_ICON_KEY.PENCIL,
  partOfSpeech = null,
}: AddParentsManagedWordInput): AddParentsManagedWordResult {
  const trimmedText = normalizeText(text);

  if (!trimmedText) {
    return {
      addedWords: [],
      duplicateCategoryIds: [],
      resolvedCategoryIds: [],
    };
  }

  let nextState = parentsWordState;
  let resolvedCategoryIds = dedupeCategoryIds(categoryIds).filter(
    (categoryId) =>
      nextState.categories.some((category) => category.id === categoryId),
  );

  if (customCategoryLabel?.trim()) {
    const { category, nextState: categoryState } =
      ensureParentsWordCategoryInternal(nextState, customCategoryLabel);

    nextState = categoryState;

    if (category.id) {
      resolvedCategoryIds = dedupeCategoryIds([
        ...resolvedCategoryIds,
        category.id,
      ]);
    }
  }

  if (resolvedCategoryIds.length === 0) {
    return {
      addedWords: [],
      duplicateCategoryIds: [],
      resolvedCategoryIds: [],
    };
  }

  const normalizedText = normalizeComparisonText(trimmedText);
  const duplicateCategoryIds: string[] = [];
  const addedWords: ParentsManagedWord[] = [];
  let nextBabyCardId = nextState.nextBabyCardId;
  let nextWords = nextState.words;

  resolvedCategoryIds.forEach((categoryId, index) => {
    const hasDuplicateWord = nextWords.some(
      (word) =>
        word.categoryId === categoryId &&
        normalizeComparisonText(word.text) === normalizedText,
    );

    if (hasDuplicateWord) {
      duplicateCategoryIds.push(categoryId);
      return;
    }

    const nextWord = buildParentsManagedWord({
      babyCardId: nextBabyCardId,
      categoryId,
      iconKey,
      index,
      partOfSpeech,
      text: trimmedText,
    });

    nextBabyCardId += 1;
    nextWords = [...nextWords, nextWord];
    addedWords.push(nextWord);
  });

  const didChange =
    nextState !== parentsWordState ||
    addedWords.length > 0 ||
    nextBabyCardId !== nextState.nextBabyCardId;

  if (didChange) {
    parentsWordState = {
      ...nextState,
      nextBabyCardId,
      words: nextWords,
    };
    emitChange();
  }

  return {
    addedWords,
    duplicateCategoryIds,
    resolvedCategoryIds,
  };
}

export function toggleParentsManagedWordFavorite(key: string) {
  const targetIndex = parentsWordState.words.findIndex((word) => word.key === key);

  if (targetIndex < 0) {
    return null;
  }

  const targetWord = parentsWordState.words[targetIndex];
  const nextWord: ParentsManagedWord = {
    ...targetWord,
    is_favorite: !targetWord.is_favorite,
  };
  const nextWords = [...parentsWordState.words];

  nextWords[targetIndex] = nextWord;
  parentsWordState = {
    ...parentsWordState,
    words: nextWords,
  };
  emitChange();

  return nextWord;
}

export function buildParentsWordSections({
  categories,
  words,
}: Pick<ParentsWordState, "categories" | "words">): ParentsWordSection[] {
  return categories
    .map((category) => ({
      key: category.id,
      title: category.label,
      words: words.filter((word) => word.categoryId === category.id),
    }))
    .filter((section) => section.words.length > 0);
}
