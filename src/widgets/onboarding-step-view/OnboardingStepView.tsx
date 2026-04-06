import { router, useLocalSearchParams } from "expo-router";
import { ScreenPlaceholder } from "@/shared/ui";

export function OnboardingStepView() {
  const { step } = useLocalSearchParams<{ step?: string | string[] }>();
  const resolvedStep = Array.isArray(step) ? step[0] : (step ?? "1");

  return (
    <ScreenPlaceholder
      eyebrow="Onboarding"
      title={`${resolvedStep}단계 온보딩`}
      description="온보딩은 `onboarding/[step]` 구조로 연결해두었습니다. 실제 단계별 내용을 여기에 채워 넣으면 됩니다."
      actionLabel="아동 말하기 화면 보기"
      onActionPress={() => {
        router.push("/children/speaking");
      }}
    />
  );
}
