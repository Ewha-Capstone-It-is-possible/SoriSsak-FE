import { useOnboardingStore } from "@/features/onboarding";
import { StarFillIcon, StarIcon, TalkIcon } from "@/shared/assets/icons";
import {
  type GeneratedExpression,
  useExpressionGenerate,
} from "@/features/expression-creation";
import {
  ApiRequestError,
  checkIsApiTimeoutError,
} from "@/shared/apis";
import { TEST_BABY_ID } from "@/shared/configs";
import {
  applyWordCardFavoriteState,
  type ReadableWordCard,
  toggleWordCardFavorite,
  useChildrenWordCardActions,
  useWordCardFavoriteStore,
  useWordCardsQuery,
} from "@/features/word-card";
import { resolveChildrenCategoryCardClassName } from "@/features/word-card/model/childrenCategoryVisuals";
import {
  clearChildrenSelectedWords,
  useChildrenSelectedWordsStore,
} from "@/features/word-card/model/childrenSelectedWordsStore";
import {
  renderParentsCategoryIcon,
  renderParentsWordVisual,
} from "@/features/word-card/model/parentsWordVisuals";
import {
  BaseModal,
  BottomNavBar,
  Button,
  InputModal,
  LoadingDots,
  MessageModal,
} from "@/shared/ui";
import {
  setAudioModeAsync,
  useAudioPlayer,
  useAudioPlayerStatus,
} from "expo-audio";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProfileRoleHeader } from "../profile-role-header/ProfileRoleHeader";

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

type KeywordChipProps = {
  icon: ReactNode;
  text: string;
  onPress?: () => void;
};

function KeywordChip({ icon, text, onPress }: KeywordChipProps) {
  return (
    <Pressable
      accessibilityLabel={text}
      accessibilityRole="button"
      className="self-start flex-row items-center rounded-[18px] border border-black_4 bg-black_1 px-4 py-[11px]"
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <View className="mr-[6px] h-5 w-5 items-center justify-center">
        {icon}
      </View>
      <Text className="typo-tx_14_bd text-black_10">{text}</Text>
    </Pressable>
  );
}

type KeywordCardProps = {
  icon: ReactNode;
  isFavorite?: boolean;
  text: string;
  onPress?: () => void;
  onPressFavorite?: () => void;
  variant?: "favorite" | "recommended";
};

function KeywordCard({
  icon,
  isFavorite = false,
  text,
  onPress,
  onPressFavorite,
  variant = "recommended",
}: KeywordCardProps) {
  const cardClassName =
    variant === "favorite"
      ? "bg-[#FFF9C2] border-[#FFEA77]"
      : "bg-black_1 border-black_4";

  return (
    <View
      className={joinClasses(
        "h-[126px] flex-1 overflow-hidden rounded-[22px] border",
        cardClassName,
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
        <View className="items-center justify-center">{icon}</View>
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

type CategoryCardProps = {
  cardClassName: string;
  icon: ReactNode;
  label: string;
  onPress?: () => void;
};

type ChildrenStateCardProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

function CategoryCard({
  cardClassName,
  icon,
  label,
  onPress,
}: CategoryCardProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className={joinClasses(
        "h-[126px] flex-1 items-center justify-center overflow-hidden rounded-[22px] border px-3",
        cardClassName,
      )}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.84 : 1,
      })}
    >
      <View className="items-center justify-center">{icon}</View>
      <Text className="mt-[10px] typo-kid_16_b text-black_10">{label}</Text>
    </Pressable>
  );
}

function ChildrenStateCard({
  title,
  description,
  actionLabel,
  onActionPress,
}: ChildrenStateCardProps) {
  return (
    <View className="rounded-[22px] border border-black_4 bg-black_1 px-5 py-5">
      <Text className="typo-kid_20_b text-black_10">{title}</Text>
      <Text className="mt-3 typo-caption_14_rg text-black_7">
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

type GeneratedExpressionCardProps = {
  generatedExpression: GeneratedExpression;
  onRequestClose: () => void;
};

type ExpressionGenerateLoadingModalProps = {
  visible: boolean;
};

function ExpressionGenerateLoadingModal({
  visible,
}: ExpressionGenerateLoadingModalProps) {
  return (
    <BaseModal
      contentContainerClassName="items-center px-6 py-7"
      maxWidth={220}
      onRequestClose={() => {
        return;
      }}
      visible={visible}
    >
      <LoadingDots size={64} />
      <Text className="mt-4 text-center typo-kid_16_b text-black_10">
        생성 중
      </Text>
      <Text className="mt-2 text-center typo-caption_14_md text-black_7">
        {"문장, 이미지, 음성을\n만들고 있어요."}
      </Text>
    </BaseModal>
  );
}

function GeneratedExpressionModal({
  generatedExpression,
  onRequestClose,
}: GeneratedExpressionCardProps) {
  const imageUrl = generatedExpression.image.image_url;
  const audioUrl = generatedExpression.audio.audio_url;
  const hasPlayedAudioRef = useRef(false);
  const player = useAudioPlayer(audioUrl, {
    downloadFirst: true,
    updateInterval: 500,
  });
  const playerStatus = useAudioPlayerStatus(player);
  const isAudioReady = Boolean(audioUrl) && playerStatus.isLoaded;
  const audioButtonLabel = !audioUrl
    ? "음성 URL 없음"
    : !playerStatus.isLoaded
      ? "음성 준비 중"
      : playerStatus.playing
        ? "재생 중"
        : "다시 말하기";

  useEffect(() => {
    if (!isAudioReady || hasPlayedAudioRef.current) {
      return;
    }

    try {
      player.seekTo(0);
      player.play();
      hasPlayedAudioRef.current = true;
    } catch {
      return;
    }
  }, [isAudioReady, player]);

  const handleReplayAudio = () => {
    if (!audioUrl) {
      Alert.alert("음성 URL이 없어요.", "백엔드에서 음성 URL을 아직 내려주지 않았어요.");
      return;
    }

    try {
      player.seekTo(0);
      player.play();
    } catch {
      Alert.alert("음성을 재생할 수 없어요.", "잠시 후 다시 시도해주세요.");
    }
  };

  return (
    <BaseModal
      closeOnBackdropPress
      contentContainerClassName="px-5 py-5"
      maxWidth={360}
      onRequestClose={onRequestClose}
      visible
    >
      <View className="items-center">
        <Text className="text-center typo-kid_20_b text-black_10">
          {generatedExpression.sentence}
        </Text>
      </View>

      {imageUrl ? (
        <View className="mt-5 overflow-hidden rounded-[18px] border border-black_4 bg-black_1">
          <Image
            source={{ uri: imageUrl }}
            style={{ aspectRatio: 1, width: "100%" }}
          />
        </View>
      ) : (
        <Text className="mt-5 text-center typo-caption_14_rg text-black_7">
          생성된 이미지 URL이 아직 없어요.
        </Text>
      )}

      <View className="mt-5 gap-3">
        <Button
          fullWidth
          label={audioButtonLabel}
          onPress={handleReplayAudio}
          variant="secondary"
          disabled={!isAudioReady}
          textClassName="typo-kid_16_b"
        />
        <Button
          fullWidth
          label="닫기"
          onPress={onRequestClose}
          textClassName="typo-kid_16_b"
        />
      </View>
    </BaseModal>
  );
}

export function ChildrenSpeakingView() {
  const { data, isError, isPending, refetch } = useWordCardsQuery();
  const {
    childName,
    favoriteColor,
    parentModeCode: onboardingParentModeCode,
  } = useOnboardingStore();
  const { favoriteByKey } = useWordCardFavoriteStore();
  const { selectedWordKeys } = useChildrenSelectedWordsStore();
  const categories = data?.categories ?? [];
  const words = applyWordCardFavoriteState({
    favoriteByKey,
    words: data?.words ?? [],
  });
  const categoryRows = chunkItems(categories, 3);
  const [parentPassword, setParentPassword] = useState("");
  const [isParentModeModalVisible, setIsParentModeModalVisible] =
    useState(false);
  const [isGeneratedResultModalVisible, setIsGeneratedResultModalVisible] =
    useState(false);
  const [isGenerateTimeoutModalVisible, setIsGenerateTimeoutModalVisible] =
    useState(false);
  const [generatedExpression, setGeneratedExpression] =
    useState<GeneratedExpression | null>(null);
  const expressionRequestIdRef = useRef(0);
  const favoriteWords = words.filter((word) => word.is_favorite);
  const {
    generateExpression,
    hasGenerateExpressionError,
    isGenerateExpressionPending,
  } = useExpressionGenerate();
  const {
    handleRemoveSelectedWord,
    handleSelectWord,
    hasRecommendationError,
    isRecommendationPending,
    recommendedWords,
    retryRecommendations,
    selectedWords,
  } = useChildrenWordCardActions({
    context: {
      screen: "children-speaking-home",
    },
    selectedWordKeys,
    words,
  });
  const favoriteWordRows = chunkItems(favoriteWords, 3);
  const recommendedWordRows = chunkItems(recommendedWords, 3);
  const hasWordCards = words.length > 0;
  const isSpeakDisabled =
    selectedWords.length === 0 || isGenerateExpressionPending;

  const handleOpenParentModeModal = () => {
    setIsParentModeModalVisible(true);
  };

  const handleCloseParentModeModal = () => {
    setParentPassword("");
    setIsParentModeModalVisible(false);
  };

  const handleCloseGeneratedResultModal = () => {
    setIsGeneratedResultModalVisible(false);
  };

  const handleCloseGenerateTimeoutModal = () => {
    setIsGenerateTimeoutModalVisible(false);
  };

  const handleConfirmParentMode = () => {
    const resolvedParentModeCode = onboardingParentModeCode.trim() || "0518";

    if (parentPassword.trim() !== resolvedParentModeCode) {
      Alert.alert("비밀번호가 올바르지 않아요.");
      return;
    }

    handleCloseParentModeModal();
    router.replace("/parents/home");
  };

  const handleToggleFavorite = (word: ReadableWordCard) => {
    toggleWordCardFavorite(word);
  };

  const handleRetryLoadWordCards = () => {
    void refetch();
  };

  const handleSpeakSelectedWords = async () => {
    if (selectedWords.length === 0) {
      return;
    }

    setIsGenerateTimeoutModalVisible(false);
    expressionRequestIdRef.current += 1;
    const requestId = expressionRequestIdRef.current;

    try {
      const generatedExpressionResult = await generateExpression({
        baby_id: TEST_BABY_ID,
        favorite_color: favoriteColor || undefined,
        save: true,
        words: selectedWords.map((word) => ({
          baby_card_id: word.baby_card_id ?? null,
          card_id: word.card_id ?? null,
          pos: word.part_of_speech,
          text: word.text,
        })),
      });

      if (expressionRequestIdRef.current !== requestId) {
        return;
      }

      clearChildrenSelectedWords();
      setGeneratedExpression(generatedExpressionResult);
      setIsGeneratedResultModalVisible(true);
    } catch (error) {
      if (expressionRequestIdRef.current !== requestId) {
        return;
      }

      if (checkIsApiTimeoutError(error)) {
        setIsGenerateTimeoutModalVisible(true);
        return;
      }

      if (error instanceof ApiRequestError) {
        Alert.alert("문장 생성에 실패했어요.", error.message);
        return;
      }

      Alert.alert(
        "문장 생성에 실패했어요.",
        "잠시 후 다시 시도해주세요.",
      );
    }
  };

  useEffect(() => {
    void setAudioModeAsync({
      interruptionMode: "mixWithOthers",
      playsInSilentMode: true,
    }).catch(() => {
      return null;
    });
  }, []);

  useEffect(() => {
    if (selectedWords.length > 0) {
      setGeneratedExpression(null);
      setIsGeneratedResultModalVisible(false);
      return;
    }
  }, [selectedWords.length]);

  useEffect(() => {
    return () => {
      expressionRequestIdRef.current += 1;
    };
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-yellow_1">
        <View className="px-[30px] pt-4">
          <ProfileRoleHeader
            activeRole="children"
            name={childName || undefined}
            onParentsPress={handleOpenParentModeModal}
          />
        </View>

        <View className="px-[30px] pb-5 pt-4">
          <Pressable
            accessibilityLabel="말하기 시작"
            accessibilityRole="button"
            className="h-[56px] flex-row items-center justify-center rounded-[18px] bg-yellow_3"
            disabled={isSpeakDisabled}
            onPress={handleSpeakSelectedWords}
            style={({ pressed }) => ({
              opacity: isSpeakDisabled ? 0.45 : pressed ? 0.84 : 1,
            })}
          >
            <View className="mr-[10px] h-6 w-6 items-center justify-center">
              <TalkIcon height={24} width={24} />
            </View>
            <Text className="typo-kid_16_b text-black_10">
              {isGenerateExpressionPending ? "생성 중" : "말하기"}
            </Text>
          </Pressable>

          <View className="mt-5 rounded-[22px] border border-yellow_3 bg-black_1 px-[18px] py-[18px]">
            <Text className="typo-caption_14_rg text-black_7">
              선택한 단어
            </Text>
            {selectedWords.length > 0 ? (
              <View className="mt-3 flex-row flex-wrap gap-3">
                {selectedWords.map((word) => (
                  <KeywordChip
                    icon={renderParentsWordVisual({
                      iconKey: word.iconKey,
                      imageUrl: word.image_url,
                      size: 20,
                    })}
                    key={`selected-${word.key}`}
                    text={word.text}
                    onPress={() => handleRemoveSelectedWord(word.key)}
                  />
                ))}
              </View>
            ) : (
              <Text className="mt-3 typo-caption_14_rg text-black_6">
                아래 단어를 누르면 여기에 차례대로 담겨요.
              </Text>
            )}
            {!isGenerateExpressionPending && hasGenerateExpressionError ? (
              <Text className="mt-3 typo-caption_14_md text-black_7">
                문장 생성에 실패했어요. 다시 말하기를 눌러 시도해주세요.
              </Text>
            ) : null}
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 28 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-4">
            <View>
              {isPending ? (
                <ChildrenStateCard
                  title="단어 카드를 불러오는 중이에요"
                  description="말하기에 사용할 단어 카드와 카테고리를 준비하고 있어요."
                />
              ) : null}

              {isError ? (
                <ChildrenStateCard
                  title="단어 카드를 불러오지 못했어요"
                  description="잠시 후 다시 시도하거나 백엔드 연결 상태를 확인해주세요."
                  actionLabel="다시 시도"
                  onActionPress={handleRetryLoadWordCards}
                />
              ) : null}

              {!isPending && !isError && !hasWordCards ? (
                <ChildrenStateCard
                  title="등록된 단어 카드가 아직 없어요"
                  description="보여줄 단어 카드가 없어서 말하기 화면을 비워두었어요."
                />
              ) : null}

              {!isPending && !isError && hasWordCards ? (
                <>
                  {selectedWords.length > 0 ? (
                    <View>
                      <Text className="typo-kid_20_b text-black_10">
                        추천 단어
                      </Text>
                      {isRecommendationPending ? (
                        <View className="mt-5 rounded-[22px] border border-black_4 bg-black_1 px-5 py-5">
                          <Text className="text-center typo-caption_14_md text-black_7">
                            추천 단어를 불러오는 중이에요.
                          </Text>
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
                              key={`recommended-row-${rowIndex + 1}`}
                            >
                              {row.map((word) => (
                                <KeywordCard
                                  icon={renderParentsWordVisual({
                                    iconKey: word.iconKey,
                                    imageUrl: word.image_url,
                                    size: 40,
                                  })}
                                  isFavorite={word.is_favorite}
                                  key={word.key}
                                  onPress={() => handleSelectWord(word)}
                                  onPressFavorite={() =>
                                    handleToggleFavorite(word)
                                  }
                                  text={word.text}
                                />
                              ))}
                              {row.length < 3
                                ? Array.from({ length: 3 - row.length }).map(
                                    (_, index) => (
                                      <View
                                        className="flex-1"
                                        key={`recommended-empty-${rowIndex + 1}-${index + 1}`}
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
                            추천할 단어가 아직 없어요.
                          </Text>
                        </View>
                      ) : null}
                    </View>
                  ) : null}

                  <View className="mt-8">
                    <Text className="typo-kid_20_b text-black_10">
                      즐겨찾기
                    </Text>
                    {favoriteWordRows.length > 0 ? (
                      <View className="mt-5 gap-3">
                        {favoriteWordRows.map((row, rowIndex) => (
                          <View
                            className="flex-row gap-3"
                            key={`favorite-row-${rowIndex + 1}`}
                          >
                            {row.map((word) => (
                              <KeywordCard
                                icon={renderParentsWordVisual({
                                  iconKey: word.iconKey,
                                  imageUrl: word.image_url,
                                  size: 40,
                                })}
                                isFavorite={word.is_favorite}
                                key={word.key}
                                onPress={() => handleSelectWord(word)}
                                onPressFavorite={() => handleToggleFavorite(word)}
                                text={word.text}
                                variant="favorite"
                              />
                            ))}
                            {row.length < 3
                              ? Array.from({ length: 3 - row.length }).map(
                                  (_, index) => (
                                    <View
                                      className="flex-1"
                                      key={`favorite-empty-${rowIndex + 1}-${index + 1}`}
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
                          즐겨찾기한 단어가 아직 없어요.
                        </Text>
                      </View>
                    )}
                  </View>

                  <View className="mt-8">
                    <Text className="typo-kid_20_b text-black_10">
                      카테고리
                    </Text>

                    {categoryRows.length > 0 ? (
                      <View className="mt-5 gap-3">
                        {categoryRows.map((row, rowIndex) => (
                          <View
                            className="flex-row gap-3"
                            key={`category-row-${rowIndex + 1}`}
                          >
                            {row.map((category) => (
                              <CategoryCard
                                cardClassName={resolveChildrenCategoryCardClassName(
                                  category.id,
                                )}
                                icon={renderParentsCategoryIcon(
                                  category.id,
                                  40,
                                )}
                                key={category.id}
                                label={category.label}
                                onPress={() => {
                                  router.push({
                                    pathname: "/children/category/[categoryId]",
                                    params: { categoryId: category.id },
                                  });
                                }}
                              />
                            ))}
                            {row.length < 3
                              ? Array.from({ length: 3 - row.length }).map(
                                  (_, index) => (
                                    <View
                                      className="flex-1"
                                      key={`category-empty-${rowIndex + 1}-${index + 1}`}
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
                          표시할 카테고리가 아직 없어요.
                        </Text>
                      </View>
                    )}
                  </View>
                </>
              ) : null}
            </View>
          </View>
        </ScrollView>

        <BottomNavBar
          containerClassName="rounded-t-[30px]"
          contentClassName="gap-4"
        >
          <Button
            label="말하기"
            onPress={() => {
              router.replace("/children/speaking");
            }}
            containerClassName="flex-1"
            textClassName="typo-kid_16_b"
          />
          <Button
            label="배지 보기"
            onPress={() => {
              router.replace("/children/badge");
            }}
            variant="secondary"
            containerClassName="flex-1"
            textClassName="typo-kid_16_b"
          />
        </BottomNavBar>
      </View>

      <InputModal
        closeOnBackdropPress={false}
        inputProps={{
          autoCapitalize: "none",
          autoCorrect: false,
          placeholder: "비밀번호를 입력해주세요.",
          secureTextEntry: true,
        }}
        onChangeText={setParentPassword}
        onPrimaryActionPress={handleConfirmParentMode}
        onRequestClose={handleCloseParentModeModal}
        primaryActionDisabled={!parentPassword.trim()}
        primaryActionLabel="확인"
        title="비밀번호를 입력해주세요."
        value={parentPassword}
        visible={isParentModeModalVisible}
      />

      <MessageModal
        closeOnBackdropPress={false}
        description="잠시 후 다시 시도해주세요."
        onPrimaryActionPress={handleCloseGenerateTimeoutModal}
        onRequestClose={handleCloseGenerateTimeoutModal}
        onSecondaryActionPress={() => {
          handleCloseGenerateTimeoutModal();
          void handleSpeakSelectedWords();
        }}
        primaryActionLabel="닫기"
        primaryActionVariant="secondary"
        secondaryActionLabel="다시하기"
        secondaryActionVariant="login"
        title="지금은 어려워요!"
        visible={isGenerateTimeoutModalVisible}
      />

      {generatedExpression && isGeneratedResultModalVisible ? (
        <GeneratedExpressionModal
          generatedExpression={generatedExpression}
          onRequestClose={handleCloseGeneratedResultModal}
        />
      ) : null}

      <ExpressionGenerateLoadingModal
        visible={isGenerateExpressionPending}
      />
    </SafeAreaView>
  );
}
