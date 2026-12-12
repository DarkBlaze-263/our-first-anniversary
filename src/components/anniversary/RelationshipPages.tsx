import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Heart, LockKeyhole } from "lucide-react";

import { AnniversaryShell } from "@/components/anniversary/AnniversaryShell";
import { PhotoGallery } from "@/components/anniversary/AnniversaryPages";
import { PetArt } from "@/components/anniversary/PetArt";
import { Button } from "@/components/ui/button";
import type { GatePageResult } from "@/lib/anniversary-data";

export function RelationshipSubpage({ kind, result }: { kind: "timeline" | "gallery"; result: GatePageResult }) {
  if (!result.allowed || !result.payload) {
    return (
      <AnniversaryShell area="us" title="Sunil & Dimple" eyebrow="Three little doors">
        <div className="access-card">
          <p className="content-eyebrow"><LockKeyhole size={15} /> Private page</p>
          <p className="scene-lede">Open your shared page first to visit this section.</p>
          <Button asChild className="scene-primary-button"><Link to="/us">Go to your shared page <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </AnniversaryShell>
    );
  }

  if (kind === "timeline") return <TimelinePage />;
  return <GalleryPage />;
}

function TimelinePage() {
  const entries = [
    { date: "Add a date", title: "A first little milestone", note: "Add what happened and why you want to remember it." },
    { date: "Add a date", title: "A day worth keeping", note: "Add a short story and a photo from this day." },
    { date: "Add a date", title: "Another favorite moment", note: "Add the next little chapter when you’re ready." },
  ];

  return (
    <AnniversaryShell area="us" title="Your little roadmap" eyebrow="The days that make a story">
      <div className="scene-content">
        <p className="scene-lede">A timeline with room for the dates and memories you’ll add.</p>
        <ol className="timeline-list">
          {entries.map((entry, index) => (
            <li className="timeline-item" key={`${entry.title}-${index}`}>
              <span className="timeline-date">{entry.date}</span>
              <article className="timeline-story">
                <h2>{entry.title}</h2>
                <p>{entry.note}</p>
                <div className="timeline-photo"><PetArt animal="rabbit" /><span>Add a photo</span></div>
              </article>
            </li>
          ))}
        </ol>
        <Button asChild variant="outline" className="scene-outline-button"><Link to="/us"><ArrowLeft aria-hidden="true" /> Back to your shared page</Link></Button>
      </div>
    </AnniversaryShell>
  );
}

function GalleryPage() {
  const captions = ["Add a date and a little note", "Add another favorite moment", "One more memory to keep"];

  return (
    <AnniversaryShell area="us" title="Your shared gallery" eyebrow="Little moments, kept close">
      <div className="scene-content">
        <p className="scene-lede">A gallery for the photos, dates, and short notes you want to keep together.</p>
        <PhotoGallery captions={captions} animal="rabbit" kind="frame" />
        <div className="section-links">
          <Button asChild variant="outline" className="scene-outline-button"><Link to="/us"><ArrowLeft aria-hidden="true" /> Back to your shared page</Link></Button>
          <span className="gallery-heart"><Heart fill="currentColor" aria-hidden="true" /> Made for the two of you</span>
        </div>
      </div>
    </AnniversaryShell>
  );
}