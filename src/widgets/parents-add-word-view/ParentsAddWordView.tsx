import {
  CARD_PART_OF_SPEECH,
  CARD_SOURCE,
  CARD_STATUS,
  type CardPartOfSpeech,
  type WordCard,
} from "@/features/word-card/api/wordCardApi";
import {
  addParentsManagedWord,
  useParentsWordStore,
} from "@/features/word-card/model/parentsWordStore";
import {
  PARENTS_WORD_ICON_KEY,
  renderParentsCategoryIcon,
  type ParentsWordIconKey,
} from "@/features/word-card/model/parentsWordVisuals";
import {
  type RecommendedWord,
} from "@/features/word-recommendation/api/wordRecommendationApi";
import {
  AppleIcon,
  BananaIcon,
  CarrotIcon,
  PencilIcon,
  RobotIcon,
  StrawberryIcon,
  ToothIcon,
  WritingIcon,
} from "@/shared/assets/icons";
import { Button, Header, InputBox, SelectionModal } from "@/shared/ui";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState, type ReactNode } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

type PickableWordOption = WordCard & {
  icon: ReactNode;
  iconKey: ParentsWordIconKey;
  key: string;
};

type RecommendedWordOption = RecommendedWord & {
  icon: ReactNode;
  iconKey: ParentsWordIconKey;
  key: string;
};

type WordChipItem = {
  icon: ReactNode;
  key: string;
  text: string;
};

type SuggestedWordMetadata = {
  iconKey: ParentsWordIconKey;
  partOfSpeech: CardPartOfSpeech | null;
  text: string;
};

const PICKABLE_WORDS: PickableWordOption[] = [
  {
    baby_card_id: 601,
    card_id: 51,
    icon: <RobotIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.ROBOT,
    image_url: null,
    is_favorite: false,
    key: "robot",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "로봇",
    usage_count: 9,
  },
  {
    baby_card_id: 602,
    card_id: 52,
    icon: <ToothIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.TOOTH,
    image_url: null,
    is_favorite: false,
    key: "tooth",
    part_of_speech: CARD_PART_OF_SPEECH.VERB,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "양치",
    usage_count: 13,
  },
  {
    baby_card_id: 603,
    card_id: 11,
    icon: <AppleIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.APPLE,
    image_url: null,
    is_favorite: true,
    key: "apple",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "사과",
    usage_count: 18,
  },
  {
    baby_card_id: 604,
    card_id: 13,
    icon: <BananaIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.BANANA,
    image_url: null,
    is_favorite: false,
    key: "banana",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "바나나",
    usage_count: 6,
  },
  {
    baby_card_id: 605,
    card_id: 10,
    icon: <CarrotIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.CARROT,
    image_url: null,
    is_favorite: true,
    key: "carrot",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "당근",
    usage_count: 14,
  },
  {
    baby_card_id: null,
    card_id: 27,
    icon: <WritingIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    image_url: null,
    is_favorite: false,
    key: "writing",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.DEFAULT,
    text: "공책",
    usage_count: 0,
  },
  {
    baby_card_id: 606,
    card_id: null,
    icon: <PencilIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.PENCIL,
    image_url: null,
    is_favorite: false,
    key: "pencil",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "연필",
    usage_count: 3,
  },
  {
    baby_card_id: 607,
    card_id: null,
    icon: <StrawberryIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.STRAWBERRY,
    image_url: null,
    is_favorite: false,
    key: "strawberry",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "딸기",
    usage_count: 5,
  },
];

const RECOMMENDED_WORDS: RecommendedWordOption[] = [
  {
    baby_card_id: 701,
    card_id: 40,
    icon: <RobotIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.ROBOT,
    key: "recommended-robot",
    pos: CARD_PART_OF_SPEECH.NOUN,
    system_score: 1.63,
    text: "로봇",
  },
  {
    baby_card_id: 702,
    card_id: 41,
    icon: <ToothIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.TOOTH,
    key: "recommended-tooth",
    pos: CARD_PART_OF_SPEECH.VERB,
    system_score: 1.41,
    text: "양치",
  },
  {
    baby_card_id: 703,
    card_id: 42,
    icon: <AppleIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.APPLE,
    key: "recommended-apple",
    pos: CARD_PART_OF_SPEECH.NOUN,
    system_score: 1.32,
    text: "사과",
  },
  {
    baby_card_id: 704,
    card_id: 43,
    icon: <BananaIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.BANANA,
    key: "recommended-banana",
    pos: CARD_PART_OF_SPEECH.NOUN,
    system_score: 1.17,
    text: "바나나",
  },
  {
    baby_card_id: null,
    card_id: 10,
    icon: <CarrotIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.CARROT,
    key: "recommended-carrot",
    pos: CARD_PART_OF_SPEECH.NOUN,
    system_score: 0.95,
    text: "당근",
  },
  {
    baby_card_id: 705,
    card_id: null,
    icon: <WritingIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.WRITING,
    key: "recommended-writing",
    pos: CARD_PART_OF_SPEECH.NOUN,
    system_score: 0.89,
    text: "공책",
  },
  {
    baby_card_id: 706,
    card_id: null,
    icon: <PencilIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.PENCIL,
    key: "recommended-pencil",
    pos: CARD_PART_OF_SPEECH.NOUN,
    system_score: 0.77,
    text: "연필",
  },
  {
    baby_card_id: 707,
    card_id: null,
    icon: <StrawberryIcon height={22} width={22} />,
    iconKey: PARENTS_WORD_ICON_KEY.STRAWBERRY,
    key: "recommended-strawberry",
    pos: CARD_PART_OF_SPEECH.NOUN,
    system_score: 0.73,
    text: "딸기",
  },
];

const SUGGESTED_WORD_METADATA: SuggestedWordMetadata[] = [
  ...PICKABLE_WORDS.map(({ iconKey, part_of_speech, text }) => ({
    iconKey,
    partOfSpeech: part_of_speech,
    text,
  })),
  ...RECOMMENDED_WORDS.map(({ iconKey, pos, text }) => ({
    iconKey,
    partOfSpeech: pos,
    text,
  })),
];

function WordChip({
  icon,
  text,
  onPress,
}: Pick<WordChipItem, "icon" | "text"> & { onPress: () => void }) {
  return (
    <Pressable
      accessibilityLabel={text}
      accessibilityRole="button"
      className="flex-row items-center self-start rounded-[15px] border border-black_4 bg-black_1 px-4 py-[11px]"
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.82 : 1,
      })}
    >
      <View className="mr-[8px] h-[22px] w-[22px] items-center justify-center">
        {icon}
      </View>
      <Text className="typo-kid_16_b text-black_10">{text}</Text>
    </Pressable>
  );
}

function SectionLabel({ label }: { label: string }) {
  return (
    <View className="self-center rounded-[5px] bg-black_3 px-2 py-2">
      <Text className="typo-caption_14_md text-black_9">{label}</Text>
    </View>
  );
}

function WordSection({
  label,
  words,
  onWordPress,
}: {
  label: string;
  onWordPress: (word: string) => void;
  words: WordChipItem[];
}) {
  return (
    <View className="w-full items-center">
      <SectionLabel label={label} />

      <View className="mt-[15px] w-full rounded-[20px] border border-black_4 bg-black_1 px-5 py-5">
        <View className="flex-row flex-wrap gap-[10px]">
          {words.map((word) => (
            <WordChip
              icon={word.icon}
              key={word.key}
              text={word.text}
              onPress={() => {
                onWordPress(word.text);
              }}
            />
          ))}
        </View>
      </View>
    </View>
  );
}

export function ParentsAddWordView() {
  const { categoryIds } = useLocalSearchParams<{
    categoryIds?: string | string[];
  }>();
  const { categories } = useParentsWordStore();
  const resolvedCategoryIds = Array.isArray(categoryIds)
    ? categoryIds[0]
    : categoryIds;

  const [wordInput, setWordInput] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);
  const isWordSubmitDisabled = !wordInput.trim();

  useEffect(() => {
    if (!resolvedCategoryIds) {
      setSelectedCategoryIds([]);
      return;
    }

    setSelectedCategoryIds(
      resolvedCategoryIds
        .split(",")
        .map((categoryId) => categoryId.trim())
        .filter(Boolean),
    );
  }, [resolvedCategoryIds]);

  const handleWordChipPress = (word: string) => {
    setWordInput(word);
  };

  const handleOpenCategoryModal = () => {
    if (!wordInput.trim()) {
      return;
    }

    setIsCategoryModalVisible(true);
  };

  const handlePressBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/parents/home");
  };

  const handleCloseCategoryModal = () => {
    setCustomCategory("");
    setIsCategoryModalVisible(false);
  };

  const handleToggleCategory = (categoryId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleConfirmCategory = () => {
    const trimmedWord = wordInput.trim().replace(/\s+/g, " ");
    const matchedWord = SUGGESTED_WORD_METADATA.find(
      (word) => word.text === trimmedWord,
    );
    const result = addParentsManagedWord({
      text: trimmedWord,
      categoryIds: selectedCategoryIds,
      customCategoryLabel: customCategory,
      iconKey: matchedWord?.iconKey ?? PARENTS_WORD_ICON_KEY.PENCIL,
      partOfSpeech: matchedWord?.partOfSpeech ?? null,
    });

    if (result.resolvedCategoryIds.length === 0) {
      Alert.alert("카테고리를 선택해주세요.");
      return;
    }

    if (result.addedWords.length === 0) {
      Alert.alert(
        "이미 추가된 항목이에요",
        "선택한 카테고리에 같은 단어나 문장이 이미 있습니다.",
      );
      return;
    }

    setWordInput("");
    setCustomCategory("");
    setIsCategoryModalVisible(false);
    router.replace("/parents/home");
  };

  return (
    <ParentsScreenScaffold
      activeTab="home"
      header={
        <Header
          containerClassName="border-b border-black_4 bg-[#FFFFFF] px-4 py-2"
          label="단어 추가"
          onPressLeftArrow={() => {
            handlePressBack();
          }}
          showLeftArrow
          style={{ backgroundColor: "#FFFFFF" }}
        />
      }
      showProfileHeader={false}
    >
      <View className="gap-[25px]">
        <View className="w-full rounded-[20px] border border-success_light bg-black_1 px-[18px] py-[18px]">
          <Text className="typo-kid_20_b text-black_10">
            추가할 단어 및 문장 입력
          </Text>

          <InputBox
            autoCapitalize="sentences"
            autoCorrect={false}
            className="h-[52px] rounded-[18px] border border-black_4 bg-black_1 typo-caption_14_md text-black_10"
            onChangeText={setWordInput}
            placeholder="단어 및 문장을 입력해주세요."
            placeholderTextColor="#E3E3E3"
            value={wordInput}
          />

          <Button
            disabled={isWordSubmitDisabled}
            fullWidth
            containerClassName="mt-[10px] w-full"
            label="입력하기"
            onPress={handleOpenCategoryModal}
            style={{
              backgroundColor: isWordSubmitDisabled ? "#E3E3E3" : "#04CF5A",
            }}
            textClassName={isWordSubmitDisabled ? "text-black_10" : "text-black_1"}
            variant="login"
          />
        </View>

        <WordSection
          label="추가할 단어를 골라주세요"
          onWordPress={handleWordChipPress}
          words={PICKABLE_WORDS}
        />

        <WordSection
          label="추가 추천 단어"
          onWordPress={handleWordChipPress}
          words={RECOMMENDED_WORDS}
        />
      </View>

      <SelectionModal
        closeOnBackdropPress={false}
        inputProps={{
          placeholder: "새 카테고리 입력",
        }}
        inputValue={customCategory}
        onInputChangeText={setCustomCategory}
        onOptionPress={(option) => {
          handleToggleCategory(option.id);
        }}
        onPrimaryActionPress={handleConfirmCategory}
        onRequestClose={handleCloseCategoryModal}
        options={categories.map((category) => ({
          id: category.id,
          label: category.label,
          leading: renderParentsCategoryIcon(category.id),
          selected: selectedCategoryIds.includes(category.id),
        }))}
        primaryActionDisabled={
          selectedCategoryIds.length === 0 && !customCategory.trim()
        }
        primaryActionLabel="확인"
        title={"어느 카테고리에\n추가하시겠습니까?"}
        visible={isCategoryModalVisible}
      />
    </ParentsScreenScaffold>
  );
}
