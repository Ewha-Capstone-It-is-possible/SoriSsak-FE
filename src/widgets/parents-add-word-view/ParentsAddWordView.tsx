import {
  fetchSuggestedWords,
  type SuggestedWord,
} from "@/features/word-card/api";
import {
  addParentsManagedWord,
  useParentsWordStore,
} from "@/features/word-card/model/parentsWordStore";
import {
  buildMockWordInputPreview,
  type MockWordPreviewItem,
} from "@/features/word-card/model/wordInputPreview";
import { TEST_BABY_ID } from "@/shared/configs";
import {
  PARENTS_WORD_ICON_KEY,
  renderParentsCategoryIcon,
  renderParentsWordIcon,
} from "@/features/word-card/model/parentsWordVisuals";
import {
  Button,
  Header,
  InputBox,
  MessageModal,
  SelectionModal,
} from "@/shared/ui";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState, type ReactNode } from "react";
import { Alert, Pressable, Text, View } from "react-native";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

type WordChipItem = {
  icon: ReactNode;
  iconKey: typeof PARENTS_WORD_ICON_KEY[keyof typeof PARENTS_WORD_ICON_KEY];
  key: string;
  partOfSpeech: MockWordPreviewItem["partOfSpeech"];
  text: string;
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
  hint,
}: {
  label: string;
  onWordPress: (word: WordChipItem) => void;
  words: WordChipItem[];
  hint?: string;
}) {
  return (
    <View className="w-full items-center">
      <SectionLabel label={label} />

      <View className="mt-[15px] min-h-[96px] w-full rounded-[20px] border border-black_4 bg-black_1 px-5 py-5">
        {words.length === 0 && hint ? (
          <Text className="text-center typo-caption_14_md text-black_6">
            {hint}
          </Text>
        ) : (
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
        )}
      </View>
    </View>
  );
}

export function ParentsAddWordView() {
  const { categoryIds } = useLocalSearchParams<{
    categoryIds?: string | string[];
  }>();
  const { categories, words } = useParentsWordStore();
  const resolvedCategoryIds = Array.isArray(categoryIds)
    ? categoryIds[0]
    : categoryIds;

  const [wordInput, setWordInput] = useState("");
  const [previewInput, setPreviewInput] = useState("");
  const [suggestedWords, setSuggestedWords] = useState<SuggestedWord[]>([]);
  const [isSuggestPending, setIsSuggestPending] = useState(false);
  const [customCategory, setCustomCategory] = useState("");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [selectedPreviewWord, setSelectedPreviewWord] =
    useState<WordChipItem | null>(null);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);
  const [isSuccessModalVisible, setIsSuccessModalVisible] = useState(false);
  const isWordSubmitDisabled = !wordInput.trim();
  const defaultSelectedCategoryIds = parseSelectedCategoryIds(resolvedCategoryIds);
  const savedWordTexts = new Set(words.map((word) => normalizeWordText(word.text)));
  const { pickableWords } = buildMockWordInputPreview(previewInput);
  const pickableWordItems: WordChipItem[] = pickableWords.map((word) => ({
    icon: renderParentsWordIcon(word.iconKey, 22),
    iconKey: word.iconKey,
    key: word.key,
    partOfSpeech: word.partOfSpeech,
    text: word.text,
  }));
  // 추가 추천 단어: AI(GPT)가 만든 'DB 에 없는' 관련 단어 (백엔드 /cards/suggest)
  const recommendedWordItems: WordChipItem[] = suggestedWords
    .filter((word) => !savedWordTexts.has(normalizeWordText(word.text)))
    .map((word) => ({
      icon: renderParentsWordIcon(PARENTS_WORD_ICON_KEY.PENCIL, 22),
      iconKey: PARENTS_WORD_ICON_KEY.PENCIL,
      key: `suggest-${word.text}`,
      partOfSpeech: word.pos,
      text: word.text,
    }));

  useEffect(() => {
    setSelectedCategoryIds(defaultSelectedCategoryIds);
  }, [resolvedCategoryIds]);

  const handleGeneratePreview = async () => {
    const trimmedInput = wordInput.trim().replace(/\s+/g, " ");
    if (!trimmedInput) {
      return;
    }

    setPreviewInput(trimmedInput);
    setIsSuggestPending(true);

    try {
      const result = await fetchSuggestedWords({
        baby_id: TEST_BABY_ID,
        text: trimmedInput,
      });
      setSuggestedWords(result.suggestions);
    } catch {
      setSuggestedWords([]);
    } finally {
      setIsSuggestPending(false);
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
    setIsSuccessModalVisible(false);
  };

  const handleToggleCategory = (categoryId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleConfirmCategory = () => {
    if (!selectedPreviewWord) {
      return;
    }

    const result = addParentsManagedWord({
      text: selectedPreviewWord.text,
      categoryIds: selectedCategoryIds,
      customCategoryLabel: customCategory,
      iconKey: selectedPreviewWord.iconKey ?? PARENTS_WORD_ICON_KEY.PENCIL,
      partOfSpeech: selectedPreviewWord.partOfSpeech ?? null,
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

    handleCloseCategoryModal();
    setIsSuccessModalVisible(true);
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
            onPress={handleGeneratePreview}
            variant="login"
          />
        </View>

        <WordSection
          label="추가할 단어를 골라주세요"
          onWordPress={handleWordChipPress}
          words={pickableWordItems}
        />

        <WordSection
          label="추가 추천 단어"
          onWordPress={handleWordChipPress}
          words={recommendedWordItems}
          hint={
            isSuggestPending
              ? "관련 단어를 불러오는 중이에요."
              : previewInput
                ? "추천할 관련 단어가 없어요."
                : "단어나 문장을 입력하면 관련 단어를 추천해드려요."
          }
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
