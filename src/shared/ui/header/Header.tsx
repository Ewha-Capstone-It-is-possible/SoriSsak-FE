import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeftIcon, ArrowRightIcon } from "@/shared/assets/icons";
import type { HeaderProps } from "./header.types";

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

type ArrowButtonProps = {
  direction: "left" | "right";
  visible: boolean;
  onPress?: () => void;
  accessibilityLabel: string;
  alignClassName: "items-start" | "items-end";
  color: string;
  size: number;
  hitSlop: HeaderProps["arrowHitSlop"];
};

const ARROW_ICON_WIDTH_RATIO = 10 / 19;
const HEADER_VERTICAL_PADDING = 15;

function ArrowButton({
  direction,
  visible,
  onPress,
  accessibilityLabel,
  alignClassName,
  color,
  size,
  hitSlop,
}: ArrowButtonProps) {
  const iconWidth = size * ARROW_ICON_WIDTH_RATIO;

  return (
    <View className={joinClasses("w-11 justify-center", alignClassName)}>
      {visible ? (
        onPress ? (
          <Pressable
            accessibilityLabel={accessibilityLabel}
            accessibilityRole="button"
            className="h-11 w-11 items-center justify-center"
            hitSlop={hitSlop}
            onPress={onPress}
            style={({ pressed }) => ({
              opacity: pressed ? 0.72 : 1,
            })}
          >
            {direction === "left" ? (
              <ArrowLeftIcon color={color} height={size} width={iconWidth} />
            ) : (
              <ArrowRightIcon color={color} height={size} width={iconWidth} />
            )}
          </Pressable>
        ) : (
          <View className="h-11 w-11 items-center justify-center">
            {direction === "left" ? (
              <ArrowLeftIcon color={color} height={size} width={iconWidth} />
            ) : (
              <ArrowRightIcon color={color} height={size} width={iconWidth} />
            )}
          </View>
        )
      ) : null}
    </View>
  );
}

export function Header({
  label,
  showLeftArrow = false,
  showRightArrow = false,
  includeTopInset = false,
  onPressLeftArrow,
  onPressRightArrow,
  leftArrowAccessibilityLabel = "뒤로가기",
  rightArrowAccessibilityLabel = "다음",
  containerClassName,
  labelClassName,
  arrowColor = "#121212",
  arrowSize = 19,
  arrowHitSlop = 8,
  style,
  ...props
}: HeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className={joinClasses(
        "min-h-14 flex-row items-center bg-yellow_1 px-5 py-[15px]",
        containerClassName,
      )}
      style={[
        includeTopInset
          ? {
              paddingTop: insets.top + HEADER_VERTICAL_PADDING,
            }
          : undefined,
        style,
      ]}
      {...props}
    >
      <ArrowButton
        accessibilityLabel={leftArrowAccessibilityLabel}
        alignClassName="items-start"
        color={arrowColor}
        direction="left"
        hitSlop={arrowHitSlop}
        onPress={onPressLeftArrow}
        size={arrowSize}
        visible={showLeftArrow}
      />
      <View className="flex-1 items-center justify-center px-3">
        <Text
          accessibilityRole="header"
          className={joinClasses(
            "w-full text-center typo-tx_18_bd text-black_10",
            labelClassName,
          )}
          numberOfLines={1}
        >
          {label}
        </Text>
      </View>
      <ArrowButton
        accessibilityLabel={rightArrowAccessibilityLabel}
        alignClassName="items-end"
        color={arrowColor}
        direction="right"
        hitSlop={arrowHitSlop}
        onPress={onPressRightArrow}
        size={arrowSize}
        visible={showRightArrow}
      />
    </View>
  );
}
