import {
  CARD_PART_OF_SPEECH,
  type CardPartOfSpeech,
} from "../api/wordCardApi";
import {
  PARENTS_WORD_ICON_KEY,
  type ParentsWordIconKey,
} from "./parentsWordVisuals";

export type MockWordPreviewItem = {
  key: string;
  text: string;
  iconKey: ParentsWordIconKey;
  partOfSpeech: CardPartOfSpeech | null;
};

type MockWordRule = {
  pattern: RegExp;
  pickableWord: MockWordPreviewItem;
  recommendedWords: MockWordPreviewItem[];
};

function createMockWordPreviewItem(
  key: string,
  text: string,
  iconKey: ParentsWordIconKey,
  partOfSpeech: CardPartOfSpeech | null,
): MockWordPreviewItem {
  return {
    key,
    text,
    iconKey,
    partOfSpeech,
  };
}

const PORORO_WORD = createMockWordPreviewItem(
  "pororo",
  "뽀로로",
  PARENTS_WORD_ICON_KEY.ROBOT,
  CARD_PART_OF_SPEECH.NOUN,
);
const PICNIC_WORD = createMockWordPreviewItem(
  "picnic",
  "피크닉",
  PARENTS_WORD_ICON_KEY.STRAWBERRY,
  CARD_PART_OF_SPEECH.NOUN,
);
const WATCH_WORD = createMockWordPreviewItem(
  "watch",
  "보다",
  PARENTS_WORD_ICON_KEY.PENCIL,
  CARD_PART_OF_SPEECH.VERB,
);
const DRINK_WORD = createMockWordPreviewItem(
  "drink",
  "마시다",
  PARENTS_WORD_ICON_KEY.PENCIL,
  CARD_PART_OF_SPEECH.VERB,
);

const MOCK_WORD_RULES: MockWordRule[] = [
  {
    pattern: /보면서/,
    pickableWord: WATCH_WORD,
    recommendedWords: [],
  },
  {
    pattern: /뽀로로/,
    pickableWord: PORORO_WORD,
    recommendedWords: [
      createMockWordPreviewItem(
        "crong",
        "크롱",
        PARENTS_WORD_ICON_KEY.ROBOT,
        CARD_PART_OF_SPEECH.NOUN,
      ),
      createMockWordPreviewItem(
        "loopy",
        "루피",
        PARENTS_WORD_ICON_KEY.STRAWBERRY,
        CARD_PART_OF_SPEECH.NOUN,
      ),
      createMockWordPreviewItem(
        "eddy",
        "에디",
        PARENTS_WORD_ICON_KEY.WRITING,
        CARD_PART_OF_SPEECH.NOUN,
      ),
    ],
  },
  {
    pattern: /피[크그]닉/,
    pickableWord: PICNIC_WORD,
    recommendedWords: [
      createMockWordPreviewItem(
        "lunchbox",
        "도시락",
        PARENTS_WORD_ICON_KEY.BANANA,
        CARD_PART_OF_SPEECH.NOUN,
      ),
      createMockWordPreviewItem(
        "juice",
        "주스",
        PARENTS_WORD_ICON_KEY.APPLE,
        CARD_PART_OF_SPEECH.NOUN,
      ),
      createMockWordPreviewItem(
        "mat",
        "돗자리",
        PARENTS_WORD_ICON_KEY.WRITING,
        CARD_PART_OF_SPEECH.NOUN,
      ),
    ],
  },
  {
    pattern: /마시고\s*싶어요/,
    pickableWord: DRINK_WORD,
    recommendedWords: [
      createMockWordPreviewItem(
        "water",
        "물",
        PARENTS_WORD_ICON_KEY.APPLE,
        CARD_PART_OF_SPEECH.NOUN,
      ),
      createMockWordPreviewItem(
        "milk",
        "우유",
        PARENTS_WORD_ICON_KEY.BANANA,
        CARD_PART_OF_SPEECH.NOUN,
      ),
      createMockWordPreviewItem(
        "cup",
        "컵",
        PARENTS_WORD_ICON_KEY.WRITING,
        CARD_PART_OF_SPEECH.NOUN,
      ),
    ],
  },
];

const MOCK_WORD_INDEX = new Map(
  [
    ...MOCK_WORD_RULES.map((rule) => rule.pickableWord),
    ...MOCK_WORD_RULES.flatMap((rule) => rule.recommendedWords),
  ].map((word) => [word.text, word] as const),
);

const GENERIC_TOKEN_STOPWORDS = new Set([
  "보면서",
  "싶어요",
  "마시고",
  "먹고",
  "가고",
  "하고",
]);

const WANT_TO_VERB_PATTERN = /([가-힣]+?)고\s*싶어요/g;

function normalizeInputText(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function cleanToken(value: string) {
  return value.replace(/[.,!?]/g, "").trim();
}

function dedupePreviewWords(words: MockWordPreviewItem[]) {
  const seenTexts = new Set<string>();

  return words.filter((word) => {
    if (seenTexts.has(word.text)) {
      return false;
    }

    seenTexts.add(word.text);
    return true;
  });
}

function buildBaseFormVerbWords(input: string) {
  const verbWords: MockWordPreviewItem[] = [];
  const regex = new RegExp(WANT_TO_VERB_PATTERN);
  let match = regex.exec(input);

  while (match) {
    const stem = match[1]?.trim();

    if (stem) {
      verbWords.push(
        createMockWordPreviewItem(
          `base-verb-${stem}-${verbWords.length}`,
          `${stem}다`,
          PARENTS_WORD_ICON_KEY.PENCIL,
          CARD_PART_OF_SPEECH.VERB,
        ),
      );
    }

    match = regex.exec(input);
  }

  return verbWords;
}

function removeBaseFormVerbPhrases(input: string) {
  return normalizeInputText(input.replace(WANT_TO_VERB_PATTERN, " "));
}

export function findMockWordPreviewItem(text: string) {
  return MOCK_WORD_INDEX.get(normalizeInputText(text)) ?? null;
}

export function buildMockWordInputPreview(input: string): {
  pickableWords: MockWordPreviewItem[];
  recommendedWords: MockWordPreviewItem[];
} {
  const normalizedInput = normalizeInputText(input);

  if (!normalizedInput) {
    return {
      pickableWords: [],
      recommendedWords: [],
    };
  }

  const baseFormVerbWords = buildBaseFormVerbWords(normalizedInput);
  const inputWithoutVerbPhrases = removeBaseFormVerbPhrases(normalizedInput);
  const matchedRules = MOCK_WORD_RULES.filter((rule) =>
    rule.pattern.test(normalizedInput),
  );
  const inputWithoutMatchedRules = matchedRules.reduce(
    (currentInput, rule) => normalizeInputText(currentInput.replace(rule.pattern, " ")),
    inputWithoutVerbPhrases,
  );
  const matchedPickableWords = matchedRules.map((rule) => rule.pickableWord);
  const matchedPickableTexts = new Set(
    [...matchedPickableWords, ...baseFormVerbWords].map((word) => word.text),
  );
  const fallbackWords = inputWithoutMatchedRules
    .split(/\s+/)
    .map(cleanToken)
    .filter(Boolean)
    .filter((token) => !GENERIC_TOKEN_STOPWORDS.has(token))
    .filter((token) => !matchedPickableTexts.has(token))
    .map((token, index) =>
      createMockWordPreviewItem(
        `free-${token}-${index}`,
        token,
        PARENTS_WORD_ICON_KEY.PENCIL,
        null,
      ),
    );
  const pickableWords = dedupePreviewWords([
    ...matchedPickableWords,
    ...baseFormVerbWords,
    ...fallbackWords,
  ]);
  const pickableTexts = new Set(pickableWords.map((word) => word.text));
  const recommendedWords = dedupePreviewWords(
    matchedRules
      .flatMap((rule) => rule.recommendedWords)
      .filter((word) => !pickableTexts.has(word.text)),
  );

  return {
    pickableWords,
    recommendedWords,
  };
}
