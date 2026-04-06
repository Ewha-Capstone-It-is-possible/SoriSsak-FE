import type { PressableProps, ViewProps } from "react-native";

export type HeaderProps = Omit<ViewProps, "children"> & {
  label: string;
  showLeftArrow?: boolean;
  showRightArrow?: boolean;
  includeTopInset?: boolean;
  onPressLeftArrow?: () => void;
  onPressRightArrow?: () => void;
  leftArrowAccessibilityLabel?: string;
  rightArrowAccessibilityLabel?: string;
  containerClassName?: string;
  labelClassName?: string;
  arrowColor?: string;
  arrowSize?: number;
  arrowHitSlop?: PressableProps["hitSlop"];
};
