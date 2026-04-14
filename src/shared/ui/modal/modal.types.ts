import type { ReactNode } from "react";
import type { ButtonVariant } from "../button/button.types";
import type { InputBoxProps } from "../input-box/inputBox.types";

export type BaseModalProps = {
  visible: boolean;
  onRequestClose: () => void;
  closeOnBackdropPress?: boolean;
  showCloseButton?: boolean;
  closeButtonAccessibilityLabel?: string;
  contentContainerClassName?: string;
  overlayClassName?: string;
  maxWidth?: number;
  children: ReactNode;
};

export type MessageModalProps = Omit<BaseModalProps, "children"> & {
  icon?: ReactNode;
  title: string;
  description?: string;
  primaryActionLabel?: string;
  onPrimaryActionPress?: () => void;
  primaryActionVariant?: ButtonVariant;
  primaryActionDisabled?: boolean;
  secondaryActionLabel?: string;
  onSecondaryActionPress?: () => void;
  secondaryActionVariant?: ButtonVariant;
  secondaryActionDisabled?: boolean;
  titleClassName?: string;
  descriptionClassName?: string;
};

export type InputModalProps = Omit<BaseModalProps, "children"> & {
  icon?: ReactNode;
  title: string;
  description?: string;
  value: string;
  onChangeText: NonNullable<InputBoxProps["onChangeText"]>;
  inputProps?: Omit<InputBoxProps, "value" | "onChangeText">;
  primaryActionLabel: string;
  onPrimaryActionPress?: () => void;
  primaryActionVariant?: ButtonVariant;
  primaryActionDisabled?: boolean;
  secondaryActionLabel?: string;
  onSecondaryActionPress?: () => void;
  secondaryActionVariant?: ButtonVariant;
  secondaryActionDisabled?: boolean;
  titleClassName?: string;
  descriptionClassName?: string;
};

export type SelectionModalOption = {
  id: string;
  label: string;
  leading?: ReactNode;
  selected?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
};

export type SelectionModalProps = Omit<BaseModalProps, "children"> & {
  icon?: ReactNode;
  title: string;
  description?: string;
  options: SelectionModalOption[];
  onOptionPress?: (option: SelectionModalOption) => void;
  inputValue?: string;
  onInputChangeText?: NonNullable<InputBoxProps["onChangeText"]>;
  inputProps?: Omit<InputBoxProps, "value" | "onChangeText">;
  emptyStateLabel?: string;
  listMaxHeight?: number;
  primaryActionLabel: string;
  onPrimaryActionPress?: () => void;
  primaryActionVariant?: ButtonVariant;
  primaryActionDisabled?: boolean;
  secondaryActionLabel?: string;
  onSecondaryActionPress?: () => void;
  secondaryActionVariant?: ButtonVariant;
  secondaryActionDisabled?: boolean;
  titleClassName?: string;
  descriptionClassName?: string;
};
