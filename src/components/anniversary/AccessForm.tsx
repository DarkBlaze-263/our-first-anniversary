import { useState, type FormEvent } from "react";
import { useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, KeyRound } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { unlockAnniversaryGate } from "@/lib/anniversary-gates.functions";
import { MAIN_GATE_ROUTES, type GateId, type MainGateId } from "@/lib/anniversary-data";
import { PetArt, type PetKind } from "@/components/anniversary/PetArt";

type AccessFormProps = {
  gate: GateId;
  title: string;
  animal: PetKind;
  compact?: boolean;
};

export function AccessForm({ gate, title, animal, compact = false }: AccessFormProps) {
  const router = useRouter();
  const unlock = useServerFn(unlockAnniversaryGate);
  const [passcode, setPasscode] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    setMessage("");

    try {
      const result = await unlock({ data: { gate, passcode } });
      if (!result.ok) {
        setMessage(
          result.reason === "not-released"
            ? "This little surprise is still waiting for its day."
            : "That code didn’t open this little door. Try again?",
        );
        setSubmitting(false);
        return;
      }

      setPasscode("");
      if (result.next) {
        const destination = MAIN_GATE_ROUTES[result.next];
        await router.navigate({ to: destination });
      } else {
        await router.invalidate();
      }
    } catch {
      setMessage("This door couldn’t open just now. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form className={`access-form ${compact ? "access-form-compact" : ""}`} onSubmit={submit}>
      {!compact ? <PetArt animal={animal} className="access-pet" label={`${title} mascot`} /> : null}
      <label className="access-label" htmlFor={`passcode-${gate}`}>
        <KeyRound aria-hidden="true" />
        <span>{compact ? `Unlock ${title}` : `Enter ${title}’s four-digit code`}</span>
      </label>
      <div className="access-entry">
        <Input
          id={`passcode-${gate}`}
          name="passcode"
          type="password"
          inputMode="numeric"
          autoComplete="off"
          pattern="[0-9]{4}"
          maxLength={4}
          value={passcode}
          onChange={(event) => setPasscode(event.currentTarget.value.replace(/\D/g, "").slice(0, 4))}
          aria-label={`Four-digit code for ${title}`}
          aria-describedby={`passcode-message-${gate}`}
          className="access-input"
          required
        />
        <Button type="submit" size="lg" className="scene-primary-button" disabled={submitting}>
          {submitting ? "Opening…" : "Open"}
          <ArrowRight aria-hidden="true" />
        </Button>
      </div>
      <p className="access-message" id={`passcode-message-${gate}`} role="status" aria-live="polite">
        {message}
      </p>
    </form>
  );
}