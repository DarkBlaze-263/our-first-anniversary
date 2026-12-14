import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Heart, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PetArt } from "@/components/anniversary/PetArt";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MAIN_GATE_ROUTES, type MainGateId } from "@/lib/anniversary-data";
import { unlockAnniversaryGate } from "@/lib/anniversary-gates.functions";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Our First Anniversary | Sunil & Dimple" },
    { name: "description", content: "A playful little anniversary world with three private doors, tiny animal friends, and a countdown to January 1, 2027." },
    { property: "og:title", content: "Our First Anniversary | Sunil & Dimple" },
    { property: "og:description", content: "A playful little anniversary world with three private doors, tiny animal friends, and a countdown to January 1, 2027." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Index,
});

const doors: Array<{
  id: MainGateId;
  name: string;
  description: string;
  animal: "guinea-pig" | "hamster" | "rabbit";
  unlocked: boolean;
}> = [
  { id: "sunil", name: "Sunil Kumar", description: "A little corner for photos, notes, and memories.", animal: "guinea-pig", unlocked: false },
  { id: "dimple", name: "Dimple", description: "A letter, a photo nook, and a tiny hamster friend.", animal: "hamster", unlocked: false },
  { id: "us", name: "Sunil & Dimple", description: "A shared heart and a countdown to your first year.", animal: "rabbit", unlocked: false },
];

function Index() {
  const [selected, setSelected] = useState<MainGateId | null>(null);
  const [passcode, setPasscode] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();
  const unlock = useServerFn(unlockAnniversaryGate);
  const activeDoor = doors.find((door) => door.id === selected) ?? null;

  async function submitDoor(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || submitting) return;
    setSubmitting(true);
    setMessage("");

    try {
      const result = await unlock({ data: { gate: selected, passcode } });
      if (!result.ok) {
        setMessage("That code didn’t open this little door. Try again?");
        setSubmitting(false);
        return;
      }

      const destination = MAIN_GATE_ROUTES[selected];
      await router.navigate({ to: destination });
    } catch {
      setMessage("This door couldn’t open just now. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="anniversary-home">
      <div className="scene-grain" aria-hidden="true" />
      <div className="home-wrap">
        <header className="home-topline">
          <div className="home-mark"><Sparkles aria-hidden="true" /> A little anniversary world</div>
          <span className="home-date"><Heart fill="currentColor" aria-hidden="true" /> January 1, 2027</span>
        </header>

        <section className="home-hero">
          <div>
            <p className="home-kicker">Three doors. One very special year.</p>
            <h1 className="home-title">A little world for <span>our first anniversary</span></h1>
            <p className="home-intro">Pick a little door, meet its tiny friend, and step into a page made for you.</p>
          </div>
          <div className="home-pets" aria-label="A guinea pig, a hamster, and a rabbit">
            <PetArt animal="rabbit" label="A friendly rabbit" />
            <PetArt animal="guinea-pig" label="A friendly guinea pig" />
            <PetArt animal="hamster" label="A friendly hamster" />
          </div>
        </section>

        <section className="home-door-grid" aria-label="Choose an anniversary page">
          {doors.map((door) => (
            <article className={`door-card ${selected === door.id ? "is-selected" : ""}`} key={door.id}>
              <button
                type="button"
                className="door-select"
                aria-expanded={selected === door.id}
                aria-controls={`door-form-${door.id}`}
                onClick={() => {
                  setSelected((current) => current === door.id ? null : door.id);
                  setPasscode("");
                  setMessage("");
                  setSubmitting(false);
                }}
              >
                <span className="door-card-head">
                  <PetArt animal={door.animal} label={`${door.name} mascot`} />
                  <span><span className="door-label">A little door</span><strong>{door.name}</strong></span>
                  <span className="door-lock" aria-hidden="true">⌑</span>
                </span>
                <span className="door-description">{door.description}</span>
                <span className="door-open-prompt">{selected === door.id ? "Close this door" : "Choose this door"}</span>
              </button>
              {selected === door.id && activeDoor ? (
                <form id={`door-form-${door.id}`} className="access-form door-access-form" onSubmit={submitDoor}>
                  <label className="access-label" htmlFor={`home-code-${door.id}`}>Enter your four-digit code</label>
                  <div className="access-entry">
                    <Input
                      id={`home-code-${door.id}`}
                      className="access-input"
                      type="password"
                      inputMode="numeric"
                      autoComplete="off"
                      pattern="[0-9]{4}"
                      maxLength={4}
                      value={passcode}
                      onChange={(event) => setPasscode(event.currentTarget.value.replace(/\D/g, "").slice(0, 4))}
                      aria-describedby={`home-message-${door.id}`}
                      required
                      autoFocus
                    />
                    <Button type="submit" size="lg" className="scene-primary-button" disabled={submitting}>
                      {submitting ? "Opening…" : "Open"}
                    </Button>
                  </div>
                  <p className="access-message" id={`home-message-${door.id}`} role="status" aria-live="polite">{message}</p>
                </form>
              ) : null}
            </article>
          ))}
        </section>
        <footer className="home-footer">Made with love, little by little.</footer>
      </div>
    </main>
  );
}
