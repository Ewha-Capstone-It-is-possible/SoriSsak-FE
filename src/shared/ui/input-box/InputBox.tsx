import { forwardRef, useState } from "react";
import { Text, TextInput, type TextInputProps, View } from "react-native";
import {
  INPUT_BOX_ACTIVE_COLOR,
  INPUT_BOX_BORDER_CLASSNAME,
  INPUT_BOX_ERROR_COLOR,
  INPUT_BOX_PLACEHOLDER_COLOR,
} from "./inputBox.constants";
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
    className,
    onBlur,
    onFocus,
    placeholderTextColor = INPUT_BOX_PLACEHOLDER_COLOR,
    selectionColor = INPUT_BOX_ACTIVE_COLOR,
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
          "mt-[10px] h-[47px] rounded-[20px] border bg-black_1 px-5 py-0 typo-caption_14_rg text-black_10",
          INPUT_BOX_BORDER_CLASSNAME[resolvedState],
          className,
        )}
        cursorColor={
          cursorColor ??
          (resolvedState === "error"
            ? INPUT_BOX_ERROR_COLOR
            : INPUT_BOX_ACTIVE_COLOR)
        }
        onBlur={handleBlur}
        onFocus={handleFocus}
        placeholderTextColor={placeholderTextColor}
        selectionColor={selectionColor}
        style={{ textAlignVertical: "center" }}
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
