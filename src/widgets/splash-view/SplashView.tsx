import { useEffect, useState } from "react";
import { useHealthCheckQuery } from "@/features/health-check";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LogoIcon } from "@/shared/assets/icons";
import { ScreenPlaceholder } from "@/shared/ui";

const SPLASH_DELAY_MS = 1400;

export function SplashView() {
  const [hasSplashDelayPassed, setHasSplashDelayPassed] = useState(false);
  const {
    data: healthCheck,
    isError,
    isFetching,
    isSuccess,
    refetch,
  } = useHealthCheckQuery();

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setHasSplashDelayPassed(true);
    }, SPLASH_DELAY_MS);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!hasSplashDelayPassed || !isSuccess || healthCheck.status !== "ok") {
      return;
    }

    router.replace("/login");
  }, [hasSplashDelayPassed, healthCheck?.status, isSuccess]);

  const handleRetryHealthCheck = () => {
    void refetch();
  };

  if (isError && !isFetching) {
    return (
      <ScreenPlaceholder
        eyebrow="서버 연결 오류"
        title="서버에 연결하지 못했어요"
        description="백엔드 서버가 실행 중인지 확인한 뒤 다시 시도해주세요."
        actionLabel="다시 시도"
        onActionPress={handleRetryHealthCheck}
      />
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black_1" edges={["top", "bottom"]}>
      <StatusBar style="dark" />
      <View className="flex-1 overflow-hidden bg-black_1">
        <View className="absolute left-[-68px] top-8 h-[280px] w-[280px] rounded-full bg-[#FFF8DF] opacity-95" />
        <View className="absolute left-6 top-12 h-[320px] w-[320px] rounded-full bg-[#FFF3A2] opacity-28" />
        <View className="absolute right-[-72px] top-28 h-[250px] w-[250px] rounded-full bg-[#FFF8DF] opacity-90" />
        <View className="absolute bottom-[-64px] left-[-48px] h-[360px] w-[520px] rounded-full bg-[#DBFFB5] opacity-58" />
        <View className="absolute bottom-24 right-[-120px] h-[260px] w-[260px] rounded-full bg-[#FFF3A2] opacity-18" />

        <View className="flex-1 items-center justify-center px-6 pb-20">
          <LogoIcon height={134} width={200} />
          <Text className="mt-4 text-center typo-kid_18_b text-black_10">
            모든 아이의 이야기를 듣는 날까지
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}
