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
import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import { BottomNavBar, Button } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

const RECENT_WORDS = [
  {
    icon: <RobotIcon height={20} width={20} />,
    key: "robot",
    label: "로봇",
  },
  {
    icon: <AppleIcon height={20} width={20} />,
    key: "apple",
    label: "사과",
  },
  {
    icon: <CarrotIcon height={20} width={20} />,
    key: "carrot",
    label: "당근",
  },
  {
    icon: <WritingIcon height={20} width={20} />,
    key: "writing",
    label: "공책",
  },
  {
    icon: <PencilIcon height={20} width={20} />,
    key: "pencil",
    label: "연필",
  },
] as const;

const FAVORITE_WORDS = [
  {
    icon: <AppleIcon height={20} width={20} />,
    key: "favorite-apple",
    label: "사과",
  },
  {
    icon: <CarrotIcon height={20} width={20} />,
    key: "favorite-carrot",
    label: "당근",
  },
  {
    icon: <WritingIcon height={20} width={20} />,
    key: "favorite-writing",
    label: "공책",
  },
] as const;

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

type ModeToggleButtonProps = {
  isActive?: boolean;
  label: string;
  onPress?: () => void;
};

function ModeToggleButton({
  isActive = false,
  label,
  onPress,
}: ModeToggleButtonProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className={joinClasses(
        "min-w-[52px] items-center rounded-[14px] px-4 py-[10px]",
        isActive && "bg-yellow_3",
      )}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text
        className={joinClasses(
          "typo-kid_14_b",
          isActive ? "text-black_10" : "text-black_6",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

type KeywordChipProps = {
  icon: ReactNode;
  isFavorite?: boolean;
  label: string;
  onPress?: () => void;
};

function KeywordChip({
  icon,
  isFavorite = false,
  label,
  onPress,
}: KeywordChipProps) {
  return (
    <Pressable
      accessibilityLabel={label}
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
      <Text className="typo-tx_14_bd text-black_10">{label}</Text>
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
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="h-[42px] w-[42px] overflow-hidden rounded-full border border-black_4 bg-black_1">
                  <Image
                    source={ProfileImg}
                    style={{ height: "100%", width: "100%" }}
                  />
                </View>
                <Text className="ml-3 typo-kid_20_b text-black_10">김서준</Text>
              </View>

              <View className="flex-row items-center rounded-[18px] border border-black_5 bg-black_1 p-[3px]">
                <ModeToggleButton
                  isActive
                  label="아이"
                  onPress={() => undefined}
                />
                <ModeToggleButton label="부모" onPress={() => undefined} />
              </View>
            </View>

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
              <View className="flex-row flex-wrap gap-3">
                {RECENT_WORDS.map(({ icon, key, label }) => (
                  <KeywordChip
                    icon={icon}
                    key={key}
                    label={label}
                    onPress={() => undefined}
                  />
                ))}
              </View>
            </View>

            <View className="mt-8">
              <Text className="typo-kid_20_b text-black_10">즐겨찾기</Text>
              <View className="flex-row flex-wrap gap-3 mt-5">
                {FAVORITE_WORDS.map(({ icon, key, label }) => (
                  <KeywordChip
                    icon={icon}
                    isFavorite
                    key={key}
                    label={label}
                    onPress={() => undefined}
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
    </SafeAreaView>
  );
}
