import type { TextInputProps } from "react-native";

export type InputBoxState = "default" | "focused" | "error";

export type InputBoxProps = TextInputProps & {
  label?: string;
  errorMessage?: string;
  visualState?: InputBoxState;
  containerClassName?: string;
  labelClassName?: string;
  helperTextClassName?: string;
  focusedBorderClassName?: string;
};
