import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services and process",
  description:
    "How Studio Vellan works from initial spatial study through joinery drawings and site completion.",
};

const STAGES = [
  {
    step: "Stage 01",
    title: "Spatial study and light audit",
    duration: "Weeks 1–3",
    description:
      "Measured survey, daylight mapping, and three schematic plan options that test circulation, storage consolidation, and structural openings.",
  },
  {
    step: "Stage 02",
    title: "Material tray and joinery direction",
    duration: "Weeks 4–8",
    description:
      "Physical sample boards of limewash, timber stains, stone cuts, and hardware paired with elevations for every built-in piece.",
  },
  {
    step: "Stage 03",
    title: "Technical drawings and tender",
    duration: "Weeks 9–14",
    description:
      "Full lighting, electrical, plumbing, and millwork packages ready for specialist joiners and general contractors to price accurately.",
  },
  {
    step: "Stage 04",
    title: "Site observation and dressing",
    duration: "Construction",
    description:
      "Regular site visits to check plaster texture, stone joints, and shadow gaps, followed by loose furniture and textile placement.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-16">
      <header className="border-b border-hairline pb-14">
        <p className="font-display text-lg italic text-olive-text">
          Services and process
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl leading-[1.05] font-normal text-ink sm:text-5xl">
          From first floor plan to the final limewash coat.
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
          We take on full interior architecture commissions where spatial
          reorganization and custom joinery work together.
        </p>
      </header>

      <section className="divide-y divide-hairline border-b border-hairline">
        {STAGES.map((stage) => (
          <div
            key={stage.step}
            className="grid gap-6 py-10 md:grid-cols-12 md:items-baseline"
          >
            <div className="md:col-span-3">
              <p className="text-sm text-olive-text">{stage.step}</p>
              <p className="mt-1 text-xs text-ink-muted">{stage.duration}</p>
            </div>
            <div className="md:col-span-4">
              <h2 className="font-display text-2xl text-ink md:text-3xl">
                {stage.title}
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="text-sm leading-relaxed text-ink-muted">
                {stage.description}
              </p>
            </div>
          </div>
        ))}
      </section>

      <section className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-hairline bg-plaster/40 p-8">
        <div>
          <h2 className="font-display text-2xl text-ink md:text-3xl">
            Planning a renovation or hospitality space?
          </h2>
          <p className="mt-2 text-sm text-ink-muted">
            Share your floor area, location, and rough timeline in a short note.
          </p>
        </div>
        <Link
          href="/enquiry"
          className="inline-flex min-h-11 items-center border border-ink bg-ink px-6 py-3 text-sm font-medium text-limewash transition-colors hover:border-olive-text hover:bg-olive-text"
        >
          Send a project enquiry
        </Link>
      </section>
    </div>
  );
}
