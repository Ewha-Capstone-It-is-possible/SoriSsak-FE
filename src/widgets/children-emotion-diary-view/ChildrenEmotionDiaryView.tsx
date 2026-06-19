import {
  CalendarIcon,
  ChevronIcon,
  HappinessIcon,
} from "@/shared/assets/icons";
import { useEmotionDiaryQuery } from "@/features/emotion-diary";
import { TEST_BABY_ID } from "@/shared/configs";
import {
  KOREAN_WEEKDAYS_MONDAY_FIRST,
  addDays,
  addMonths,
  buildCalendarMonth,
  formatDateLabel,
  formatMonthLabel,
  getTodayDate,
  isSameDate,
  serializeDate,
} from "@/shared/libs/calendarDate";
import { BaseModal, BottomNavBar, Button, Header, LoadingDots } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChildrenProfileHero from "../children-profile-hero/ChildrenProfileHero";

const createMonthStartDate = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), 1);

const createCalendarWeeks = <T,>(items: T[]) =>
  items.reduce<T[][]>((weeks, item, index) => {
    if (index % 7 === 0) {
      weeks.push([]);
    }

    weeks[weeks.length - 1].push(item);

    return weeks;
  }, []);

const joinClasses = (...classNames: (string | false | null | undefined)[]) =>
  classNames.filter(Boolean).join(" ");

type DiaryDateSelectorProps = {
  dateLabel: string;
  onPressCalendar: () => void;
  onPressNext: () => void;
  onPressPrevious: () => void;
};

const DiaryDateSelector = ({
  dateLabel,
  onPressCalendar,
  onPressNext,
  onPressPrevious,
}: DiaryDateSelectorProps) => {
  return (
    <View className="mt-7 rounded-[20px] border border-black_4 bg-black_1 px-5 py-[16px]">
      <View className="flex-row items-center">
        <View className="w-[30px]" />

        <View className="flex-1 flex-row items-center justify-center">
          <Pressable
            accessibilityLabel="이전 일기 보기"
            accessibilityRole="button"
            className="h-7 w-7 items-center justify-center"
            onPress={onPressPrevious}
            style={({ pressed }) => ({
              opacity: pressed ? 0.78 : 1,
            })}
          >
            <ChevronIcon color="#121212" direction="left" size={22} />
          </Pressable>

          <Text className="mx-4 text-center typo-kid_18_b text-black_10">
            {dateLabel}
          </Text>

          <Pressable
            accessibilityLabel="다음 일기 보기"
            accessibilityRole="button"
            className="h-7 w-7 items-center justify-center"
            onPress={onPressNext}
            style={({ pressed }) => ({
              opacity: pressed ? 0.78 : 1,
            })}
          >
            <ChevronIcon color="#121212" direction="right" size={22} />
          </Pressable>
        </View>

        <Pressable
          accessibilityLabel="달력 열기"
          accessibilityRole="button"
          className="w-[30px] items-end"
          hitSlop={8}
          onPress={onPressCalendar}
          style={({ pressed }) => ({
            opacity: pressed ? 0.78 : 1,
          })}
        >
          <CalendarIcon color="#CFCFCF" height={30} width={30} />
        </Pressable>
      </View>
    </View>
  );
};

type EmotionDiaryCalendarModalProps = {
  displayedMonth: Date;
  onMoveMonth: (direction: "previous" | "next") => void;
  onPressDate: (date: Date) => void;
  onRequestClose: () => void;
  selectedDate: Date;
  visible: boolean;
};

const EmotionDiaryCalendarModal = ({
  displayedMonth,
  onMoveMonth,
  onPressDate,
  onRequestClose,
  selectedDate,
  visible,
}: EmotionDiaryCalendarModalProps) => {
  const calendarDays = buildCalendarMonth(displayedMonth);
  const calendarWeeks = createCalendarWeeks(calendarDays);

  return (
    <BaseModal
      closeOnBackdropPress
      contentContainerClassName="bg-[#FFFDF4] px-5 py-5"
      maxWidth={360}
      onRequestClose={onRequestClose}
      overlayClassName="px-5"
      visible={visible}
    >
      <Text className="text-center typo-kid_20_b text-black_10">날짜 선택</Text>

      <View className="mt-5 flex-row items-center justify-between">
        <Pressable
          accessibilityLabel="이전 달"
          accessibilityRole="button"
          className="h-9 w-9 items-center justify-center"
          hitSlop={8}
          onPress={() => {
            onMoveMonth("previous");
          }}
          style={({ pressed }) => ({
            opacity: pressed ? 0.78 : 1,
          })}
        >
          <ChevronIcon color="#121212" direction="left" size={20} />
        </Pressable>

        <Text className="typo-kid_18_b text-black_10">
          {formatMonthLabel(displayedMonth)}
        </Text>

        <Pressable
          accessibilityLabel="다음 달"
          accessibilityRole="button"
          className="h-9 w-9 items-center justify-center"
          hitSlop={8}
          onPress={() => {
            onMoveMonth("next");
          }}
          style={({ pressed }) => ({
            opacity: pressed ? 0.78 : 1,
          })}
        >
          <ChevronIcon color="#121212" direction="right" size={20} />
        </Pressable>
      </View>

      <View className="mt-5 flex-row">
        {KOREAN_WEEKDAYS_MONDAY_FIRST.map((weekday) => (
          <View className="flex-1 items-center" key={weekday}>
            <Text className="typo-kid_14_b text-black_8">{weekday}</Text>
          </View>
        ))}
      </View>

      <View className="mt-4 gap-2">
        {calendarWeeks.map((calendarWeek, weekIndex) => (
          <View className="flex-row" key={`week-${weekIndex + 1}`}>
            {calendarWeek.map((calendarDay) => {
              const isSelected = isSameDate(calendarDay.date, selectedDate);
              const isToday = calendarDay.isToday && !isSelected;

              return (
                <Pressable
                  accessibilityLabel={`${calendarDay.dayNumber}일 선택`}
                  accessibilityRole="button"
                  accessibilityState={{
                    selected: isSelected,
                  }}
                  className="flex-1 items-center justify-center py-1"
                  key={calendarDay.isoDate}
                  onPress={() => {
                    onPressDate(calendarDay.date);
                  }}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.78 : 1,
                  })}
                >
                  <View
                    className={joinClasses(
                      "h-[42px] w-[42px] items-center justify-center rounded-full",
                      isSelected && "bg-yellow_3",
                      isToday && "border border-black_4 bg-black_1",
                    )}
                  >
                    <Text
                      className={joinClasses(
                        "typo-caption_14_md",
                        isSelected
                          ? "text-black_10"
                          : calendarDay.isCurrentMonth
                            ? "text-black_10"
                            : "text-black_6",
                      )}
                    >
                      {calendarDay.dayNumber}
                    </Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      <Text className="mt-5 text-center typo-caption_14_md text-black_7">
        날짜를 선택하면 해당 일기를 불러와요.
      </Text>
    </BaseModal>
  );
};

const MoodDiaryCard = ({
  moodLabel,
}: {
  moodLabel: string;
}) => {
  return (
    <View className="mt-6 rounded-[28px] border border-yellow_3 bg-black_1 p-6">
      <Text className="typo-kid_18_b text-black_10">오늘의 감정</Text>

      <View className="mt-4 self-start rounded-full border border-yellow_3 bg-[#FFFDF4] px-4 py-[10px]">
        <View className="flex-row items-center">
          <HappinessIcon color="#FFB347" height={22} width={22} />
          <Text className="ml-[10px] typo-kid_14_air text-black_10">
            {moodLabel}
          </Text>
        </View>
      </View>
    </View>
  );
};

const DiarySectionCard = ({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) => {
  return (
    <View className="mt-6 rounded-[28px] border border-yellow_3 bg-black_1 p-6">
      <Text className="typo-kid_18_b text-black_10">{title}</Text>

      <View className="mt-4">{children}</View>
    </View>
  );
};

const EmotionDiaryStateCard = ({
  actionLabel,
  description,
  onActionPress,
  title,
}: {
  actionLabel?: string;
  description: string;
  onActionPress?: () => void;
  title: string;
}) => {
  return (
    <View className="mt-6 rounded-[28px] border border-yellow_3 bg-black_1 px-6 py-6">
      <Text className="text-center typo-kid_18_b text-black_10">{title}</Text>
      <Text className="mt-3 text-center typo-caption_14_rg text-black_7">
        {description}
      </Text>

      {actionLabel ? (
        <Button
          containerClassName="mt-5"
          fullWidth
          label={actionLabel}
          onPress={onActionPress}
          variant="secondary"
        />
      ) : null}
    </View>
  );
};

const EmotionDiaryLoadingCard = () => {
  return (
    <View className="mt-6 items-center rounded-[28px] border border-yellow_3 bg-black_1 px-6 py-8">
      <LoadingDots size={60} />
      <Text className="mt-4 text-center typo-kid_18_b text-black_10">
        감정일기를 준비하고 있어요
      </Text>
      <Text className="mt-3 text-center typo-caption_14_rg text-black_7">
        선택한 날짜의 감정일기를 불러오고 있어요.
      </Text>
    </View>
  );
};

export default function ChildrenEmotionDiaryView() {
  const [selectedDate, setSelectedDate] = useState(() => getTodayDate());
  const [displayedMonth, setDisplayedMonth] = useState(() =>
    createMonthStartDate(getTodayDate()),
  );
  const [isCalendarModalVisible, setIsCalendarModalVisible] = useState(false);
  const selectedDateLabel = formatDateLabel(selectedDate);
  const selectedDateValue = serializeDate(selectedDate);
  const {
    data: emotionDiary,
    isError,
    isPending,
    refetch,
  } = useEmotionDiaryQuery({
    babyId: TEST_BABY_ID,
    date: selectedDateValue,
  });

  const handlePressBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/children/badge");
  };

  const handleMoveDiary = (direction: "previous" | "next") => {
    const nextDate = addDays(selectedDate, direction === "previous" ? -1 : 1);

    setSelectedDate(nextDate);
    setDisplayedMonth(createMonthStartDate(nextDate));
  };

  const handleOpenCalendar = () => {
    setDisplayedMonth(createMonthStartDate(selectedDate));
    setIsCalendarModalVisible(true);
  };

  const handleCloseCalendar = () => {
    setIsCalendarModalVisible(false);
  };

  const handleMoveCalendarMonth = (direction: "previous" | "next") => {
    setDisplayedMonth((currentMonth) =>
      addMonths(currentMonth, direction === "previous" ? -1 : 1),
    );
  };

  const handleSelectCalendarDate = (date: Date) => {
    setSelectedDate(date);
    setDisplayedMonth(createMonthStartDate(date));
    handleCloseCalendar();
  };

  const handleRetryLoadDiary = () => {
    void refetch();
  };

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-yellow_1">
        <Header
          containerClassName="px-4 py-3"
          label="감정일기"
          onPressLeftArrow={handlePressBack}
          showLeftArrow
        />

        <View className="px-[30px] pb-4 pt-4">
          <ChildrenProfileHero imageSize={102} nameSpacing={16} />

          <DiaryDateSelector
            dateLabel={selectedDateLabel}
            onPressCalendar={handleOpenCalendar}
            onPressNext={() => {
              handleMoveDiary("next");
            }}
            onPressPrevious={() => {
              handleMoveDiary("previous");
            }}
          />
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-8">
            {isPending ? (
              <EmotionDiaryLoadingCard />
            ) : null}

            {isError ? (
              <EmotionDiaryStateCard
                actionLabel="다시 시도"
                description="잠시 후 다시 시도해주세요."
                onActionPress={handleRetryLoadDiary}
                title="감정일기를 불러오지 못했어요"
              />
            ) : null}

            {!isPending && !isError && !emotionDiary ? (
              <EmotionDiaryStateCard
                description="선택한 날짜에는 아직 기록된 감정일기가 없어요."
                title="감정일기가 아직 없어요"
              />
            ) : null}

            {!isPending && !isError && emotionDiary ? (
              <>
                <MoodDiaryCard
                  moodLabel={emotionDiary.mood || "기록 없음"}
                />

                <DiarySectionCard title="일기본문">
                  <Text className="typo-caption_14_rg leading-[28px] text-black_10">
                    {emotionDiary.diary || "기록된 일기 본문이 아직 없어요."}
                  </Text>
                </DiarySectionCard>

                <DiarySectionCard title="오늘 쓴 문장">
                  {emotionDiary.sentences.length > 0 ? (
                    <View className="gap-3">
                      {emotionDiary.sentences.map((sentence, index) => (
                        <View
                          className="rounded-[20px] border border-black_4 bg-[#FFFDF4] px-4 py-4"
                          key={`${sentence}-${index + 1}`}
                        >
                          <Text className="typo-caption_14_md text-black_10">
                            {sentence}
                          </Text>
                        </View>
                      ))}
                    </View>
                  ) : (
                    <Text className="typo-caption_14_rg text-black_7">
                      오늘 기록된 문장이 아직 없어요.
                    </Text>
                  )}
                </DiarySectionCard>
              </>
            ) : null}
          </View>
        </ScrollView>

        <EmotionDiaryCalendarModal
          displayedMonth={displayedMonth}
          onMoveMonth={handleMoveCalendarMonth}
          onPressDate={handleSelectCalendarDate}
          onRequestClose={handleCloseCalendar}
          selectedDate={selectedDate}
          visible={isCalendarModalVisible}
        />

        <BottomNavBar
          containerClassName="rounded-t-[30px]"
          contentClassName="gap-4"
        >
          <Button
            containerClassName="flex-1"
            label="말하기"
            onPress={() => {
              router.replace("/children/speaking");
            }}
            textClassName="typo-kid_16_b"
            variant="secondary"
          />
          <Button
            containerClassName="flex-1"
            label="배지 보기"
            onPress={() => {
              router.replace("/children/badge");
            }}
            textClassName="typo-kid_16_b"
          />
        </BottomNavBar>
      </View>
    </SafeAreaView>
  );
}
