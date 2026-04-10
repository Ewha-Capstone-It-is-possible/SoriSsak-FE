import {
  BannerReportIcon,
  HomeIcon,
  SetIcon,
} from "@/shared/assets/icons";
import { BottomNavBar } from "@/shared/ui";
import { router } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

export type ParentsTabKey = "statistics" | "home" | "setting";

type ParentsBottomNavProps = {
  activeTab: ParentsTabKey;
};

type ParentTabButtonProps = {
  icon: ReactNode;
  isActive: boolean;
  label: string;
  onPress: () => void;
};

function joinClasses(...classNames: (string | false | null | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}

function ParentTabButton({
  icon,
  isActive,
  label,
  onPress,
}: ParentTabButtonProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      className="flex-1 items-center justify-center"
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <View className="h-6 w-6 items-center justify-center">{icon}</View>
      <Text
        className={joinClasses(
          "mt-[10px] typo-kid_14_b",
          isActive ? "text-[#06D66A]" : "text-[#D9D9D9]",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function ParentsBottomNav({ activeTab }: ParentsBottomNavProps) {
  const activeColor = "#06D66A";
  const inactiveColor = "#D9D9D9";

  return (
    <BottomNavBar
      containerClassName="rounded-t-[30px] bg-black_1 px-0 pt-[22px]"
      contentClassName="w-full gap-0"
    >
      <ParentTabButton
        icon={
          <BannerReportIcon
            color={activeTab === "statistics" ? activeColor : inactiveColor}
            height={22}
            width={22}
          />
        }
        isActive={activeTab === "statistics"}
        label="통계"
        onPress={() => {
          router.replace("/parents/statistics");
        }}
      />
      <ParentTabButton
        icon={
          <HomeIcon
            color={activeTab === "home" ? activeColor : inactiveColor}
            height={22}
            width={22}
          />
        }
        isActive={activeTab === "home"}
        label="홈"
        onPress={() => {
          router.replace("/parents/home");
        }}
      />
      <ParentTabButton
        icon={
          <SetIcon
            color={activeTab === "setting" ? activeColor : inactiveColor}
            height={22}
            width={22}
          />
        }
        isActive={activeTab === "setting"}
        label="설정"
        onPress={() => {
          router.replace("/parents/setting");
        }}
      />
    </BottomNavBar>
  );
}
