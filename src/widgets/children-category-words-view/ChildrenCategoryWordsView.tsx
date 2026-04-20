import { StarFillIcon, StarIcon } from "@/shared/assets/icons";
import {
  addChildrenSelectedWord,
  useChildrenSelectedWordsStore,
} from "@/features/word-card/model/childrenSelectedWordsStore";
import { buildChildrenWordRecommendations } from "@/features/word-card/model/childrenWordRecommendations";
import {
  type ParentsManagedWord,
  toggleParentsManagedWordFavorite,
  useParentsWordStore,
} from "@/features/word-card/model/parentsWordStore";
import { resolveChildrenCategoryCardClassName } from "@/features/word-card/model/childrenCategoryVisuals";
import {
  type ParentsWordIconKey,
  renderParentsCategoryIcon,
  renderParentsWordIcon,
} from "@/features/word-card/model/parentsWordVisuals";
import { Header } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ChildrenCategoryWordsViewProps = {
  categoryId?: string;
};

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

function chunkItems<T>(items: T[], size: number) {
  const chunks: T[][] = [];

  for (let index = 0; index < items.length; index += size) {
    chunks.push(items.slice(index, index + size));
  }

  return chunks;
}

function CategoryHeroCard({
  categoryId,
  label,
}: {
  categoryId: string;
  label: string;
}) {
  return (
    <View
      className={joinClasses(
        "items-center rounded-[24px] border px-5 py-6",
        resolveChildrenCategoryCardClassName(categoryId),
      )}
    >
      <View className="items-center justify-center">
        {renderParentsCategoryIcon(categoryId, 44)}
      </View>
      <Text className="mt-3 typo-kid_20_b text-black_10">{label}</Text>
    </View>
  );
}

function ChildrenWordCard({
  categoryId,
  iconKey,
  isFavorite = false,
  isSelected = false,
  onPress,
  onPressFavorite,
  text,
}: {
  categoryId: string;
  iconKey: ParentsWordIconKey;
  isFavorite?: boolean;
  isSelected?: boolean;
  onPress?: () => void;
  onPressFavorite?: () => void;
  text: string;
}) {
  return (
    <View
      className={joinClasses(
        "h-[126px] flex-1 overflow-hidden rounded-[22px] border",
        resolveChildrenCategoryCardClassName(categoryId),
        isSelected && "border-2 border-yellow_3",
      )}
    >
      <View className="items-end px-3 pt-3">
        <Pressable
          accessibilityLabel={`${text} 즐겨찾기 ${isFavorite ? "해제" : "추가"}`}
          accessibilityRole="button"
          className="h-7 w-7 items-center justify-center"
          hitSlop={6}
          onPress={onPressFavorite}
          style={({ pressed }) => ({
            opacity: pressed ? 0.76 : 1,
          })}
        >
          {isFavorite ? (
            <StarFillIcon height={18} width={18} />
          ) : (
            <StarIcon height={18} width={18} />
          )}
        </Pressable>
      </View>

      <Pressable
        accessibilityLabel={text}
        accessibilityRole="button"
        className="flex-1 items-center justify-center px-3 pb-5"
        onPress={onPress}
        style={({ pressed }) => ({
          opacity: pressed ? 0.84 : 1,
        })}
      >
        <View className="items-center justify-center">
          {renderParentsWordIcon(iconKey, 40)}
        </View>
        <Text
          className="mt-[10px] text-center typo-kid_16_b text-black_10"
          numberOfLines={2}
        >
          {text}
        </Text>
      </Pressable>
    </View>
  );
}

export function ChildrenCategoryWordsView({
  categoryId,
}: ChildrenCategoryWordsViewProps) {
  const { categories, words } = useParentsWordStore();
  const { selectedWordKeys } = useChildrenSelectedWordsStore();
  const category = categories.find((item) => item.id === categoryId);
  const categoryWords = words.filter((word) => word.categoryId === categoryId);
  const categoryWordRows = chunkItems(categoryWords, 3);
  const recommendedWords = buildChildrenWordRecommendations({
    selectedWordKeys,
    words,
  });
  const recommendedWordRows = chunkItems(recommendedWords, 3);
  const pageLabel = category?.label ?? "카테고리";
  const resolvedCategoryId = category?.id ?? "object";

  const handlePressBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/children/speaking");
  };

  const handleToggleFavorite = (word: ParentsManagedWord) => {
    toggleParentsManagedWordFavorite(word.key);
  };

  const handleSelectWord = (word: ParentsManagedWord) => {
    addChildrenSelectedWord(word.key);
  };

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-yellow_1">
        <Header
          containerClassName="bg-yellow_1 px-4 py-2"
          label={pageLabel}
          onPressLeftArrow={handlePressBack}
          showLeftArrow
        />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-4 pt-3">
            <CategoryHeroCard
              categoryId={resolvedCategoryId}
              label={pageLabel}
            />

            {categoryWords.length > 0 ? (
              <View className="mt-5 gap-3">
                {categoryWordRows.map((row, rowIndex) => (
                  <View
                    className="flex-row gap-3"
                    key={`category-word-row-${rowIndex + 1}`}
                  >
                    {row.map((word) => (
                      <ChildrenWordCard
                        categoryId={resolvedCategoryId}
                        iconKey={word.iconKey}
                        isFavorite={word.is_favorite}
                        isSelected={selectedWordKeys.includes(word.key)}
                        key={word.key}
                        onPress={() => handleSelectWord(word)}
                        onPressFavorite={() => handleToggleFavorite(word)}
                        text={word.text}
                      />
                    ))}
                    {row.length < 3
                      ? Array.from({ length: 3 - row.length }).map(
                          (_, index) => (
                            <View
                              className="flex-1"
                              key={`category-word-empty-${rowIndex + 1}-${index + 1}`}
                            />
                          ),
                        )
                      : null}
                  </View>
                ))}
              </View>
            ) : (
              <View className="mt-5 rounded-[22px] border border-black_4 bg-black_1 px-5 py-5">
                <Text className="text-center typo-caption_14_md text-black_7">
                  저장된 단어가 없어요.
                </Text>
              </View>
            )}

            {recommendedWordRows.length > 0 ? (
              <View className="mt-8">
                <Text className="typo-kid_20_b text-black_10">추천 단어</Text>
                <View className="mt-5 gap-3">
                  {recommendedWordRows.map((row, rowIndex) => (
                    <View
                      className="flex-row gap-3"
                      key={`recommended-word-row-${rowIndex + 1}`}
                    >
                      {row.map((word) => (
                        <ChildrenWordCard
                          categoryId={word.categoryId}
                          iconKey={word.iconKey}
                          isFavorite={word.is_favorite}
                          isSelected={selectedWordKeys.includes(word.key)}
                          key={word.key}
                          onPress={() => handleSelectWord(word)}
                          onPressFavorite={() => handleToggleFavorite(word)}
                          text={word.text}
                        />
                      ))}
                      {row.length < 3
                        ? Array.from({ length: 3 - row.length }).map(
                            (_, index) => (
                              <View
                                className="flex-1"
                                key={`recommended-word-empty-${rowIndex + 1}-${index + 1}`}
                              />
                            ),
                          )
                        : null}
                    </View>
                  ))}
                </View>
              </View>
            ) : null}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
