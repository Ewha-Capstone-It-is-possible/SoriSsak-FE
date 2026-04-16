export type CalendarDateCell = {
  date: Date;
  dayNumber: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  isoDate: string;
};

export const KOREAN_WEEKDAYS = [
  "일",
  "월",
  "화",
  "수",
  "목",
  "금",
  "토",
] as const;
export const KOREAN_WEEKDAYS_MONDAY_FIRST = [
  "월",
  "화",
  "수",
  "목",
  "금",
  "토",
  "일",
] as const;

function normalizeDate(date: Date) {
  const normalizedDate = new Date(date);
  normalizedDate.setHours(0, 0, 0, 0);

  return normalizedDate;
}

export function getTodayDate() {
  return normalizeDate(new Date());
}

export function addDays(date: Date, amount: number) {
  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + amount);

  return normalizeDate(nextDate);
}

export function addMonths(date: Date, amount: number) {
  const nextDate = new Date(date.getFullYear(), date.getMonth() + amount, 1);

  return normalizeDate(nextDate);
}

export function isSameDate(firstDate: Date, secondDate: Date) {
  return (
    normalizeDate(firstDate).getTime() === normalizeDate(secondDate).getTime()
  );
}

export function isFutureDate(date: Date) {
  return normalizeDate(date).getTime() > getTodayDate().getTime();
}

export function serializeDate(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export function parseDateParam(dateParam?: string | string[]) {
  const resolvedDateParam = Array.isArray(dateParam) ? dateParam[0] : dateParam;

  if (!resolvedDateParam) {
    return null;
  }

  const match = resolvedDateParam.match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsedDate = new Date(year, month - 1, day);

  if (
    parsedDate.getFullYear() !== year ||
    parsedDate.getMonth() !== month - 1 ||
    parsedDate.getDate() !== day
  ) {
    return null;
  }

  return normalizeDate(parsedDate);
}

export function formatDateLabel(date: Date) {
  return `${date.getMonth() + 1}.${date.getDate()} ${KOREAN_WEEKDAYS[date.getDay()]}`;
}

export function formatMonthLabel(date: Date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
}

export function formatSelectedDateLabel(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${month}.${day} ${KOREAN_WEEKDAYS[date.getDay()]}`;
}

export function buildCalendarMonth(displayedMonth: Date) {
  const monthStartDate = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth(),
    1,
  );
  const monthEndDate = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    0,
  );
  const todayDate = getTodayDate();
  const mondayFirstOffset =
    monthStartDate.getDay() === 0 ? 6 : monthStartDate.getDay() - 1;
  const totalCellCount =
    Math.ceil((mondayFirstOffset + monthEndDate.getDate()) / 7) * 7;
  const firstCalendarDate = addDays(monthStartDate, -mondayFirstOffset);

  return Array.from(
    { length: totalCellCount },
    (_, index): CalendarDateCell => {
      const cellDate = addDays(firstCalendarDate, index);

      return {
        date: cellDate,
        dayNumber: cellDate.getDate(),
        isCurrentMonth: cellDate.getMonth() === displayedMonth.getMonth(),
        isToday: isSameDate(cellDate, todayDate),
        isoDate: serializeDate(cellDate),
      };
    },
  );
}
