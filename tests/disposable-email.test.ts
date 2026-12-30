import { describe, expect, it } from "vitest";
import { isDisposableEmail } from "@/lib/disposable-email";

describe("isDisposableEmail", () => {
  it("flags the domain used by the mailchuwee.com junk sign-up", () => {
    expect(isDisposableEmail("Gretchen390.Glover.1992@mailchuwee.com")).toBe(true);
  });

  it("flags well-known disposable providers, case-insensitively", () => {
    expect(isDisposableEmail("someone@Mailinator.COM")).toBe(true);
    expect(isDisposableEmail("x@guerrillamail.com")).toBe(true);
    expect(isDisposableEmail("x@YopMail.com")).toBe(true);
  });

  it("does not flag ordinary email providers", () => {
    expect(isDisposableEmail("chocksm@gmail.com")).toBe(false);
    expect(isDisposableEmail("person@outlook.com")).toBe(false);
    expect(isDisposableEmail("person@kalabhavans.com")).toBe(false);
  });

  it("handles malformed input without throwing", () => {
    expect(isDisposableEmail("")).toBe(false);
    expect(isDisposableEmail("not-an-email")).toBe(false);
  });
});
