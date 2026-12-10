import { createServerFn } from "@tanstack/react-start";
import {
  isAnniversaryPageId,
  isGateId,
  type AnniversaryPageId,
  type GateId,
} from "@/lib/anniversary-data";
import { getGatePageOnServer, unlockGateOnServer } from "@/lib/anniversary-gates.server";

type UnlockInput = { gate: GateId; passcode: string };

function parseUnlockInput(input: unknown): UnlockInput {
  if (typeof input !== "object" || input === null) {
    throw new Error("Invalid access request");
  }

  const fields = input as Record<string, unknown>;
  const gate = fields["gate"];
  const passcode = fields["passcode"];

  if (!isGateId(gate) || typeof passcode !== "string" || passcode.length > 32) {
    throw new Error("Invalid access request");
  }

  return { gate, passcode };
}

function parsePageInput(input: unknown): { page: AnniversaryPageId } {
  if (typeof input !== "object" || input === null) {
    throw new Error("Invalid page request");
  }

  const page = (input as Record<string, unknown>)["page"];
  if (!isAnniversaryPageId(page)) throw new Error("Invalid page request");
  return { page };
}

export const unlockAnniversaryGate = createServerFn({ method: "POST" })
  .inputValidator(parseUnlockInput)
  .handler(async ({ data }) => {
    return unlockGateOnServer(data.gate, data.passcode);
  });

export const getAnniversaryGatePage = createServerFn({ method: "GET" })
  .inputValidator(parsePageInput)
  .handler(async ({ data }) => getGatePageOnServer(data.page));