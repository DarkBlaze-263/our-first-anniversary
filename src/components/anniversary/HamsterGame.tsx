import { useState } from "react";
import { Heart, Sparkles } from "lucide-react";

import { AnniversaryShell } from "@/components/anniversary/AnniversaryShell";
import { PetArt } from "@/components/anniversary/PetArt";
import { Button } from "@/components/ui/button";
import type { GatePageResult } from "@/lib/anniversary-data";
import { AccessForm } from "@/components/anniversary/AccessForm";

const skins = [
  { id: "honey", name: "Honey", fur: "honey" },
  { id: "snow", name: "Snowball", fur: "snow" },
  { id: "cocoa", name: "Cocoa", fur: "cocoa" },
] as const;

const careActions = [
  { id: "snack", label: "Offer a snack", points: 15, response: "Nom nom! Your hamster is nibbling happily." },
  { id: "cuddle", label: "Give a cuddle", points: 12, response: "A tiny cuddle made that little nose wiggle." },
  { id: "play", label: "Play together", points: 20, response: "Wheee! A happy little hop around the patch." },
] as const;

function levelName(bond: number) {
  if (bond >= 100) return "Best little buddies";
  if (bond >= 60) return "Trusted tiny friend";
  if (bond >= 25) return "Getting to know you";
  return "New little pal";
}

export function HamsterGame({ result }: { result: GatePageResult }) {
  const [bond, setBond] = useState(0);
  const [skin, setSkin] = useState<(typeof skins)[number]["id"]>("honey");
  const [response, setResponse] = useState("Your hamster is waiting to meet you.");
  const [hop, setHop] = useState(false);

  if (!result.allowed || !result.payload) {
    return (
      <AnniversaryShell area="dimple" title="A tiny locked door" eyebrow="One little door at a time">
        <div className="access-card">
          <p className="scene-lede">Open Dimple’s page first to visit the hamster patch.</p>
          <AccessForm gate="dimple" title="Dimple" animal="hamster" compact />
        </div>
      </AnniversaryShell>
    );
  }

  const chosenSkin = skins.find((item) => item.id === skin) ?? skins[0];
  const currentFur = chosenSkin.fur;

  return (
    <AnniversaryShell area="dimple" title={result.payload.title} eyebrow={result.payload.eyebrow}>
      <div className="scene-content">
        <p className="scene-lede">{result.payload.intro}</p>
        <div className={`pet-game ${hop ? "is-celebrating" : ""}`}>
          <div className="pet-game-main">
            <div className={`hamster-home ${hop ? "is-cheering" : ""}`}>
              <PetArt animal="hamster" label={`${chosenSkin.name} hamster`} className={`hamster-skin hamster-skin-${currentFur}`} />
            </div>
            <div className="pet-game-copy">
              <span className="content-eyebrow">{levelName(bond)}</span>
              <h2>Your tiny friend</h2>
              <p aria-live="polite">{response}</p>
              <div className="pet-bond-track" role="progressbar" aria-label="Hamster friendship" aria-valuemin={0} aria-valuemax={100} aria-valuenow={bond}>
                <div className="pet-bond-fill" style={{ width: `${bond}%` }} />
              </div>
              <div className="pet-game-actions">
                {careActions.map((action) => (
                  <Button key={action.id} variant="outline" className="scene-outline-button" onClick={() => {
                    setBond((value) => Math.min(100, value + action.points));
                    setResponse(action.response);
                    setHop(true);
                    window.setTimeout(() => setHop(false), 500);
                  }}>{action.label}</Button>
                ))}
              </div>
            </div>
          </div>
          <div className="pet-skin-picker" aria-label="Choose a hamster skin">
            {skins.map((item) => (
              <Button key={item.id} type="button" size="sm" variant="outline" className="pet-skin-button scene-outline-button" aria-pressed={skin === item.id} onClick={() => { setSkin(item.id); setResponse(`${item.name} the hamster is ready to play.`); }}>
                <span className={`skin-dot skin-dot-${item.fur}`} aria-hidden="true" />{item.name}
              </Button>
            ))}
            {bond >= 100 ? <span className="pet-best-friends"><Heart fill="currentColor" /> Best friends!</span> : null}
            {bond >= 60 ? <Sparkles className="pet-game-sparkle" aria-hidden="true" /> : null}
          </div>
        </div>
      </div>
    </AnniversaryShell>
  );
}