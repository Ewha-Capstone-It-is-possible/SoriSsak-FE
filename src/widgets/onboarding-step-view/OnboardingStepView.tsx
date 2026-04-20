import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BottomNavBar, Button } from "@/shared/ui";
import { OnboardingStepHeader } from "./OnboardingStepHeader";
import {
  FirstStepContent,
  type GenderValue,
  type SpeakingLevelValue,
} from "./steps/FirstStepContent";
import {
  FifthStepContent,
  type ProfileColorValue,
  type ProfilePhotoOption,
  type VoiceSettingValue,
} from "./steps/FifthStepContent";
import {
  FourthStepContent,
  type FavoriteCategoryValue,
  type RecommendedPhraseValue,
} from "./steps/FourthStepContent";
import {
  SecondStepContent,
  type ImageMoodValue,
  type ReportMethodValue,
  type SensitivityValue,
} from "./steps/SecondStepContent";
import {
  ThirdStepContent,
  type CognitiveAssessmentValue,
} from "./steps/ThirdStepContent";

const SCROLL_BOTTOM_PADDING = 24;
const DEFAULT_ONBOARDING_STEPS = [1, 2, 3, 4, 5] as const;
const SHORT_ONBOARDING_STEPS = [1, 2, 4] as const;

export function OnboardingStepView() {
  const { flow, step } = useLocalSearchParams<{
    flow?: string | string[];
    step?: string | string[];
  }>();
  const resolvedStep = Array.isArray(step) ? step[0] : (step ?? "1");
  const resolvedFlow = Array.isArray(flow) ? flow[0] : flow;
  const isShortFlow = resolvedFlow === "short";
  const flowSteps = isShortFlow
    ? SHORT_ONBOARDING_STEPS
    : DEFAULT_ONBOARDING_STEPS;
  const parsedStep = Number.parseInt(resolvedStep, 10);
  const fallbackStep = flowSteps[0];
  const currentStep = flowSteps.includes(parsedStep as (typeof flowSteps)[number])
    ? parsedStep
    : fallbackStep;
  const currentStepIndex = flowSteps.indexOf(
    currentStep as (typeof flowSteps)[number],
  );
  const currentProgressStep = currentStepIndex + 1;

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === flowSteps.length - 1;

  const [childName, setChildName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [selectedGender, setSelectedGender] = useState<GenderValue>("male");
  const [selectedSpeakingLevel, setSelectedSpeakingLevel] =
    useState<SpeakingLevelValue>("none");

  const [parentModeCode, setParentModeCode] = useState("");
  const [selectedImageMood, setSelectedImageMood] =
    useState<ImageMoodValue>();
  const [selectedReportMethods, setSelectedReportMethods] = useState<
    ReportMethodValue[]
  >(["app"]);
  const [selectedSensitivity, setSelectedSensitivity] =
    useState<SensitivityValue>();

  const [selectedCognitiveAssessments, setSelectedCognitiveAssessments] =
    useState<CognitiveAssessmentValue[]>([]);

  const [frequentPhraseInput, setFrequentPhraseInput] = useState("");
  const [customFrequentPhrases, setCustomFrequentPhrases] = useState<string[]>(
    [],
  );
  const [selectedFavoriteCategories, setSelectedFavoriteCategories] = useState<
    FavoriteCategoryValue[]
  >([]);
  const [selectedRecommendedPhrases, setSelectedRecommendedPhrases] = useState<
    RecommendedPhraseValue[]
  >([]);

  const [selectedProfileColor, setSelectedProfileColor] =
    useState<ProfileColorValue>();
  const [selectedProfilePhotoOption, setSelectedProfilePhotoOption] =
    useState<ProfilePhotoOption>();
  const [selectedVoiceSettings, setSelectedVoiceSettings] = useState<
    VoiceSettingValue[]
  >([]);

  const moveToStep = (nextStep: number) => {
    router.replace({
      pathname: "/onboarding/[step]",
      params: {
        ...(isShortFlow ? { flow: "short" } : {}),
        step: String(nextStep),
      },
    });
  };

  const handlePrevious = () => {
    if (isFirstStep) {
      router.replace("/login");
      return;
    }

    moveToStep(flowSteps[currentStepIndex - 1]);
  };

  const handleNext = () => {
    if (isLastStep) {
      router.replace("/children/speaking");
      return;
    }

    moveToStep(flowSteps[currentStepIndex + 1]);
  };

  const handleToggleReportMethod = (nextValue: ReportMethodValue) => {
    setSelectedReportMethods((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleToggleSensitivity = (nextValue: SensitivityValue) => {
    setSelectedSensitivity((currentValue) =>
      currentValue === nextValue ? undefined : nextValue,
    );
  };

  const handleToggleCognitiveAssessment = (
    nextValue: CognitiveAssessmentValue,
  ) => {
    setSelectedCognitiveAssessments((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleAddFrequentPhrase = () => {
    const normalizedPhrase = frequentPhraseInput.trim();

    if (!normalizedPhrase) {
      return;
    }

    setCustomFrequentPhrases((currentValues) =>
      currentValues.includes(normalizedPhrase)
        ? currentValues
        : [...currentValues, normalizedPhrase],
    );
    setFrequentPhraseInput("");
  };

  const handleToggleFavoriteCategory = (nextValue: FavoriteCategoryValue) => {
    setSelectedFavoriteCategories((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleToggleRecommendedPhrase = (
    nextValue: RecommendedPhraseValue,
  ) => {
    setSelectedRecommendedPhrases((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleToggleVoiceSetting = (nextValue: VoiceSettingValue) => {
    setSelectedVoiceSettings((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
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
        );
      case 2:
        return (
          <SecondStepContent
            onChangeParentModeCode={setParentModeCode}
            onSelectImageMood={setSelectedImageMood}
            onToggleReportMethod={handleToggleReportMethod}
            onToggleSensitivity={handleToggleSensitivity}
            parentModeCode={parentModeCode}
            selectedImageMood={selectedImageMood}
            selectedReportMethods={selectedReportMethods}
            selectedSensitivity={selectedSensitivity}
          />
        );
      case 3:
        return (
          <ThirdStepContent
            onToggleCognitiveAssessment={handleToggleCognitiveAssessment}
            selectedCognitiveAssessments={selectedCognitiveAssessments}
          />
        );
      case 4:
        return (
          <FourthStepContent
            customFrequentPhrases={customFrequentPhrases}
            frequentPhraseInput={frequentPhraseInput}
            onAddFrequentPhrase={handleAddFrequentPhrase}
            onChangeFrequentPhraseInput={setFrequentPhraseInput}
            onToggleFavoriteCategory={handleToggleFavoriteCategory}
            onToggleRecommendedPhrase={handleToggleRecommendedPhrase}
            selectedFavoriteCategories={selectedFavoriteCategories}
            selectedRecommendedPhrases={selectedRecommendedPhrases}
          />
        );
      case 5:
        return (
          <FifthStepContent
            onSelectProfileColor={setSelectedProfileColor}
            onSelectProfilePhotoOption={setSelectedProfilePhotoOption}
            onToggleVoiceSetting={handleToggleVoiceSetting}
            selectedProfileColor={selectedProfileColor}
            selectedProfilePhotoOption={selectedProfilePhotoOption}
            selectedVoiceSettings={selectedVoiceSettings}
          />
        );
      default:
        return null;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <OnboardingStepHeader
          currentStep={currentProgressStep}
          onPressBack={handlePrevious}
          title="온보딩"
          totalSteps={flowSteps.length}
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
            {renderStepContent()}
          </ScrollView>

          <BottomNavBar>
            {isFirstStep ? (
              <Button fullWidth label="다음" onPress={handleNext} />
            ) : (
              <>
                <Button
                  label="이전"
                  onPress={handlePrevious}
                  variant="secondary"
                  containerClassName="flex-1"
                />
                <Button
                  label="다음"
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
