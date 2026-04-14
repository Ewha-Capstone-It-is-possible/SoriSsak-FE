import GreenSvg from "@/shared/assets/icons/Green.svg";
import { CheckIcon } from "@/shared/assets/icons";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Button } from "../button/Button";
import { InputBox } from "../input-box/InputBox";
import type { SelectionModalOption, SelectionModalProps } from "./modal.types";
import { BaseModal } from "./BaseModal";

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

function SelectionOptionItem({
  option,
  onPress,
}: {
  option: SelectionModalOption;
  onPress?: (option: SelectionModalOption) => void;
}) {
  return (
    <Pressable
      accessibilityLabel={option.accessibilityLabel ?? option.label}
      accessibilityRole="button"
      accessibilityState={{
        selected: option.selected,
        disabled: option.disabled,
      }}
      className={joinClasses(
        "min-h-[51px] flex-row items-center justify-between rounded-[20px] border bg-black_1 px-5 py-[14px]",
        option.selected ? "border-success_light" : "border-black_4",
        option.disabled && "opacity-45",
      )}
      disabled={option.disabled}
      onPress={() => {
        onPress?.(option);
      }}
      style={({ pressed }) => ({
        opacity: option.disabled ? 0.45 : pressed ? 0.82 : 1,
      })}
    >
      <View className="flex-1 flex-row items-center pr-4">
        {option.leading ? (
          <View className="mr-3 h-8 w-8 items-center justify-center">
            {option.leading}
          </View>
        ) : null}

        <Text
          className={joinClasses(
            "flex-1 typo-caption_14_md text-black_10",
            option.disabled && "text-black_6",
          )}
        >
          {option.label}
        </Text>
      </View>

      <View className="w-8 items-end">
        {option.selected ? (
          <View className="h-8 w-8 items-center justify-center rounded-full bg-success_light">
            <CheckIcon height={11} width={15} />
          </View>
        ) : null}
      </View>
    </Pressable>
  );
}

export function SelectionModal({
  icon,
  title,
  description,
  options,
  onOptionPress,
  inputValue,
  onInputChangeText,
  inputProps,
  emptyStateLabel = "선택 가능한 항목이 없습니다.",
  listMaxHeight = 255,
  primaryActionLabel,
  onPrimaryActionPress,
  primaryActionVariant = "login",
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
}: SelectionModalProps) {
  const hasSecondaryAction = Boolean(secondaryActionLabel);
  const inputContainerClassName = inputProps?.containerClassName;
  const inputClassName = inputProps?.className;
  const hasInput =
    Boolean(inputProps) ||
    inputValue !== undefined ||
    Boolean(onInputChangeText);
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

      <ScrollView
        className="mt-5"
        contentContainerStyle={{ gap: 5 }}
        showsVerticalScrollIndicator={false}
        style={{ maxHeight: listMaxHeight }}
      >
        {options.length > 0 ? (
          options.map((option) => (
            <SelectionOptionItem
              key={option.id}
              onPress={onOptionPress}
              option={option}
            />
          ))
        ) : (
          <View className="rounded-[20px] border border-black_4 bg-black_2 px-5 py-4">
            <Text className="text-center typo-caption_14_rg text-black_7">
              {emptyStateLabel}
            </Text>
          </View>
        )}
      </ScrollView>

      {hasInput ? (
        <InputBox
          {...inputProps}
          className={joinClasses(
            "h-[55px] rounded-[20px] border-black_4 bg-black_1 px-5 typo-caption_14_md text-black_10",
            inputClassName,
          )}
          containerClassName={joinClasses("mt-[5px]", inputContainerClassName)}
          onChangeText={onInputChangeText}
          value={inputValue}
        />
      ) : null}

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
          containerClassName={hasSecondaryAction ? "flex-1" : "w-full"}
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
