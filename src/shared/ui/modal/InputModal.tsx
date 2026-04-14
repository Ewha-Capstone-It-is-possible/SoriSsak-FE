import GreenSvg from "@/shared/assets/icons/Green.svg";
import { Text, View } from "react-native";
import { Button } from "../button/Button";
import { InputBox } from "../input-box/InputBox";
import type { InputModalProps } from "./modal.types";
import { BaseModal } from "./BaseModal";

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

export function InputModal({
  icon,
  title,
  description,
  value,
  onChangeText,
  inputProps,
  primaryActionLabel,
  onPrimaryActionPress,
  primaryActionVariant = "primary",
  primaryActionDisabled = false,
  secondaryActionLabel,
  onSecondaryActionPress,
  secondaryActionVariant = "secondary",
  secondaryActionDisabled = false,
  titleClassName,
  descriptionClassName,
  showCloseButton = true,
  closeOnBackdropPress = false,
  ...baseModalProps
}: InputModalProps) {
  const hasSecondaryAction = Boolean(secondaryActionLabel);
  const inputContainerClassName = inputProps?.containerClassName;
  const inputClassName = inputProps?.className;
  const resolvedIcon = icon ?? <GreenSvg height={42} width={40} />;

  return (
    <BaseModal
      closeOnBackdropPress={closeOnBackdropPress}
      showCloseButton={showCloseButton}
      {...baseModalProps}
    >
      <View className="items-center">
        <View className="mb-5">{resolvedIcon}</View>

        <Text
          className={joinClasses(
            "text-center typo-kid_23_b text-black_10",
            titleClassName,
          )}
        >
          {title}
        </Text>

        {description ? (
          <Text
            className={joinClasses(
              "mt-3 text-center typo-caption_14_rg text-black_8",
              descriptionClassName,
            )}
          >
            {description}
          </Text>
        ) : null}
      </View>

      <InputBox
        {...inputProps}
        className={joinClasses(
          "h-[55px] rounded-[20px] border-black_4 bg-black_2 px-5 typo-tx_16_md text-black_10",
          inputClassName,
        )}
        containerClassName={joinClasses("mt-6", inputContainerClassName)}
        onChangeText={onChangeText}
        value={value}
      />

      <View
        className={joinClasses(
          "mt-6",
          hasSecondaryAction ? "flex-row gap-3" : "gap-0",
        )}
      >
        {secondaryActionLabel ? (
          <Button
            containerClassName="flex-1"
            disabled={secondaryActionDisabled}
            label={secondaryActionLabel}
            onPress={onSecondaryActionPress}
            variant={secondaryActionVariant}
          />
        ) : null}

        <Button
          containerClassName={joinClasses(
            hasSecondaryAction ? "flex-1" : "w-full",
          )}
          disabled={primaryActionDisabled}
          fullWidth
          label={primaryActionLabel}
          onPress={onPrimaryActionPress}
          variant={primaryActionVariant}
        />
      </View>
    </BaseModal>
  );
}
