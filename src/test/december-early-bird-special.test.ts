import { describe, expect, it } from "vitest";
import {
  DECEMBER_SPECIAL_START_DATE,
  DECEMBER_SPECIAL_OFFERS,
} from "@/lib/december-early-bird-special";

describe("December Special", () => {
  it("offers $10 off 60 minutes with code eb102", () => {
    expect(DECEMBER_SPECIAL_OFFERS[0]).toEqual({ minutes: 60, discount: 10, code: "eb102" });
  });

  it("offers $15 off 75 minutes with code 152", () => {
    expect(DECEMBER_SPECIAL_OFFERS[1]).toEqual({ minutes: 75, discount: 15, code: "152" });
  });

  it("offers $20 off 90 minutes with code eb220", () => {
    expect(DECEMBER_SPECIAL_OFFERS[2]).toEqual({ minutes: 90, discount: 20, code: "eb220" });
  });

  it("advertises a December 14 beginning", () => {
    expect(DECEMBER_SPECIAL_START_DATE).toBe("December 14");
  });
});