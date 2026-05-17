import {
  CalendarIcon,
  ChevronIcon,
  HappinessIcon,
} from "@/shared/assets/icons";
import {
  KOREAN_WEEKDAYS_MONDAY_FIRST,
  addMonths,
  buildCalendarMonth,
  formatMonthLabel,
  getTodayDate,
  isSameDate,
  parseDateParam,
  serializeDate,
} from "@/shared/libs/calendarDate";
import { BaseModal, BottomNavBar, Button, Header } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ChildrenProfileHero from "../children-profile-hero/ChildrenProfileHero";

type EmotionDiaryEntry = {
  dateLabel: string;
  descriptionParagraphs: string[];
  id: string;
  moodLabel: string;
};

const EMOTION_DIARY_ENTRIES: EmotionDiaryEntry[] = [
  {
    id: "2026-05-12",
    dateLabel: "5.12 화",
    moodLabel: "차분",
    descriptionParagraphs: [
      "오늘은 익숙한 단어 카드를 차분하게 고르며 천천히 표현을 이어가는 모습이 보였어요.",
      "활동 중간에는 잠시 쉬고 싶다는 표현을 사용한 뒤 다시 집중을 회복해 안정적인 흐름을 이어갔어요.",
    ],
  },
  {
    id: "2026-05-14",
    dateLabel: "5.14 목",
    moodLabel: "편안",
    descriptionParagraphs: [
      "아침부터 표정이 안정적이었고, 음식과 장소 카드를 번갈아 고르며 익숙한 표현을 자연스럽게 사용했어요.",
      "보호자의 말에 맞춰 시선을 옮기고 원하는 것을 선택하는 과정도 비교적 편안하게 이어졌어요.",
    ],
  },
  {
    id: "2026-05-15",
    dateLabel: "5.15 금",
    moodLabel: "기쁨",
    descriptionParagraphs: [
      "좋아하는 활동 카드를 보자마자 미소를 보이며 먼저 선택하려는 반응이 나타났어요.",
      "특히 엄마와 놀이터 관련 표현을 반복해서 고르며 즐거운 감정을 여러 번 드러냈어요.",
    ],
  },
  {
    id: "2026-05-16",
    dateLabel: "5.16 토",
    moodLabel: "신남",
    descriptionParagraphs: [
      "놀이 시작 직후부터 빠르게 단어를 선택하며 적극적인 반응을 보였고, 활동 관련 표현이 평소보다 자주 나왔어요.",
      "특히 함께 놀고 싶다는 표현이 여러 번 이어져 상호작용 의지가 높게 나타난 하루였어요.",
    ],
  },
  {
    id: "2026-05-17",
    dateLabel: "5.17 일",
    moodLabel: "편안",
    descriptionParagraphs: [
      "익숙한 가족 카드와 음식 카드를 중심으로 안정적으로 선택하며 차분한 흐름을 이어갔어요.",
      "중간중간 멈춤은 있었지만, 반복 제시 후 다시 표현을 이어가며 편안한 상태를 유지했어요.",
    ],
  },
  {
    id: "2026-05-18",
    dateLabel: "5.18 월",
    moodLabel: "기쁨",
    descriptionParagraphs: [
      "오늘은 원하는 단어를 먼저 고르며 또렷하게 의사를 표현하려는 시도가 여러 번 관찰되었어요.",
      "특히 물, 엄마, 쉬고 싶어요 같은 익숙한 표현을 자연스럽게 연결하며 만족스러운 반응을 보였어요.",
    ],
  },
];

const DIARY_ENTRY_INDEX_BY_DATE: Record<string, number> = {};
EMOTION_DIARY_ENTRIES.forEach(({ id }, index) => {
  DIARY_ENTRY_INDEX_BY_DATE[id] = index;
});

const createMonthStartDate = (date: Date) =>
  new Date(date.getFullYear(), date.getMonth(), 1);

const getDiaryEntryDate = (entryId: string) =>
  parseDateParam(entryId) ?? getTodayDate();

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
              const hasDiaryEntry =
                DIARY_ENTRY_INDEX_BY_DATE[calendarDay.isoDate] !== undefined;
              const isSelected =
                hasDiaryEntry && isSameDate(calendarDay.date, selectedDate);
              const isToday = calendarDay.isToday && !isSelected;

              return (
                <Pressable
                  accessibilityLabel={`${calendarDay.dayNumber}일 선택`}
                  accessibilityRole="button"
                  accessibilityState={{
                    disabled: !hasDiaryEntry,
                    selected: isSelected,
                  }}
                  className="flex-1 items-center justify-center py-1"
                  disabled={!hasDiaryEntry}
                  key={calendarDay.isoDate}
                  onPress={() => {
                    onPressDate(calendarDay.date);
                  }}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.78 : hasDiaryEntry ? 1 : 0.4,
                  })}
                >
                  <View
                    className={joinClasses(
                      "relative h-[42px] w-[42px] items-center justify-center rounded-full",
                      isSelected && "bg-yellow_3",
                      !isSelected &&
                        hasDiaryEntry &&
                        "border border-yellow_3 bg-[#FFF8D8]",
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

                    {hasDiaryEntry && !isSelected ? (
                      <View className="absolute bottom-[5px] h-[5px] w-[5px] rounded-full bg-yellow_3" />
                    ) : null}
                  </View>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      <Text className="mt-5 text-center typo-caption_14_md text-black_7">
        일기가 있는 날짜만 선택할 수 있어요.
      </Text>
    </BaseModal>
  );
};

const MoodDiaryCard = ({
  descriptionParagraphs,
  moodLabel,
}: Pick<EmotionDiaryEntry, "descriptionParagraphs" | "moodLabel">) => {
  return (
    <View className="mt-6 rounded-[28px] border border-yellow_3 bg-black_1 p-6">
      <View className="self-start rounded-full border border-yellow_3 bg-[#FFFDF4] px-4 py-[10px]">
        <View className="flex-row items-center">
          <HappinessIcon color="#FFB347" height={22} width={22} />
          <Text className="ml-[10px] typo-kid_14_air text-black_10">
            {moodLabel}
          </Text>
        </View>
      </View>

      <View className="gap-6 mt-5">
        {descriptionParagraphs.map((paragraph) => (
          <Text
            className="typo-caption_14_rg leading-[28px] text-black_10"
            key={paragraph}
          >
            {paragraph}
          </Text>
        ))}
      </View>
    </View>
  );
};

export default function ChildrenEmotionDiaryView() {
  const [currentDiaryIndex, setCurrentDiaryIndex] = useState(
    EMOTION_DIARY_ENTRIES.length - 1,
  );
  const [displayedMonth, setDisplayedMonth] = useState(() =>
    createMonthStartDate(
      getDiaryEntryDate(
        EMOTION_DIARY_ENTRIES[EMOTION_DIARY_ENTRIES.length - 1].id,
      ),
    ),
  );
  const [isCalendarModalVisible, setIsCalendarModalVisible] = useState(false);
  const currentDiary = EMOTION_DIARY_ENTRIES[currentDiaryIndex];
  const currentDiaryDate = getDiaryEntryDate(currentDiary.id);

  const handlePressBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/children/badge");
  };

  const handleMoveDiary = (direction: "previous" | "next") => {
    setCurrentDiaryIndex((currentIndex) => {
      const offset = direction === "previous" ? -1 : 1;

      return (
        (currentIndex + offset + EMOTION_DIARY_ENTRIES.length) %
        EMOTION_DIARY_ENTRIES.length
      );
    });
  };

  const handleOpenCalendar = () => {
    setDisplayedMonth(createMonthStartDate(currentDiaryDate));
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
    const nextDiaryIndex = DIARY_ENTRY_INDEX_BY_DATE[serializeDate(date)];

    if (nextDiaryIndex === undefined) {
      return;
    }

    setCurrentDiaryIndex(nextDiaryIndex);
    setDisplayedMonth(createMonthStartDate(date));
    handleCloseCalendar();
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

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-8 pt-4">
            <ChildrenProfileHero />

            <DiaryDateSelector
              dateLabel={currentDiary.dateLabel}
              onPressCalendar={handleOpenCalendar}
              onPressNext={() => {
                handleMoveDiary("next");
              }}
              onPressPrevious={() => {
                handleMoveDiary("previous");
              }}
            />

            <MoodDiaryCard
              descriptionParagraphs={currentDiary.descriptionParagraphs}
              moodLabel={currentDiary.moodLabel}
            />
          </View>
        </ScrollView>

        <EmotionDiaryCalendarModal
          displayedMonth={displayedMonth}
          onMoveMonth={handleMoveCalendarMonth}
          onPressDate={handleSelectCalendarDate}
          onRequestClose={handleCloseCalendar}
          selectedDate={currentDiaryDate}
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
