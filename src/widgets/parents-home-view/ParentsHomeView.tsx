import {
  BananaIcon,
  CarrotIcon,
  CryingIcon,
  DadIcon,
  DeleteIcon,
  DovesIcon,
  FamilyIcon,
  GroceryIcon,
  HappinessIcon,
  HomeIcon,
  LoveIcon,
  MomIcon,
  PencilIcon,
  PlusIcon,
  SisterIcon,
  SonIcon,
  SportsIcon,
  StarFillIcon,
  StarIcon,
  StrawberryIcon,
} from "@/shared/assets/icons";
import { Button, SelectionModal } from "@/shared/ui";
import { router } from "expo-router";
import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

type ParentWordChipProps = {
  icon: ReactNode;
  isPinned?: boolean;
  label: string;
};

type ParentSectionActionButtonProps = {
  accessibilityLabel: string;
  icon: ReactNode;
  onPress?: () => void;
};

type ParentWordSection = {
  icon: ReactNode;
  key: string;
  title: string;
  words: {
    icon: ReactNode;
    isPinned?: boolean;
    key: string;
    label: string;
  }[];
};

type CategoryOption = {
  id: string;
  label: string;
};

const PARENT_HOME_SECTIONS: ParentWordSection[] = [
  {
    icon: <GroceryIcon height={26} width={26} />,
    key: "food",
    title: "음식",
    words: [
      {
        icon: <CarrotIcon height={20} width={20} />,
        isPinned: true,
        key: "carrot",
        label: "당근",
      },
      {
        icon: <BananaIcon height={20} width={20} />,
        key: "banana",
        label: "바나나",
      },
      {
        icon: <StrawberryIcon height={20} width={20} />,
        key: "strawberry",
        label: "딸기",
      },
    ],
  },
  {
    icon: <FamilyIcon height={26} width={26} />,
    key: "family",
    title: "가족",
    words: [
      {
        icon: <MomIcon height={20} width={20} />,
        isPinned: true,
        key: "mom",
        label: "엄마",
      },
      {
        icon: <DadIcon height={20} width={20} />,
        key: "dad",
        label: "아빠",
      },
      {
        icon: <SonIcon height={20} width={20} />,
        key: "brother",
        label: "오빠",
      },
      {
        icon: <SisterIcon height={20} width={20} />,
        key: "sister",
        label: "누나",
      },
    ],
  },
  {
    icon: <DovesIcon height={26} width={26} />,
    key: "emotion",
    title: "감정",
    words: [
      {
        icon: <CryingIcon height={20} width={20} />,
        isPinned: true,
        key: "sadness",
        label: "슬픔",
      },
      {
        icon: <HappinessIcon height={20} width={20} />,
        key: "happiness",
        label: "행복",
      },
      {
        icon: <LoveIcon height={20} width={20} />,
        key: "love",
        label: "사랑",
      },
    ],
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

function ParentSectionActionButton({
  accessibilityLabel,
  icon,
  onPress,
}: ParentSectionActionButtonProps) {
  return (
    <Pressable
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      className="h-6 w-6 items-center justify-center"
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.78 : 1,
      })}
    >
      {icon}
    </Pressable>
  );
}

function ParentWordChip({
  icon,
  isPinned = false,
  label,
}: ParentWordChipProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className="min-h-[54px] flex-row items-center rounded-[20px] border border-black_4 bg-black_1 px-[14px] py-[12px]"
      style={({ pressed }) => ({
        opacity: pressed ? 0.84 : 1,
        width: "47.5%",
      })}
    >
      <View className="mr-[8px] h-[22px] w-[22px] items-center justify-center">
        {isPinned ? (
          <StarFillIcon color="#06D66A" height={22} width={22} />
        ) : (
          <StarIcon color="#06D66A" height={22} width={22} />
        )}
      </View>
      <View className="mr-[6px] h-5 w-5 items-center justify-center">
        {icon}
      </View>
      <Text className="typo-kid_16_b text-black_10">{label}</Text>
    </Pressable>
  );
}

export function ParentsHomeView() {
  const [customCategory, setCustomCategory] = useState("");
  const [categoryOptions, setCategoryOptions] = useState(
    INITIAL_CATEGORY_OPTIONS,
  );
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);

  const handleOpenAddWordPage = () => {
    router.push("/parents/home/add-word");
  };

  const handleOpenCategoryModal = (categoryId: string) => {
    setSelectedCategoryIds([categoryId]);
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
    let nextSelectedCategoryIds = selectedCategoryIds;

    if (trimmedCategory) {
      const normalizedLabel = trimmedCategory.toLowerCase();
      const existingOption = categoryOptions.find(
        (option) => option.label.toLowerCase() === normalizedLabel,
      );

      if (existingOption) {
        nextSelectedCategoryIds = selectedCategoryIds.includes(
          existingOption.id,
        )
          ? selectedCategoryIds
          : [...selectedCategoryIds, existingOption.id];
      } else {
        const nextCategoryId = `custom-${normalizedLabel.replace(/\s+/g, "-")}`;

        setCategoryOptions((prev) => [
          ...prev,
          {
            id: nextCategoryId,
            label: trimmedCategory,
          },
        ]);
        nextSelectedCategoryIds = [...selectedCategoryIds, nextCategoryId];
      }
    }

    handleCloseCategoryModal();

    if (nextSelectedCategoryIds.length > 0) {
      router.push({
        pathname: "/parents/home/add-word",
        params: { categoryIds: nextSelectedCategoryIds.join(",") },
      });
      return;
    }

    router.push("/parents/home/add-word");
  };

  return (
    <ParentsScreenScaffold activeTab="home">
      <View className="gap-5">
        <Button
          fullWidth
          label="단어 추가하기"
          onPress={handleOpenAddWordPage}
          variant="login"
        />

        {PARENT_HOME_SECTIONS.map(({ icon, key, title, words }) => (
          <View
            className="rounded-[30px] border border-black_4 bg-black_1 px-5 py-5"
            key={key}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="mr-3 h-[26px] w-[26px] items-center justify-center">
                  {icon}
                </View>
                <Text className="typo-kid_20_b text-black_10">{title}</Text>
                <Text className="ml-2 typo-caption_14_md text-black_6">
                  편집
                </Text>
              </View>

              <View className="flex-row items-center gap-4">
                <ParentSectionActionButton
                  accessibilityLabel={`${title} 추가`}
                  icon={<PlusIcon color="#A3A3A3" height={20} width={20} />}
                  onPress={() => {
                    handleOpenCategoryModal(key);
                  }}
                />
                <ParentSectionActionButton
                  accessibilityLabel={`${title} 수정`}
                  icon={<PencilIcon color="#A3A3A3" height={18} width={18} />}
                />
                <ParentSectionActionButton
                  accessibilityLabel={`${title} 삭제`}
                  icon={<DeleteIcon color="#A3A3A3" height={18} width={18} />}
                />
              </View>
            </View>

            <View className="mt-5 flex-row flex-wrap gap-3">
              {words.map((word) => (
                <ParentWordChip
                  icon={word.icon}
                  isPinned={word.isPinned}
                  key={word.key}
                  label={word.label}
                />
              ))}
            </View>
          </View>
        ))}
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
