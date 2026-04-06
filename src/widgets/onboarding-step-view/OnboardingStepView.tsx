import { router, useLocalSearchParams } from "expo-router";
import { BottomNavBar, Button, ScreenPlaceholder } from "@/shared/ui";

const TOTAL_ONBOARDING_STEPS = 3;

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

  const moveToStep = (nextStep: number) => {
    router.replace({
      pathname: "/onboarding/[step]",
      params: { step: String(nextStep) },
    });
  };

  const handlePrevious = () => {
    if (isFirstStep) {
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
    <ScreenPlaceholder
      eyebrow="Onboarding"
      title={`${currentStep}단계 온보딩`}
      description="하단 네비게이션 바를 먼저 붙여 두었습니다. 단계별 콘텐츠를 채워 넣으면 첫 단계는 단일 버튼, 이후 단계는 이전/다음 버튼 조합으로 그대로 사용할 수 있습니다."
      bottomBar={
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
      }
    />
  );
}
