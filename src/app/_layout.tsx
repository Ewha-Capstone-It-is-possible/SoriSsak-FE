import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import QueryProvider from "../shared/providers/query/QueryProvider";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <QueryProvider>
        <Stack />
      </QueryProvider>
    </SafeAreaProvider>
  );
}
