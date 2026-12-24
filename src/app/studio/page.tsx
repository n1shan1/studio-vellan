import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "About Studio Vellan — a fictional interior architecture and material direction practice.",
};

export default function StudioPage() {
  return (
    <div className="mx-auto max-w-[1360px] px-5 py-12 md:px-10 md:py-16">
      <header className="grid gap-10 border-b border-hairline pb-14 md:grid-cols-12 md:items-end">
        <div className="md:col-span-7">
          <p className="font-display text-lg italic text-olive-text">
            About the practice
          </p>
          <h1 className="mt-3 font-display text-4xl leading-[1.05] font-normal text-ink sm:text-5xl">
            Quiet rooms built from materials that age well.
          </h1>
        </div>
        <div className="md:col-span-5">
          <p className="text-base leading-relaxed text-ink-muted">
            Studio Vellan is a concept interior architecture practice focused on
            apartments, coastal houses, and small neighbourhood hospitality.
          </p>
        </div>
      </header>

      <section className="grid gap-12 border-b border-hairline py-16 md:grid-cols-12">
        <div className="md:col-span-6">
          <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
            <Image
              src="/images/home-reading-room.jpg"
              alt="Private courtyard reading room with olive-lacquered bookshelves and smoked-oak table"
              width={1024}
              height={1024}
              sizes="(max-width: 768px) 100vw, 48vw"
              className="scroll-aperture-img block h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <h2 className="font-display text-3xl text-ink">
            Light before decoration
          </h2>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
            <p>
              Before selecting a chair or pendant, we study how daylight
              crosses the floor plan between morning and dusk. Most problems in
              compact homes are solved by removing one wall or aligning two
              thresholds.
            </p>
            <p>
              We limit each project to four or five honest materials: mineral
              limewash, quarter-sawn oak, unfilled stone, and unlacquered brass
              that darkens naturally where hands touch it.
            </p>
          </div>

          <dl className="mt-10 divide-y divide-hairline border-y border-hairline text-sm">
            <div className="flex justify-between py-3">
              <dt className="text-ink-muted">Base</dt>
              <dd className="text-ink">Lyon and Copenhagen (concept)</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-ink-muted">Typical scale</dt>
              <dd className="text-ink">35 m² to 220 m²</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-ink-muted">Commissions per year</dt>
              <dd className="text-ink">Six selected projects</dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="inline-flex min-h-11 items-center border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-limewash transition-colors hover:border-olive-text hover:bg-olive-text"
            >
              Read services and process
            </Link>
            <Link
              href="/enquiry"
              className="inline-flex min-h-11 items-center border border-hairline px-5 py-2.5 text-sm text-ink transition-colors hover:border-ink"
            >
              Start an enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
