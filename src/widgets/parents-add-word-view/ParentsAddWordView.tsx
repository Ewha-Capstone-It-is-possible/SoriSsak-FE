import {
  AppleIcon,
  BananaIcon,
  CarrotIcon,
  DovesIcon,
  FamilyIcon,
  GroceryIcon,
  HomeIcon,
  PencilIcon,
  RobotIcon,
  SportsIcon,
  StrawberryIcon,
  ToothIcon,
  WritingIcon,
} from "@/shared/assets/icons";
import { Button, InputBox, SelectionModal } from "@/shared/ui";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

type WordOption = {
  icon: ReactNode;
  key: string;
  label: string;
};

type CategoryOption = {
  id: string;
  label: string;
};

const PICKABLE_WORDS: WordOption[] = [
  {
    icon: <RobotIcon height={22} width={22} />,
    key: "robot",
    label: "로봇",
  },
  {
    icon: <ToothIcon height={22} width={22} />,
    key: "tooth",
    label: "양치",
  },
  {
    icon: <AppleIcon height={22} width={22} />,
    key: "apple",
    label: "사과",
  },
  {
    icon: <BananaIcon height={22} width={22} />,
    key: "banana",
    label: "바나나",
  },
  {
    icon: <CarrotIcon height={22} width={22} />,
    key: "carrot",
    label: "당근",
  },
  {
    icon: <WritingIcon height={22} width={22} />,
    key: "writing",
    label: "공책",
  },
  {
    icon: <PencilIcon height={22} width={22} />,
    key: "pencil",
    label: "연필",
  },
  {
    icon: <StrawberryIcon height={22} width={22} />,
    key: "strawberry",
    label: "딸기",
  },
];

const RECOMMENDED_WORDS: WordOption[] = [
  {
    icon: <RobotIcon height={22} width={22} />,
    key: "recommended-robot",
    label: "로봇",
  },
  {
    icon: <ToothIcon height={22} width={22} />,
    key: "recommended-tooth",
    label: "양치",
  },
  {
    icon: <AppleIcon height={22} width={22} />,
    key: "recommended-apple",
    label: "사과",
  },
  {
    icon: <BananaIcon height={22} width={22} />,
    key: "recommended-banana",
    label: "바나나",
  },
  {
    icon: <CarrotIcon height={22} width={22} />,
    key: "recommended-carrot",
    label: "당근",
  },
  {
    icon: <WritingIcon height={22} width={22} />,
    key: "recommended-writing",
    label: "공책",
  },
  {
    icon: <PencilIcon height={22} width={22} />,
    key: "recommended-pencil",
    label: "연필",
  },
  {
    icon: <StrawberryIcon height={22} width={22} />,
    key: "recommended-strawberry",
    label: "딸기",
  },
];

const INITIAL_CATEGORY_OPTIONS: CategoryOption[] = [
  { id: "family", label: "가족" },
  { id: "food", label: "음식" },
  { id: "emotion", label: "감정" },
  { id: "activity", label: "활동" },
  { id: "place", label: "장소" },
  { id: "object", label: "물건" },
];

function renderCategoryIcon(categoryId: string) {
  switch (categoryId) {
    case "family":
      return <FamilyIcon height={28} width={28} />;
    case "food":
      return <GroceryIcon height={28} width={28} />;
    case "emotion":
      return <DovesIcon height={28} width={28} />;
    case "activity":
      return <SportsIcon height={28} width={28} />;
    case "place":
      return <HomeIcon height={28} width={28} />;
    default:
      return <PencilIcon height={28} width={28} />;
  }
}

function WordChip({
  icon,
  label,
  onPress,
}: Pick<WordOption, "icon" | "label"> & { onPress: () => void }) {
  return (
    <Pressable
      accessibilityLabel={label}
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
      <Text className="typo-kid_16_b text-black_10">{label}</Text>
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
  words: WordOption[];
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
              label={word.label}
              onPress={() => {
                onWordPress(word.label);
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
  const resolvedCategoryIds = Array.isArray(categoryIds)
    ? categoryIds[0]
    : categoryIds;

  const [wordInput, setWordInput] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [categoryOptions, setCategoryOptions] = useState(
    INITIAL_CATEGORY_OPTIONS,
  );
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);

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

  const handleCloseCategoryModal = () => {
    setCustomCategory("");
    setSelectedCategoryIds([]);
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
    const trimmedCategory = customCategory.trim();

    if (trimmedCategory) {
      const normalizedLabel = trimmedCategory.toLowerCase();
      const existingOption = categoryOptions.find(
        (option) => option.label.toLowerCase() === normalizedLabel,
      );

      if (existingOption) {
        setSelectedCategoryIds((prev) =>
          prev.includes(existingOption.id)
            ? prev
            : [...prev, existingOption.id],
        );
      } else {
        const nextCategoryId = `custom-${normalizedLabel.replace(/\s+/g, "-")}`;

        setCategoryOptions((prev) => [
          ...prev,
          {
            id: nextCategoryId,
            label: trimmedCategory,
          },
        ]);
        setSelectedCategoryIds((prev) => [...prev, nextCategoryId]);
      }
    }

    setWordInput("");
    handleCloseCategoryModal();
  };

  return (
    <ParentsScreenScaffold activeTab="home">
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
            placeholderTextColor="#D9D9D9"
            value={wordInput}
          />

          <Button
            fullWidth
            containerClassName="mt-[10px] w-full"
            label="입력하기"
            onPress={handleOpenCategoryModal}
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
        options={categoryOptions.map((option) => ({
          id: option.id,
          label: option.label,
          leading: renderCategoryIcon(option.id),
          selected: selectedCategoryIds.includes(option.id),
        }))}
        primaryActionLabel="확인"
        title={"어느 카테고리에\n추가하시겠습니까?"}
        visible={isCategoryModalVisible}
      />
    </ParentsScreenScaffold>
  );
}
