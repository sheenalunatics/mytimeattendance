import dayjs from "dayjs";
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const isValidDateRange = (
  startDate: string,
  endDate: string
): boolean => {
  if (!startDate || !endDate) return false;

  try {
    const start = dayjs(startDate);
    const end = dayjs(endDate);
    return start.isValid() && end.isValid() && !start.isAfter(end);
  } catch {
    return false;
  }
};

export const formatAuthResult = (result: string | null): string => {
  if (!result) return "Unknown";
  return result;
};

export const getAuthResultColor = (result: string | null): string => {
  if (!result) return "bg-gray-100 text-gray-800";

  switch (result) {
    case "SUCCESS":
    case "1":
      return "bg-green-100 text-green-800";
    case "FAIL":
    case "FAILURE":
    case "0":
      return "bg-red-100 text-red-800";
    default:
      return "bg-yellow-100 text-yellow-800";
  }
};
