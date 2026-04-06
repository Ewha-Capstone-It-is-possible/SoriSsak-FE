import { useEffect } from "react";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LogoIcon } from "@/shared/assets/icons";

const splashDelayMs = 1400;

export function SplashView() {
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      router.replace("/login");
    }, splashDelayMs);

    return () => {
      clearTimeout(timeoutId);
    };
  }, []);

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
