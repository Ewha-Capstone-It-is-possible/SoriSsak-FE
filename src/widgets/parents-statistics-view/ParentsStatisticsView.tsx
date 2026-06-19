import {
  ArrowRightIcon,
  CalendarIcon,
  ChevronIcon,
} from "@/shared/assets/icons";
import {
  type ReportSummary,
  useReportSummaryQuery,
} from "@/features/report";
import { TEST_BABY_ID } from "@/shared/configs";
import {
  formatDateLabel,
  getTodayDate,
  isFutureDate,
  parseDateParam,
  serializeDate,
} from "@/shared/libs/calendarDate";
import { Button, LoadingDots } from "@/shared/ui";
import { router, useLocalSearchParams } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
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
  chartEmptyLabel?: string;
  chartTitle?: string;
  chartUrl?: string | null;
  highlights: { label: string; value: string }[];
  listEmptyLabel?: string;
  listItems?: string[];
  listTitle?: string;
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

const REPORT_DAYS_BY_PERIOD_ID: Record<StatisticsPeriodId, number> = {
  daily: 1,
  monthly: 30,
  weekly: 7,
};

function joinClasses(...classNames: (string | false | null | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}

function addDays(date: Date, amount: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + amount);
  nextDate.setHours(0, 0, 0, 0);

  return nextDate;
}

const createPeriodReportLabel = (days: number) => {
  return `최근 ${days}일 리포트`;
};

const createCountValue = (count: number, suffix = "회") => {
  return `${count}${suffix}`;
};

const createAverageLengthValue = (value: number) => {
  return `${value.toFixed(2)}어절`;
};

const createEmotionHighlights = (emotionCounts: Record<string, number>) => {
  return Object.entries(emotionCounts)
    .sort((leftEmotion, rightEmotion) => rightEmotion[1] - leftEmotion[1])
    .slice(0, 3)
    .map(([label, count]) => ({
      label,
      value: createCountValue(count),
    }));
};

function buildStatisticsPreview({
  mainTabId,
  periodReportLabel,
  report,
  subTabId,
}: {
  mainTabId: StatisticsMainTabId;
  periodReportLabel: string;
  report: ReportSummary;
  subTabId: string;
}): StatisticsPreview {
  const topWord = report.top_words[0];
  const emotionHighlights = createEmotionHighlights(report.emotion_counts);
  const recentSentences = report.recent_sentences.slice(0, 5);

  if (mainTabId === "usage") {
    if (subTabId === "sentence") {
      return {
        badge: `${periodReportLabel} 문장 분석`,
        listEmptyLabel: "최근 기록된 문장이 아직 없어요.",
        listItems: recentSentences,
        listTitle: "최근 쓴 문장",
        highlights: [
          {
            label: "총 문장",
            value: createCountValue(report.total_sentences, "개"),
          },
          {
            label: "평균 길이",
            value: createAverageLengthValue(report.average_sentence_length),
          },
          {
            label: "최근 문장",
            value: recentSentences[0] ?? "기록 없음",
          },
        ],
        summary:
          report.insight || "최근 사용한 문장 흐름을 요약해서 보여주고 있어요.",
        title: recentSentences[0]
          ? "최근 이런 문장을 사용했어요"
          : "최근 사용한 문장을 정리하고 있어요",
      };
    }

    if (subTabId === "category") {
      return {
        badge: `${periodReportLabel} 카테고리 분석`,
        chartEmptyLabel: "카테고리 그래프가 아직 준비되지 않았어요.",
        chartTitle: "카테고리 그래프",
        chartUrl: report.category_chart_url,
        highlights: [
          {
            label: "총 선택",
            value: createCountValue(report.total_selections),
          },
          {
            label: "고유 단어",
            value: createCountValue(report.unique_words, "개"),
          },
          {
            label: "총 문장",
            value: createCountValue(report.total_sentences, "개"),
          },
        ],
        summary:
          report.insight || "카테고리 사용 흐름을 분석해서 보여주고 있어요.",
        title: report.category_chart_url
          ? "카테고리 사용 흐름을 확인할 수 있어요"
          : "카테고리 리포트를 준비하고 있어요",
      };
    }

    return {
      badge: `${periodReportLabel} 단어 분석`,
      chartEmptyLabel: "단어 그래프가 아직 준비되지 않았어요.",
      chartTitle: "단어 그래프",
      chartUrl: report.words_chart_url,
      listEmptyLabel: "자주 사용한 단어가 아직 없어요.",
      listItems: report.top_words
        .slice(0, 5)
        .map((word, index) => `${index + 1}. ${word.text} ${word.count}회`),
      listTitle: "자주 사용한 단어",
      highlights: [
        {
          label: "총 선택",
          value: createCountValue(report.total_selections),
        },
        {
          label: "고유 단어",
          value: createCountValue(report.unique_words, "개"),
        },
        {
          label: "1위",
          value: topWord
            ? `${topWord.text} ${topWord.count}회`
            : "기록 없음",
        },
      ],
      summary:
        report.insight || "최근 사용한 단어 흐름을 요약해서 보여주고 있어요.",
      title: topWord
        ? `가장 많이 사용한 단어는 '${topWord.text}'예요`
        : "사용한 단어를 분석하고 있어요",
    };
  }

  if (mainTabId === "emotion") {
    const defaultEmotionHighlights =
      emotionHighlights.length > 0
        ? emotionHighlights
        : [
            {
              label: "총 문장",
              value: createCountValue(report.total_sentences, "개"),
            },
            {
              label: "평균 길이",
              value: createAverageLengthValue(report.average_sentence_length),
            },
          ];

    if (subTabId === "negative") {
      return {
        badge: `${periodReportLabel} 감정 분석`,
        chartEmptyLabel: "감정 변화 그래프가 아직 준비되지 않았어요.",
        chartTitle: "감정 변화 그래프",
        chartUrl: report.emotion_chart_url,
        highlights: defaultEmotionHighlights,
        summary:
          report.insight || "최근 감정 표현 흐름을 요약해서 보여주고 있어요.",
        title: "감정 표현 흐름을 함께 확인할 수 있어요",
      };
    }

    if (subTabId === "growth") {
      return {
        badge: `${periodReportLabel} 변화율`,
        chartEmptyLabel: "감정 변화 그래프가 아직 준비되지 않았어요.",
        chartTitle: "감정 변화 그래프",
        chartUrl: report.emotion_chart_url,
        highlights: [
          {
            label: "총 선택",
            value: createCountValue(report.total_selections),
          },
          {
            label: "총 문장",
            value: createCountValue(report.total_sentences, "개"),
          },
          {
            label: "평균 길이",
            value: createAverageLengthValue(report.average_sentence_length),
          },
        ],
        summary:
          report.insight || "감정 표현 흐름을 리포트 기준으로 보여주고 있어요.",
        title: "감정 표현 리포트를 보고 있어요",
      };
    }

    return {
      badge: `${periodReportLabel} 감정 분석`,
      chartEmptyLabel: "감정 변화 그래프가 아직 준비되지 않았어요.",
      chartTitle: "감정 변화 그래프",
      chartUrl: report.emotion_chart_url,
      highlights: defaultEmotionHighlights,
      summary:
        report.insight || "최근 감정 표현 흐름을 요약해서 보여주고 있어요.",
      title:
        emotionHighlights[0]?.label
          ? `가장 많이 나타난 감정은 '${emotionHighlights[0].label}'이에요`
          : "감정 표현을 분석하고 있어요",
    };
  }

  if (subTabId === "activity") {
    return {
      badge: `${periodReportLabel} 행동 패턴`,
      listEmptyLabel: "최근 기록된 문장이 아직 없어요.",
      listItems: recentSentences,
      listTitle: "최근 쓴 문장",
      highlights: [
        {
          label: "총 선택",
          value: createCountValue(report.total_selections),
        },
        {
          label: "총 문장",
          value: createCountValue(report.total_sentences, "개"),
        },
        {
          label: "대표 단어",
          value: topWord
            ? `${topWord.text} ${topWord.count}회`
            : "기록 없음",
        },
      ],
      summary:
        report.insight || "최근 행동 패턴을 리포트 기준으로 요약하고 있어요.",
      title: "활동 관련 표현 흐름을 확인할 수 있어요",
    };
  }

  if (subTabId === "emotion-pattern") {
    return {
      badge: `${periodReportLabel} 행동 패턴`,
      listEmptyLabel: "최근 기록된 문장이 아직 없어요.",
      listItems: recentSentences,
      listTitle: "최근 쓴 문장",
      highlights:
        emotionHighlights.length > 0
          ? emotionHighlights
          : [
              {
                label: "총 선택",
                value: createCountValue(report.total_selections),
              },
              {
                label: "총 문장",
                value: createCountValue(report.total_sentences, "개"),
              },
            ],
      summary:
        report.insight || "감정 관련 패턴을 리포트 기준으로 요약하고 있어요.",
      title: "감정 관련 표현 흐름을 확인할 수 있어요",
    };
  }

  return {
    badge: `${periodReportLabel} 행동 패턴`,
    listEmptyLabel: "최근 기록된 문장이 아직 없어요.",
    listItems: recentSentences,
    listTitle: "최근 쓴 문장",
    highlights: [
      {
        label: "총 선택",
        value: createCountValue(report.total_selections),
      },
      {
        label: "총 문장",
        value: createCountValue(report.total_sentences, "개"),
      },
      {
        label: "대표 단어",
        value: topWord
          ? `${topWord.text} ${topWord.count}회`
          : "기록 없음",
      },
    ],
    summary:
      report.insight || "최근 행동 패턴을 리포트 기준으로 요약하고 있어요.",
    title: "최근 표현 패턴을 리포트로 확인할 수 있어요",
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
          isActive ? "text-black_10" : "text-black_6",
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

function StatisticsChartCard({
  chartUrl,
  emptyLabel = "그래프가 아직 없어요.",
  title,
}: {
  chartUrl?: string | null;
  emptyLabel?: string;
  title: string;
}) {
  return (
    <View className="mt-5 rounded-[24px] border border-black_4 bg-black_1 p-5">
      <Text className="typo-kid_18_b text-black_10">{title}</Text>

      {chartUrl ? (
        <View className="mt-4 overflow-hidden rounded-[18px] border border-black_4 bg-[#F8F8F8]">
          <Image
            resizeMode="contain"
            source={{ uri: chartUrl }}
            style={{ aspectRatio: 1.4, width: "100%" }}
          />
        </View>
      ) : (
        <View className="mt-4 rounded-[18px] border border-black_4 bg-[#F8F8F8] px-5 py-8">
          <Text className="text-center typo-caption_14_rg text-black_7">
            {emptyLabel}
          </Text>
        </View>
      )}
    </View>
  );
}

function StatisticsListCard({
  emptyLabel = "표시할 항목이 아직 없어요.",
  items,
  title,
}: {
  emptyLabel?: string;
  items: string[];
  title: string;
}) {
  return (
    <View className="mt-5 rounded-[24px] border border-black_4 bg-black_1 p-5">
      <Text className="typo-kid_18_b text-black_10">{title}</Text>

      {items.length > 0 ? (
        <View className="mt-4 gap-3">
          {items.map((item, index) => (
            <View
              className="rounded-[18px] border border-black_4 bg-[#FFFDF4] px-4 py-4"
              key={`${item}-${index + 1}`}
            >
              <Text className="typo-caption_14_md text-black_10">{item}</Text>
            </View>
          ))}
        </View>
      ) : (
        <View className="mt-4 rounded-[18px] border border-black_4 bg-[#F8F8F8] px-5 py-8">
          <Text className="text-center typo-caption_14_rg text-black_7">
            {emptyLabel}
          </Text>
        </View>
      )}
    </View>
  );
}

function StatisticsStateCard({
  actionLabel,
  description,
  isLoading = false,
  onActionPress,
  title,
}: {
  actionLabel?: string;
  description: string;
  isLoading?: boolean;
  onActionPress?: () => void;
  title: string;
}) {
  return (
    <View className="mt-5 rounded-[24px] border border-black_4 bg-black_1 px-5 py-6">
      {isLoading ? (
        <View className="items-center">
          <LoadingDots size={56} />
        </View>
      ) : null}
      <Text
        className={joinClasses(
          "text-center typo-kid_18_b text-black_10",
          isLoading && "mt-4",
        )}
      >
        {title}
      </Text>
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
  const selectedReportDays = REPORT_DAYS_BY_PERIOD_ID[selectedPeriodId];
  const selectedPeriodReportLabel = createPeriodReportLabel(selectedReportDays);
  const hasNoDataForSelectedDate = isFutureDate(selectedDate);
  const {
    data: reportSummary,
    isError,
    isPending,
    refetch,
  } = useReportSummaryQuery({
    babyId: TEST_BABY_ID,
    days: selectedReportDays,
    enabled: !hasNoDataForSelectedDate,
  });
  const statisticsPreview = reportSummary
    ? buildStatisticsPreview({
        mainTabId: selectedMainTabId,
        periodReportLabel: selectedPeriodReportLabel,
        report: reportSummary,
        subTabId: selectedSubTabId,
      })
    : null;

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

  const handleRetryLoadStatistics = () => {
    void refetch();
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

        <View className="px-[30px] pt-4">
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

        </View>

        <ScrollView
          className="mt-5 flex-1"
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px]">
            {hasNoDataForSelectedDate ? (
              <NoStatisticsDataCard />
            ) : isPending ? (
              <StatisticsStateCard
                description="최근 리포트를 불러오는 중이에요."
                isLoading
                title="통계를 준비하고 있어요"
              />
            ) : isError ? (
              <StatisticsStateCard
                actionLabel="다시 시도"
                description="잠시 후 다시 시도해주세요."
                onActionPress={handleRetryLoadStatistics}
                title="통계를 불러오지 못했어요"
              />
            ) : !statisticsPreview ? (
              <StatisticsStateCard
                description="아직 리포트 데이터가 없어요."
                title="리포트가 아직 없어요"
              />
            ) : (
              <>
                <StatisticsPreviewCard preview={statisticsPreview} />

                {statisticsPreview.chartTitle ? (
                  <StatisticsChartCard
                    chartUrl={statisticsPreview.chartUrl}
                    emptyLabel={statisticsPreview.chartEmptyLabel}
                    title={statisticsPreview.chartTitle}
                  />
                ) : null}

                {statisticsPreview.listTitle ? (
                  <StatisticsListCard
                    emptyLabel={statisticsPreview.listEmptyLabel}
                    items={statisticsPreview.listItems ?? []}
                    title={statisticsPreview.listTitle}
                  />
                ) : null}
              </>
            )}
          </View>
        </ScrollView>

        <View className="bg-transparent px-[30px] pb-4 pt-4">
          <ReportEntryButton />
        </View>

        <ParentsBottomNav activeTab="statistics" />
      </View>
    </SafeAreaView>
  );
}
