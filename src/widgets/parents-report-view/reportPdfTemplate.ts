type TopWord = {
  rank: number;
  usageCount: number;
  word: string;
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

type BuildParentsReportPdfHtmlParams = {
  categoryUsageStats: CategoryUsage[];
  generatedDateLabel: string;
  patternGroups: PatternGroup[];
  patternStats: PatternStat[];
  reportSummary: string;
  sentenceUsageStats: SentenceUsage[];
  topWords: TopWord[];
};

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const renderTopWordRows = (topWords: TopWord[]) =>
  topWords
    .map(
      ({ rank, usageCount, word }) => `
        <div class="list-row">
          <div class="rank">${rank}.</div>
          <div class="list-content">${escapeHtml(word)}</div>
          <div class="badge">${usageCount}회</div>
        </div>
      `,
    )
    .join("");

const renderSentenceRows = (sentenceUsageStats: SentenceUsage[]) =>
  sentenceUsageStats
    .map(
      ({ count, label }) => `
        <div class="list-row">
          <div class="list-content">${escapeHtml(label)}</div>
          <div class="badge">${count}회</div>
        </div>
      `,
    )
    .join("");

const renderCategoryRows = (categoryUsageStats: CategoryUsage[]) =>
  categoryUsageStats
    .map(
      ({ color, label, percentage }) => `
        <div class="metric-row">
          <div class="metric-label">
            <span class="metric-dot" style="background:${color};"></span>
            ${escapeHtml(label)}
          </div>
          <div class="metric-value">${percentage}%</div>
        </div>
      `,
    )
    .join("");

const renderPatternRows = (patternStats: PatternStat[]) =>
  patternStats
    .map(
      ({ color, label, percentage }) => `
        <div class="metric-row">
          <div class="metric-label">
            <span class="metric-dot" style="background:${color};"></span>
            ${escapeHtml(label)}
          </div>
          <div class="metric-value">${percentage}%</div>
        </div>
      `,
    )
    .join("");

const renderPatternGroups = (patternGroups: PatternGroup[]) =>
  patternGroups
    .map(
      ({ accentColor, badgeLabel, description, title }) => `
        <div class="pattern-card">
          <div class="pattern-header">
            <div class="pattern-title-wrap">
              <span class="metric-dot" style="background:${accentColor};"></span>
              <span class="pattern-title">${escapeHtml(title)}</span>
            </div>
            <span class="pattern-badge" style="color:${accentColor}; background:${accentColor}22;">
              ${escapeHtml(badgeLabel)}
            </span>
          </div>
          <div class="pattern-description">${escapeHtml(description)}</div>
        </div>
      `,
    )
    .join("");

export const buildParentsReportPdfHtml = ({
  categoryUsageStats,
  generatedDateLabel,
  patternGroups,
  patternStats,
  reportSummary,
  sentenceUsageStats,
  topWords,
}: BuildParentsReportPdfHtmlParams) => `
<!DOCTYPE html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>소리싹 리포트</title>
    <style>
      body {
        margin: 0;
        padding: 32px 24px 40px;
        background: #fcfcf8;
        color: #121212;
        font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif;
      }

      .page {
        max-width: 720px;
        margin: 0 auto;
      }

      .report-header {
        background: #ffffff;
        border: 1px solid #eaeaea;
        border-radius: 24px;
        padding: 24px;
        margin-bottom: 18px;
      }

      .eyebrow {
        color: #05b95f;
        font-size: 12px;
        font-weight: 600;
        margin-bottom: 10px;
      }

      .title {
        font-size: 28px;
        font-weight: 800;
        margin: 0 0 10px;
      }

      .summary {
        color: #595959;
        font-size: 14px;
        line-height: 1.7;
        margin: 0;
      }

      .section {
        background: #ffffff;
        border: 1px solid #eaeaea;
        border-radius: 24px;
        padding: 22px;
        margin-bottom: 18px;
        page-break-inside: avoid;
      }

      .section-title {
        font-size: 22px;
        font-weight: 800;
        margin: 0 0 16px;
      }

      .list-row {
        display: flex;
        align-items: center;
        border: 1px solid #eaeaea;
        border-radius: 16px;
        padding: 14px 16px;
        margin-bottom: 10px;
      }

      .rank {
        min-width: 36px;
        color: #06d66a;
        font-size: 18px;
        font-weight: 800;
      }

      .list-content {
        flex: 1;
        font-size: 15px;
        font-weight: 600;
      }

      .badge {
        background: #f3f8f4;
        border-radius: 999px;
        color: #05b95f;
        font-size: 12px;
        font-weight: 700;
        padding: 6px 10px;
      }

      .metric-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 1px solid #f2f2f2;
        padding: 10px 0;
      }

      .metric-row:last-child {
        border-bottom: none;
        padding-bottom: 0;
      }

      .metric-label {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 15px;
        font-weight: 700;
      }

      .metric-value {
        color: #595959;
        font-size: 14px;
        font-weight: 600;
      }

      .metric-dot {
        width: 10px;
        height: 10px;
        border-radius: 999px;
        display: inline-block;
        flex-shrink: 0;
      }

      .emotion-card {
        text-align: center;
      }

      .emotion-value {
        color: #06d66a;
        font-size: 42px;
        font-weight: 800;
        margin: 8px 0 0;
      }

      .emotion-copy {
        color: #595959;
        font-size: 14px;
        line-height: 1.7;
        margin-top: 10px;
      }

      .emotion-grid {
        display: flex;
        gap: 12px;
        margin-top: 18px;
      }

      .emotion-box {
        flex: 1;
        border-radius: 18px;
        padding: 14px 16px;
      }

      .emotion-box-label {
        color: #8c8c8c;
        font-size: 12px;
        font-weight: 600;
      }

      .emotion-box-value {
        margin-top: 6px;
        font-size: 22px;
        font-weight: 800;
      }

      .pattern-card {
        border: 1px solid #eaeaea;
        border-radius: 18px;
        padding: 16px;
        margin-top: 12px;
      }

      .pattern-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
      }

      .pattern-title-wrap {
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .pattern-title {
        font-size: 16px;
        font-weight: 700;
      }

      .pattern-badge {
        border-radius: 999px;
        font-size: 12px;
        font-weight: 700;
        padding: 6px 10px;
      }

      .pattern-description {
        color: #595959;
        font-size: 14px;
        line-height: 1.7;
        margin-top: 12px;
      }
    </style>
  </head>
  <body>
    <div class="page">
      <section class="report-header">
        <div class="eyebrow">소리싹 리포트 · ${escapeHtml(generatedDateLabel)}</div>
        <h1 class="title">최근 1주일 의사표현 요약</h1>
        <p class="summary">${escapeHtml(reportSummary)}</p>
      </section>

      <section class="section">
        <h2 class="section-title">자주 사용한 단어 Top 5</h2>
        ${renderTopWordRows(topWords)}
      </section>

      <section class="section">
        <h2 class="section-title">어떤 문장 만들어서 사용했는지</h2>
        ${renderSentenceRows(sentenceUsageStats)}
      </section>

      <section class="section">
        <h2 class="section-title">카테고리 별 사용 통계</h2>
        ${renderCategoryRows(categoryUsageStats)}
      </section>

      <section class="section emotion-card">
        <h2 class="section-title">감정 표현 변화</h2>
        <div>현재</div>
        <div class="emotion-value">65%</div>
        <div style="font-size: 22px; font-weight: 800; margin-top: 18px;">긍정 감정 표현 증가</div>
        <p class="emotion-copy">초기 30%에서 현재 65%까지 늘어나며 감정 표현의 폭이 넓어졌어요.</p>
        <div class="emotion-grid">
          <div class="emotion-box" style="background:#f5f5f5;">
            <div class="emotion-box-label">초기</div>
            <div class="emotion-box-value">30%</div>
          </div>
          <div class="emotion-box" style="background:#f4fff8;">
            <div class="emotion-box-label" style="color:#05b95f;">현재</div>
            <div class="emotion-box-value" style="color:#06d66a;">65%</div>
          </div>
        </div>
      </section>

      <section class="section">
        <h2 class="section-title">행동 주제별 패턴</h2>
        ${renderPatternRows(patternStats)}
        ${renderPatternGroups(patternGroups)}
      </section>
    </div>
  </body>
</html>
`;
