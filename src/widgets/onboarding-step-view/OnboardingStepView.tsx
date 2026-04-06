import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BottomNavBar, Button, DropDown, InputBox } from "@/shared/ui";
import { OnboardingStepHeader } from "./OnboardingStepHeader";

const TOTAL_ONBOARDING_STEPS = 5;
const SCROLL_BOTTOM_PADDING = 24;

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

type GenderValue = (typeof GENDER_OPTIONS)[number]["value"];
type SpeakingLevelValue = (typeof SPEAKING_LEVEL_OPTIONS)[number]["value"];

function FieldLabel({ label }: { label: string }) {
  return (
    <View className="flex-row items-center">
      <Text className="typo-kid_20_b text-black_10">{label}</Text>
      <Text className="ml-1 typo-kid_20_b text-error">*</Text>
    </View>
  );
}

function FirstStepContent({
  childName,
  birthDate,
  selectedGender,
  selectedSpeakingLevel,
  onChangeChildName,
  onChangeBirthDate,
  onChangeGender,
  onChangeSpeakingLevel,
}: {
  childName: string;
  birthDate: string;
  selectedGender: GenderValue;
  selectedSpeakingLevel: SpeakingLevelValue;
  onChangeChildName: (value: string) => void;
  onChangeBirthDate: (value: string) => void;
  onChangeGender: (value: GenderValue) => void;
  onChangeSpeakingLevel: (value: SpeakingLevelValue) => void;
}) {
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

function LaterStepContent({ currentStep }: { currentStep: number }) {
  const title =
    currentStep === 2
      ? "부모 정보를 입력해주세요."
      : "추가 정보를 입력해주세요.";

  return (
    <View className="flex-1 justify-center pb-10 pt-16">
      <Text className="typo-kid_23_b text-black_10">{title}</Text>
      <Text className="mt-4 typo-tx_16_md text-black_8">
        다음 단계 내용은 이어서 채울 수 있도록 구조만 먼저 연결해 두었습니다.
      </Text>
    </View>
  );
}

export function OnboardingStepView() {
  const { step } = useLocalSearchParams<{ step?: string | string[] }>();
  const resolvedStep = Array.isArray(step) ? step[0] : (step ?? "1");
  const parsedStep = Number.parseInt(resolvedStep, 10);
  const currentStep =
    Number.isNaN(parsedStep) || parsedStep < 1
      ? 1
      : Math.min(parsedStep, TOTAL_ONBOARDING_STEPS);

  const isFirstStep = currentStep === 1;
  const isLastStep = currentStep === TOTAL_ONBOARDING_STEPS;
  const [childName, setChildName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [selectedGender, setSelectedGender] = useState<GenderValue>("male");
  const [selectedSpeakingLevel, setSelectedSpeakingLevel] =
    useState<SpeakingLevelValue>("none");

  const moveToStep = (nextStep: number) => {
    router.replace({
      pathname: "/onboarding/[step]",
      params: { step: String(nextStep) },
    });
  };

  const handlePrevious = () => {
    if (isFirstStep) {
      router.replace("/login");
      return;
    }

    moveToStep(currentStep - 1);
  };

  const handleNext = () => {
    if (isLastStep) {
      router.replace("/children/speaking");
      return;
    }

    moveToStep(currentStep + 1);
  };

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <OnboardingStepHeader
          currentStep={currentStep}
          onPressBack={handlePrevious}
          title="온보딩"
          totalSteps={TOTAL_ONBOARDING_STEPS}
        />

        <View className="flex-1">
          <ScrollView
            className="flex-1"
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: SCROLL_BOTTOM_PADDING,
              paddingHorizontal: 30,
            }}
            alwaysBounceVertical
            keyboardDismissMode="on-drag"
            keyboardShouldPersistTaps="handled"
            overScrollMode="always"
            showsVerticalScrollIndicator={false}
          >
            {isFirstStep ? (
              <FirstStepContent
                birthDate={birthDate}
                childName={childName}
                onChangeBirthDate={setBirthDate}
                onChangeChildName={setChildName}
                onChangeGender={setSelectedGender}
                onChangeSpeakingLevel={setSelectedSpeakingLevel}
                selectedGender={selectedGender}
                selectedSpeakingLevel={selectedSpeakingLevel}
              />
            ) : (
              <LaterStepContent currentStep={currentStep} />
            )}
          </ScrollView>

          <BottomNavBar>
            {isFirstStep ? (
              <Button
                fullWidth
                label={isLastStep ? "시작하기" : "다음"}
                onPress={handleNext}
              />
            ) : (
              <>
                <Button
                  label="이전"
                  onPress={handlePrevious}
                  variant="secondary"
                  containerClassName="flex-1"
                />
                <Button
                  label={isLastStep ? "시작하기" : "다음"}
                  onPress={handleNext}
                  containerClassName="flex-1"
                />
              </>
            )}
          </BottomNavBar>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
