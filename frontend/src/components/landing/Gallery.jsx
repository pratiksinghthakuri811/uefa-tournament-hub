import { useState } from "react";
import { Maximize2, X } from "lucide-react";
import Container from "../layout/Container";

const GALLERY_FRAMES = [
  {
    src: "/gallery/stadium-night.jpg",
    code: "CAM 01",
    title: "Floodlight Kickoff",
    subtitle: "Elevated stadium sweep moments before the anthem sounds",
  },
  {
    src: "/gallery/tunnel-walkout.jpg",
    code: "CAM 02",
    title: "Players' Tunnel",
    subtitle: "Matchnight walkout corridor illuminated ahead of Round of 16",
  },
  {
    src: "/gallery/matchnight-pitch.jpg",
    code: "CAM 03",
    title: "Center Circle Turf",
    subtitle: "Pitch-side macro capture on a rain-slicked European evening",
  },
  {
    src: "/gallery/broadcast-desk.jpg",
    code: "CAM 04",
    title: "Broadcast Studio",
    subtitle: "Glass-fronted commentary suite overlooking the knockout arena",
  },
];

export default function Gallery() {
  const [activeFrame, setActiveFrame] = useState(null);

  return (
    <section
      id="gallery"
      className="scroll-mt-16 border-t border-ucl-border bg-ucl-surface-muted py-16 sm:py-20"
    >
      <Container>
        <div className="flex flex-col justify-between gap-3 border-b border-ucl-border pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-ucl-accent uppercase">
              Matchnight Photography
            </p>
            <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-ucl-text sm:text-3xl">
              Around the European Arenas
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-ucl-muted sm:text-sm">
            Select any broadcast feed frame to inspect full-resolution stadium
            and matchnight imagery.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {GALLERY_FRAMES.map((frame) => (
            <button
              key={frame.src}
              type="button"
              onClick={() => setActiveFrame(frame)}
              className="group overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface text-left shadow-[0_1px_2px_rgba(21,23,28,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-ucl-accent/45 hover:shadow-[0_8px_20px_-6px_rgba(19,41,75,0.12)] cursor-pointer"
            >
              <div className="relative aspect-3/2 w-full overflow-hidden bg-ucl-bg">
                <img
                  src={frame.src}
                  alt={frame.title}
                  width="900"
                  height="600"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <div className="absolute top-2.5 left-2.5 rounded border border-ucl-border bg-ucl-surface/95 px-2 py-0.5 text-[10px] font-bold tracking-wider text-ucl-accent uppercase shadow-xs">
                  {frame.code}
                </div>
                <div className="absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded border border-ucl-border bg-ucl-surface/95 text-ucl-text opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-bold text-ucl-text transition-colors group-hover:text-ucl-accent">
                  {frame.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-ucl-muted">
                  {frame.subtitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </Container>

      {activeFrame && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          onClick={() => setActiveFrame(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-lg border border-ucl-border bg-ucl-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ucl-border px-5 py-3.5">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-ucl-accent uppercase">
                  {activeFrame.code} &bull; Broadcast Feed
                </p>
                <h3 className="text-sm font-bold text-ucl-text">
                  {activeFrame.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveFrame(null)}
                aria-label="Close image preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-ucl-border text-ucl-muted transition-colors hover:bg-ucl-surface-muted hover:text-ucl-text cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <img
              src={activeFrame.src}
              alt={activeFrame.title}
              className="aspect-3/2 w-full object-cover"
            />
            <p className="border-t border-ucl-border bg-ucl-surface-muted px-5 py-3 text-xs text-ucl-muted">
              {activeFrame.subtitle}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
