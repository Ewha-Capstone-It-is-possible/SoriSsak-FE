import {
  buildWordCardSections,
  type ReadableWordCardCategory,
  useWordCardsQuery,
} from "@/features/word-card";
import {
  ensureParentsWordCategory,
  INITIAL_PARENTS_WORD_CATEGORIES,
} from "@/features/word-card/model/parentsWordStore";
import {
  renderParentsCategoryIcon,
  renderParentsWordVisual,
} from "@/features/word-card/model/parentsWordVisuals";
import {
  DeleteIcon,
  PencilIcon,
  PlusIcon,
  StarFillIcon,
  StarIcon,
} from "@/shared/assets/icons";
import { Button, LoadingDots, SelectionModal } from "@/shared/ui";
import { router } from "expo-router";
import { useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { ProfileRoleHeader } from "../profile-role-header/ProfileRoleHeader";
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

type ParentsHomeStateCardProps = {
  title: string;
  description: string;
  actionLabel?: string;
  isLoading?: boolean;
  onActionPress?: () => void;
};

const PARENTS_HOME_KNOWN_CATEGORY_IDS = new Set(
  INITIAL_PARENTS_WORD_CATEGORIES.map(({ id }) => id),
);

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

function createResolvedCategoryIds(categoryIds: string[]) {
  return Array.from(new Set(categoryIds));
}

function resolveParentsAddWordCategoryIds({
  categories,
  selectedCategoryIds,
}: {
  categories: ReadableWordCardCategory[];
  selectedCategoryIds: string[];
}) {
  return selectedCategoryIds.reduce<string[]>(
    (resolvedCategoryIds, selectedCategoryId) => {
      if (PARENTS_HOME_KNOWN_CATEGORY_IDS.has(selectedCategoryId)) {
        return createResolvedCategoryIds([
          ...resolvedCategoryIds,
          selectedCategoryId,
        ]);
      }

      const selectedCategory = categories.find(
        (category) => category.id === selectedCategoryId,
      );

      if (!selectedCategory) {
        return resolvedCategoryIds;
      }

      const ensuredCategory = ensureParentsWordCategory(selectedCategory.label);

      if (!ensuredCategory) {
        return resolvedCategoryIds;
      }

      return createResolvedCategoryIds([
        ...resolvedCategoryIds,
        ensuredCategory.id,
      ]);
    },
    [],
  );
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

function ParentsHomeStateCard({
  title,
  description,
  actionLabel,
  isLoading = false,
  onActionPress,
}: ParentsHomeStateCardProps) {
  return (
    <View className="rounded-[30px] border border-black_4 bg-black_1 px-5 py-6">
      {isLoading ? (
        <View className="items-center">
          <LoadingDots size={56} />
        </View>
      ) : null}
      <Text
        className={joinClasses(
          "typo-kid_20_b text-black_10",
          isLoading && "mt-4 text-center",
        )}
      >
        {title}
      </Text>
      <Text
        className={joinClasses(
          "mt-3 typo-caption_14_rg text-black_7",
          isLoading && "text-center",
        )}
      >
        {description}
      </Text>
      {actionLabel ? (
        <Button
          fullWidth
          label={actionLabel}
          onPress={onActionPress}
          variant="secondary"
          containerClassName="mt-5"
          textClassName="typo-kid_16_b"
        />
      ) : null}
    </View>
  );
}

export function ParentsHomeView() {
  const { data, isError, isPending, refetch } = useWordCardsQuery();
  const [customCategory, setCustomCategory] = useState("");
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);
  const [isCategoryModalVisible, setIsCategoryModalVisible] = useState(false);
  const categories = data?.categories ?? [];
  const sections = data ? buildWordCardSections(data) : [];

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
    let resolvedCategoryIds = resolveParentsAddWordCategoryIds({
      categories,
      selectedCategoryIds,
    });

    if (customCategory.trim()) {
      const ensuredCategory = ensureParentsWordCategory(customCategory);

      if (ensuredCategory) {
        resolvedCategoryIds = createResolvedCategoryIds([
          ...resolvedCategoryIds,
          ensuredCategory.id,
        ]);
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

  const handleRetryLoadWordCards = () => {
    void refetch();
  };

  return (
    <ParentsScreenScaffold
      activeTab="home"
      header={
        <View className="bg-[#FCFCF8] px-[30px] pt-4">
          <ProfileRoleHeader
            activeRole="parents"
            onChildrenPress={() => {
              router.replace("/children/speaking");
            }}
            onParentsPress={() => {
              router.replace("/parents/home");
            }}
          />

          <View className="pb-5 pt-8">
            <Button
              fullWidth
              label="단어 추가하기"
              onPress={handleOpenAddWordPage}
              variant="login"
            />
          </View>
        </View>
      }
      showProfileHeader={false}
    >
      <View className="gap-5">
        {isPending ? (
          <ParentsHomeStateCard
            isLoading
            title="카드 목록을 불러오는 중이에요"
            description="등록된 단어 카드를 정리해서 보여주고 있어요."
          />
        ) : null}

        {isError ? (
          <ParentsHomeStateCard
            title="카드 목록을 불러오지 못했어요"
            description="잠시 후 다시 시도하거나 백엔드 연결 상태를 확인해주세요."
            actionLabel="다시 시도"
            onActionPress={handleRetryLoadWordCards}
          />
        ) : null}

        {!isPending && !isError && sections.length === 0 ? (
          <ParentsHomeStateCard
            title="등록된 카드가 아직 없어요"
            description="아직 조회된 단어 카드가 없어서 빈 상태로 표시되고 있어요."
          />
        ) : null}

        {!isPending && !isError
          ? sections.map(({ key, title, words: sectionWords }) => (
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
                      icon={
                        <PencilIcon color="#A3A3A3" height={18} width={18} />
                      }
                    />
                    <ParentSectionActionButton
                      accessibilityLabel={`${title} 삭제`}
                      icon={
                        <DeleteIcon color="#A3A3A3" height={18} width={18} />
                      }
                    />
                  </View>
                </View>

                <View className="mt-5 flex-row flex-wrap gap-3">
                  {sectionWords.map((word) => (
                    <ParentWordChip
                      icon={renderParentsWordVisual({
                        iconKey: word.iconKey,
                        imageUrl: word.image_url,
                        size: 20,
                      })}
                      isFavorite={word.is_favorite}
                      key={word.key}
                      text={word.text}
                    />
                  ))}
                </View>
              </View>
            ))
          : null}
      </View>

      <SelectionModal
        closeOnBackdropPress={false}
        inputProps={{
          cursorColor: "#04CF5A",
          focusedBorderClassName: "border-success_light",
          placeholder: "새 카테고리 입력",
          selectionColor: "#04CF5A",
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
