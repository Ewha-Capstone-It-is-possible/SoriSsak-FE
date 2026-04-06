import type { ReactNode } from "react";
import { StatusBar } from "expo-status-bar";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Button } from "../button/Button";

type ScreenPlaceholderProps = {
  eyebrow?: string;
  title: string;
  description: string;
  actionLabel?: string;
  onActionPress?: () => void;
  secondaryActionLabel?: string;
  onSecondaryActionPress?: () => void;
  bottomBar?: ReactNode;
};

export function ScreenPlaceholder({
  eyebrow,
  title,
  description,
  actionLabel,
  onActionPress,
  secondaryActionLabel,
  onSecondaryActionPress,
  bottomBar,
}: ScreenPlaceholderProps) {
  return (
    <SafeAreaView
      className="flex-1 bg-black_2"
      edges={bottomBar ? ["top"] : ["top", "bottom"]}
    >
      <StatusBar style="dark" />
      <View className="flex-1">
        <View className="flex-1 justify-center px-6 py-6">
          <View className="rounded-[32px] bg-black_1 px-6 py-8">
            {eyebrow ? (
              <Text className="typo-caption_14_md text-yellow_3">
                {eyebrow}
              </Text>
            ) : null}
            <Text className="mt-4 typo-kid_30_b text-black_10">{title}</Text>
            <Text className="mt-4 typo-tx_16_md text-black_8">
              {description}
            </Text>
            {!bottomBar && actionLabel ? (
              <Button
                fullWidth
                label={actionLabel}
                onPress={onActionPress}
                containerClassName="mt-8 h-[54px] rounded-[20px]"
                textClassName="typo-kid_16_b"
              />
            ) : null}
            {!bottomBar && secondaryActionLabel ? (
              <Button
                fullWidth
                label={secondaryActionLabel}
                onPress={onSecondaryActionPress}
                variant="secondary"
                containerClassName="mt-3 h-[54px] rounded-[20px]"
                textClassName="typo-kid_16_b"
              />
            ) : null}
          </View>
        </View>
        {bottomBar}
      </View>
    </SafeAreaView>
  );
}
