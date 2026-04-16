import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronIcon,
} from "@/shared/assets/icons";
import {
  formatDateLabel,
  getTodayDate,
  isFutureDate,
  parseDateParam,
  serializeDate,
} from "@/shared/libs/calendarDate";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ParentsBottomNav } from "../parents-bottom-nav/ParentsBottomNav";

type StatisticsMainTabId = "usage" | "emotion" | "pattern";
type StatisticsPeriodId = "daily" | "weekly" | "monthly";

type TabOption = {
  id: string;
  label: string;
};

type StatisticsPreview = {
  badge: string;
  highlights: { label: string; value: string }[];
  summary: string;
  title: string;
};

const mainTabOptions: { id: StatisticsMainTabId; label: string }[] = [
  { id: "usage", label: "사용 분석" },
  { id: "emotion", label: "감정 변화" },
  { id: "pattern", label: "행동 패턴" },
];

const subTabOptionsByMainTab: Record<StatisticsMainTabId, TabOption[]> = {
  usage: [
    { id: "word", label: "단어" },
    { id: "sentence", label: "문장" },
    { id: "category", label: "카테고리" },
  ],
  emotion: [
    { id: "positive", label: "긍정" },
    { id: "negative", label: "부정" },
    { id: "growth", label: "변화율" },
  ],
  pattern: [
    { id: "request", label: "요구" },
    { id: "activity", label: "활동" },
    { id: "emotion-pattern", label: "감정" },
  ],
};

const periodOptions: { id: StatisticsPeriodId; label: string }[] = [
  { id: "daily", label: "일간" },
  { id: "weekly", label: "주간" },
  { id: "monthly", label: "월간" },
];

function joinClasses(...classNames: (string | false | null | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}

function addDays(date: Date, amount: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + amount);
  nextDate.setHours(0, 0, 0, 0);

  return nextDate;
}

function buildStatisticsPreview({
  date,
  mainTabId,
  periodLabel,
  subTabId,
}: {
  date: Date;
  mainTabId: StatisticsMainTabId;
  periodLabel: string;
  subTabId: string;
}): StatisticsPreview {
  const dateLabel = formatDateLabel(date);
  const weekdayLabel = dateLabel.split(" ")[1];

  if (mainTabId === "usage") {
    if (subTabId === "sentence") {
      return {
        badge: `${periodLabel} 문장 분석`,
        highlights: [
          { label: "1위", value: "밥 먹고 싶어요 6회" },
          { label: "2위", value: "물 주세요 4회" },
          { label: "특징", value: "요구형 문장 비중 72%" },
        ],
        summary: `${weekdayLabel}에는 즉각적인 요구를 담은 짧은 문장이 많이 나왔어요.`,
        title: "요구형 문장이 가장 많이 사용됐어요",
      };
    }

    if (subTabId === "category") {
      return {
        badge: `${periodLabel} 카테고리 분석`,
        highlights: [
          { label: "음식", value: "40%" },
          { label: "사람", value: "25%" },
          { label: "장소", value: "20%" },
        ],
        summary: `${weekdayLabel} 데이터는 음식과 사람 카테고리에 집중되어 있어요.`,
        title: `${dateLabel}에는 음식 관련 표현이 가장 두드러졌어요`,
      };
    }

    return {
      badge: `${periodLabel} 단어 분석`,
      highlights: [
        { label: "1위", value: "밥 7회" },
        { label: "2위", value: "엄마 5회" },
        { label: "3위", value: "물 3회" },
      ],
      summary: `${weekdayLabel}에는 기본 요구와 보호자 호명이 함께 자주 나타났어요.`,
      title: "가장 많이 사용한 단어는 '밥'이에요",
    };
  }

  if (mainTabId === "emotion") {
    if (subTabId === "negative") {
      return {
        badge: `${periodLabel} 감정 분석`,
        highlights: [
          { label: "부정 표현", value: "싫어요 2회" },
          { label: "이탈 신호", value: "집에 가고 싶어요 1회" },
          { label: "안정도", value: "보통 이상" },
        ],
        summary: `${weekdayLabel} 데이터에서는 부정 표현이 낮게 유지돼 안정적인 흐름을 보였어요.`,
        title: `${dateLabel}에는 부정 감정 표현이 크게 늘지 않았어요`,
      };
    }

    if (subTabId === "growth") {
      return {
        badge: `${periodLabel} 변화율`,
        highlights: [
          { label: "초기", value: "30%" },
          { label: "현재", value: "65%" },
          { label: "증가", value: "+35%p" },
        ],
        summary: `${weekdayLabel}까지 누적된 기록 기준으로 긍정 감정 표현 비율이 꾸준히 상승 중이에요.`,
        title: `${dateLabel} 시점 감정 표현 성장 흐름이 분명해요`,
      };
    }

    return {
      badge: `${periodLabel} 감정 분석`,
      highlights: [
        { label: "긍정 표현", value: "좋아요 4회" },
        { label: "선호 표현", value: "더 주세요 3회" },
        { label: "성장 포인트", value: "자발적 표현 증가" },
      ],
      summary: `${weekdayLabel}에는 긍정 반응이 먼저 나오고, 이후 요구 표현으로 이어졌어요.`,
      title: `${dateLabel}에는 긍정 감정 표현이 먼저 관찰됐어요`,
    };
  }

  if (subTabId === "activity") {
    return {
      badge: `${periodLabel} 행동 패턴`,
      highlights: [
        { label: "핵심 문장", value: "엄마랑 놀고 싶어요" },
        { label: "장소 연계", value: "놀이터 가고 싶어요" },
        { label: "패턴", value: "활동 제안형 증가" },
      ],
      summary: `${weekdayLabel} 데이터에서는 놀이 맥락이 포함된 활동 문장이 자주 연결됐어요.`,
      title: `${dateLabel}에는 활동 제안 패턴이 비교적 선명했어요`,
    };
  }

  if (subTabId === "emotion-pattern") {
    return {
      badge: `${periodLabel} 행동 패턴`,
      highlights: [
        { label: "긍정", value: "좋아요 3회" },
        { label: "거절", value: "싫어요 1회" },
        { label: "다음 목표", value: "감정 어휘 확장" },
      ],
      summary: `${weekdayLabel} 기준 감정 표현은 아직 적지만, 표현 종류는 조금씩 늘고 있어요.`,
      title: `${dateLabel}에는 감정 패턴이 짧게 나타났어요`,
    };
  }

  return {
    badge: `${periodLabel} 행동 패턴`,
    highlights: [
      { label: "요구", value: "밥 먹고 싶어요" },
      { label: "행동", value: "놀이터 가고 싶어요" },
      { label: "비중", value: "요구형 80%" },
    ],
    summary: `${weekdayLabel}에는 원하는 것을 직접 요청하는 패턴이 가장 강했어요.`,
    title: `${dateLabel}에는 요구 표현 중심 패턴이 유지됐어요`,
  };
}

function StatisticsTopTabButton({
  isActive,
  label,
  onPress,
}: {
  isActive: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      className={joinClasses(
        "flex-1 items-center justify-center border-b-[2px] px-2 py-4",
        isActive ? "border-[#06D66A]" : "border-transparent",
      )}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.82 : 1,
      })}
    >
      <Text
        className={joinClasses(
          "text-center typo-kid_16_b",
          isActive ? "text-[#06D66A]" : "text-black_6",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function StatisticsSubTabButton({
  isActive,
  label,
  onPress,
}: {
  isActive: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      className={joinClasses(
        "flex-1 items-center justify-center rounded-full border px-3 py-[11px]",
        isActive
          ? "border-[#06D66A] bg-[#06D66A]"
          : "border-black_4 bg-black_1",
      )}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.84 : 1,
      })}
    >
      <Text
        className={joinClasses(
          "typo-kid_14_air",
          isActive ? "text-black_1" : "text-black_6",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function StatisticsPeriodButton({
  isActive,
  label,
  onPress,
}: {
  isActive: boolean;
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      className="flex-1 items-center justify-center py-[10px]"
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.82 : 1,
      })}
    >
      <Text
        className={joinClasses(
          "typo-kid_14_b",
          isActive ? "text-black_10" : "text-black_6",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function StatisticsPreviewCard({ preview }: { preview: StatisticsPreview }) {
  return (
    <View className="mt-5 rounded-[24px] border border-[#D9F4E5] bg-[#F4FFF8] p-5">
      <Text className="typo-caption_12_md text-[#05B95F]">{preview.badge}</Text>
      <Text className="mt-2 typo-kid_20_b text-black_10">{preview.title}</Text>
      <Text className="mt-3 typo-caption_14_rg text-black_8">
        {preview.summary}
      </Text>

      <View className="mt-5 gap-3">
        {preview.highlights.map((item) => (
          <View
            className="flex-row items-center justify-between rounded-[18px] bg-black_1 px-4 py-3"
            key={item.label}
          >
            <Text className="typo-caption_14_rg text-black_7">
              {item.label}
            </Text>
            <Text className="typo-tx_14_bd text-black_10">{item.value}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

function NoStatisticsDataCard() {
  return (
    <View className="mt-5 rounded-[24px] border border-black_4 bg-black_1 px-5 py-6">
      <Text className="text-center typo-kid_18_b text-black_10">
        미래 시점의 경우, 아직 분석한 데이터가 없어요
      </Text>
    </View>
  );
}

function ReportEntryButton() {
  return (
    <Pressable
      accessibilityLabel="리포트 보러가기"
      accessibilityRole="button"
      className="h-[56px] flex-row items-center justify-center rounded-[18px] bg-[#06D66A]"
      onPress={() => {
        router.push("/parents/statistics/report");
      }}
      style={({ pressed }) => ({
        opacity: pressed ? 0.86 : 1,
      })}
    >
      <Text className="typo-kid_18_b text-black_1">리포트 보러가기</Text>
      <View className="ml-[10px]">
        <ArrowRightIcon color="#FFFFFF" height={16} width={9} />
      </View>
    </Pressable>
  );
}

export function ParentsStatisticsView() {
  const { date } = useLocalSearchParams<{ date?: string | string[] }>();
  const [selectedMainTabId, setSelectedMainTabId] =
    useState<StatisticsMainTabId>("usage");
  const [selectedSubTabId, setSelectedSubTabId] = useState("word");
  const [selectedPeriodId, setSelectedPeriodId] =
    useState<StatisticsPeriodId>("daily");
  const [selectedDate, setSelectedDate] = useState(() => {
    return parseDateParam(date) ?? getTodayDate();
  });

  useEffect(() => {
    const parsedDate = parseDateParam(date);

    if (parsedDate) {
      setSelectedDate(parsedDate);
    }
  }, [date]);

  const subTabOptions = subTabOptionsByMainTab[selectedMainTabId];
  const selectedPeriodLabel =
    periodOptions.find((period) => period.id === selectedPeriodId)?.label ??
    "일간";
  const hasNoDataForSelectedDate = isFutureDate(selectedDate);
  const statisticsPreview = buildStatisticsPreview({
    date: selectedDate,
    mainTabId: selectedMainTabId,
    periodLabel: selectedPeriodLabel,
    subTabId: selectedSubTabId,
  });

  const handleSelectMainTab = (mainTabId: StatisticsMainTabId) => {
    setSelectedMainTabId(mainTabId);
    setSelectedSubTabId(subTabOptionsByMainTab[mainTabId][0].id);
  };

  const handleMoveDate = (direction: "previous" | "next") => {
    setSelectedDate((currentDate) =>
      addDays(currentDate, direction === "previous" ? -1 : 1),
    );
  };

  const handleOpenDateSelectionView = () => {
    router.push({
      pathname: "/parents/statistics/date",
      params: {
        date: serializeDate(selectedDate),
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-black_1" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-black_1">
        <View className="border-b border-black_4 bg-black_1">
          <View className="flex-row">
            {mainTabOptions.map((tab) => (
              <StatisticsTopTabButton
                isActive={selectedMainTabId === tab.id}
                key={tab.id}
                label={tab.label}
                onPress={() => {
                  handleSelectMainTab(tab.id);
                }}
              />
            ))}
          </View>
        </View>

        <View className="flex-1 px-[30px] pt-4">
          <View className="flex-row gap-[7px]">
            {subTabOptions.map((tab) => (
              <StatisticsSubTabButton
                isActive={selectedSubTabId === tab.id}
                key={tab.id}
                label={tab.label}
                onPress={() => {
                  setSelectedSubTabId(tab.id);
                }}
              />
            ))}
          </View>

          <View className="mt-5 rounded-[18px] border border-black_4 bg-black_1 px-4 py-[14px]">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <Pressable
                  accessibilityLabel="이전 날짜"
                  accessibilityRole="button"
                  className="h-8 w-8 items-center justify-center"
                  onPress={() => {
                    handleMoveDate("previous");
                  }}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.78 : 1,
                  })}
                >
                  <ChevronIcon direction="left" size={20} color="#121212" />
                </Pressable>

                <Text className="mx-3 typo-kid_18_b text-black_10">
                  {formatDateLabel(selectedDate)}
                </Text>

                <Pressable
                  accessibilityLabel="다음 날짜"
                  accessibilityRole="button"
                  className="h-8 w-8 items-center justify-center"
                  onPress={() => {
                    handleMoveDate("next");
                  }}
                  style={({ pressed }) => ({
                    opacity: pressed ? 0.78 : 1,
                  })}
                >
                  <ChevronIcon direction="right" size={20} color="#121212" />
                </Pressable>
              </View>

              <Pressable
                accessibilityLabel="날짜 선택"
                accessibilityRole="button"
                className="h-8 w-8 items-center justify-center"
                onPress={handleOpenDateSelectionView}
                style={({ pressed }) => ({
                  opacity: pressed ? 0.78 : 1,
                })}
              >
                <CalendarIcon color="#BFBFBF" height={20} width={20} />
              </Pressable>
            </View>
          </View>

          <View className="mt-3 flex-row">
            {periodOptions.map((period) => (
              <StatisticsPeriodButton
                isActive={selectedPeriodId === period.id}
                key={period.id}
                label={period.label}
                onPress={() => {
                  setSelectedPeriodId(period.id);
                }}
              />
            ))}
          </View>

          {hasNoDataForSelectedDate ? (
            <NoStatisticsDataCard />
          ) : (
            <StatisticsPreviewCard preview={statisticsPreview} />
          )}

          <View className="flex-1" />
        </View>

        <View className="bg-transparent px-[30px] pb-4 pt-4">
          <ReportEntryButton />
        </View>

        <ParentsBottomNav activeTab="statistics" />
      </View>
    </SafeAreaView>
  );
}
