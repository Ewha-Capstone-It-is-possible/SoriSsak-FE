import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import type { ReactNode } from "react";
import {
  ScrollView,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ParentsBottomNav,
  type ParentsTabKey,
} from "../parents-bottom-nav/ParentsBottomNav";
import { ProfileRoleHeader } from "../profile-role-header/ProfileRoleHeader";

type ParentsScreenScaffoldProps = {
  activeTab: ParentsTabKey;
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

export function ParentsScreenScaffold({
  activeTab,
  children,
  contentContainerStyle,
}: ParentsScreenScaffoldProps) {
  return (
    <SafeAreaView className="flex-1 bg-[#FCFCF8]" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-[#FCFCF8]">
        <ScrollView
          className="flex-1"
          contentContainerStyle={[{ paddingBottom: 32 }, contentContainerStyle]}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-4 pt-4">
            <ProfileRoleHeader
              activeRole="parents"
              onChildrenPress={() => {
                router.replace("/children/speaking");
              }}
              onParentsPress={() => {
                router.replace("/parents/home");
              }}
            />
            <View className="mt-8">{children}</View>
          </View>
        </ScrollView>

        <ParentsBottomNav activeTab={activeTab} />
      </View>
    </SafeAreaView>
  );
}
