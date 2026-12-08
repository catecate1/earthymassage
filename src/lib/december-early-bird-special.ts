import { easternTime } from "@/lib/discount-wheel";

export const DECEMBER_EARLY_BIRD_START_MS = easternTime(2026, 12, 1, 0, 0);
export const DECEMBER_EARLY_BIRD_START_MINUTE = 8 * 60;
export const DECEMBER_EARLY_BIRD_END_MINUTE = 14 * 60;

export const DECEMBER_EARLY_BIRD_OFFERS = [
  { minutes: 60, discount: 5, code: "eb25" },
  { minutes: 75, discount: 10, code: "eb210" },
  { minutes: 90, discount: 15, code: "eb215" },
] as const;

export function isDecemberEarlyBirdLive(now: number = Date.now()): boolean {
  return now >= DECEMBER_EARLY_BIRD_START_MS;
}

export function isDecemberEarlyBirdStartEligible(hour: number, minute = 0): boolean {
  if (!Number.isInteger(hour) || !Number.isInteger(minute) || minute < 0 || minute > 59) return false;
  const startMinute = hour * 60 + minute;
  return startMinute >= DECEMBER_EARLY_BIRD_START_MINUTE && startMinute <= DECEMBER_EARLY_BIRD_END_MINUTE;
}