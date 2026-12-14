import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Heart, LockKeyhole, Sparkles } from "lucide-react";

import { AccessForm } from "@/components/anniversary/AccessForm";
import { AnniversaryShell, type AnniversaryArea } from "@/components/anniversary/AnniversaryShell";
import { Countdown } from "@/components/anniversary/Countdown";
import { PetArt, type PetKind } from "@/components/anniversary/PetArt";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { type AnniversaryPageId, type AnniversaryPagePayload, type GatePageResult } from "@/lib/anniversary-data";

const mascots: Record<AnniversaryArea, PetKind> = {
  sunil: "guinea-pig",
  dimple: "hamster",
  us: "rabbit",
};

const lockedPageText: Record<string, { heading: string; note: string }> = {
  "sunil-memories": { heading: "A tiny album with a little lock", note: "A few Polaroid memories are tucked inside." },
  "sunil-voice": { heading: "A voice-note time capsule", note: "This little surprise is waiting for its moment." },
  "dimple-photos": { heading: "A photo nook with a little lock", note: "A few sweet frames are waiting inside." },
};

type LockedPageProps = {
  page: "sunil-memories" | "sunil-voice" | "dimple-photos";
  result: GatePageResult;
};

function LockScreen({ page, result }: LockedPageProps) {
  const title = result.allowed && result.payload ? result.payload.title : lockedPageText[page]?.heading ?? "A little locked page";
  const area: AnniversaryArea = page.startsWith("sunil") ? "sunil" : "dimple";
  const parent: "/sunil" | "/dimple" = area === "sunil" ? "/sunil" : "/dimple";
  const animal = mascots[area];

  if (!result.parentUnlocked) {
    return (
      <AnniversaryShell area={area} title={title} eyebrow="One little door at a time">
        <div className="access-card">
          <div className="content-eyebrow"><LockKeyhole size={15} /> Private page</div>
          <p className="scene-lede">Open the main page first to find this little door.</p>
          <Button asChild className="scene-primary-button">
            <Link to={parent}>Go to the main page <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
      </AnniversaryShell>
    );
  }

  if (!result.released) {
    return (
      <AnniversaryShell area={area} title={title} eyebrow="A surprise is on its way">
        <div className="access-card release-card">
          <PetArt animal={animal} className="access-pet" />
          <p className="content-eyebrow">Still under construction</p>
          <p className="scene-lede">Come back at 12:00 AM on January 1, 2027. This page is being saved for the anniversary.</p>
          <div className="section-links">
            <Button asChild variant="outline" className="scene-outline-button"><Link to={parent}>Back to {area === "sunil" ? "Sunil" : "Dimple"}</Link></Button>
          </div>
        </div>
      </AnniversaryShell>
    );
  }

  if (!result.allowed) {
    const formTitle = page === "sunil-memories" ? "Sunil’s album" : page === "sunil-voice" ? "Sunil’s voice notes" : "Dimple’s photos";
    return (
      <AnniversaryShell area={area} title={title} eyebrow="One little door at a time">
        <div className="access-card">
          <div className="content-eyebrow"><LockKeyhole size={15} /> Private page</div>
          <h2 className="lock-heading">{lockedPageText[page]?.heading}</h2>
          <p className="scene-lede">{lockedPageText[page]?.note}</p>
          <AccessForm gate={page} title={formTitle} animal={animal} compact />
          <div className="section-links">
            <Button asChild variant="outline" className="scene-outline-button"><Link to={parent}>Back to {area === "sunil" ? "Sunil" : "Dimple"}</Link></Button>
          </div>
        </div>
      </AnniversaryShell>
    );
  }

  if (!result.payload) return null;
  return <LockedPageContent area={area} page={page} payload={result.payload} />;
}

function LockedPageContent({ area, page, payload }: { area: AnniversaryArea; page: LockedPageProps["page"]; payload: AnniversaryPagePayload }) {
  if (page === "sunil-voice") {
    return (
      <AnniversaryShell area={area} title={payload.title} eyebrow={payload.eyebrow}>
        <div className="scene-content">
          <p className="scene-lede">{payload.intro}</p>
          <div className="voice-note-list">
            {payload.captions.map((caption, index) => (
              <article className="voice-note" key={`${caption}-${index}`}>
                <div className="voice-note-icon" aria-hidden="true"><Sparkles /></div>
                <div><h2>{caption}</h2><p>{index === 0 ? payload.note : "Add a voice recording and its caption here."}</p></div>
                <span className="voice-note-pending">Add audio</span>
              </article>
            ))}
          </div>
        </div>
        <div className="page-footer">Saved for January 1, 2027</div>
      </AnniversaryShell>
    );
  }

  return (
    <AnniversaryShell area={area} title={payload.title} eyebrow={payload.eyebrow}>
      <div className="scene-content">
        <p className="scene-lede">{payload.intro}</p>
        <PhotoGallery captions={payload.captions} animal={mascots[area]} kind={page === "sunil-memories" ? "polaroid" : "frame"} />
        <p className="scene-copy-block">{payload.note}</p>
      </div>
      <div className="page-footer">A little album, ready for your pictures and captions.</div>
    </AnniversaryShell>
  );
}

export function MainAreaPage({ gate, result }: { gate: "sunil" | "dimple" | "us"; result: GatePageResult }) {
  const area: AnniversaryArea = gate;
  if (!result.allowed || !result.payload) {
    const names = { sunil: "Sunil Kumar", dimple: "Dimple", us: "Sunil & Dimple" };
    return (
      <AnniversaryShell area={area} title="A little anniversary world" eyebrow="Three little doors">
        <div className="access-card">
          <div className="content-eyebrow"><LockKeyhole size={15} /> Private page</div>
          <h2 className="lock-heading">{names[gate]}’s little world</h2>
          <p className="scene-lede">Enter the four-digit code to open this page.</p>
          <AccessForm gate={gate} title={names[gate]} animal={mascots[gate]} compact />
        </div>
      </AnniversaryShell>
    );
  }

  const payload = result.payload;
  if (gate === "sunil") return <SunilHome payload={payload} />;
  if (gate === "dimple") return <DimpleHome payload={payload} />;
  return <CoupleHome payload={payload} />;
}

function SunilHome({ payload }: { payload: AnniversaryPagePayload }) {
  return (
    <AnniversaryShell area="sunil" title={payload.title} eyebrow={payload.eyebrow}>
      <div className="scene-content">
        <div className="scene-hero-row">
          <div>
            <p className="scene-lede">{payload.intro}</p>
            <p className="scene-copy-block">{payload.note}</p>
            <div className="section-links">
              <Button asChild className="scene-primary-button"><Link to="/sunil/memories">Open the Polaroid album <ArrowRight aria-hidden="true" /></Link></Button>
              <Button asChild variant="outline" className="scene-outline-button"><Link to="/sunil/voice"><LockKeyhole aria-hidden="true" /> Voice-note surprise</Link></Button>
            </div>
          </div>
          <div className="profile-art-wrap"><PetArt animal="guinea-pig" label="A smiling guinea pig" /></div>
        </div>
        <PhotoGallery captions={payload.captions} animal="guinea-pig" kind="frame" />
      </div>
      <div className="page-footer">A little page for Sunil Kumar.</div>
    </AnniversaryShell>
  );
}

function DimpleHome({ payload }: { payload: AnniversaryPagePayload }) {
  return (
    <AnniversaryShell area="dimple" title={payload.title} eyebrow={payload.eyebrow}>
      <div className="scene-content">
        <div className="scene-hero-row">
          <div>
            <p className="scene-lede">{payload.intro}</p>
            <p className="scene-copy-block">{payload.note}</p>
            <div className="section-links">
              <Button asChild className="scene-primary-button"><Link to="/dimple/photos">Open Dimple’s photo nook <ArrowRight aria-hidden="true" /></Link></Button>
              <Button asChild variant="outline" className="scene-outline-button"><Link to="/dimple/hamster">Visit the hamster patch</Link></Button>
            </div>
          </div>
          <div className="profile-art-wrap"><PetArt animal="hamster" label="A smiling hamster" /></div>
        </div>
        <div className="letter-block">
          <span className="content-eyebrow">A letter, in your words</span>
          <p>{payload.note}</p>
          <span className="letter-signoff">With love, Sunil</span>
        </div>
      </div>
      <div className="page-footer">A little page for Dimple.</div>
    </AnniversaryShell>
  );
}

function CoupleHome({ payload }: { payload: AnniversaryPagePayload }) {
  const [sunilBeats, setSunilBeats] = useState(0);
  const [dimpleBeats, setDimpleBeats] = useState(0);
  const [sharedThings, setSharedThings] = useState(payload.captions);
  const [newThing, setNewThing] = useState("");
  const filled = Math.min(100, (sunilBeats + dimpleBeats) * 13);
  const full = filled >= 100;

  function addSharedThing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = newThing.trim();
    if (!text || sharedThings.length >= 8) return;
    setSharedThings((items) => [...items, text]);
    setNewThing("");
  }

  return (
    <AnniversaryShell area="us" title={payload.title} eyebrow={payload.eyebrow}>
      <div className="scene-content">
        <div className="scene-hero-row">
          <div>
            <p className="scene-lede">{payload.intro}</p>
            <div className="countdown-panel">
              <p className="countdown-caption">Counting down to January 1, 2027</p>
              <Countdown />
            </div>
          </div>
          <div className="heart-board">
            <section className="heart-person"><h3>Sunil</h3><Button onClick={() => setSunilBeats((beat) => beat + 1)} className="scene-primary-button">Add a beat</Button></section>
            <Heart className={`shared-heart ${full ? "is-full" : ""}`} fill="currentColor" strokeWidth={1.5} aria-label={`Shared heart ${filled}% complete`} role="img" />
            <section className="heart-person"><h3>Dimple</h3><Button onClick={() => setDimpleBeats((beat) => beat + 1)} className="scene-primary-button">Add a beat</Button></section>
          </div>
        </div>
        <p className="heart-progress">{full ? "A whole heart, made together." : `${filled}% of a shared heart`}<span className="heart-progress-track"><span style={{ width: `${filled}%` }} /></span></p>
        {full ? <div className="shared-note">Two little beats, one very full heart.</div> : null}
        <section className="page-section">
          <div className="section-title-row"><div><p className="content-eyebrow">Your shared little world</p><h2 className="section-title">Things in common</h2></div><p className="section-hint">{payload.note}</p></div>
          <div className="common-list">{sharedThings.map((item, index) => <div className="common-note" key={`${item}-${index}`}>{item}</div>)}</div>
          <form className="common-add-form" onSubmit={addSharedThing}>
            <Input aria-label="Add a shared favorite" maxLength={70} value={newThing} onChange={(event) => setNewThing(event.currentTarget.value)} placeholder="Add a shared favorite…" />
            <Button className="scene-primary-button" type="submit" disabled={!newThing.trim() || sharedThings.length >= 8}>Add to our list</Button>
          </form>
        </section>
        <div className="section-links">
          <Button asChild className="scene-primary-button"><Link to="/us/timeline">Open your roadmap <ArrowRight aria-hidden="true" /></Link></Button>
          <Button asChild variant="outline" className="scene-outline-button"><Link to="/us/gallery">Open your gallery</Link></Button>
        </div>
      </div>
      <div className="page-footer">One year of Sunil & Dimple.</div>
    </AnniversaryShell>
  );
}

export function PhotoGallery({ captions, animal, kind }: { captions: string[]; animal: PetKind; kind: "polaroid" | "frame" }) {
  return (
    <div className={`photo-grid ${kind === "polaroid" ? "photo-grid-polaroid" : ""}`}>
      {captions.map((caption, index) => (
        <figure className={`photo-frame ${kind === "polaroid" ? "polaroid-frame" : "memory-frame"}`} key={`${caption}-${index}`}>
          <div className="photo-placeholder"><PetArt animal={animal} /><span>Add a photo</span></div>
          <figcaption className="photo-caption">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function AlbumPage({ page, result }: { page: "sunil-memories" | "sunil-voice" | "dimple-photos"; result: GatePageResult }) {
  return <LockScreen page={page} result={result} />;
}
