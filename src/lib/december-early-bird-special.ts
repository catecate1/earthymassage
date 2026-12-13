// Advertised ahead of the start date; appointment discounts are managed in Bookeo.
export const DECEMBER_SPECIAL_START_DATE = "December 14";

export const DECEMBER_SPECIAL_OFFERS = [
  { minutes: 60, discount: 10, code: "eb102" },
  { minutes: 75, discount: 15, code: "152" },
  { minutes: 90, discount: 20, code: "eb220" },
] as const;