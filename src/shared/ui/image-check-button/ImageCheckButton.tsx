import { CheckIcon } from "@/shared/assets/icons";
import { useState } from "react";
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type PressableStateCallbackType,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import type {
  ImageCheckButtonProps,
  ImageCheckButtonSize,
} from "./imageCheckButton.types";

const DEFAULT_BORDER_COLOR = "#EAEAEA";
const DEFAULT_CHECKED_BORDER_COLOR = "#FFDE02";
const DEFAULT_CONTENT_COLOR = "#F5F5F5";
const DEFAULT_INDICATOR_COLOR = "#FFDE02";
const DEFAULT_IMAGE_OVERLAY_COLOR = "rgba(18, 18, 18, 0.28)";

const SIZE_CONFIG: Record<
  ImageCheckButtonSize,
  {
    defaultSizeClassName: string;
    borderRadius: number;
    contentInset: number;
    indicatorSize: number;
  }
> = {
  small: {
    defaultSizeClassName: "w-[47px]",
    borderRadius: 15,
    contentInset: 4,
    indicatorSize: 20,
  },
  large: {
    defaultSizeClassName: "w-[165px]",
    borderRadius: 30,
    contentInset: 4,
    indicatorSize: 56,
  },
};

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

function resolvePressableStyle(
  style: ImageCheckButtonProps["style"],
  state: PressableStateCallbackType,
) {
  if (typeof style === "function") {
    return style(state);
  }

  return style as StyleProp<ViewStyle>;
}

function clampColorChannel(value: number) {
  return Math.max(0, Math.min(255, Math.round(value)));
}

function darkenHexColor(hexColor: string, amount: number) {
  const normalizedHexColor = hexColor.replace("#", "");

  if (!/^[0-9A-Fa-f]{6}$/.test(normalizedHexColor)) {
    return hexColor;
  }

  const red = Number.parseInt(normalizedHexColor.slice(0, 2), 16);
  const green = Number.parseInt(normalizedHexColor.slice(2, 4), 16);
  const blue = Number.parseInt(normalizedHexColor.slice(4, 6), 16);

  const nextRed = clampColorChannel(red * (1 - amount));
  const nextGreen = clampColorChannel(green * (1 - amount));
  const nextBlue = clampColorChannel(blue * (1 - amount));

  return `#${[nextRed, nextGreen, nextBlue]
    .map((channel) => channel.toString(16).padStart(2, "0"))
    .join("")}`;
}

export function ImageCheckButton({
  checked,
  defaultChecked = false,
  onCheckedChange,
  size = "small",
  fillColor,
  checkedFillColor,
  imageSource,
  imageResizeMode = "contain",
  borderColor = DEFAULT_BORDER_COLOR,
  checkedBorderColor = DEFAULT_CHECKED_BORDER_COLOR,
  borderRadius,
  contentBorderRadius,
  contentInset,
  indicatorSize,
  indicatorColor = DEFAULT_INDICATOR_COLOR,
  indicatorIconColor,
  selectionOverlayColor,
  className,
  contentClassName,
  indicatorClassName,
  selectionOverlayClassName,
  indicatorIconProps,
  disabled = false,
  hitSlop = 8,
  onPress,
  onPressIn,
  onPressOut,
  accessibilityRole,
  style,
  ...props
}: ImageCheckButtonProps) {
  const sizeConfig = SIZE_CONFIG[size];
  const isDisabled = disabled ?? false;
  const isControlled = checked !== undefined;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const [isPressed, setIsPressed] = useState(false);
  const resolvedChecked = isControlled ? checked : internalChecked;
  const resolvedBorderRadius = borderRadius ?? sizeConfig.borderRadius;
  const resolvedContentInset = contentInset ?? sizeConfig.contentInset;
  const resolvedContentBorderRadius =
    contentBorderRadius ??
    Math.max(0, resolvedBorderRadius - resolvedContentInset);
  const resolvedIndicatorSize = indicatorSize ?? sizeConfig.indicatorSize;
  const derivedCheckedFillColor = fillColor
    ? darkenHexColor(fillColor, 0.28)
    : undefined;
  const resolvedFillColor = resolvedChecked
    ? (checkedFillColor ??
      derivedCheckedFillColor ??
      fillColor ??
      DEFAULT_CONTENT_COLOR)
    : (fillColor ?? DEFAULT_CONTENT_COLOR);
  const resolvedSelectionOverlayColor =
    resolvedChecked && imageSource
      ? (selectionOverlayColor ?? DEFAULT_IMAGE_OVERLAY_COLOR)
      : undefined;
  const resolvedIndicatorIconProps = indicatorIconColor
    ? { color: indicatorIconColor, ...indicatorIconProps }
    : indicatorIconProps;
  const pressableState: PressableStateCallbackType = {
    pressed: isPressed,
    hovered: false,
    focused: false,
  };

  const handlePress: NonNullable<PressableProps["onPress"]> = (event) => {
    const nextChecked = !resolvedChecked;

    if (!isControlled) {
      setInternalChecked(nextChecked);
    }

    onCheckedChange?.(nextChecked);
    onPress?.(event);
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
      accessibilityRole={accessibilityRole ?? "checkbox"}
      accessibilityState={{ checked: resolvedChecked, disabled: isDisabled }}
      className={joinClasses(
        "aspect-square self-start items-center justify-center overflow-hidden",
        sizeConfig.defaultSizeClassName,
        className,
      )}
      disabled={isDisabled}
      hitSlop={hitSlop}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        {
          aspectRatio: 1,
          borderRadius: resolvedBorderRadius,
          borderWidth: resolvedChecked ? 1.5 : 1,
          borderColor: resolvedChecked ? checkedBorderColor : borderColor,
          backgroundColor: resolvedChecked ? checkedBorderColor : "#FFFFFF",
          opacity: isDisabled ? 0.45 : isPressed ? 0.82 : 1,
        },
        resolvePressableStyle(style, pressableState),
      ]}
      {...props}
    >
      <View
        className={joinClasses(
          "items-center justify-center overflow-hidden",
          contentClassName,
        )}
        pointerEvents="none"
        style={[
          styles.content,
          {
            top: resolvedContentInset,
            right: resolvedContentInset,
            bottom: resolvedContentInset,
            left: resolvedContentInset,
            borderRadius: resolvedContentBorderRadius,
            backgroundColor: resolvedFillColor,
          },
        ]}
      >
        {imageSource ? (
          <Image
            resizeMode={imageResizeMode}
            source={imageSource}
            style={StyleSheet.absoluteFillObject}
          />
        ) : null}
        {resolvedSelectionOverlayColor ? (
          <View
            className={selectionOverlayClassName}
            style={[
              StyleSheet.absoluteFillObject,
              {
                backgroundColor: resolvedSelectionOverlayColor,
              },
            ]}
          />
        ) : null}
        {resolvedChecked ? (
          <View
            className={joinClasses(
              "items-center justify-center rounded-full",
              indicatorClassName,
            )}
            style={{
              width: resolvedIndicatorSize,
              height: resolvedIndicatorSize,
              backgroundColor: indicatorColor,
            }}
          >
            <CheckIcon
              height={Math.round(resolvedIndicatorSize * 0.44)}
              width={Math.round(resolvedIndicatorSize * 0.58)}
              {...resolvedIndicatorIconProps}
            />
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    alignSelf: "flex-start",
    justifyContent: "center",
    overflow: "hidden",
    position: "relative",
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    position: "absolute",
  },
});
