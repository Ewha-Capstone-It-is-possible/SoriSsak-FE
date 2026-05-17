import BlackImage from "@/shared/assets/images/BlackImage.png";
import CuteImage from "@/shared/assets/images/CuteImage.png";
import RedImage from "@/shared/assets/images/RedImage.png";
import {
  Button,
  CheckBoxWithLabel,
  ImageCheckButton,
  InputBox,
} from "@/shared/ui";
import { Text, View } from "react-native";
import { FieldLabel } from "../components/FieldLabel";

const REPORT_METHOD_OPTIONS = [
  { label: "앱 내 알림", value: "app" },
  { label: "이메일", value: "email" },
  { label: "SMS", value: "sms" },
] as const;

const IMAGE_MOOD_OPTIONS = [
  { label: "차분한 그림", source: BlackImage, value: "black" },
  { label: "밝고 귀여운 그림", source: CuteImage, value: "cute" },
  { label: "강한 색감의 그림", source: RedImage, value: "red" },
] as const;

const SENSITIVITY_OPTIONS = [
  { label: "청각", value: "hearing" },
  { label: "시각", value: "visual" },
  { label: "촉각(진동)", value: "touch" },
] as const;

export type ReportMethodValue = (typeof REPORT_METHOD_OPTIONS)[number]["value"];
export type ImageMoodValue = (typeof IMAGE_MOOD_OPTIONS)[number]["value"];
export type SensitivityValue = (typeof SENSITIVITY_OPTIONS)[number]["value"];

type SecondStepContentProps = {
  parentModeCode: string;
  selectedImageMood?: ImageMoodValue;
  selectedReportMethods: ReportMethodValue[];
  selectedSensitivities: SensitivityValue[];
  onChangeParentModeCode: (value: string) => void;
  onSelectImageMood: (value?: ImageMoodValue) => void;
  onToggleReportMethod: (value: ReportMethodValue) => void;
  onToggleSensitivity: (value: SensitivityValue) => void;
};

export function SecondStepContent({
  parentModeCode,
  selectedImageMood,
  selectedReportMethods,
  selectedSensitivities,
  onChangeParentModeCode,
  onSelectImageMood,
  onToggleReportMethod,
  onToggleSensitivity,
}: SecondStepContentProps) {
  return (
    <View className="pb-10">
      <Text className="typo-kid_23_b text-black_10">
        부모 정보 및 아이 추가 사항을 입력해주세요.
      </Text>

      <View className="mt-[50px]">
        <Text className="typo-kid_20_b text-black_10">부모 정보</Text>

        <View className="mt-10">
          <FieldLabel label="부모 모드 전환 비밀번호" />
          <InputBox
            containerClassName="mt-[10px]"
            inputMode="numeric"
            keyboardType="number-pad"
            maxLength={4}
            onChangeText={onChangeParentModeCode}
            placeholder="숫자 4자리를 입력해주세요."
            placeholderTextColor="#D0D0D0"
            value={parentModeCode}
          />
          <Text className="mt-[10px] typo-caption_12_md text-black_6">
            아이가 설정을 변경하지 못하도록 보호합니다
          </Text>
        </View>

        <View className="mt-10">
          <FieldLabel label="리포트 수신 방법 (복수 선택 가능)" />

          <View className="mt-5 gap-3">
            {REPORT_METHOD_OPTIONS.map(({ label, value }) => (
              <CheckBoxWithLabel
                checked={selectedReportMethods.includes(value)}
                key={value}
                label={label}
                labelClassName="typo-tx_16_md"
                onCheckedChange={() => onToggleReportMethod(value)}
              />
            ))}
          </View>
        </View>
      </View>

      <View className="mt-[60px]">
        <Text className="typo-kid_20_b text-black_10">아이 추가 사항</Text>
        <Text className="mt-4 typo-tx_16_md text-black_8">
          아이의 관심사에 맞춰 사용 환경을 제공합니다.
        </Text>

        <View className="mt-10">
          <FieldLabel label="좋아하는 그림의 분위기" />

          <View className="mt-5 flex-row items-center gap-[10px]">
            {IMAGE_MOOD_OPTIONS.map(({ label, source, value }) => (
              <View className="min-w-0 flex-1" key={value}>
                <ImageCheckButton
                  borderRadius={20}
                  checked={selectedImageMood === value}
                  className="min-w-0 w-auto"
                  contentBorderRadius={20}
                  contentInset={0}
                  imageResizeMode="cover"
                  imageSource={source}
                  indicatorSize={26}
                  onCheckedChange={(checked) =>
                    onSelectImageMood(checked ? value : undefined)
                  }
                  selectionOverlayColor="rgba(18, 18, 18, 0.18)"
                />
                <Text className="mt-3 text-center typo-caption_12_md text-black_7">
                  {label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-10">
          <FieldLabel label="이런 감각에 더 예민해요. (복수 선택 가능)" />

          <View className="mt-5 flex-row items-center gap-3">
            {SENSITIVITY_OPTIONS.map(({ label, value }) => (
              <Button
                containerClassName="min-w-0 flex-1"
                isSelected={selectedSensitivities.includes(value)}
                key={value}
                label={label}
                onPress={() => onToggleSensitivity(value)}
                textClassName="typo-caption_14_rg"
                variant="outline"
              />
            ))}
          </View>
        </View>
      </View>
    </View>
  );
}
