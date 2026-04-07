import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import { PlusIcon } from "@/shared/assets/icons";
import type { ReactNode } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { ImageCheckButton } from "@/shared/ui";
import { FieldLabel } from "../components/FieldLabel";

const PROFILE_COLOR_OPTIONS = [
  { color: "#FF6B9E", value: "pink" },
  { color: "#9D74FF", value: "purple" },
  { color: "#4E96FF", value: "blue" },
  { color: "#60D168", value: "green" },
  { color: "#FFDA3C", value: "yellow" },
  { color: "#FFA046", value: "orange" },
] as const;

const VOICE_SETTING_OPTIONS = [
  { label: "성별", value: "gender" },
  { label: "나이", value: "age" },
  { label: "속도", value: "speed" },
] as const;

export type ProfileColorValue = (typeof PROFILE_COLOR_OPTIONS)[number]["value"];
export type VoiceSettingValue = (typeof VOICE_SETTING_OPTIONS)[number]["value"];
export type ProfilePhotoOption = "default" | "upload";

type FifthStepContentProps = {
  selectedProfileColor?: ProfileColorValue;
  selectedProfilePhotoOption?: ProfilePhotoOption;
  selectedVoiceSettings: VoiceSettingValue[];
  onSelectProfileColor: (value: ProfileColorValue) => void;
  onSelectProfilePhotoOption: (value: ProfilePhotoOption) => void;
  onToggleVoiceSetting: (value: VoiceSettingValue) => void;
};

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

function ProfilePhotoCard({
  label,
  icon,
  isSelected = false,
  onPress,
}: {
  label: string;
  icon: ReactNode;
  isSelected?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className="h-[112px] w-[115px] items-center justify-center rounded-[20px] bg-black_1"
      onPress={onPress}
      style={({ pressed }) => ({
        borderColor: isSelected ? "#FFDE02" : "#EAEAEA",
        borderWidth: 1,
        opacity: pressed ? 0.82 : 1,
      })}
    >
      {icon}
      <Text className="mt-3 typo-caption_14_rg text-black_7">{label}</Text>
    </Pressable>
  );
}

function PlaceholderSettingField({
  label,
  isSelected = false,
  onPress,
}: {
  label: string;
  isSelected?: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      className="h-[50px] flex-1 items-center justify-center rounded-[15px] bg-black_1"
      onPress={onPress}
      style={({ pressed }) => ({
        borderColor: isSelected ? "#FFDE02" : "#EAEAEA",
        borderWidth: 1,
        opacity: pressed ? 0.82 : 1,
      })}
    >
      <Text
        className={joinClasses(
          "typo-caption_14_rg",
          isSelected ? "text-black_10" : "text-black_7",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function FifthStepContent({
  selectedProfileColor,
  selectedProfilePhotoOption,
  selectedVoiceSettings,
  onSelectProfileColor,
  onSelectProfilePhotoOption,
  onToggleVoiceSetting,
}: FifthStepContentProps) {
  return (
    <View className="pb-10">
      <Text className="typo-kid_23_b text-black_10">프로필 설정</Text>

      <View className="mt-[50px]">
        <FieldLabel label="좋아하는 색상" />

        <View className="mx-[-6px] mt-5 flex-row items-center gap-[10px]">
          {PROFILE_COLOR_OPTIONS.map(({ color, value }) => (
            <ImageCheckButton
              borderColor="#FFFFFF"
              borderRadius={14}
              checked={selectedProfileColor === value}
              checkedBorderColor="#FFDE02"
              checkedFillColor={color}
              className="min-w-0 flex-1 w-auto"
              contentBorderRadius={14}
              contentInset={0}
              fillColor={color}
              indicatorColor="#FFFFFF"
              indicatorIconColor="#121212"
              indicatorSize={18}
              key={value}
              onCheckedChange={() => onSelectProfileColor(value)}
              style={{ flex: 1 }}
            />
          ))}
        </View>
      </View>

      <View className="mt-10">
        <FieldLabel label="프로필 사진" />

        <View className="flex-row items-center gap-4 mt-5">
          <ProfilePhotoCard
            icon={
              <Image
                resizeMode="cover"
                source={ProfileImg}
                style={{ borderRadius: 26, height: 52, width: 52 }}
              />
            }
            isSelected={selectedProfilePhotoOption === "default"}
            label="기본 이미지"
            onPress={() => onSelectProfilePhotoOption("default")}
          />
          <ProfilePhotoCard
            icon={
              <View className="h-[52px] w-[52px] items-center justify-center rounded-full border border-black_4">
                <PlusIcon color="#FF4CB8" height={24} width={24} />
              </View>
            }
            isSelected={selectedProfilePhotoOption === "upload"}
            label="사진 업로드"
            onPress={() => onSelectProfilePhotoOption("upload")}
          />
        </View>
      </View>

      <View className="mt-10">
        <Text className="typo-kid_20_b text-black_10">음성 설정</Text>

        <View className="flex-row items-center gap-3 mt-5">
          {VOICE_SETTING_OPTIONS.map(({ label, value }) => (
            <PlaceholderSettingField
              isSelected={selectedVoiceSettings.includes(value)}
              key={value}
              label={label}
              onPress={() => onToggleVoiceSetting(value)}
            />
          ))}
        </View>
      </View>

      <View className="mt-[52px] items-center">
        <Text className="text-center typo-kid_16_air text-black_8">
          소중한 정보를 공유해주셔서 감사합니다.
        </Text>
        <Text className="mt-1 text-center typo-kid_16_air text-black_8">
          소리싹이 아이의 성장에 동행하겠습니다.
        </Text>
        <Text className="mt-4" style={{ fontSize: 40, lineHeight: 46 }}>
          🌱
        </Text>
      </View>
    </View>
  );
}
