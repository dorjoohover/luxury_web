import { defaultPagination, Pagination } from "@/base/query";
import { API } from "@/utils/api";

export const money = (
  value: number | string,
  currency = "",
  round = 1,
  slice?: number
) => {
  let v = Math.round(+value / round) * round;
  const result = `${currency}${v
    .toString()
    .replaceAll(",", "")
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
  return slice ? result.slice(0, result.length - slice) : result;
};

export function paginationToQuery(
  uri: string,
  pagination: Pagination,
  route?: string
): string {
  const { limit, page, sort } = { ...defaultPagination, ...pagination };
  const filtersOnly = { ...pagination };
  delete filtersOnly.limit;
  delete filtersOnly.page;
  delete filtersOnly.sort;
  const url = API[uri as keyof typeof API];
  const params = new URLSearchParams();

  // Default pagination values
  if (pagination.limit) {
    params.append("limit", String(limit));
    params.append("page", String(page));
    params.append("sort", String(sort));
  }

  // Other filters
  Object.entries(filtersOnly).forEach(([key, value]) => {
    if (value !== undefined && value !== null) {
      params.append(key, String(value == "" ? "" : value));
    }
  });

  const queryString = params.toString();
  return `${url}${route ? `/${route}` : ""}${
    queryString ? `?${queryString}` : ""
  }`;
}

export const formatDate = (d: Date) => {
  const date = new Date(d);
  const formatted = date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  return formatted;
};

export const dateDiff = (d1: Date, d2: Date) => {
  const date1 = new Date(d1).getTime();
  const date2 = new Date(d2).getTime();
  return Math.abs(date1 - date2);
};
export function isSelectedDate(
  currentYear: number,
  currentMonth: number,
  currentDay: number,
  startYear?: number,
  startMonth?: number,
  startDay?: number,
  endYear?: number,
  endMonth?: number,
  endDay?: number
): boolean {
  if (startYear == null || startMonth == null || startDay == null) {
    return false;
  }

  const current = currentYear * 10000 + currentMonth * 100 + currentDay;
  const start = startYear * 10000 + startMonth * 100 + startDay;

  if (endYear != null && endMonth != null && endDay != null) {
    const end = endYear * 10000 + endMonth * 100 + endDay;
    return current >= start && current <= end;
  }

  return current === start;
}
export type YMD = {
  year: number;
  month: number; // 1–12
  day: number;
};
export const compareYMD = (a: YMD, b: YMD): number => {
  if (a.year !== b.year) return a.year - b.year;
  if (a.month !== b.month) return a.month - b.month;
  return a.day - b.day;
};
export function parseYMD(date?: string) {
  if (!date) return undefined;
  const [y, m, d] = date.split("-").map(Number);
  if (!y || !m || !d) return undefined;
  return { year: y, month: m, day: d };
}
export function getDaysOfMonth(date = new Date()) {
  const year = date.getFullYear();
  const month = date.getMonth(); // 0–11

  const days = [];
  const lastDay = new Date(year, month + 1, 0).getDate(); // тухайн сарын сүүлчийн өдөр

  for (let day = 1; day <= lastDay; day++) {
    days.push(day);
  }

  return {
    days,
    year,
    month: month + 1,
    today: date.getDate(),
  };
}
