import { Text, View, useWindowDimensions } from "react-native";
import { EyeIcon } from "@/shared/assets/icons";
import OnboardingImage1 from "@/shared/assets/images/onboarding3/on1.png";
import OnboardingImage2 from "@/shared/assets/images/onboarding3/on2.png";
import OnboardingImage3 from "@/shared/assets/images/onboarding3/on3.png";
import OnboardingImage4 from "@/shared/assets/images/onboarding3/on4.png";
import OnboardingImage5 from "@/shared/assets/images/onboarding3/on5.png";
import OnboardingImage6 from "@/shared/assets/images/onboarding3/on6.png";
import OnboardingImage7 from "@/shared/assets/images/onboarding3/on7.png";
import OnboardingImage8 from "@/shared/assets/images/onboarding3/on8.png";
import { ImageCheckButton } from "@/shared/ui";

const COGNITIVE_ASSESSMENT_GAP = 15;
const SCREEN_HORIZONTAL_PADDING = 30;

const COGNITIVE_ASSESSMENT_OPTIONS = [
  { source: OnboardingImage1, value: "on1" },
  { source: OnboardingImage2, value: "on2" },
  { source: OnboardingImage3, value: "on3" },
  { source: OnboardingImage4, value: "on4" },
  { source: OnboardingImage5, value: "on5" },
  { source: OnboardingImage6, value: "on6" },
  { source: OnboardingImage7, value: "on7" },
  { source: OnboardingImage8, value: "on8" },
] as const;

export type CognitiveAssessmentValue =
  (typeof COGNITIVE_ASSESSMENT_OPTIONS)[number]["value"];

type ThirdStepContentProps = {
  selectedCognitiveAssessments: CognitiveAssessmentValue[];
  onToggleCognitiveAssessment: (value: CognitiveAssessmentValue) => void;
};

export function ThirdStepContent({
  selectedCognitiveAssessments,
  onToggleCognitiveAssessment,
}: ThirdStepContentProps) {
  const { width } = useWindowDimensions();
  const cognitiveAssessmentImageSize =
    (width - SCREEN_HORIZONTAL_PADDING * 2 - COGNITIVE_ASSESSMENT_GAP * 3) / 4;

  return (
    <View className="pb-10">
      <View className="self-start rounded-full bg-[#DDF5D6] px-3 py-[7px]">
        <Text className="typo-caption_12_md text-[#7DA26F]">약 5분 소요</Text>
      </View>

      <Text className="mt-5 typo-kid_23_b text-black_10">인지 발달 평가</Text>
      <Text className="mt-5 typo-kid_20_b text-black_10">
        아이가 편안한 상태에서 진행해주세요
      </Text>

      <View className="mt-[50px] items-center">
        <EyeIcon color="#8EDCFF" height={51} width={66} />

        <View className="mt-5 flex-row items-center">
          <Text className="typo-kid_20_b text-black_10">
            사과를 모두 찾아보세요
          </Text>
          <Text className="ml-1 typo-kid_20_b text-error">*</Text>
        </View>

        <View
          className="mt-[15px] flex-row flex-wrap"
          style={{ columnGap: COGNITIVE_ASSESSMENT_GAP, rowGap: COGNITIVE_ASSESSMENT_GAP }}
        >
          {COGNITIVE_ASSESSMENT_OPTIONS.map(({ source, value }) => {
            return (
              <ImageCheckButton
                accessibilityLabel={`${value} 이미지 선택`}
                borderRadius={15}
                checked={selectedCognitiveAssessments.includes(value)}
                checkedBorderColor="#FFDE02"
                contentBorderRadius={15}
                contentInset={0}
                imageResizeMode="cover"
                imageSource={source}
                indicatorSize={20}
                key={value}
                onCheckedChange={() => onToggleCognitiveAssessment(value)}
                selectionOverlayColor="rgba(18, 18, 18, 0.18)"
                style={{
                  width: cognitiveAssessmentImageSize,
                  height: cognitiveAssessmentImageSize,
                }}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}
