import {
  createReadableRecommendedWordCard,
  getWordCardsQueryKey,
  type SuggestedWord,
  useCreateWordCard,
  useWordCardSuggestions,
  useWordCardsQuery,
} from "@/features/word-card";
import {
  buildMockWordInputPreview,
  type MockWordPreviewItem,
} from "@/features/word-card/model/wordInputPreview";
import {
  PARENTS_WORD_ICON_KEY,
  renderParentsCategoryIcon,
  renderParentsWordVisual,
} from "@/features/word-card/model/parentsWordVisuals";
import { ApiRequestError } from "@/shared/apis";
import { TEST_BABY_ID } from "@/shared/configs";
import {
  Button,
  Header,
  InputBox,
  LoadingDots,
  MessageModal,
  SelectionModal,
} from "@/shared/ui";
import { useQueryClient } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState, type ReactNode } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

type WordChipItem = {
  icon: ReactNode;
  iconKey: typeof PARENTS_WORD_ICON_KEY[keyof typeof PARENTS_WORD_ICON_KEY];
  imageUrl: string | null;
  key: string;
  partOfSpeech: MockWordPreviewItem["partOfSpeech"];
  text: string;
};

type CategoryTarget = {
  babyCategoryId: number | null;
  categoryName: string;
};

type CategorySelectionOption = {
  babyCategoryId: number | null;
  id: string;
  label: string;
};

function parseSelectedCategoryIds(categoryIds?: string) {
  if (!categoryIds) {
    return [];
  }

  return categoryIds
    .split(",")
    .map((categoryId) => categoryId.trim())
    .filter(Boolean);
}

function normalizeWordText(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function createCategoryTargets({
  categories,
  customCategory,
  selectedCategoryIds,
}: {
  categories: CategorySelectionOption[];
  customCategory: string;
  selectedCategoryIds: string[];
}) {
  const resolvedCategories = categories.filter((category) =>
    selectedCategoryIds.includes(category.id),
  );
  const customCategoryName = customCategory.trim();

  return [
    ...resolvedCategories.map((category) => ({
      babyCategoryId: category.babyCategoryId,
      categoryName: category.label,
    })),
    ...(customCategoryName
      ? [
          {
            babyCategoryId: null,
            categoryName: customCategoryName,
          },
        ]
      : []),
  ].filter((category, index, array) => {
    return (
      array.findIndex(
        (item) =>
          normalizeWordText(item.categoryName) ===
          normalizeWordText(category.categoryName),
      ) === index
    );
  });
}

function createRemainingCategorySelection({
  categories,
  remainingTargets,
}: {
  categories: CategorySelectionOption[];
  remainingTargets: CategoryTarget[];
}) {
  const remainingCategoryIds = categories
    .filter((category) =>
      remainingTargets.some(
        (target) =>
          normalizeWordText(target.categoryName) ===
          normalizeWordText(category.label),
      ),
    )
    .map((category) => category.id);
  const remainingCustomCategory =
    remainingTargets.find(
      (target) =>
        !categories.some(
          (category) =>
            normalizeWordText(category.label) ===
            normalizeWordText(target.categoryName),
        ),
    )?.categoryName ?? "";

  return {
    remainingCategoryIds,
    remainingCustomCategory,
  };
}

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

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
  description,
  isLoading = false,
  label,
  words,
  onWordPress,
}: {
  description?: string;
  isLoading?: boolean;
  label: string;
  onWordPress: (word: WordChipItem) => void;
  words: WordChipItem[];
}) {
  return (
    <View className="w-full items-center">
      <SectionLabel label={label} />

      <View className="mt-[15px] min-h-[96px] w-full rounded-[20px] border border-black_4 bg-black_1 px-5 py-5">
        {words.length > 0 ? (
          <View className="flex-row flex-wrap gap-[10px]">
            {words.map((word) => (
              <WordChip
                icon={word.icon}
                key={word.key}
                text={word.text}
                onPress={() => {
                  onWordPress(word);
                }}
              />
            ))}
          </View>
        ) : (
          <View className="min-h-[56px] items-center justify-center">
            {isLoading ? <LoadingDots size={52} /> : null}
            <Text
              className={joinClasses(
                "text-center typo-caption_14_rg text-black_7",
                isLoading && "mt-3",
              )}
            >
              {description ?? "표시할 단어가 아직 없어요."}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

const createWordChipItem = ({
  iconKey,
  imageUrl = null,
  key,
  partOfSpeech,
  text,
}: {
  iconKey: typeof PARENTS_WORD_ICON_KEY[keyof typeof PARENTS_WORD_ICON_KEY];
  imageUrl?: string | null;
  key: string;
  partOfSpeech: MockWordPreviewItem["partOfSpeech"];
  text: string;
}): WordChipItem => {
  return {
    icon: renderParentsWordVisual({
      iconKey,
      imageUrl,
      size: 22,
    }),
    iconKey,
    imageUrl,
    key,
    partOfSpeech,
    text,
  };
};

export function ParentsAddWordView() {
  const { categoryIds } = useLocalSearchParams<{
    categoryIds?: string | string[];
  }>();
  const queryClient = useQueryClient();
  const {
    data,
    isError: isWordCardsError,
    isPending: isWordCardsPending,
  } = useWordCardsQuery();
  const resolvedCategoryIds = Array.isArray(categoryIds)
    ? categoryIds[0]
    : categoryIds;
  const categories = data?.categories ?? [];
  const words = data?.words ?? [];

  const [wordInput, setWordInput] = useState("");
  const [previewInput, setPreviewInput] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [suggestedWords, setSuggestedWords] = useState<SuggestedWord[]>([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [selectedPreviewWord, setSelectedPreviewWord] =
    useState<WordChipItem | null>(null);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const { createWordCard, isCreateWordCardPending } = useCreateWordCard();
  const {
    fetchWordCardSuggestions,
    hasWordCardSuggestError,
    isWordCardSuggestPending,
  } = useWordCardSuggestions();
  const isWordSubmitDisabled = !wordInput.trim();
  const defaultSelectedCategoryIds = parseSelectedCategoryIds(resolvedCategoryIds);
  const savedWordTexts = new Set(words.map((word) => normalizeWordText(word.text)));
  const { pickableWords } = buildMockWordInputPreview(previewInput);
  const pickableWordItems: WordChipItem[] = pickableWords.map((word) =>
    createWordChipItem({
      iconKey: word.iconKey,
      key: word.key,
      partOfSpeech: word.partOfSpeech,
      text: word.text,
    }),
  );
  const pickableWordTexts = new Set(
    pickableWordItems.map((word) => normalizeWordText(word.text)),
  );
  const recommendedWordItems: WordChipItem[] = suggestedWords
    .map((word) => createReadableRecommendedWordCard(word))
    .filter((word) => !savedWordTexts.has(normalizeWordText(word.text)))
    .filter((word) => !pickableWordTexts.has(normalizeWordText(word.text)))
    .map((word) =>
      createWordChipItem({
        iconKey: word.iconKey,
        imageUrl: word.image_url,
        key: word.key,
        partOfSpeech: word.part_of_speech,
        text: word.text,
      }),
    );
  const pickableWordDescription = previewInput
    ? "입력한 문장에서 아직 고를 단어가 없어요."
    : "입력 후 고를 단어가 여기에 보여요.";
  const recommendedWordDescription = (() => {
    if (isWordCardSuggestPending) {
      return "추천 단어를 불러오는 중이에요.";
    }

    if (hasWordCardSuggestError) {
      return "추천 단어를 불러오지 못했어요.";
    }

    if (isWordCardsPending) {
      return "카드 목록을 불러오는 중이에요.";
    }

    if (isWordCardsError) {
      return "카드 목록을 불러오지 못했어요.";
    }

    if (previewInput) {
      return "추천할 단어가 아직 없어요.";
    }

    return "입력 후 추천 단어가 여기에 보여요.";
  })();

  useEffect(() => {
    setSelectedCategoryIds(defaultSelectedCategoryIds);
  }, [resolvedCategoryIds]);

  const handleGeneratePreview = async () => {
    const normalizedInput = wordInput.trim().replace(/\s+/g, " ");

    if (!normalizedInput) {
      return;
    }

    setPreviewInput(normalizedInput);
    setSuggestedWords([]);

    try {
      const nextSuggestedWords = await fetchWordCardSuggestions({
        baby_id: TEST_BABY_ID,
        count: 6,
        text: normalizedInput,
      });

      setSuggestedWords(nextSuggestedWords);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        Alert.alert("추천 단어를 불러오지 못했어요.", error.message);
        return;
      }

      Alert.alert(
        "추천 단어를 불러오지 못했어요.",
        "잠시 후 다시 시도해주세요.",
      );
    }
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
    setSelectedCategoryIds(defaultSelectedCategoryIds);
    setSelectedPreviewWord(null);
    setIsCategoryModalVisible(false);
  };

  const handleWordChipPress = (word: WordChipItem) => {
    setSelectedPreviewWord(word);
    setSelectedCategoryIds(defaultSelectedCategoryIds);
    setCustomCategory("");
    setIsCategoryModalVisible(true);
  };

  const handleCloseSuccessModal = () => {
    setWordInput("");
    setPreviewInput("");
    setSuggestedWords([]);
    setSelectedPreviewWord(null);
    setIsSuccessModalVisible(false);
  };

  const handleToggleCategory = (categoryId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleSyncWordCards = async () => {
    await queryClient.invalidateQueries({
      queryKey: getWordCardsQueryKey(TEST_BABY_ID),
    });
  };

  const handleConfirmCategory = async () => {
    if (!selectedPreviewWord || isCreateWordCardPending) {
      return;
    }

    const categoryTargets = createCategoryTargets({
      categories,
      customCategory,
      selectedCategoryIds,
    });

    if (categoryTargets.length === 0) {
      Alert.alert("카테고리를 선택해주세요.");
      return;
    }

    let createdCategoryCount = 0;

    try {
      for (const category of categoryTargets) {
        await createWordCard({
          baby_category_id: category.babyCategoryId,
          baby_id: TEST_BABY_ID,
          category_name: category.categoryName,
          image_url: selectedPreviewWord.imageUrl,
          is_favorite: false,
          part_of_speech: selectedPreviewWord.partOfSpeech ?? null,
          text: selectedPreviewWord.text,
        });
        createdCategoryCount += 1;
      }

      await handleSyncWordCards();

      handleCloseCategoryModal();
      setIsSuccessModalVisible(true);
    } catch (error) {
      if (createdCategoryCount > 0) {
        const remainingTargets = categoryTargets.slice(createdCategoryCount);
        const { remainingCategoryIds, remainingCustomCategory } =
          createRemainingCategorySelection({
            categories,
            remainingTargets,
          });

        await handleSyncWordCards();
        setSelectedCategoryIds(remainingCategoryIds);
        setCustomCategory(remainingCustomCategory);
        Alert.alert(
          "일부 카테고리에만 추가되었어요.",
          "성공한 항목은 반영했고, 남은 카테고리만 다시 시도해주세요.",
        );
        return;
      }

      if (error instanceof ApiRequestError) {
        Alert.alert("단어를 추가하지 못했어요.", error.message);
        return;
      }

      Alert.alert(
        "단어를 추가하지 못했어요.",
        "잠시 후 다시 시도해주세요.",
      );
    }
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
            className="mt-4 h-[52px] rounded-[18px] border border-black_4 bg-black_1 typo-caption_14_md text-black_10"
            cursorColor="#04CF5A"
            focusedBorderClassName="border-success_light"
            onChangeText={setWordInput}
            placeholder="단어 및 문장을 입력해주세요."
            placeholderTextColor="#E3E3E3"
            selectionColor="#04CF5A"
            value={wordInput}
          />

          <Button
            disabled={isWordSubmitDisabled || isWordCardSuggestPending}
            fullWidth
            containerClassName="mt-[10px] w-full"
            label={isWordCardSuggestPending ? "추천 중" : "입력하기"}
            onPress={() => {
              void handleGeneratePreview();
            }}
            variant="login"
          />
        </View>

        <WordSection
          description={pickableWordDescription}
          label="추가할 단어를 골라주세요"
          onWordPress={handleWordChipPress}
          words={pickableWordItems}
        />

        <WordSection
          description={recommendedWordDescription}
          isLoading={isWordCardsPending || isWordCardSuggestPending}
          label="추가 추천 단어"
          onWordPress={handleWordChipPress}
          words={recommendedWordItems}
        />
      </View>

      <SelectionModal
        closeOnBackdropPress={false}
        inputProps={{
          cursorColor: "#04CF5A",
          focusedBorderClassName: "border-success_light",
          placeholder: "새 카테고리 입력",
          selectionColor: "#04CF5A",
        }}
        emptyStateLabel={
          isWordCardsPending
            ? "카테고리를 불러오는 중이에요."
            : "선택 가능한 카테고리가 없습니다."
        }
        inputValue={customCategory}
        onInputChangeText={setCustomCategory}
        onOptionPress={(option) => {
          handleToggleCategory(option.id);
        }}
        onPrimaryActionPress={() => {
          void handleConfirmCategory();
        }}
        onRequestClose={handleCloseCategoryModal}
        options={categories.map((category) => ({
          id: category.id,
          label: category.label,
          leading: renderParentsCategoryIcon(category.id),
          selected: selectedCategoryIds.includes(category.id),
        }))}
        primaryActionDisabled={
          (selectedCategoryIds.length === 0 && !customCategory.trim()) ||
          isCreateWordCardPending
        }
        primaryActionLabel={isCreateWordCardPending ? "추가 중" : "확인"}
        title={"어느 카테고리에\n추가하시겠습니까?"}
        visible={isCategoryModalVisible}
      />

      <MessageModal
        closeOnBackdropPress={false}
        onPrimaryActionPress={handleCloseSuccessModal}
        onRequestClose={handleCloseSuccessModal}
        primaryActionLabel="확인"
        primaryActionVariant="login"
        title="추가되었습니다."
        visible={isSuccessModalVisible}
      />
    </ParentsScreenScaffold>
  );
}
