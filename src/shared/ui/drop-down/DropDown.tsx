import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ChevronIcon } from "@/shared/assets/icons";

export type DropDownOptionValue = string | number;

export type DropDownVisualState = "default" | "error";

export type DropDownOption<Value extends DropDownOptionValue = string> = {
  label: string;
  value: Value;
};

export type DropDownProps<Value extends DropDownOptionValue = string> = {
  label?: string;
  placeholder?: string;
  options: DropDownOption<Value>[];
  value?: Value;
  defaultValue?: Value;
  onChange?: (value: Value, option: DropDownOption<Value>) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  hideSelectedOption?: boolean;
  disabled?: boolean;
  errorMessage?: string;
  visualState?: DropDownVisualState;
  containerClassName?: string;
  labelClassName?: string;
  helperTextClassName?: string;
  triggerClassName?: string;
  textClassName?: string;
  listClassName?: string;
  optionClassName?: string;
  optionTextClassName?: string;
  testID?: string;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

const styles = StyleSheet.create({
  openShadow: {
    elevation: 8,
    shadowColor: "#121212",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.08,
    shadowRadius: 24,
  },
});

export function DropDown<Value extends DropDownOptionValue = string>({
  label,
  placeholder,
  options,
  value,
  defaultValue,
  onChange,
  open,
  defaultOpen = false,
  onOpenChange,
  hideSelectedOption = true,
  disabled = false,
  errorMessage,
  visualState,
  containerClassName,
  labelClassName,
  helperTextClassName,
  triggerClassName,
  textClassName,
  listClassName,
  optionClassName,
  optionTextClassName,
  testID,
}: DropDownProps<Value>) {
  const isValueControlled = value !== undefined;
  const isOpenControlled = open !== undefined;

  const [internalValue, setInternalValue] = useState<Value | undefined>(
    defaultValue,
  );
  const [internalOpen, setInternalOpen] = useState(defaultOpen);

  const selectedValue = isValueControlled ? value : internalValue;
  const isOpen = isOpenControlled ? open : internalOpen;

  const selectedOption = options.find(
    (option) => option.value === selectedValue,
  );

  const selectableOptions =
    hideSelectedOption && selectedOption
      ? options.filter((option) => option.value !== selectedOption.value)
      : options;

  const resolvedState = visualState ?? (errorMessage ? "error" : "default");
  const borderClassName =
    resolvedState === "error" ? "border-error" : "border-black_1";

  const setOpen = (nextOpen: boolean) => {
    if (!isOpenControlled) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  const handleToggle = () => {
    if (disabled) {
      return;
    }

    if (!isOpen && selectableOptions.length === 0) {
      return;
    }

    setOpen(!isOpen);
  };

  const handleSelect = (option: DropDownOption<Value>) => {
    if (!isValueControlled) {
      setInternalValue(option.value);
    }

    onChange?.(option.value, option);
    setOpen(false);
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
      <View
        className={label ? "mt-[10px]" : undefined}
        style={isOpen ? styles.openShadow : undefined}
      >
        <View
          className={joinClasses(
            "overflow-hidden rounded-[20px] border bg-black_1",
            borderClassName,
            disabled && "opacity-50",
          )}
        >
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ disabled, expanded: isOpen }}
            className={joinClasses(
              "min-h-[47px] flex-row items-center px-5 py-3",
              triggerClassName,
            )}
            disabled={disabled}
            onPress={handleToggle}
            testID={testID}
          >
            <Text
              className={joinClasses(
                "flex-1 pr-3 typo-caption_14_rg",
                selectedOption ? "text-black_10" : "text-black_6",
                textClassName,
              )}
              numberOfLines={1}
            >
              {selectedOption?.label ?? placeholder}
            </Text>
            <ChevronIcon direction={isOpen ? "up" : "down"} />
          </Pressable>
          {isOpen && selectableOptions.length > 0 ? (
            <View
              className={joinClasses("gap-[10px] px-5 pb-4", listClassName)}
            >
              {selectableOptions.map((option) => (
                <Pressable
                  accessibilityRole="button"
                  className={joinClasses("py-1", optionClassName)}
                  key={String(option.value)}
                  onPress={() => handleSelect(option)}
                >
                  <Text
                    className={joinClasses(
                      "typo-caption_14_rg text-black_6",
                      optionTextClassName,
                    )}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          ) : null}
        </View>
      </View>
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
}
