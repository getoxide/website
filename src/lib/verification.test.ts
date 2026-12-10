import { describe, expect, it } from "vitest";
import { SEARCH_CONSOLE_PLACEHOLDER, verificationConfig } from "./verification";

// Issue #29, item 8: the token is env-driven. When unset, no placeholder meta
// tag is emitted, and a production build warns loudly.
describe("verificationConfig", () => {
  it("uses the env-configured token", () => {
    expect(verificationConfig("abc123", true)).toEqual({
      token: "abc123",
      placeholder: false,
      warning: null,
    });
  });

  it("omits the token outside production when unset, without a warning", () => {
    expect(verificationConfig(undefined, false)).toEqual({
      token: null,
      placeholder: true,
      warning: null,
    });
  });

  it("warns loudly and omits the token when a production build leaves it unset", () => {
    const config = verificationConfig(undefined, true);
    expect(config.token).toBeNull();
    expect(config.placeholder).toBe(true);
    expect(config.warning).toMatch(/NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION/);
  });

  it("rejects the placeholder as an explicit production value", () => {
    expect(() => verificationConfig(SEARCH_CONSOLE_PLACEHOLDER, true)).toThrow(
      /placeholder/,
    );
  });
});
