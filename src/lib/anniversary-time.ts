export const ANNIVERSARY_REVEAL_AT = Date.UTC(2026, 11, 31, 18, 30, 0);

export type CountdownParts = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  complete: boolean;
};

export function isAnniversaryMoment(nowMs: number): boolean {
  return nowMs >= ANNIVERSARY_REVEAL_AT;
}

export function getCountdownParts(nowMs: number): CountdownParts {
  const remainingMs = Math.max(0, ANNIVERSARY_REVEAL_AT - nowMs);
  const totalSeconds = Math.floor(remainingMs / 1000);

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    complete: remainingMs === 0,
  };
}