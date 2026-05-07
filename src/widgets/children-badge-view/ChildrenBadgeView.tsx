import {
  CalendarFillIcon,
  ChatIcon,
  DovesIcon,
  StarIcon,
  TalkIcon,
} from "@/shared/assets/icons";
import { BottomNavBar, Button, Header } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChildrenProfileHero from "../children-profile-hero/ChildrenProfileHero";

type BadgeStatus = "earned" | "locked";

type BadgeItem = {
  id: string;
  iconType: "emotion" | "story" | "locked";
  label: string;
  status: BadgeStatus;
};

const BADGE_ITEMS: BadgeItem[] = [
  {
    id: "emotion-expression",
    iconType: "emotion",
    label: "감정표현왕",
    status: "earned",
  },
  {
    id: "story-challenger",
    iconType: "story",
    label: "이야기 도전자",
    status: "earned",
  },
  { id: "locked-1", iconType: "locked", label: ".", status: "locked" },
  { id: "locked-2", iconType: "locked", label: ".", status: "locked" },
  { id: "locked-3", iconType: "locked", label: ".", status: "locked" },
  { id: "locked-4", iconType: "locked", label: ".", status: "locked" },
];

const COMPLETE_RIBBON_ROTATION = "-18deg";
const StoryBadgeIcon = ChatIcon ?? TalkIcon;

const renderBadgeIcon = (iconType: BadgeItem["iconType"]) => {
  if (iconType === "emotion") {
    return <DovesIcon height={34} width={34} />;
  }

  if (iconType === "story") {
    return <StoryBadgeIcon height={34} width={34} />;
  }

  return <StarIcon color="#D8D8D8" height={34} width={34} />;
};

const BadgeRewardCard = ({
  iconType,
  label,
  status,
}: Omit<BadgeItem, "id">) => {
  const isEarned = status === "earned";

  return (
    <View className="w-[76px] items-center">
      <View
        className={
          isEarned
            ? "relative h-[76px] w-[76px] items-center justify-center rounded-[20px] border border-yellow_3 bg-[#FFFDF5]"
            : "h-[76px] w-[76px] items-center justify-center rounded-[20px] border border-black_4 bg-[#FCFCFC]"
        }
      >
        {renderBadgeIcon(iconType)}

        {isEarned ? (
          <View
            className="absolute bottom-[10px] right-[-8px] rounded-full bg-yellow_3 px-[10px] py-[4px]"
            style={{ transform: [{ rotate: COMPLETE_RIBBON_ROTATION }] }}
          >
            <Text className="typo-caption_12_md" style={{ color: "#FFFFFF" }}>
              complete
            </Text>
          </View>
        ) : null}
      </View>

      <Text
        className="mt-3 text-center typo-caption_14_md text-black_10"
        numberOfLines={2}
      >
        {label}
      </Text>
    </View>
  );
};

const DiaryShortcutButton = () => {
  return (
    <Pressable
      accessibilityLabel="감정일기 확인하기"
      accessibilityRole="button"
      className="mt-8 h-[56px] flex-row items-center justify-center rounded-[18px] bg-yellow_3"
      onPress={() => {
        router.push("/children/emotion-diary");
      }}
      style={({ pressed }) => ({
        opacity: pressed ? 0.86 : 1,
      })}
    >
      <CalendarFillIcon color="#FFFFFF" height={18} width={18} />
      <Text className="ml-3 typo-kid_14_b text-black_10">
        감정일기 확인하기
      </Text>
    </Pressable>
  );
};

const EarnedBadgeSection = () => {
  return (
    <View className="mt-5 rounded-[28px] border border-[#E6B7FF] bg-[#FBFCFF] px-6 py-6">
      <Text className="typo-kid_20_b text-black_10">획득한 배지</Text>

      <View className="flex-row flex-wrap justify-between mt-6 gap-y-6">
        {BADGE_ITEMS.map(({ id, iconType, label, status }) => (
          <BadgeRewardCard
            iconType={iconType}
            key={id}
            label={label}
            status={status}
          />
        ))}
      </View>
    </View>
  );
};

export default function ChildrenBadgeView() {
  const handlePressBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/children/speaking");
  };

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-yellow_1">
        <Header
          containerClassName="px-4 py-3"
          label="배지 보기"
          onPressLeftArrow={handlePressBack}
          showLeftArrow
        />

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-8 pt-4">
            <ChildrenProfileHero />
            <DiaryShortcutButton />
            <EarnedBadgeSection />
          </View>
        </ScrollView>

        <BottomNavBar
          containerClassName="rounded-t-[30px]"
          contentClassName="gap-4"
        >
          <Button
            containerClassName="flex-1"
            label="말하기"
            onPress={() => {
              router.replace("/children/speaking");
            }}
            textClassName="typo-kid_16_b"
            variant="secondary"
          />
          <Button
            containerClassName="flex-1"
            label="배지 보기"
            onPress={() => {
              router.replace("/children/badge");
            }}
            textClassName="typo-kid_16_b"
          />
        </BottomNavBar>
      </View>
    </SafeAreaView>
  );
}
