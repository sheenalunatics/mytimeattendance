import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import "dayjs/locale/th";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.locale("th");

export const THAILAND_TIMEZONE = "Asia/Bangkok";

export function toThailandTime(date: Date | string): dayjs.Dayjs {
  return dayjs(date).tz(THAILAND_TIMEZONE);
}

export function formatThaiDateTime(date: Date | string | null): string {
  if (!date) return "N/A";
  try {
    return toThailandTime(date).format("DD/MM/YYYY HH:mm:ss");
  } catch {
    return "Invalid Date";
  }
}

export function formatThaiDate(date: Date | string | null): string {
  if (!date) return "N/A";
  try {
    return toThailandTime(date).format("DD/MM/YYYY");
  } catch {
    return "Invalid Date";
  }
}

export function startOfDayThailand(dateString: string): Date {
  return dayjs.tz(dateString, THAILAND_TIMEZONE).startOf("day").toDate();
}

export function endOfDayThailand(dateString: string): Date {
  return dayjs.tz(dateString, THAILAND_TIMEZONE).endOf("day").toDate();
}

export function getTodayThailand(): string {
  return dayjs().tz(THAILAND_TIMEZONE).format("YYYY-MM-DD");
}

export function isValidDate(date: Date | string): boolean {
  return dayjs(date).isValid();
}
