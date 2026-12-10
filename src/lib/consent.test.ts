import { describe, expect, it } from "vitest";
import {
  CONSENT_KEY,
  CONSENT_SCRIPT,
  CONSENT_TTL_MS,
  parseConsent,
  serializeConsent,
} from "./consent";

describe("consent helpers", () => {
  const NOW = 1_800_000_000_000;

  it("serializes and parses granted and denied choices within the 180-day TTL", () => {
    const granted = serializeConsent("granted", NOW);
    const denied = serializeConsent("denied", NOW);
    expect(parseConsent(granted, NOW + 1000)).toBe("granted");
    expect(parseConsent(denied, NOW + CONSENT_TTL_MS - 1)).toBe("denied");
  });

  it("expires choices after 180 days (6 months)", () => {
    const raw = serializeConsent("granted", NOW);
    expect(parseConsent(raw, NOW + CONSENT_TTL_MS)).toBeNull();
  });

  it("returns null for missing, malformed, or tampered values", () => {
    expect(parseConsent(null, NOW)).toBeNull();
    expect(parseConsent("", NOW)).toBeNull();
    expect(parseConsent("not-json", NOW)).toBeNull();
    expect(parseConsent('{"v":"maybe","t":123}', NOW)).toBeNull();
    expect(parseConsent('{"v":"granted","t":"bad"}', NOW)).toBeNull();
  });

  it("embeds the storage key, TTL, and production placeholder guard in the inline script", () => {
    expect(CONSENT_SCRIPT).toContain(CONSENT_KEY);
    expect(CONSENT_SCRIPT).toContain(String(CONSENT_TTL_MS));
    expect(CONSENT_SCRIPT).toContain("data-gc-placeholder");
    expect(CONSENT_SCRIPT).toContain("getoxide.dev");
  });
});
