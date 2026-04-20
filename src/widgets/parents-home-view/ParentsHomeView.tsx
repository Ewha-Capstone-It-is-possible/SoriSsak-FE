import {
  buildParentsWordSections,
  ensureParentsWordCategory,
  useParentsWordStore,
} from "@/features/word-card/model/parentsWordStore";
import {
  renderParentsCategoryIcon,
  renderParentsWordIcon,
} from "@/features/word-card/model/parentsWordVisuals";
import {
  DeleteIcon,
  PencilIcon,
  PlusIcon,
  StarFillIcon,
  StarIcon,
} from "@/shared/assets/icons";
import { Button, SelectionModal } from "@/shared/ui";
import { router } from "expo-router";
import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

type ParentWordChipProps = {
  icon: ReactNode;
  isFavorite?: boolean;
  text: string;
};

type ParentSectionActionButtonProps = {
  accessibilityLabel: string;
  icon: ReactNode;
  onPress?: () => void;
};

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
  isFavorite = false,
  text,
}: ParentWordChipProps) {
  return (
    <Pressable
      accessibilityLabel={text}
      accessibilityRole="button"
      className="min-h-[54px] flex-row items-center rounded-[20px] border border-black_4 bg-black_1 px-[14px] py-[12px]"
      style={({ pressed }) => ({
        opacity: pressed ? 0.84 : 1,
        width: "47.5%",
      })}
    >
      <View className="mr-[8px] h-[22px] w-[22px] items-center justify-center">
        {isFavorite ? (
          <StarFillIcon color="#06D66A" height={22} width={22} />
        ) : (
          <StarIcon color="#06D66A" height={22} width={22} />
        )}
      </View>
      <View className="mr-[6px] h-5 w-5 items-center justify-center">
        {icon}
      </View>
      <Text className="typo-kid_16_b text-black_10">{text}</Text>
    </Pressable>
  );
}

export function ParentsHomeView() {
  const { categories, words } = useParentsWordStore();
  const sections = buildParentsWordSections({ categories, words });
  const [customCategory, setCustomCategory] = useState("");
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
    let resolvedCategoryIds = [...selectedCategoryIds];

    if (customCategory.trim()) {
      const ensuredCategory = ensureParentsWordCategory(customCategory);

      if (ensuredCategory) {
        resolvedCategoryIds = Array.from(
          new Set([...resolvedCategoryIds, ensuredCategory.id]),
        );
      }
    }

    if (resolvedCategoryIds.length === 0) {
      return;
    }

    handleCloseCategoryModal();
    router.push({
      pathname: "/parents/home/add-word",
      params: { categoryIds: resolvedCategoryIds.join(",") },
    });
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

        {sections.map(({ key, title, words: sectionWords }) => (
          <View
            className="rounded-[30px] border border-black_4 bg-black_1 px-5 py-5"
            key={key}
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="mr-3 h-[26px] w-[26px] items-center justify-center">
                  {renderParentsCategoryIcon(key, 26)}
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
              {sectionWords.map((word) => (
                <ParentWordChip
                  icon={renderParentsWordIcon(word.iconKey, 20)}
                  isFavorite={word.is_favorite}
                  key={word.key}
                  text={word.text}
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
