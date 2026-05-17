import { useOnboardingStore } from "@/features/onboarding";
import {
  ChevronIcon,
  FeedbackIcon,
  LogoutIcon,
  PencilIcon,
  PersonIcon,
  SetIcon,
  UserSoundIcon,
} from "@/shared/assets/icons";
import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ParentsBottomNav } from "../parents-bottom-nav/ParentsBottomNav";

type SettingItem = {
  icon: ReactNode;
  key: string;
  label: string;
};

const SETTING_ICON_COLOR = "#A9A9A9";
const CHEVRON_COLOR = "#D9D9D9";

const SETTING_ITEMS: SettingItem[] = [
  {
    icon: <PencilIcon color={SETTING_ICON_COLOR} height={16} width={16} />,
    key: "child-profile",
    label: "아이 정보 수정",
  },
  {
    icon: <PencilIcon color={SETTING_ICON_COLOR} height={16} width={16} />,
    key: "parent-profile",
    label: "부모 정보 수정",
  },
  {
    icon: <SetIcon color={SETTING_ICON_COLOR} height={16} width={16} />,
    key: "speech-word",
    label: "말하기 및 단어 설정",
  },
  {
    icon: <UserSoundIcon color={SETTING_ICON_COLOR} height={16} width={16} />,
    key: "voice-output",
    label: "음성 출력 설정",
  },
  {
    icon: <PersonIcon color={SETTING_ICON_COLOR} height={16} width={16} />,
    key: "profile-image",
    label: "프로필 사진 설정",
  },
  {
    icon: <FeedbackIcon color={SETTING_ICON_COLOR} height={16} width={16} />,
    key: "app-info",
    label: "어플 정보",
  },
  {
    icon: <LogoutIcon color={SETTING_ICON_COLOR} height={16} width={16} />,
    key: "logout",
    label: "로그아웃",
  },
];

function SettingListItem({
  icon,
  isLastItem,
  label,
  onPress,
}: {
  icon: ReactNode;
  isLastItem: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className="flex-row items-center px-[10px] py-[18px]"
      onPress={onPress}
      style={({ pressed }) => ({
        borderBottomColor: "#F1F1F1",
        borderBottomWidth: 1,
        opacity: pressed ? 0.74 : 1,
        paddingBottom: isLastItem ? 20 : 18,
      })}
    >
      <View className="mr-[14px] h-4 w-4 items-center justify-center">
        {icon}
      </View>
      <Text className="flex-1 typo-tx_16_md text-black_10">{label}</Text>
      <ChevronIcon color={CHEVRON_COLOR} direction="right" size={22} />
    </Pressable>
  );
}

function ParentProfileCard() {
  const { childName, profileImageUri } = useOnboardingStore();
  const resolvedImageSource = profileImageUri
    ? { uri: profileImageUri }
    : ProfileImg;

  return (
    <View className="rounded-[15px] border border-[#06D66A] bg-black_1 px-5 py-[20px]">
      <View className="flex-row items-center">
        <View className="h-[46px] w-[46px] overflow-hidden rounded-full">
          <Image
            source={resolvedImageSource}
            style={{ height: "100%", width: "100%" }}
          />
        </View>
        <Text className="ml-4 typo-kid_23_b text-black_10">
          {childName || "민준"}
        </Text>
      </View>
    </View>
  );
}

export function ParentsSettingView() {
  const handlePressSettingItem = (label: string) => {
    Alert.alert("준비 중", `${label} 화면은 아직 연결되지 않았습니다.`);
  };

  return (
    <SafeAreaView className="flex-1 bg-black_1" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-black_1">
        <ScrollView
          className="flex-1 bg-black_1"
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-4 pt-[34px]">
            <ParentProfileCard />

            <View className="mt-[34px]">
              {SETTING_ITEMS.map((item, index) => (
                <SettingListItem
                  icon={item.icon}
                  isLastItem={index === SETTING_ITEMS.length - 1}
                  key={item.key}
                  label={item.label}
                  onPress={() => {
                    handlePressSettingItem(item.label);
                  }}
                />
              ))}
            </View>
          </View>
        </ScrollView>

        <ParentsBottomNav activeTab="setting" />
      </View>
    </SafeAreaView>
  );
}
