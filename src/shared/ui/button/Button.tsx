import type { ReactNode } from "react";
import { Pressable, Text, type PressableProps, View } from "react-native";
import type { ButtonVariant } from "./button.types";

type ButtonProps = Omit<PressableProps, "children"> & {
  label: string;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  isSelected?: boolean;
  icon?: ReactNode;
  containerClassName?: string;
  iconClassName?: string;
  textClassName?: string;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

function resolveContainerClassName(
  variant: ButtonVariant,
  isSelected: boolean,
  disabled: boolean,
) {
  if (disabled) {
    return variant === "outline" || variant === "secondary"
      ? "border border-black_6 bg-black_6"
      : "bg-black_6";
  }

  if (variant === "login") {
    return "bg-success_light";
  }

  if (variant === "outline") {
    return isSelected
      ? "border border-yellow_3 bg-black_1"
      : "border border-black_4 bg-black_1";
  }

  if (variant === "secondary") {
    return "border border-black_5 bg-black_3";
  }

  return "border border-yellow_3 bg-yellow_3";
}

function resolveTextClassName(
  variant: ButtonVariant,
  isSelected: boolean,
  disabled: boolean,
) {
  if (disabled) {
    return "text-black_1";
  }

  if (variant === "login") {
    return "text-black_1";
  }

  if (variant === "outline") {
    return isSelected ? "text-black_10" : "text-black_7";
  }

  return "text-black_10";
}

export function Button({
  label,
  variant = "primary",
  fullWidth = false,
  isSelected = false,
  icon,
  containerClassName,
  iconClassName,
  textClassName,
  disabled = false,
  accessibilityLabel,
  accessibilityRole,
  style,
  ...props
}: ButtonProps) {
  const isDisabled = disabled ?? false;

  return (
    <Pressable
      {...props}
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole={accessibilityRole ?? "button"}
      className={joinClasses(
        "h-[47px] min-w-[105px] flex-row items-center justify-center gap-[13px] rounded-[15px] px-5",
        resolveContainerClassName(variant, isSelected, isDisabled),
        fullWidth && "w-full min-w-0",
        containerClassName,
      )}
      disabled={isDisabled}
      style={(state) => {
        const opacityStyle = {
          opacity:
            variant === "login"
              ? isDisabled
                ? 1
                : state.pressed
                  ? 0.88
                  : 1
              : isDisabled
                ? 1
                : state.pressed
                  ? 0.8
                  : 1,
        };

        if (typeof style === "function") {
          return [opacityStyle, style(state)];
        }

        return [opacityStyle, style];
      }}
    >
      {icon ? (
        <View
          className={joinClasses(
            "h-4 w-4 items-center justify-center",
            iconClassName,
          )}
        >
          {icon}
        </View>
      ) : null}
      <Text
        className={joinClasses(
          "typo-kid_14_b",
          resolveTextClassName(variant, isSelected, isDisabled),
          textClassName,
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
