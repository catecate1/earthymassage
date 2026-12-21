import { describe, expect, it } from "vitest";
import {
  HOLIDAY_SPECIAL_END_MS,
  HOLIDAY_SPECIAL_OFFERS,
  HOLIDAY_SPECIAL_START_MS,
  isHolidaySpecialLive,
} from "@/lib/holiday-special";

describe("holiday specials", () => {
  it("starts Monday, December 21 at midnight Eastern", () => {
    expect(HOLIDAY_SPECIAL_START_MS).toBe(Date.UTC(2026, 11, 21, 5, 0, 0));
  });

  it("ends Christmas Eve at 11:59:59 PM Eastern", () => {
    expect(HOLIDAY_SPECIAL_END_MS).toBe(Date.UTC(2026, 11, 25, 4, 59, 59));
  });

  it("is not live before December 21", () => {
    expect(isHolidaySpecialLive(HOLIDAY_SPECIAL_START_MS - 1)).toBe(false);
  });

  it("is live throughout the offer window", () => {
    expect(isHolidaySpecialLive(HOLIDAY_SPECIAL_START_MS)).toBe(true);
    expect(isHolidaySpecialLive(HOLIDAY_SPECIAL_END_MS)).toBe(true);
  });

  it("is gone after Christmas Eve", () => {
    expect(isHolidaySpecialLive(HOLIDAY_SPECIAL_END_MS + 1)).toBe(false);
  });

  it("lists the three requested services, discounts, and codes", () => {
    expect(HOLIDAY_SPECIAL_OFFERS).toEqual([
      { service: "Any 60 Minute Service", discount: 15, code: "h6015" },
      { service: "75 Minute Swedish Body-Work", discount: 20, code: "h7520" },
      { service: "90 Minute Swedish Body-Work", discount: 25, code: "h9025" },
    ]);
  });
});
