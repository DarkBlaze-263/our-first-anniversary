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

export function isMainGateId(value: GateId): value is MainGateId {
  return value === "sunil" || value === "dimple" || value === "us";
}

export function isAnniversaryPageId(value: unknown): value is AnniversaryPageId {
  return isGateId(value) || value === "dimple-hamster";
}