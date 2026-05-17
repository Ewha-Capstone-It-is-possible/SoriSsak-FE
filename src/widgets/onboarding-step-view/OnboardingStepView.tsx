import { DEMO_ONBOARDING_DATA } from "@/shared/configs";
import { BottomNavBar, Button } from "@/shared/ui";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
  type VoiceAgeValue,
  type VoiceGenderValue,
  type VoiceSpeedValue,
} from "./steps/FifthStepContent";
import {
  FourthStepContent,
  type FavoriteWordValue,
  type FrequentPhraseValue,
  type RecommendedWordValue,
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
const ONBOARDING_STEPS = [1, 2, 3, 4, 5] as const;
const LAST_ONBOARDING_STEP = ONBOARDING_STEPS[ONBOARDING_STEPS.length - 1];

export function OnboardingStepView() {
  const { step } = useLocalSearchParams<{
    step?: string | string[];
  }>();
  const resolvedStep = Array.isArray(step) ? step[0] : (step ?? "1");
  const parsedStep = Number.parseInt(resolvedStep, 10);
  const fallbackStep = ONBOARDING_STEPS[0];
  const currentStep = ONBOARDING_STEPS.includes(
    parsedStep as (typeof ONBOARDING_STEPS)[number],
  )
    ? parsedStep
    : parsedStep > LAST_ONBOARDING_STEP
      ? LAST_ONBOARDING_STEP
      : fallbackStep;
  const currentStepIndex = ONBOARDING_STEPS.indexOf(
    currentStep as (typeof ONBOARDING_STEPS)[number],
  );
  const currentProgressStep = currentStepIndex + 1;

  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === ONBOARDING_STEPS.length - 1;

  const [childName, setChildName] = useState(DEMO_ONBOARDING_DATA.child.name);
  const [birthDate, setBirthDate] = useState(
    DEMO_ONBOARDING_DATA.child.birthDate,
  );
  const [selectedGender, setSelectedGender] = useState<GenderValue>("male");
  const [selectedSpeakingLevel, setSelectedSpeakingLevel] =
    useState<SpeakingLevelValue>("none");

  const [parentModeCode, setParentModeCode] = useState(
    DEMO_ONBOARDING_DATA.onboarding.parentModeCode,
  );
  const [selectedImageMood, setSelectedImageMood] = useState<
    ImageMoodValue | undefined
  >(DEMO_ONBOARDING_DATA.onboarding.imageMood);
  const [selectedReportMethods, setSelectedReportMethods] = useState<
    ReportMethodValue[]
  >([...DEMO_ONBOARDING_DATA.onboarding.reportMethods]);
  const [selectedSensitivities, setSelectedSensitivities] = useState<
    SensitivityValue[]
  >([...DEMO_ONBOARDING_DATA.onboarding.sensitivities]);

  const [selectedCognitiveAssessments, setSelectedCognitiveAssessments] =
    useState<CognitiveAssessmentValue[]>([]);

  const [frequentPhraseInput, setFrequentPhraseInput] = useState("");
  const [customFrequentPhrases, setCustomFrequentPhrases] = useState<string[]>(
    [],
  );
  const [selectedFrequentPhrases, setSelectedFrequentPhrases] = useState<
    FrequentPhraseValue[]
  >([...DEMO_ONBOARDING_DATA.onboarding.frequentPhrases]);
  const [selectedFavoriteWords, setSelectedFavoriteWords] = useState<
    FavoriteWordValue[]
  >([...DEMO_ONBOARDING_DATA.onboarding.favoriteWords]);
  const [selectedRecommendedWords, setSelectedRecommendedWords] = useState<
    RecommendedWordValue[]
  >([...DEMO_ONBOARDING_DATA.onboarding.recommendedWords]);

  const [selectedProfileColor, setSelectedProfileColor] = useState<
    ProfileColorValue | undefined
  >(DEMO_ONBOARDING_DATA.onboarding.profileColor);
  const [selectedProfilePhotoOption, setSelectedProfilePhotoOption] = useState<
    ProfilePhotoOption | undefined
  >(DEMO_ONBOARDING_DATA.onboarding.profilePhotoOption);
  const [selectedVoiceGender, setSelectedVoiceGender] = useState<
    VoiceGenderValue | undefined
  >(DEMO_ONBOARDING_DATA.onboarding.voiceGender);
  const [selectedVoiceAge, setSelectedVoiceAge] = useState<
    VoiceAgeValue | undefined
  >(DEMO_ONBOARDING_DATA.onboarding.voiceAge);
  const [selectedVoiceSpeed, setSelectedVoiceSpeed] = useState<
    VoiceSpeedValue | undefined
  >(DEMO_ONBOARDING_DATA.onboarding.voiceSpeed);

  const moveToStep = (nextStep: number) => {
    router.replace({
      pathname: "/onboarding/[step]",
      params: {
        step: `${nextStep}`,
      },
    });
  };

  const handlePrevious = () => {
    if (isFirstStep) {
      router.replace("/login");
      return;
    }

    moveToStep(ONBOARDING_STEPS[currentStepIndex - 1]);
  };

  const handleNext = () => {
    if (isLastStep) {
      router.replace("/children/speaking");
      return;
    }

    moveToStep(ONBOARDING_STEPS[currentStepIndex + 1]);
  };

  const handleToggleReportMethod = (nextValue: ReportMethodValue) => {
    setSelectedReportMethods((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleToggleSensitivity = (nextValue: SensitivityValue) => {
    setSelectedSensitivities((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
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

  const handleToggleFrequentPhrase = (nextValue: FrequentPhraseValue) => {
    setSelectedFrequentPhrases((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleToggleFavoriteWord = (nextValue: FavoriteWordValue) => {
    setSelectedFavoriteWords((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleToggleRecommendedWord = (nextValue: RecommendedWordValue) => {
    setSelectedRecommendedWords((currentValues) =>
      currentValues.includes(nextValue)
        ? currentValues.filter((value) => value !== nextValue)
        : [...currentValues, nextValue],
    );
  };

  const handleSelectVoiceGender = (nextValue: VoiceGenderValue) => {
    setSelectedVoiceGender(nextValue);
  };

  const handleSelectVoiceAge = (nextValue: VoiceAgeValue) => {
    setSelectedVoiceAge(nextValue);
  };

  const handleSelectVoiceSpeed = (nextValue: VoiceSpeedValue) => {
    setSelectedVoiceSpeed(nextValue);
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
            selectedSensitivities={selectedSensitivities}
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
            onToggleFavoriteWord={handleToggleFavoriteWord}
            onToggleFrequentPhrase={handleToggleFrequentPhrase}
            onToggleRecommendedWord={handleToggleRecommendedWord}
            selectedFavoriteWords={selectedFavoriteWords}
            selectedFrequentPhrases={selectedFrequentPhrases}
            selectedRecommendedWords={selectedRecommendedWords}
          />
        );

      case 5:
        return (
          <FifthStepContent
            onSelectProfileColor={setSelectedProfileColor}
            onSelectProfilePhotoOption={setSelectedProfilePhotoOption}
            onSelectVoiceAge={handleSelectVoiceAge}
            onSelectVoiceGender={handleSelectVoiceGender}
            onSelectVoiceSpeed={handleSelectVoiceSpeed}
            selectedProfileColor={selectedProfileColor}
            selectedProfilePhotoOption={selectedProfilePhotoOption}
            selectedVoiceAge={selectedVoiceAge}
            selectedVoiceGender={selectedVoiceGender}
            selectedVoiceSpeed={selectedVoiceSpeed}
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
          totalSteps={ONBOARDING_STEPS.length}
        />

        <View className="flex-1">
          <ScrollView
            alwaysBounceVertical
            className="flex-1"
            contentContainerStyle={{
              flexGrow: 1,
              paddingBottom: SCROLL_BOTTOM_PADDING,
              paddingHorizontal: 30,
            }}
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
                  containerClassName="flex-1"
                  label="이전"
                  onPress={handlePrevious}
                  variant="secondary"
                />
                <Button
                  containerClassName="flex-1"
                  label="다음"
                  onPress={handleNext}
                />
              </>
            )}
          </BottomNavBar>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
