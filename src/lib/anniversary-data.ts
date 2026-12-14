export type MainGateId = "sunil" | "dimple" | "us";

export type GateId =
  | MainGateId
  | "sunil-memories"
  | "sunil-voice"
  | "dimple-photos";

export type AnniversaryPageId = GateId | "dimple-hamster";

export type AnniversaryPagePayload = {
  title: string;
  eyebrow: string;
  intro: string;
  note: string;
  captions: string[];
};

export type GatePageResult = {
  allowed: boolean;
  parentUnlocked: boolean;
  released: boolean;
  payload: AnniversaryPagePayload | null;
};

export const MAIN_GATE_ROUTES: Record<MainGateId, "/sunil" | "/dimple" | "/us"> = {
  sunil: "/sunil",
  dimple: "/dimple",
  us: "/us",
};

export const GATE_LABELS: Record<MainGateId, string> = {
  sunil: "Sunil Kumar",
  dimple: "Dimple",
  us: "Sunil & Dimple",
};

export function isGateId(value: unknown): value is GateId {
  return (
    value === "sunil" ||
    value === "dimple" ||
    value === "us" ||
    value === "sunil-memories" ||
    value === "sunil-voice" ||
    value === "dimple-photos"
  );
}

export function isMainGateId(value: AnniversaryPageId): value is MainGateId {
  return value === "sunil" || value === "dimple" || value === "us";
}

export function isAnniversaryPageId(value: unknown): value is AnniversaryPageId {
  return isGateId(value) || value === "dimple-hamster";
}

export function getParentGate(page: AnniversaryPageId): MainGateId | null {
  if (page === "sunil-memories" || page === "sunil-voice") return "sunil";
  if (page === "dimple-photos" || page === "dimple-hamster") return "dimple";
  return null;
}

export function isPageAvailable(
  page: AnniversaryPageId,
  unlocked: readonly GateId[],
  released: boolean,
): boolean {
  const parent = getParentGate(page);
  const parentUnlocked = parent === null || unlocked.includes(parent);
  const gamePageOpen = page === "dimple-hamster" && parentUnlocked;
  const pageUnlocked = isGateId(page) && unlocked.includes(page);
  return parentUnlocked && released && (pageUnlocked || gamePageOpen);
}