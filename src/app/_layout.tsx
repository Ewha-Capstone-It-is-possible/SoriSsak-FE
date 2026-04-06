import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { SafeAreaProvider } from "react-native-safe-area-context";
import QueryProvider from "../shared/providers/query/QueryProvider";
import "./global.css";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Pretendard: require("../shared/assets/fonts/PretendardVariable.ttf"),
    Cafe24Ssurround: require("../shared/assets/fonts/Cafe24Ssurround-v2.0.ttf"),
    Cafe24SsurroundAir: require("../shared/assets/fonts/Cafe24SsurroundAir-v1.1.ttf"),
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      void SplashScreen.hideAsync();
    }
  }, [fontError, fontsLoaded]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <QueryProvider>
        <Stack screenOptions={{ headerShown: false, animation: "fade" }} />
      </QueryProvider>
    </SafeAreaProvider>
  );
}
