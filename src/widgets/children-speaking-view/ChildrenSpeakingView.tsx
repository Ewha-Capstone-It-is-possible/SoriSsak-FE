import { useOnboardingStore } from "@/features/onboarding";
import { StarFillIcon, StarIcon, TalkIcon } from "@/shared/assets/icons";
import {
  useExpressionGenerate,
  useExpressionSave,
} from "@/features/expression-creation";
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
  renderParentsWordIcon,
} from "@/features/word-card/model/parentsWordVisuals";
import { BottomNavBar, Button, InputModal } from "@/shared/ui";
import { Image } from "expo-image";
import * as Speech from "expo-speech";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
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

export function ChildrenSpeakingView() {
  const { data, isError, isPending, refetch } = useWordCardsQuery();
  const { childName, parentModeCode: onboardingParentModeCode } =
    useOnboardingStore();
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
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [lastSavedSentenceText, setLastSavedSentenceText] = useState<
    string | null
  >(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(
    null,
  );
  const speechRequestIdRef = useRef(0);
  const favoriteWords = words.filter((word) => word.is_favorite);
  const { hasSaveExpressionError, isSaveExpressionPending, saveExpression } =
    useExpressionSave();
  const { generate, isGeneratePending } = useExpressionGenerate();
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
    selectedWords.length === 0 ||
    isSaveExpressionPending ||
    isGeneratePending ||
    isSpeaking;

  const handleOpenParentModeModal = () => {
    setIsParentModeModalVisible(true);
  };

  const handleCloseParentModeModal = () => {
    setParentPassword("");
    setIsParentModeModalVisible(false);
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

  const handleSaveExpression = async ({
    requestId,
    sentenceText,
  }: {
    requestId: number;
    sentenceText: string;
  }) => {
    const savedExpression = await saveExpression({
      playedTts: true,
      sentenceText,
    });

    if (speechRequestIdRef.current !== requestId) {
      return;
    }

    if (!savedExpression) {
      Alert.alert(
        "문장 저장에 실패했어요.",
        "네트워크 상태를 확인한 뒤 다시 시도해주세요.",
      );
      return;
    }

    clearChildrenSelectedWords();
    setLastSavedSentenceText(savedExpression.sentence_text);
  };

  const speakSentence = ({
    requestId,
    sentenceText,
    alreadySaved,
  }: {
    requestId: number;
    sentenceText: string;
    alreadySaved: boolean;
  }) => {
    Speech.speak(sentenceText, {
      language: "ko-KR",
      onDone: () => {
        if (speechRequestIdRef.current !== requestId) {
          return;
        }
        setIsSpeaking(false);
        if (alreadySaved) {
          // /expressions/generate 가 서버에서 이미 저장함
          clearChildrenSelectedWords();
          setLastSavedSentenceText(sentenceText);
        } else {
          void handleSaveExpression({ requestId, sentenceText });
        }
      },
      onError: () => {
        if (speechRequestIdRef.current === requestId) {
          setIsSpeaking(false);
          Alert.alert(
            "음성 재생에 실패했어요.",
            "기기 음량과 TTS 설정을 확인해주세요.",
          );
        }
      },
      onStopped: () => {
        if (speechRequestIdRef.current === requestId) {
          setIsSpeaking(false);
        }
      },
      pitch: 1,
      rate: 0.9,
    });
  };

  const handleSpeakSelectedWords = async () => {
    if (selectedWords.length === 0) {
      return;
    }

    speechRequestIdRef.current += 1;
    const requestId = speechRequestIdRef.current;
    const fallbackSentence = selectedWords.map((word) => word.text).join(" ");

    await Speech.stop();
    setIsSpeaking(true);
    setGeneratedImageUrl(null);

    // 멀티모달 생성: AI 가 문장 보정(GPT) + 이미지(SD) + 음성(Clova) 를 만들고
    // 서버가 sentence_master 에 저장까지 수행한다. 키가 없으면 graceful stub.
    const generated = await generate({
      words: selectedWords.map((word) => ({
        text: word.text,
        pos: word.part_of_speech,
        baby_card_id: word.baby_card_id,
        card_id: word.card_id,
      })),
    });

    if (speechRequestIdRef.current !== requestId) {
      return;
    }

    if (generated?.image?.image_url) {
      setGeneratedImageUrl(generated.image.image_url);
    }

    const sentenceText = generated?.sentence?.trim() || fallbackSentence;
    speakSentence({
      requestId,
      sentenceText,
      alreadySaved: Boolean(generated?.saved),
    });
  };

  useEffect(() => {
    if (selectedWords.length > 0) {
      setLastSavedSentenceText(null);
      return;
    }

    speechRequestIdRef.current += 1;
    setIsSpeaking(false);
    setGeneratedImageUrl(null);
    void Speech.stop();
  }, [selectedWords.length]);

  useEffect(() => {
    return () => {
      speechRequestIdRef.current += 1;
      void Speech.stop();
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

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 28 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-4">
            <Pressable
              accessibilityLabel="말하기 시작"
              accessibilityRole="button"
              className="mt-10 h-[56px] flex-row items-center justify-center rounded-[18px] bg-yellow_3"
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
                {isSpeaking ? "말하는 중" : "말하기"}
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
                      icon={renderParentsWordIcon(word.iconKey, 20)}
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
              {isGeneratePending ? (
                <Text className="mt-3 typo-caption_14_md text-black_7">
                  AI가 문장과 그림을 만들고 있어요.
                </Text>
              ) : null}
              {!isGeneratePending && isSaveExpressionPending ? (
                <Text className="mt-3 typo-caption_14_md text-black_7">
                  문장을 저장하고 있어요.
                </Text>
              ) : null}
              {generatedImageUrl ? (
                <View className="mt-4 overflow-hidden rounded-[18px] border border-yellow_3">
                  <Image
                    accessibilityLabel="생성된 그림"
                    contentFit="contain"
                    source={{ uri: generatedImageUrl }}
                    style={{ width: "100%", height: 200 }}
                    transition={200}
                  />
                </View>
              ) : null}
              {!isSaveExpressionPending && lastSavedSentenceText ? (
                <Text className="mt-3 typo-caption_14_md text-black_7">
                  {`"${lastSavedSentenceText}" 문장을 저장했어요.`}
                </Text>
              ) : null}
              {!isSaveExpressionPending && hasSaveExpressionError ? (
                <Text className="mt-3 typo-caption_14_md text-black_7">
                  문장 저장에 실패했어요. 다시 말하기를 눌러 저장해주세요.
                </Text>
              ) : null}
            </View>

            <View className="mt-8">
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
                  <Text className="typo-kid_20_b text-black_10">즐겨찾기</Text>
                  {favoriteWordRows.length > 0 ? (
                    <View className="mt-5 gap-3">
                      {favoriteWordRows.map((row, rowIndex) => (
                        <View
                          className="flex-row gap-3"
                          key={`favorite-row-${rowIndex + 1}`}
                        >
                          {row.map((word) => (
                            <KeywordCard
                              icon={renderParentsWordIcon(word.iconKey, 40)}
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

                  <View className="mt-8">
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
                                icon={renderParentsWordIcon(word.iconKey, 40)}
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
                          {selectedWords.length > 0
                            ? "추천할 단어가 아직 없어요."
                            : "단어를 고르면 여기에 추천 단어가 보여요."}
                        </Text>
                      </View>
                    ) : null}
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
    </SafeAreaView>
  );
}
