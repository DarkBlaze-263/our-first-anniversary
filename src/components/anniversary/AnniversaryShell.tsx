import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Volume2, VolumeX } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PetArt, type PetKind } from "@/components/anniversary/PetArt";

export type AnniversaryArea = "sunil" | "dimple" | "us";

type Palette = { id: string; label: string };

const areaPalettes: Record<AnniversaryArea, Palette[]> = {
  sunil: [
    { id: "meadow", label: "Meadow" },
    { id: "sky", label: "Blue hour" },
  ],
  dimple: [
    { id: "blossom", label: "Blossom" },
    { id: "mint", label: "Mint" },
  ],
  us: [
    { id: "citrus", label: "Citrus" },
    { id: "tide", label: "Tide" },
  ],
};

const petsByArea: Record<AnniversaryArea, PetKind> = {
  sunil: "guinea-pig",
  dimple: "hamster",
  us: "rabbit",
};

type AnniversaryShellProps = {
  area: AnniversaryArea;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function AnniversaryShell({ area, title, eyebrow, children }: AnniversaryShellProps) {
  const palettes = areaPalettes[area];
  const [palette, setPalette] = useState(palettes[0]?.id ?? "meadow");
  const [soundOn, setSoundOn] = useState(false);
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false, bopping: false });
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(`anniversary-palette-${area}`);
      if (saved && palettes.some((choice) => choice.id === saved)) setPalette(saved);
    } catch {
      // The selected palette works for this visit even when storage is unavailable.
    }
  }, [area, palettes]);

  function onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    setCursor((current) => ({
      ...current,
      x: event.clientX,
      y: event.clientY,
      visible: true,
    }));
  }

  function onPointerDown(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    setCursor((current) => ({ ...current, bopping: true }));
    if (timeout.current) clearTimeout(timeout.current);
    timeout.current = setTimeout(() => setCursor((current) => ({ ...current, bopping: false })), 360);

    if (!soundOn || typeof AudioContext === "undefined") return;
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const volume = audio.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(760, audio.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1060, audio.currentTime + 0.06);
    volume.gain.setValueAtTime(0.055, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
    oscillator.connect(volume);
    volume.connect(audio.destination);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.13);
    oscillator.onended = () => void audio.close();
  }

  function onPaletteChange(nextPalette: string) {
    setPalette(nextPalette);
    if (typeof document !== "undefined") {
      const paletteKey = `anniversary-palette-${area}`;
      try {
        window.localStorage.setItem(paletteKey, nextPalette);
      } catch {
        // The visual palette remains usable when browser storage is unavailable.
      }
    }
  }

  return (
    <main
      className="anniversary-shell"
      data-area={area}
      data-palette={palette}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      <div className="scene-grain" aria-hidden="true" />
      <div className="scene-wrap">
        <header className="scene-topbar">
          <Button variant="ghost" size="sm" asChild className="scene-back">
            <Link to="/">
              <ArrowLeft aria-hidden="true" />
              <span>Anniversary menu</span>
            </Link>
          </Button>
          <div className="scene-controls">
            <div className="palette-switch" role="group" aria-label="Page colour palette">
              {palettes.map((choice) => (
                <Button
                  key={choice.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="palette-choice"
                  aria-pressed={palette === choice.id}
                  onClick={() => onPaletteChange(choice.id)}
                >
                  <span className="palette-dot" aria-hidden="true" />
                  {choice.label}
                </Button>
              ))}
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="sound-switch"
              aria-label={soundOn ? "Turn click sounds off" : "Turn click sounds on"}
              aria-pressed={soundOn}
              title={soundOn ? "Turn click sounds off" : "Turn click sounds on"}
              onClick={() => setSoundOn((enabled) => !enabled)}
            >
              {soundOn ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
            </Button>
          </div>
        </header>

        <div className="scene-heading">
          {eyebrow ? <p className="scene-eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
        </div>

        {children}
      </div>
      <div
        className={`pet-cursor ${cursor.visible ? "is-visible" : ""} ${cursor.bopping ? "is-bopping" : ""}`}
        aria-hidden="true"
        style={{ left: cursor.x, top: cursor.y }}
      >
        <PetArt animal={petsByArea[area]} />
        <span className="cursor-twinkle">✦</span>
      </div>
    </main>
  );
}