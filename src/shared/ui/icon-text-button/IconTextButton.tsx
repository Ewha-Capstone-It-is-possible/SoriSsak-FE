import { useState } from "react";
import {
  Pressable,
  Text,
  View,
  type PressableProps,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import type { IconTextButtonProps } from "./iconTextButton.types";

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

function resolvePressableStyle(
  style: IconTextButtonProps["style"],
  state: PressableStateCallbackType,
) {
  if (typeof style === "function") {
    return style(state);
  }

  return style as StyleProp<ViewStyle>;
}

export function IconTextButton({
  label,
  icon,
  gap = 5,
  paddingHorizontal = 20,
  paddingVertical = 10,
  borderRadius = 15,
  containerClassName,
  iconClassName,
  textClassName,
  disabled = false,
  accessibilityLabel,
  accessibilityRole,
  hitSlop = 8,
  onPressIn,
  onPressOut,
  style,
  ...props
}: IconTextButtonProps) {
  const isDisabled = disabled ?? false;
  const [isPressed, setIsPressed] = useState(false);
  const pressableState: PressableStateCallbackType = {
    pressed: isPressed,
    hovered: false,
    focused: false,
  };

  const handlePressIn: NonNullable<PressableProps["onPressIn"]> = (event) => {
    setIsPressed(true);
    onPressIn?.(event);
  };

  const handlePressOut: NonNullable<PressableProps["onPressOut"]> = (event) => {
    setIsPressed(false);
    onPressOut?.(event);
  };

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole={accessibilityRole ?? "button"}
      className={joinClasses(
        "self-start overflow-hidden border border-black_4 bg-black_1",
        containerClassName,
      )}
      disabled={isDisabled}
      hitSlop={hitSlop}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        {
          borderRadius,
          opacity: isDisabled ? 0.45 : isPressed ? 0.8 : 1,
        },
        resolvePressableStyle(style, pressableState),
      ]}
      {...props}
    >
      <View
        className="flex-row items-center justify-center"
        pointerEvents="none"
        style={{
          paddingHorizontal,
          paddingVertical,
        }}
      >
        {icon ? (
          <View
            className={joinClasses(
              "items-center justify-center",
              iconClassName,
            )}
            style={{ marginRight: gap }}
          >
            {icon}
          </View>
        ) : null}
        <Text
          className={joinClasses(
            "typo-tx_14_bd text-black_10",
            isDisabled && "text-black_6",
            textClassName,
          )}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
