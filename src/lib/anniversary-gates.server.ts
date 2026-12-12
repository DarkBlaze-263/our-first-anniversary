import { setResponseHeader, useSession } from "@tanstack/react-start/server";

import {
  isMainGateId,
  type AnniversaryPageId,
  type AnniversaryPagePayload,
  type GateId,
  type MainGateId,
} from "@/lib/anniversary-data";
import { isAnniversaryMoment } from "@/lib/anniversary-time";

type GateSession = { unlocked?: GateId[] };

function getSessionConfig() {
  const password = process.env["ANNIVERSARY_SESSION_SECRET"];
  if (!password) throw new Error("Anniversary session is not configured");

  return {
    password,
    name: "anniversary-doors",
    maxAge: 60 * 60 * 24 * 365,
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: "lax" as const,
      path: "/",
    },
  };
}

function getParentGate(gate: AnniversaryPageId): MainGateId | null {
  if (gate === "sunil-memories" || gate === "sunil-voice") return "sunil";
  if (gate === "dimple-photos" || gate === "dimple-hamster") return "dimple";
  return null;
}

function getPasscodeSecretName(gate: GateId): string {
  switch (gate) {
    case "sunil":
      return "ANNIV_GATE_SUNIL";
    case "dimple":
      return "ANNIV_GATE_DIMPLE";
    case "us":
      return "ANNIV_GATE_US";
    case "sunil-memories":
      return "ANNIV_GATE_SUNIL_MEMORIES";
    case "sunil-voice":
      return "ANNIV_GATE_SUNIL_VOICE";
    case "dimple-photos":
      return "ANNIV_GATE_DIMPLE_PHOTOS";
  }
}

async function matchesPasscode(input: string, expected: string): Promise<boolean> {
  const encoder = new TextEncoder();
  const [inputDigest, expectedDigest] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(input)),
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
  ]);
  const left = new Uint8Array(inputDigest);
  const right = new Uint8Array(expectedDigest);
  let difference = 0;

  for (let index = 0; index < left.length; index += 1) {
    difference |= (left[index] ?? 0) ^ (right[index] ?? 0);
  }

  return difference === 0;
}

function pageContent(page: AnniversaryPageId): AnniversaryPagePayload {
  switch (page) {
    case "sunil":
      return {
        title: "Sunil Kumar",
        eyebrow: "A little corner just for you",
        intro: "A small place for the photos, stories, and little details that make this page yours.",
        note: "Add your short note here when you’re ready.",
        captions: ["Add a favorite photo", "Add another favorite photo", "Add one more memory"],
      };
    case "sunil-memories":
      return {
        title: "Sunil’s little snapshots",
        eyebrow: "A pocket-sized album",
        intro: "A few favorite moments, ready for their photos and captions.",
        note: "Every frame is waiting for one of your pictures.",
        captions: ["Write a caption for this photo", "Write a caption for this photo", "Write a caption for this photo"],
      };
    case "sunil-voice":
      return {
        title: "A little something to hear",
        eyebrow: "Saved for the right moment",
        intro: "A quiet place for voice notes and the words that belong with them.",
        note: "Add a voice recording and its caption here.",
        captions: ["Voice note 01", "Voice note 02", "Voice note 03"],
      };
    case "dimple":
      return {
        title: "Dimple",
        eyebrow: "A page for your favorite person",
        intro: "A little space for her photo, a short note, and the words you want her to keep.",
        note: "Write your letter here when you’re ready.",
        captions: ["Add a favorite photo", "Add another favorite photo"],
      };
    case "dimple-photos":
      return {
        title: "Dimple’s photo nook",
        eyebrow: "Little moments, lovely frames",
        intro: "A few frames for the photos and captions you’ll add later.",
        note: "Pick a photo for each frame and add your caption below it.",
        captions: ["Write a caption for this photo", "Write a caption for this photo", "Write a caption for this photo"],
      };
    case "dimple-hamster":
      return {
        title: "The tiny hamster patch",
        eyebrow: "A pocket-sized pet adventure",
        intro: "A tiny friend is ready to meet you.",
        note: "Care for your hamster and watch your bond grow.",
        captions: [],
      };
    case "us":
      return {
        title: "Sunil & Dimple",
        eyebrow: "One year of us",
        intro: "A shared little world, made brighter one beat at a time.",
        note: "Add the things you both love to this list.",
        captions: ["Add something you have in common", "Add another shared favorite", "Add one more little thing"],
      };
  }
}

export async function unlockGateOnServer(gate: GateId, passcode: string) {
  setResponseHeader("Cache-Control", "private, no-store");
  const session = await useSession<GateSession>(getSessionConfig());
  const parent = getParentGate(gate);
  const unlocked = session.data.unlocked ?? [];

  if (parent && !unlocked.includes(parent)) {
    return { ok: false as const, reason: "parent-locked" as const };
  }
  if (gate === "sunil-voice" && !isAnniversaryMoment(Date.now())) {
    return { ok: false as const, reason: "not-released" as const };
  }

  const expected = process.env[getPasscodeSecretName(gate)];
  if (!expected || !(await matchesPasscode(passcode, expected))) {
    return { ok: false as const, reason: "incorrect" as const };
  }

  await session.update({ unlocked: [...new Set([...unlocked, gate])] });
  return { ok: true as const, next: isMainGateId(gate) ? gate : null };
}

export async function getGatePageOnServer(page: AnniversaryPageId) {
  setResponseHeader("Cache-Control", "private, no-store");
  const session = await useSession<GateSession>(getSessionConfig());
  const unlocked = session.data.unlocked ?? [];
  const parent = getParentGate(page);
  const parentUnlocked = parent === null || unlocked.includes(parent);
  const released = page !== "sunil-voice" || isAnniversaryMoment(Date.now());
  const gamePageOpen = page === "dimple-hamster" && parentUnlocked;
  const allowed = parentUnlocked && released && (unlocked.includes(page) || gamePageOpen);

  return {
    allowed,
    parentUnlocked,
    released,
    payload: allowed ? pageContent(page) : null,
  };
}