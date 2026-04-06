import type { ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

type AuthScreenProps = {
  children: ReactNode;
  contentClassName?: string;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

export function AuthScreen({
  children,
  contentClassName,
}: AuthScreenProps) {
  return (
    <SafeAreaView className="flex-1 bg-[#FFF8D8]" edges={["top", "bottom"]}>
      <StatusBar style="dark" />
      <View className="flex-1 overflow-hidden bg-[#FFF8D8]">
        <View className="absolute -top-16 left-[-32px] h-56 w-56 rounded-full bg-[#FFF0A6] opacity-75" />
        <View className="absolute top-24 right-[-88px] h-72 w-72 rounded-full bg-[#FFF6C7] opacity-90" />
        <View className="absolute bottom-[-150px] left-[-80px] h-[420px] w-[140%] rounded-full bg-[#EAF6B8]" />

        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          className="flex-1"
        >
          <ScrollView
            className="flex-1"
            contentContainerStyle={{ flexGrow: 1 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View
              className={joinClasses("flex-1 px-6 pb-8 pt-4", contentClassName)}
            >
              {children}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}
