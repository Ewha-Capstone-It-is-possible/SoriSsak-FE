import type {
  ImageProps,
  ImageSourcePropType,
  PressableProps,
} from "react-native";
import type { SvgProps } from "react-native-svg";

export type ImageCheckButtonSize = "small" | "large";

export type ImageCheckButtonProps = Omit<PressableProps, "children"> & {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  size?: ImageCheckButtonSize;
  fillColor?: string;
  checkedFillColor?: string;
  imageSource?: ImageSourcePropType;
  imageResizeMode?: ImageProps["resizeMode"];
  borderColor?: string;
  checkedBorderColor?: string;
  borderRadius?: number;
  contentBorderRadius?: number;
  contentInset?: number;
  indicatorSize?: number;
  indicatorColor?: string;
  indicatorIconColor?: string;
  selectionOverlayColor?: string;
  contentClassName?: string;
  indicatorClassName?: string;
  selectionOverlayClassName?: string;
  indicatorIconProps?: SvgProps;
};
