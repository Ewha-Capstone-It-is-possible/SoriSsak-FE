import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import { ImageCheckButton } from "@/shared/ui";
import * as ImagePicker from "expo-image-picker";
import { Alert, Image, Pressable, Text, View } from "react-native";
import { FieldLabel } from "../components/FieldLabel";

const PROFILE_COLOR_OPTIONS = [
  { color: "#FF6B9E", value: "pink" },
  { color: "#9D74FF", value: "purple" },
  { color: "#4E96FF", value: "blue" },
  { color: "#60D168", value: "green" },
  { color: "#FFDA3C", value: "yellow" },
  { color: "#FFA046", value: "orange" },
] as const;

const VOICE_GENDER_OPTIONS = [
  { label: "여성", value: "female" },
  { label: "남성", value: "male" },
] as const;

const VOICE_AGE_OPTIONS = [
  { label: "어린이", value: "child" },
  { label: "성인", value: "adult" },
] as const;

const VOICE_SPEED_OPTIONS = [
  { label: "느림", value: "slow" },
  { label: "보통", value: "medium" },
  { label: "빠름", value: "fast" },
] as const;

export type ProfileColorValue = (typeof PROFILE_COLOR_OPTIONS)[number]["value"];
export type VoiceGenderValue = (typeof VOICE_GENDER_OPTIONS)[number]["value"];
export type VoiceAgeValue = (typeof VOICE_AGE_OPTIONS)[number]["value"];
export type VoiceSpeedValue = (typeof VOICE_SPEED_OPTIONS)[number]["value"];

type FifthStepContentProps = {
  profileImageUri?: string;
  selectedProfileColor?: ProfileColorValue;
  selectedVoiceAge?: VoiceAgeValue;
  selectedVoiceGender?: VoiceGenderValue;
  selectedVoiceSpeed?: VoiceSpeedValue;
  onChangeProfileImageUri: (value: string) => void;
  onSelectProfileColor: (value: ProfileColorValue) => void;
  onSelectVoiceAge: (value: VoiceAgeValue) => void;
  onSelectVoiceGender: (value: VoiceGenderValue) => void;
  onSelectVoiceSpeed: (value: VoiceSpeedValue) => void;
};

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

function VoiceOptionButton({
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
  profileImageUri,
  selectedProfileColor,
  selectedVoiceAge,
  selectedVoiceGender,
  selectedVoiceSpeed,
  onChangeProfileImageUri,
  onSelectProfileColor,
  onSelectVoiceAge,
  onSelectVoiceGender,
  onSelectVoiceSpeed,
}: FifthStepContentProps) {
  const handleUploadProfilePhoto = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("사진 접근 권한이 필요해요.", "갤러리 접근을 허용해주세요.");
      return;
    }

    const imagePickerResult = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      mediaTypes: ["images"],
      quality: 0.8,
    });

    if (imagePickerResult.canceled) {
      return;
    }

    const selectedAsset = imagePickerResult.assets[0];

    if (!selectedAsset?.uri) {
      return;
    }

    onChangeProfileImageUri(selectedAsset.uri);
  };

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

        <Pressable
          accessibilityLabel="휴대폰에서 프로필 사진 업로드"
          accessibilityRole="button"
          className="mt-5 items-center rounded-[20px] bg-black_1 px-5 py-5"
          onPress={handleUploadProfilePhoto}
          style={({ pressed }) => ({
            borderColor: profileImageUri ? "#FFDE02" : "#EAEAEA",
            borderWidth: 1,
            opacity: pressed ? 0.82 : 1,
          })}
        >
          <Image
            resizeMode="cover"
            source={profileImageUri ? { uri: profileImageUri } : ProfileImg}
            style={{ borderRadius: 40, height: 80, width: 80 }}
          />
          <Text className="mt-4 typo-caption_14_md text-black_10">
            휴대폰에서 사진 업로드
          </Text>
          <Text className="mt-2 typo-caption_12_md text-black_7">
            {profileImageUri
              ? "선택한 사진이 아이 프로필에 적용돼요."
              : "갤러리에서 아이 사진을 선택해주세요."}
          </Text>
        </Pressable>
      </View>

      <View className="mt-10">
        <Text className="typo-kid_20_b text-black_10">음성 설정</Text>

        <View className="mt-5">
          <Text className="typo-caption_14_md text-black_8">성별</Text>
          <View className="mt-3 flex-row items-center gap-3">
            {VOICE_GENDER_OPTIONS.map(({ label, value }) => (
              <VoiceOptionButton
                isSelected={selectedVoiceGender === value}
                key={value}
                label={label}
                onPress={() => onSelectVoiceGender(value)}
              />
            ))}
          </View>
        </View>

        <View className="mt-6">
          <Text className="typo-caption_14_md text-black_8">나이</Text>
          <View className="mt-3 flex-row items-center gap-3">
            {VOICE_AGE_OPTIONS.map(({ label, value }) => (
              <VoiceOptionButton
                isSelected={selectedVoiceAge === value}
                key={value}
                label={label}
                onPress={() => onSelectVoiceAge(value)}
              />
            ))}
          </View>
        </View>

        <View className="mt-6">
          <Text className="typo-caption_14_md text-black_8">속도</Text>
          <View className="mt-3 flex-row items-center gap-3">
            {VOICE_SPEED_OPTIONS.map(({ label, value }) => (
              <VoiceOptionButton
                isSelected={selectedVoiceSpeed === value}
                key={value}
                label={label}
                onPress={() => onSelectVoiceSpeed(value)}
              />
            ))}
          </View>
        </View>
      </View>

      <View className="mt-[52px] items-center">
        <Text className="text-center typo-kid_16_air text-black_8">
          소중한 정보를 공유해주셔서 감사합니다.
        </Text>
        <Text className="mt-1 text-center typo-kid_16_air text-black_8">
          소리싹이 아이의 성장에 동행하겠습니다.
        </Text>
      </View>
    </View>
  );
}
