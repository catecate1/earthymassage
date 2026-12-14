import { describe, expect, it } from "vitest";
import { normalizeCustomerEmail } from "../../supabase/functions/_shared/customer-email";

describe("customer chat email", () => {
  it("accepts a valid address and normalizes it for replies", () => {
    expect(normalizeCustomerEmail("  Customer@Example.com  ")).toBe("customer@example.com");
  });

  it("requires a complete email address", () => {
    expect(normalizeCustomerEmail("customer@")).toBeNull();
    expect(normalizeCustomerEmail("customer.example.com")).toBeNull();
    expect(normalizeCustomerEmail("")).toBeNull();
  });

  it("rejects addresses longer than 254 characters", () => {
    expect(normalizeCustomerEmail(`${"a".repeat(247)}@example.com`)).toBeNull();
  });
});
