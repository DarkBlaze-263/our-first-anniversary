import { describe, expect, it } from "vitest";

import { isPageAvailable } from "@/lib/anniversary-data";
import { ANNIVERSARY_REVEAL_AT, getCountdownParts, isAnniversaryMoment } from "@/lib/anniversary-time";

describe("anniversary release and page access", () => {
  it("keeps the voice-note surprise closed until midnight in Asia/Kolkata", () => {
    expect(ANNIVERSARY_REVEAL_AT).toBe(Date.UTC(2026, 11, 31, 18, 30, 0));
    expect(isAnniversaryMoment(ANNIVERSARY_REVEAL_AT - 1)).toBe(false);
    expect(isAnniversaryMoment(ANNIVERSARY_REVEAL_AT)).toBe(true);
  });

  it("reveals the anniversary state at the target moment", () => {
    expect(getCountdownParts(ANNIVERSARY_REVEAL_AT)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      complete: true,
    });
  });

  it("requires both Sunil’s main door and the voice passcode before release", () => {
    expect(isPageAvailable("sunil-voice", [], true)).toBe(false);
    expect(isPageAvailable("sunil-voice", ["sunil"], true)).toBe(false);
    expect(isPageAvailable("sunil-voice", ["sunil", "sunil-voice"], false)).toBe(false);
    expect(isPageAvailable("sunil-voice", ["sunil", "sunil-voice"], true)).toBe(true);
  });

  it("opens the hamster game only after Dimple’s main door is unlocked", () => {
    expect(isPageAvailable("dimple-hamster", [], true)).toBe(false);
    expect(isPageAvailable("dimple-hamster", ["dimple"], true)).toBe(true);
  });
});