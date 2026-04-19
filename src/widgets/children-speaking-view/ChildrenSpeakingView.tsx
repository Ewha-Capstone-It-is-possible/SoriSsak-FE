import {
  AppleIcon,
  CarrotIcon,
  DovesIcon,
  FamilyIcon,
  GroceryIcon,
  HomeIcon,
  PencilIcon,
  RobotIcon,
  SportsIcon,
  StarFillIcon,
  TalkIcon,
  WritingIcon,
} from "@/shared/assets/icons";
import {
  CARD_PART_OF_SPEECH,
  CARD_SOURCE,
  CARD_STATUS,
  type WordCard,
} from "@/features/word-card/api/wordCardApi";
import { BottomNavBar, Button, InputModal } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProfileRoleHeader } from "../profile-role-header/ProfileRoleHeader";

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

type KeywordWord = WordCard & {
  icon: ReactNode;
  key: string;
};

const RECENT_WORDS: KeywordWord[] = [
  {
    baby_card_id: 302,
    card_id: 40,
    icon: <RobotIcon height={20} width={20} />,
    image_url: null,
    is_favorite: false,
    key: "robot",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "로봇",
    usage_count: 14,
  },
  {
    baby_card_id: 303,
    card_id: 11,
    icon: <AppleIcon height={20} width={20} />,
    image_url: null,
    is_favorite: false,
    key: "apple",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "사과",
    usage_count: 11,
  },
  {
    baby_card_id: 304,
    card_id: 12,
    icon: <CarrotIcon height={20} width={20} />,
    image_url: null,
    is_favorite: false,
    key: "carrot",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "당근",
    usage_count: 8,
  },
  {
    baby_card_id: null,
    card_id: 27,
    icon: <WritingIcon height={20} width={20} />,
    image_url: null,
    is_favorite: false,
    key: "writing",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.DEFAULT,
    text: "공책",
    usage_count: 0,
  },
  {
    baby_card_id: 305,
    card_id: null,
    icon: <PencilIcon height={20} width={20} />,
    image_url: null,
    is_favorite: false,
    key: "pencil",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "연필",
    usage_count: 4,
  },
];

const FAVORITE_WORDS: KeywordWord[] = [
  {
    baby_card_id: 303,
    card_id: 11,
    icon: <AppleIcon height={20} width={20} />,
    image_url: null,
    is_favorite: true,
    key: "favorite-apple",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "사과",
    usage_count: 11,
  },
  {
    baby_card_id: 304,
    card_id: 12,
    icon: <CarrotIcon height={20} width={20} />,
    image_url: null,
    is_favorite: true,
    key: "favorite-carrot",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.SYSTEM_DEFAULT,
    status: CARD_STATUS.ACTIVE,
    text: "당근",
    usage_count: 8,
  },
  {
    baby_card_id: 306,
    card_id: null,
    icon: <WritingIcon height={20} width={20} />,
    image_url: null,
    is_favorite: true,
    key: "favorite-writing",
    part_of_speech: CARD_PART_OF_SPEECH.NOUN,
    source: CARD_SOURCE.PARENT_CUSTOM,
    status: CARD_STATUS.ACTIVE,
    text: "공책",
    usage_count: 5,
  },
];

const CATEGORY_ROWS = [
  [
    {
      cardClassName: "bg-[#FDE7F4] border-[#FEBEE4]",
      icon: <FamilyIcon height={40} width={40} />,
      key: "family",
      label: "가족",
    },
    {
      cardClassName: "bg-[#FFEDD4] border-[#FFCD97]",
      icon: <GroceryIcon height={40} width={40} />,
      key: "food",
      label: "음식",
    },
    {
      cardClassName: "bg-[#FFF9C2] border-[#FFEA77]",
      icon: <DovesIcon height={40} width={40} />,
      key: "emotion",
      label: "감정",
    },
  ],
  [
    {
      cardClassName: "bg-[#DCFCE7] border-[#9DF5BA]",
      icon: <SportsIcon height={40} width={40} />,
      key: "activity",
      label: "활동",
    },
    {
      cardClassName: "bg-[#DBEAFF] border-[#B4D8FB]",
      icon: <HomeIcon height={40} width={40} />,
      key: "place",
      label: "장소",
    },
    {
      cardClassName: "bg-[#F3E8FF] border-[#E4C5FF]",
      icon: <PencilIcon height={40} width={40} />,
      key: "object",
      label: "물건",
    },
  ],
] as const;

type KeywordChipProps = {
  icon: ReactNode;
  isFavorite?: boolean;
  text: string;
  onPress?: () => void;
};

function KeywordChip({
  icon,
  isFavorite = false,
  text,
  onPress,
}: KeywordChipProps) {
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
      {isFavorite ? (
        <View className="mr-[6px] h-[18px] w-[18px] items-center justify-center">
          <StarFillIcon height={18} width={18} />
        </View>
      ) : null}
      <View className="mr-[6px] h-5 w-5 items-center justify-center">
        {icon}
      </View>
      <Text className="typo-tx_14_bd text-black_10">{text}</Text>
    </Pressable>
  );
}

type CategoryCardProps = {
  cardClassName: string;
  icon: ReactNode;
  label: string;
  onPress?: () => void;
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

export function ChildrenSpeakingView() {
  const [parentPassword, setParentPassword] = useState("");
  const [isParentModeModalVisible, setIsParentModeModalVisible] =
    useState(false);
  const [selectedWords, setSelectedWords] = useState<KeywordWord[]>([]);

  const handleOpenParentModeModal = () => {
    setIsParentModeModalVisible(true);
  };

  const handleCloseParentModeModal = () => {
    setParentPassword("");
    setIsParentModeModalVisible(false);
  };

  const handleConfirmParentMode = () => {
    handleCloseParentModeModal();
    router.replace("/parents/home");
  };

  const handleSelectWord = (word: KeywordWord) => {
    setSelectedWords((currentWords) => {
      const hasWord = currentWords.some(
        (currentWord) => currentWord.text === word.text,
      );

      if (hasWord) {
        return currentWords;
      }

      return [...currentWords, word];
    });
  };

  const handleRemoveSelectedWord = (text: string) => {
    setSelectedWords((currentWords) =>
      currentWords.filter((currentWord) => currentWord.text !== text),
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-yellow_1">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 28 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-4 pt-4">
            <ProfileRoleHeader
              activeRole="children"
              onParentsPress={handleOpenParentModeModal}
            />

            <Pressable
              accessibilityLabel="말하기 시작"
              accessibilityRole="button"
              className="mt-10 h-[56px] flex-row items-center justify-center rounded-[18px] bg-yellow_3"
              onPress={() => undefined}
              style={({ pressed }) => ({
                opacity: pressed ? 0.84 : 1,
              })}
            >
              <View className="mr-[10px] h-6 w-6 items-center justify-center">
                <TalkIcon height={24} width={24} />
              </View>
              <Text className="typo-kid_16_b text-black_10">말하기</Text>
            </Pressable>

            <View className="mt-5 rounded-[22px] border border-yellow_3 bg-black_1 px-[18px] py-[18px]">
              <Text className="typo-caption_14_rg text-black_7">
                선택한 단어
              </Text>
              {selectedWords.length > 0 ? (
                <View className="mt-3 flex-row flex-wrap gap-3">
                  {selectedWords.map(({ icon, text }) => (
                    <KeywordChip
                      icon={icon}
                      key={`selected-${text}`}
                      text={text}
                      onPress={() => handleRemoveSelectedWord(text)}
                    />
                  ))}
                </View>
              ) : (
                <Text className="mt-3 typo-caption_14_rg text-black_6">
                  아래 단어를 누르면 여기에 차례대로 담겨요.
                </Text>
              )}
            </View>

            <View className="mt-8">
              <Text className="typo-kid_20_b text-black_10">즐겨찾기</Text>
              <View className="flex-row flex-wrap gap-3 mt-5">
                {FAVORITE_WORDS.map((word) => (
                  <KeywordChip
                    icon={word.icon}
                    isFavorite={word.is_favorite}
                    key={word.key}
                    text={word.text}
                    onPress={() => handleSelectWord(word)}
                  />
                ))}
              </View>
            </View>

            <View className="mt-8">
              <Text className="typo-kid_20_b text-black_10">최근 단어</Text>
              <View className="flex-row flex-wrap gap-3 mt-5">
                {RECENT_WORDS.map((word) => (
                  <KeywordChip
                    icon={word.icon}
                    key={word.key}
                    text={word.text}
                    onPress={() => handleSelectWord(word)}
                  />
                ))}
              </View>
            </View>

            <View className="mt-8">
              <Text className="typo-kid_20_b text-black_10">카테고리</Text>

              <View className="gap-3 mt-5">
                {CATEGORY_ROWS.map((row, rowIndex) => (
                  <View
                    className="flex-row gap-3"
                    key={`category-row-${rowIndex}`}
                  >
                    {row.map(({ cardClassName, icon, key, label }) => (
                      <CategoryCard
                        cardClassName={cardClassName}
                        icon={icon}
                        key={key}
                        label={label}
                        onPress={() => undefined}
                      />
                    ))}
                  </View>
                ))}
              </View>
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
