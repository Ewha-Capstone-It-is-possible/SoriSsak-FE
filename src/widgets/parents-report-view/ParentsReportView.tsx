import { ShareIcon } from "@/shared/assets/icons";
import { Button, Header, IconTextButton } from "@/shared/ui";
import * as FileSystem from "expo-file-system/legacy";
import * as Print from "expo-print";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as Sharing from "expo-sharing";
import { type ReactNode, useState } from "react";
import { Alert, Linking, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Circle, G } from "react-native-svg";
import { ParentsBottomNav } from "../parents-bottom-nav/ParentsBottomNav";
import { buildParentsReportPdfHtml } from "./reportPdfTemplate";

type ParentsReportViewProps = {
  showBackButton?: boolean;
};

type TopWord = {
  rank: number;
  word: string;
  usageCount: number;
};

type SentenceUsage = {
  count: number;
  label: string;
};

type CategoryUsage = {
  color: string;
  label: string;
  percentage: number;
};

type PatternStat = {
  color: string;
  label: string;
  percentage: number;
};

type PatternGroup = {
  accentColor: string;
  badgeLabel: string;
  description: string;
  title: string;
};

const reportPalette = {
  background: "#FCFCF8",
  border: "#EAEAEA",
  card: "#FFFFFF",
  primary: "#06DF73",
  primaryDark: "#05C964",
  primaryLight: "#DDF8E9",
  primarySoft: "#F1FFF6",
  mint: "#9BE7C1",
  sky: "#B9E8F0",
  yellow: "#F6C35B",
  grayTrack: "#EFEFEF",
  textPrimary: "#121212",
  textSecondary: "#595959",
  textMuted: "#8C8C8C",
};

const topWords: TopWord[] = [
  { rank: 1, word: "밥", usageCount: 18 },
  { rank: 2, word: "엄마", usageCount: 14 },
  { rank: 3, word: "놀이터", usageCount: 11 },
  { rank: 4, word: "물", usageCount: 9 },
  { rank: 5, word: "더", usageCount: 8 },
];

const sentenceUsageStats: SentenceUsage[] = [
  { count: 18, label: "밥 먹고 싶어요" },
  { count: 13, label: "엄마랑 놀고 싶어요" },
  { count: 9, label: "물 주세요" },
  { count: 8, label: "더 주세요" },
  { count: 5, label: "집에 가고 싶어요" },
];

const categoryUsageStats: CategoryUsage[] = [
  { color: reportPalette.primary, label: "음식", percentage: 40 },
  { color: reportPalette.primaryDark, label: "사람", percentage: 25 },
  { color: reportPalette.mint, label: "장소", percentage: 20 },
  { color: reportPalette.sky, label: "감정", percentage: 10 },
  { color: reportPalette.yellow, label: "활동", percentage: 5 },
];

const patternStats: PatternStat[] = [
  { color: reportPalette.primary, label: "요구", percentage: 80 },
  { color: reportPalette.mint, label: "행동", percentage: 42 },
  { color: reportPalette.yellow, label: "감정", percentage: 28 },
];

const patternGroups: PatternGroup[] = [
  {
    accentColor: reportPalette.primary,
    badgeLabel: "빈도 높음",
    description: "밥 먹고 싶어요 / 물 주세요 / 더 주세요",
    title: "요구",
  },
  {
    accentColor: reportPalette.mint,
    badgeLabel: "확장 가능",
    description: "엄마랑 놀고 싶어요 / 놀이터 가고 싶어요",
    title: "활동",
  },
  {
    accentColor: reportPalette.yellow,
    badgeLabel: "다음 목표",
    description: "좋아요 / 싫어요",
    title: "감정",
  },
];

const reportSummary =
  "아이의 최근 1주일 의사표현 패턴을 기반으로 생성된 리포트입니다.";

const createTwoDigitNumber = (value: number) => `${value}`.padStart(2, "0");

const createReportGeneratedDateLabel = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = createTwoDigitNumber(today.getMonth() + 1);
  const date = createTwoDigitNumber(today.getDate());

  return `${year}.${month}.${date}`;
};

const createReportPdfFileName = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = createTwoDigitNumber(now.getMonth() + 1);
  const date = createTwoDigitNumber(now.getDate());
  const hour = createTwoDigitNumber(now.getHours());
  const minute = createTwoDigitNumber(now.getMinutes());
  const second = createTwoDigitNumber(now.getSeconds());

  return `sorrissak-report-${year}${month}${date}-${hour}${minute}${second}.pdf`;
};

function SectionCard({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <View className="rounded-[30px] border border-black_4 bg-black_1 p-5">
      <Text className="typo-kid_20_b text-black_10">{title}</Text>
      <View className="mt-5">{children}</View>
    </View>
  );
}

function ProgressRing({
  percentage,
  radius,
  size,
  strokeColor,
  strokeWidth,
  trackColor = reportPalette.grayTrack,
}: {
  percentage: number;
  radius: number;
  size: number;
  strokeColor: string;
  strokeWidth: number;
  trackColor?: string;
}) {
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - percentage / 100);

  return (
    <Svg height={size} width={size}>
      <Circle
        cx={size / 2}
        cy={size / 2}
        fill="none"
        r={radius}
        stroke={trackColor}
        strokeWidth={strokeWidth}
      />
      <Circle
        cx={size / 2}
        cy={size / 2}
        fill="none"
        r={radius}
        stroke={strokeColor}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={dashOffset}
        strokeLinecap="round"
        strokeWidth={strokeWidth}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </Svg>
  );
}

function MultiRingChart({ data }: { data: CategoryUsage[] }) {
  const size = 132;
  const strokeWidth = 6;
  const radii = [52, 41, 30, 19, 8];

  return (
    <View className="items-center justify-center">
      <View className="h-[132px] w-[132px] items-center justify-center">
        <Svg height={size} width={size}>
          {data.map((item, index) => {
            const radius = radii[index] ?? radii[radii.length - 1];
            const circumference = 2 * Math.PI * radius;
            const dashOffset = circumference * (1 - item.percentage / 100);

            return (
              <G key={item.label}>
                <Circle
                  cx={size / 2}
                  cy={size / 2}
                  fill="none"
                  r={radius}
                  stroke={reportPalette.grayTrack}
                  strokeWidth={strokeWidth}
                />
                <Circle
                  cx={size / 2}
                  cy={size / 2}
                  fill="none"
                  r={radius}
                  stroke={item.color}
                  strokeDasharray={`${circumference} ${circumference}`}
                  strokeDashoffset={dashOffset}
                  strokeLinecap="round"
                  strokeWidth={strokeWidth}
                  transform={`rotate(-90 ${size / 2} ${size / 2})`}
                />
              </G>
            );
          })}
        </Svg>
      </View>
    </View>
  );
}

function ReportIntroCard() {
  return (
    <View className="rounded-[30px] border border-[#D8F5E4] bg-[#F4FFF8] p-5">
      <Text className="typo-caption_12_md text-[#05B95F]">
        최근 1주일 리포트
      </Text>
      <Text className="mt-2 typo-kid_20_b text-black_10">
        요구 표현이 중심이고, 감정 표현은 꾸준히 늘고 있어요
      </Text>
      <Text className="mt-3 typo-caption_14_rg text-black_8">
        {reportSummary}
      </Text>
    </View>
  );
}

function TopWordList() {
  return (
    <View className="gap-3">
      {topWords.map((item) => (
        <View
          key={item.word}
          className="flex-row items-center rounded-[20px] border border-black_4 bg-black_1 px-4 py-[14px]"
        >
          <Text className="min-w-[34px] typo-kid_18_b text-[#06D66A]">
            {item.rank}.
          </Text>
          <Text className="flex-1 typo-tx_16_bd text-black_10">
            {item.word}
          </Text>
          <View className="rounded-full bg-[#F3F8F4] px-3 py-[6px]">
            <Text className="typo-caption_12_md text-[#05B95F]">
              {item.usageCount}회
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

function SentenceBarChart() {
  const maxCount = Math.max(...sentenceUsageStats.map((item) => item.count));

  return (
    <View className="flex-row items-end justify-between gap-2">
      {sentenceUsageStats.map((item, index) => {
        const height = 54 + (item.count / maxCount) * 92;
        const backgroundColor =
          index === 0
            ? reportPalette.primary
            : index === 1
              ? reportPalette.primaryLight
              : index === 2
                ? "#DDF7E8"
                : index === 3
                  ? "#C7F0D7"
                  : "#E8F8EF";

        return (
          <View key={item.label} className="flex-1 items-center">
            <Text className="mb-2 typo-caption_12_md text-black_7">
              {item.count}회
            </Text>
            <View
              className="w-full max-w-[52px] rounded-t-[14px]"
              style={{
                backgroundColor,
                height,
                minHeight: 54,
              }}
            />
            <Text
              className="mt-3 text-center typo-caption_12_md text-black_7"
              numberOfLines={2}
            >
              {item.label}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

function CategoryUsageCard() {
  return (
    <View className="flex-row gap-4">
      <View className="items-center justify-center">
        <MultiRingChart data={categoryUsageStats} />
      </View>

      <View className="flex-1 justify-center gap-4">
        {categoryUsageStats.map((item) => (
          <View key={item.label}>
            <View className="mb-2 flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <View
                  className="h-[10px] w-[10px] rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <Text className="typo-tx_14_bd text-black_10">
                  {item.label}
                </Text>
              </View>
              <Text className="typo-caption_12_md text-black_7">
                {item.percentage}%
              </Text>
            </View>

            <View className="h-[8px] overflow-hidden rounded-full bg-[#EEF2EF]">
              <View
                className="h-full rounded-full"
                style={{
                  backgroundColor: item.color,
                  width: `${item.percentage}%`,
                }}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

function EmotionChangeCard() {
  return (
    <View className="items-center">
      <View className="h-[168px] w-[168px] items-center justify-center">
        <View className="absolute">
          <ProgressRing
            percentage={65}
            radius={58}
            size={168}
            strokeColor={reportPalette.primary}
            strokeWidth={10}
          />
        </View>

        <View className="items-center">
          <Text className="typo-caption_12_md text-black_7">현재</Text>
          <Text className="mt-1 typo-title_26_eb text-[#06D66A]">65%</Text>
        </View>
      </View>

      <Text className="mt-4 typo-kid_18_b text-black_10">
        긍정 감정 표현 증가
      </Text>
      <Text className="mt-2 text-center typo-caption_14_rg text-black_8">
        초기 30%에서 현재 65%까지 늘어나며 감정 표현의 폭이 넓어졌어요.
      </Text>

      <View className="mt-5 w-full flex-row gap-3">
        <View className="flex-1 rounded-[18px] bg-[#F5F5F5] px-4 py-3">
          <Text className="typo-caption_12_md text-black_7">초기</Text>
          <Text className="mt-1 typo-tx_18_bd text-black_10">30%</Text>
        </View>
        <View className="flex-1 rounded-[18px] bg-[#F4FFF8] px-4 py-3">
          <Text className="typo-caption_12_md text-[#05B95F]">현재</Text>
          <Text className="mt-1 typo-tx_18_bd text-[#06D66A]">65%</Text>
        </View>
      </View>
    </View>
  );
}

function PatternSection() {
  return (
    <View>
      <Text className="typo-kid_18_b text-[#06D66A]">요구 표현 중심 패턴</Text>
      <Text className="mt-2 typo-caption_14_rg text-black_7">
        아동은 주로 요구형 문장을 중심으로 의사표현을 사용하고 있어요.
      </Text>

      <View className="mt-5 gap-4">
        {patternStats.map((item) => (
          <View key={item.label}>
            <View className="mb-2 flex-row items-center justify-between">
              <Text className="typo-tx_14_bd text-black_10">{item.label}</Text>
              <Text className="typo-caption_12_md text-black_7">
                {item.percentage}%
              </Text>
            </View>

            <View className="h-[10px] overflow-hidden rounded-full bg-[#EEF2EF]">
              <View
                className="h-full rounded-full"
                style={{
                  backgroundColor: item.color,
                  width: `${item.percentage}%`,
                }}
              />
            </View>
          </View>
        ))}
      </View>

      <View className="mt-6 gap-3">
        {patternGroups.map((group) => (
          <View
            key={group.title}
            className="rounded-[22px] border border-black_4 bg-black_1 px-4 py-4"
          >
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-2">
                <View
                  className="h-[9px] w-[9px] rounded-full"
                  style={{ backgroundColor: group.accentColor }}
                />
                <Text className="typo-tx_16_bd text-black_10">
                  {group.title}
                </Text>
              </View>

              <View
                className="rounded-full px-3 py-[6px]"
                style={{ backgroundColor: `${group.accentColor}22` }}
              >
                <Text
                  className="typo-caption_12_md"
                  style={{ color: group.accentColor }}
                >
                  {group.badgeLabel}
                </Text>
              </View>
            </View>

            <Text className="mt-3 typo-caption_14_rg text-black_8">
              {group.description}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function ParentsReportView({
  showBackButton = true,
}: ParentsReportViewProps) {
  const [generatedPdfUri, setGeneratedPdfUri] = useState<string | null>(null);
  const [isSharingReport, setIsSharingReport] = useState(false);

  const openGeneratedPdf = async (pdfUri: string) => {
    try {
      await Linking.openURL(pdfUri);
    } catch {
      Alert.alert(
        "PDF를 열 수 없어요.",
        "기기에서 파일 열기를 지원하지 않으면 공유 시트에서 확인해주세요.",
      );
    }
  };

  const createReportPdf = async () => {
    const pdfHtml = buildParentsReportPdfHtml({
      categoryUsageStats,
      generatedDateLabel: createReportGeneratedDateLabel(),
      patternGroups,
      patternStats,
      reportSummary,
      sentenceUsageStats,
      topWords,
    });

    const printResult = await Print.printToFileAsync({
      html: pdfHtml,
    });
    const targetDirectory =
      FileSystem.documentDirectory ?? FileSystem.cacheDirectory;

    if (!targetDirectory) {
      return printResult.uri;
    }

    const targetUri = `${targetDirectory}${createReportPdfFileName()}`;

    await FileSystem.copyAsync({
      from: printResult.uri,
      to: targetUri,
    });

    return targetUri;
  };

  const handleShareReport = async () => {
    if (isSharingReport) {
      return;
    }

    setIsSharingReport(true);

    try {
      const isSharingAvailable = await Sharing.isAvailableAsync();

      if (!isSharingAvailable) {
        Alert.alert(
          "공유를 사용할 수 없어요.",
          "이 기기에서는 PDF 공유를 지원하지 않습니다.",
        );
        return;
      }

      const pdfUri = await createReportPdf();

      setGeneratedPdfUri(pdfUri);

      await Sharing.shareAsync(pdfUri, {
        UTI: "com.adobe.pdf",
        dialogTitle: "리포트 PDF 공유",
        mimeType: "application/pdf",
      });

      Alert.alert(
        "PDF를 저장했어요.",
        "공유 후에도 파일을 다시 열 수 있어요.",
        [
          {
            text: "PDF 열기",
            onPress: () => {
              void openGeneratedPdf(pdfUri);
            },
          },
          {
            text: "닫기",
            style: "cancel",
          },
        ],
      );
    } catch {
      Alert.alert("PDF 공유에 실패했어요.", "잠시 후 다시 시도해주세요.");
    } finally {
      setIsSharingReport(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#FFFFFF]" edges={["top"]}>
      <StatusBar style="dark" />
      <View className="flex-1 bg-[#FFFFFF]">
        <Header
          arrowColor={reportPalette.textPrimary}
          containerClassName="border-b border-black_4 bg-[#FFFFFF] px-4 py-2"
          label="리포트"
          onPressLeftArrow={() => {
            router.replace("/parents/statistics");
          }}
          showLeftArrow={showBackButton}
          style={{ backgroundColor: "#FFFFFF" }}
        />

        <ScrollView
          className="flex-1 bg-[#FCFCF8]"
          contentContainerStyle={{ paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
        >
          <View className="px-[30px] pb-4 pt-3">
            <View className="gap-[18px]">
              <ReportIntroCard />

              <SectionCard title="자주 사용한 단어 Top 5">
                <TopWordList />
              </SectionCard>

              <SectionCard title="어떤 문장 만들어서 사용했는지">
                <SentenceBarChart />
              </SectionCard>

              <SectionCard title="카테고리 별 사용 통계">
                <CategoryUsageCard />
              </SectionCard>

              <SectionCard title="감정 표현 변화">
                <EmotionChangeCard />
              </SectionCard>

              <SectionCard title="행동 주제별 패턴">
                <PatternSection />
              </SectionCard>

              <View className="rounded-[26px] border border-black_4 bg-black_1 px-5 py-4">
                <Text className="typo-caption_14_rg text-black_8">
                  {reportSummary}
                </Text>
              </View>
            </View>
          </View>
        </ScrollView>

        <View className="bg-transparent px-[30px] pb-4 pt-4">
          <IconTextButton
            accessibilityLabel="리포트 공유하기"
            containerClassName="self-stretch rounded-[22px] border-[#04CF5A] bg-[#04CF5A]"
            disabled={isSharingReport}
            icon={<ShareIcon color="#121212" height={18} width={18} />}
            label={isSharingReport ? "PDF 생성 중..." : "공유하기"}
            onPress={() => {
              void handleShareReport();
            }}
            style={{ width: "100%" }}
            textClassName="typo-kid_16_b text-[#FFFFFF]"
          />

          {generatedPdfUri ? (
            <Button
              containerClassName="mt-3"
              fullWidth
              label="PDF 열기"
              onPress={() => {
                void openGeneratedPdf(generatedPdfUri);
              }}
              variant="secondary"
            />
          ) : null}
        </View>

        <ParentsBottomNav activeTab="statistics" />
      </View>
    </SafeAreaView>
  );
}
