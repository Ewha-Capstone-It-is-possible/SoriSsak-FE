import { CalendarIcon, ChevronIcon } from "@/shared/assets/icons";
import {
  KOREAN_WEEKDAYS_MONDAY_FIRST,
  addMonths,
  buildCalendarMonth,
  formatMonthLabel,
  formatSelectedDateLabel,
  getTodayDate,
  isSameDate,
  parseDateParam,
  serializeDate,
} from "@/shared/libs/calendarDate";
import { Button, Header } from "@/shared/ui";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function joinClasses(...classNames: (string | false | null | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}

function chunkCalendarWeeks<T>(items: T[]) {
  const weeks: T[][] = [];

  for (let index = 0; index < items.length; index += 7) {
    weeks.push(items.slice(index, index + 7));
  }

  return weeks;
}

export function ParentsStatisticsDateView() {
  const { date } = useLocalSearchParams<{ date?: string | string[] }>();
  const initialSelectedDate = parseDateParam(date) ?? getTodayDate();
  const [selectedDate, setSelectedDate] = useState(initialSelectedDate);
  const [displayedMonth, setDisplayedMonth] = useState(
    new Date(
      initialSelectedDate.getFullYear(),
      initialSelectedDate.getMonth(),
      1,
    ),
  );
  const calendarDays = buildCalendarMonth(displayedMonth);
  const calendarWeeks = chunkCalendarWeeks(calendarDays);

  const handleSelectDate = (nextDate: Date) => {
    setSelectedDate(nextDate);
    setDisplayedMonth(new Date(nextDate.getFullYear(), nextDate.getMonth(), 1));
  };

  const handleApplyDate = () => {
    router.navigate({
      pathname: "/parents/statistics",
      params: {
        date: serializeDate(selectedDate),
      },
    });
  };

  const handleMoveMonth = (direction: "previous" | "next") => {
    setDisplayedMonth((currentMonth) =>
      addMonths(currentMonth, direction === "previous" ? -1 : 1),
    );
  };

  const handleSelectToday = () => {
    const todayDate = getTodayDate();
    setSelectedDate(todayDate);
    setDisplayedMonth(
      new Date(todayDate.getFullYear(), todayDate.getMonth(), 1),
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FFFFFF]" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-[#FFFFFF]">
        <Header
          containerClassName="border-b border-black_4 bg-[#ffffff] px-4 py-2"
          label="날짜 선택"
          onPressLeftArrow={() => {
            router.back();
          }}
          showLeftArrow
        />

        <View className="border-b border-black_4 bg-[#FFFFFF] px-[30px] pb-6 pt-5">
          <View className="flex-row items-center justify-between">
            <Pressable
              accessibilityLabel="이전 달"
              accessibilityRole="button"
              className="items-center justify-center h-9 w-9"
              onPress={() => {
                handleMoveMonth("previous");
              }}
              style={({ pressed }) => ({
                opacity: pressed ? 0.78 : 1,
              })}
            >
              <ChevronIcon direction="left" size={20} color="#121212" />
            </Pressable>

            <Text className="typo-kid_23_b text-black_10">
              {formatMonthLabel(displayedMonth)}
            </Text>

            <Pressable
              accessibilityLabel="다음 달"
              accessibilityRole="button"
              className="items-center justify-center h-9 w-9"
              onPress={() => {
                handleMoveMonth("next");
              }}
              style={({ pressed }) => ({
                opacity: pressed ? 0.78 : 1,
              })}
            >
              <ChevronIcon direction="right" size={20} color="#121212" />
            </Pressable>
          </View>

          <View className="flex-row mt-6">
            {KOREAN_WEEKDAYS_MONDAY_FIRST.map((weekday) => (
              <View className="items-center flex-1" key={weekday}>
                <Text className="typo-kid_14_b text-black_10">{weekday}</Text>
              </View>
            ))}
          </View>
        </View>

        <View className="flex-1 bg-black_1 px-[18px] pt-4">
          <View className="gap-3">
            {calendarWeeks.map((calendarWeek, weekIndex) => (
              <View className="flex-row" key={`week-${weekIndex + 1}`}>
                {calendarWeek.map((calendarDay) => {
                  const isSelected = isSameDate(calendarDay.date, selectedDate);
                  const isToday = calendarDay.isToday && !isSelected;

                  return (
                    <Pressable
                      accessibilityLabel={`${calendarDay.dayNumber}일 선택`}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isSelected }}
                      className="items-center justify-center flex-1 py-2"
                      key={calendarDay.isoDate}
                      onPress={() => {
                        handleSelectDate(calendarDay.date);
                      }}
                      style={({ pressed }) => ({
                        opacity: pressed ? 0.8 : 1,
                      })}
                    >
                      <View
                        className={joinClasses(
                          "h-[48px] w-[48px] items-center justify-center rounded-full",
                          isSelected && "bg-[#06D66A]",
                          isToday && "border border-black_4 bg-black_1",
                        )}
                      >
                        <Text
                          className={joinClasses(
                            "typo-tx_16_bd",
                            isSelected
                              ? "text-black_1"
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
        </View>

        <View className="rounded-t-[28px] border border-black_4 bg-black_1 px-5 pb-6 pt-6">
          <View className="items-center">
            <CalendarIcon color="#121212" height={24} width={24} />
            <Text className="mt-4 typo-title_26_eb text-black_10">
              {formatSelectedDateLabel(selectedDate)}
            </Text>
          </View>

          <View className="flex-row items-center gap-3 mt-6">
            <Button
              label="오늘"
              onPress={handleSelectToday}
              variant="secondary"
              containerClassName="h-[47px] min-w-[64px] rounded-[18px] px-5"
              textClassName="typo-kid_16_b text-black_8"
            />
            <Button
              fullWidth
              label="적용하기"
              onPress={handleApplyDate}
              variant="login"
              containerClassName="h-[47px] flex-1 rounded-[18px]"
              textClassName="typo-kid_16_b text-black_1"
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}
