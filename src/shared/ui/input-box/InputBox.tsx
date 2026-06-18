import { forwardRef, useState } from "react";
import {
  Platform,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from "react-native";
import type { InputBoxProps } from "./inputBox.types";

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

export const InputBox = forwardRef<TextInput, InputBoxProps>(function InputBox(
  {
    label,
    errorMessage,
    visualState,
    containerClassName,
    labelClassName,
    helperTextClassName,
    focusedBorderClassName = "border-yellow_3",
    className,
    onBlur,
    onFocus,
    style,
    placeholderTextColor = "#BFBFBF",
    selectionColor = "#FFDE02",
    cursorColor,
    ...props
  },
  ref,
) {
  const [isFocused, setIsFocused] = useState(Boolean(props.autoFocus));

  const resolvedState =
    visualState ?? (errorMessage ? "error" : isFocused ? "focused" : "default");

  const handleFocus: NonNullable<TextInputProps["onFocus"]> = (event) => {
    setIsFocused(true);
    onFocus?.(event);
  };

  const handleBlur: NonNullable<TextInputProps["onBlur"]> = (event) => {
    setIsFocused(false);
    onBlur?.(event);
  };

  return (
    <View className={joinClasses("w-full", containerClassName)}>
      {label ? (
        <Text
          className={joinClasses("typo-kid_14_b text-black_10", labelClassName)}
        >
          {label}
        </Text>
      ) : null}
      <TextInput
        ref={ref}
        className={joinClasses(
          "h-[47px] rounded-[20px] border bg-black_1 px-5 py-0 typo-caption_14_rg text-black_10",
          label && "mt-[10px]",
          resolvedState === "error"
            ? "border-error"
            : resolvedState === "focused"
              ? focusedBorderClassName
              : "border-black_1",
          className,
        )}
        cursorColor={
          cursorColor ?? (resolvedState === "error" ? "#FE4E39" : "#FFDE02")
        }
        onBlur={handleBlur}
        onFocus={handleFocus}
        placeholderTextColor={placeholderTextColor}
        selectionColor={selectionColor}
        style={[
          {
            lineHeight: 17,
            paddingTop: 0,
            paddingBottom: 0,
            textAlignVertical: "center",
            ...(Platform.OS === "android" ? { includeFontPadding: false } : {}),
          },
          style,
        ]}
        {...props}
      />
      {errorMessage ? (
        <Text
          className={joinClasses(
            "mt-1 typo-caption_14_rg text-error",
            helperTextClassName,
          )}
        >
          {errorMessage}
        </Text>
      ) : null}
    </View>
  );
});
