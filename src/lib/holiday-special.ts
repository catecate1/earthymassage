import { easternTime } from "@/lib/discount-wheel";

/** Holiday specials run immediately through Christmas Eve, December 24, 2026. */
export const HOLIDAY_SPECIAL_START_MS = easternTime(2026, 12, 21, 0, 0, 0);
export const HOLIDAY_SPECIAL_END_MS = easternTime(2026, 12, 24, 23, 59, 59);

export const HOLIDAY_SPECIAL_DATES = "Now through Christmas Eve, December 24.";

export const HOLIDAY_SPECIAL_OFFERS = [
  { service: "Any 60 Minute Service", discount: 15, code: "h6015" },
  { service: "75 Minute Swedish Body-Work", discount: 20, code: "h7520" },
  { service: "90 Minute Swedish Body-Work", discount: 25, code: "h9025" },
] as const;

export function isHolidaySpecialLive(now: number = Date.now()): boolean {
  return now >= HOLIDAY_SPECIAL_START_MS && now <= HOLIDAY_SPECIAL_END_MS;
}
