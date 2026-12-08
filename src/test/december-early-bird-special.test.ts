import { describe, expect, it } from "vitest";
import {
  DECEMBER_EARLY_BIRD_START_MS,
  DECEMBER_EARLY_BIRD_OFFERS,
  isDecemberEarlyBirdLive,
  isDecemberEarlyBirdStartEligible,
} from "@/lib/december-early-bird-special";

describe("December Early-Bird Special", () => {
  it("offers $5 off 60 minutes with code eb25", () => {
    expect(DECEMBER_EARLY_BIRD_OFFERS[0]).toEqual({ minutes: 60, discount: 5, code: "eb25" });
  });

  it("offers $10 off 75 minutes with code eb210", () => {
    expect(DECEMBER_EARLY_BIRD_OFFERS[1]).toEqual({ minutes: 75, discount: 10, code: "eb210" });
  });

  it("offers $15 off 90 minutes with code eb215", () => {
    expect(DECEMBER_EARLY_BIRD_OFFERS[2]).toEqual({ minutes: 90, discount: 15, code: "eb215" });
  });

  it("includes appointment starts from 8 AM through 2 PM only", () => {
    expect(isDecemberEarlyBirdStartEligible(7, 59)).toBe(false);
    expect(isDecemberEarlyBirdStartEligible(8)).toBe(true);
    expect(isDecemberEarlyBirdStartEligible(11, 30)).toBe(true);
    expect(isDecemberEarlyBirdStartEligible(14)).toBe(true);
    expect(isDecemberEarlyBirdStartEligible(14, 1)).toBe(false);
  });

  it("shows from December 2026 without an automatic end date", () => {
    expect(DECEMBER_EARLY_BIRD_START_MS).toBe(Date.UTC(2026, 11, 1, 5));
    expect(isDecemberEarlyBirdLive(DECEMBER_EARLY_BIRD_START_MS - 1)).toBe(false);
    expect(isDecemberEarlyBirdLive(DECEMBER_EARLY_BIRD_START_MS)).toBe(true);
    expect(isDecemberEarlyBirdLive(Date.UTC(2027, 0, 1, 5))).toBe(true);
    expect(isDecemberEarlyBirdLive(Date.UTC(2027, 11, 31, 5))).toBe(true);
  });
});