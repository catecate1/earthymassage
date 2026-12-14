import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import ChatWidget from "@/components/ChatWidget";
import { callVisitor } from "@/lib/visitor";

vi.mock("@/lib/visitor", () => ({ callVisitor: vi.fn() }));

const mockedCallVisitor = vi.mocked(callVisitor);

beforeAll(() => {
  Element.prototype.scrollIntoView = vi.fn();
});

afterEach(() => {
  cleanup();
  mockedCallVisitor.mockReset();
  window.localStorage.clear();
});

describe("chat request retries", () => {
  it("reuses the same request ID after a failed response", async () => {
    let attempts = 0;
    mockedCallVisitor.mockImplementation(async (body) => {
      if (body.action === "send") {
        attempts += 1;
        return (attempts === 1
          ? { data: null, error: new Error("response lost") }
          : { data: { ok: true }, error: null }) as Awaited<ReturnType<typeof callVisitor>>;
      }
      if (body.action === "poll") {
        return { data: { messages: [], online: false }, error: null } as Awaited<ReturnType<typeof callVisitor>>;
      }
      return { data: { ok: true }, error: null } as Awaited<ReturnType<typeof callVisitor>>;
    });

    render(<MemoryRouter><ChatWidget /></MemoryRouter>);
    fireEvent.click(screen.getByRole("button", { name: "Chat" }));
    fireEvent.change(screen.getByLabelText("Email address"), { target: { value: "customer@example.com" } });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Could I book next week?" } });
    fireEvent.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toHaveValue("Could I book next week?");
    fireEvent.click(screen.getByRole("button", { name: "Send" }));
    await waitFor(() => expect(screen.getByLabelText("Message")).toHaveValue(""));

    const sendBodies = mockedCallVisitor.mock.calls.map(([body]) => body).filter((body) => body.action === "send");
    expect(sendBodies).toHaveLength(2);
    expect(sendBodies[0].clientRequestId).toMatch(/^[0-9a-f-]{36}$/);
    expect(sendBodies[1].clientRequestId).toBe(sendBodies[0].clientRequestId);
  });
});
