import { Text, View } from "react-native";
import { DropDown, InputBox } from "@/shared/ui";
import { FieldLabel } from "../components/FieldLabel";

const GENDER_OPTIONS = [
  { label: "남아", value: "male" },
  { label: "여아", value: "female" },
] as const;

const SPEAKING_LEVEL_OPTIONS = [
  { label: "발화 없음", value: "none" },
  { label: "낱말 위주", value: "word" },
  { label: "짧은 문장", value: "short-sentence" },
  { label: "문장 대화 가능", value: "conversation" },
] as const;

export type GenderValue = (typeof GENDER_OPTIONS)[number]["value"];
export type SpeakingLevelValue =
  (typeof SPEAKING_LEVEL_OPTIONS)[number]["value"];

type FirstStepContentProps = {
  childName: string;
  birthDate: string;
  selectedGender: GenderValue;
  selectedSpeakingLevel: SpeakingLevelValue;
  onChangeChildName: (value: string) => void;
  onChangeBirthDate: (value: string) => void;
  onChangeGender: (value: GenderValue) => void;
  onChangeSpeakingLevel: (value: SpeakingLevelValue) => void;
};

export function FirstStepContent({
  childName,
  birthDate,
  selectedGender,
  selectedSpeakingLevel,
  onChangeChildName,
  onChangeBirthDate,
  onChangeGender,
  onChangeSpeakingLevel,
}: FirstStepContentProps) {
  return (
    <View className="pb-10">
      <Text className="typo-kid_23_b text-black_10">아이를 소개해주세요.</Text>

      <View className="mt-[50px]">
        <Text className="typo-kid_20_b text-black_10">아이의 정보</Text>

        <View className="mt-10 gap-10">
          <View>
            <FieldLabel label="아이 이름" />
            <InputBox
              containerClassName="mt-[10px]"
              onChangeText={onChangeChildName}
              placeholder="아이 이름을 입력해주세요."
              placeholderTextColor="#D0D0D0"
              value={childName}
            />
          </View>

          <View>
            <FieldLabel label="생년월일" />
            <InputBox
              containerClassName="mt-[10px]"
              keyboardType="number-pad"
              onChangeText={onChangeBirthDate}
              placeholder="생년월일을 입력해주세요."
              placeholderTextColor="#D0D0D0"
              value={birthDate}
            />
          </View>

          <View>
            <FieldLabel label="성별" />
            <DropDown
              containerClassName="mt-[10px]"
              onChange={(value) => onChangeGender(value as GenderValue)}
              options={[...GENDER_OPTIONS]}
              value={selectedGender}
            />
          </View>

          <View>
            <FieldLabel label="언어 발화 수준" />
            <DropDown
              containerClassName="mt-[10px]"
              onChange={(value) =>
                onChangeSpeakingLevel(value as SpeakingLevelValue)
              }
              options={[...SPEAKING_LEVEL_OPTIONS]}
              value={selectedSpeakingLevel}
            />
          </View>
        </View>
      </View>
    </View>
  );
}
