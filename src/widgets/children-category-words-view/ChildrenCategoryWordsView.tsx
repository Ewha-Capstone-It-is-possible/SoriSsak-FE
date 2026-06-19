import { StarFillIcon, StarIcon } from "@/shared/assets/icons";
import {
  applyWordCardFavoriteState,
  type ReadableWordCard,
  useWordCardFavoriteStore,
  useWordCardsQuery,
  toggleWordCardFavorite,
  useChildrenWordCardActions,
} from "@/features/word-card";
import { useChildrenSelectedWordsStore } from "@/features/word-card/model/childrenSelectedWordsStore";
import { resolveChildrenCategoryCardClassName } from "@/features/word-card/model/childrenCategoryVisuals";
import {
  type ParentsWordIconKey,
  renderParentsCategoryIcon,
  renderParentsWordVisual,
} from "@/features/word-card/model/parentsWordVisuals";
import { Button, Header, LoadingDots } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ChildrenCategoryWordsViewProps = {
  categoryId?: string;
};

type ChildrenStateCardProps = {
  title: string;
  description: string;
  actionLabel?: string;
  isLoading?: boolean;
  onActionPress?: () => void;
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
  imageUrl,
  isFavorite = false,
  isSelected = false,
  onPress,
  onPressFavorite,
  text,
}: {
  categoryId: string;
  iconKey: ParentsWordIconKey;
  imageUrl?: string | null;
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
          {renderParentsWordVisual({
            iconKey,
            imageUrl,
            size: 40,
          })}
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

function ChildrenStateCard({
  title,
  description,
  actionLabel,
  isLoading = false,
  onActionPress,
}: ChildrenStateCardProps) {
  return (
    <View className="rounded-[22px] border border-black_4 bg-black_1 px-5 py-5">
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

export function ChildrenCategoryWordsView({
  categoryId,
}: ChildrenCategoryWordsViewProps) {
  const { data, isError, isPending, refetch } = useWordCardsQuery();
  const { favoriteByKey } = useWordCardFavoriteStore();
  const { selectedWordKeys } = useChildrenSelectedWordsStore();
  const categories = data?.categories ?? [];
  const words = applyWordCardFavoriteState({
    favoriteByKey,
    words: data?.words ?? [],
  });
  const category = categories.find((item) => item.id === categoryId);
  const pageLabel = category?.label ?? "카테고리";
  const resolvedCategoryId = category?.id ?? "object";
  const hasValidCategory = Boolean(category);
  const {
    handleSelectWord,
    hasRecommendationError,
    isRecommendationPending,
    recommendedWords,
    retryRecommendations,
    selectedWords,
  } = useChildrenWordCardActions({
    context: {
      categoryId: resolvedCategoryId,
      categoryLabel: category?.label,
      screen: "children-category-words",
    },
    selectedWordKeys,
    words,
  });
  const categoryWords = words.filter((word) => word.categoryId === categoryId);
  const categoryWordRows = chunkItems(categoryWords, 3);
  const recommendedWordRows = chunkItems(recommendedWords, 3);

  const handlePressBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/children/speaking");
  };

  const handleToggleFavorite = (word: ReadableWordCard) => {
    toggleWordCardFavorite(word);
  };

  const handleRetryLoadWordCards = () => {
    void refetch();
  };

  const handleGoToChildrenSpeaking = () => {
    router.replace("/children/speaking");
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
            {isPending ? (
              <ChildrenStateCard
                isLoading
                title="카테고리 단어를 불러오는 중이에요"
                description="말하기에 사용할 단어 카드와 추천 단어를 준비하고 있어요."
              />
            ) : null}

            {isError ? (
              <ChildrenStateCard
                title="카테고리 단어를 불러오지 못했어요"
                description="잠시 후 다시 시도하거나 백엔드 연결 상태를 확인해주세요."
                actionLabel="다시 시도"
                onActionPress={handleRetryLoadWordCards}
              />
            ) : null}

            {!isPending && !isError && !hasValidCategory ? (
              <ChildrenStateCard
                title="카테고리를 찾지 못했어요"
                description="선택한 카테고리 정보가 없어서 말하기 홈으로 이동할 수 있어요."
                actionLabel="말하기 홈으로"
                onActionPress={handleGoToChildrenSpeaking}
              />
            ) : null}

            {!isPending && !isError && hasValidCategory ? (
              <>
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
                            imageUrl={word.image_url}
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

                <View className="mt-8">
                  <Text className="typo-kid_20_b text-black_10">추천 단어</Text>
                  {isRecommendationPending ? (
                    <View className="mt-5">
                      <ChildrenStateCard
                        isLoading
                        title="추천 단어를 불러오는 중이에요"
                        description="현재 카테고리와 관련된 추천 단어를 준비하고 있어요."
                      />
                    </View>
                  ) : null}
                  {!isRecommendationPending && hasRecommendationError ? (
                    <ChildrenStateCard
                      title="추천 단어를 불러오지 못했어요"
                      description="잠시 후 다시 시도해주세요."
                      actionLabel="다시 시도"
                      onActionPress={retryRecommendations}
                    />
                  ) : null}
                  {!isRecommendationPending &&
                  !hasRecommendationError &&
                  recommendedWordRows.length > 0 ? (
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
                              imageUrl={word.image_url}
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
                  ) : null}
                  {!isRecommendationPending &&
                  !hasRecommendationError &&
                  recommendedWordRows.length === 0 ? (
                    <View className="mt-5 rounded-[22px] border border-black_4 bg-black_1 px-5 py-5">
                      <Text className="text-center typo-caption_14_md text-black_7">
                        {selectedWords.length > 0
                          ? "추천할 단어가 아직 없어요."
                          : "단어를 고르면 여기에 추천 단어가 보여요."}
                      </Text>
                    </View>
                  ) : null}
                </View>
              </>
            ) : null}
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
