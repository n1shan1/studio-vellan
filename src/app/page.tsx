import Image from "next/image";
import Link from "next/link";
import { SELECTED_PROJECTS } from "@/data/projects";

export default function HomePage() {
  const [first, second, third, fourth] = SELECTED_PROJECTS;

  return (
    <div className="mx-auto max-w-[1360px] px-5 md:px-10">
      {/* Editorial Spread Hero: Monumental Serif + Lead Photograph */}
      <section className="grid gap-10 border-b border-hairline py-12 md:grid-cols-12 md:items-center md:py-20">
        <div className="md:col-span-6">
          <p className="font-display text-lg italic text-olive-text">
            Interior architecture and material direction
          </p>
          <h1 className="mt-4 font-display text-4xl leading-[1.03] font-normal tracking-tight text-ink sm:text-5xl lg:text-[3.85rem]">
            Calm, material-led spaces shaped around light and daily ritual.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted">
            Studio Vellan is a residential and small-hospitality practice. We
            work with limewash plaster, smoked timber, and unsealed stone so
            rooms age with quiet dignity rather than ornament.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link
              href="/projects/compact-city-apartment"
              className="inline-flex min-h-11 items-center border border-ink bg-ink px-6 py-3 text-sm font-medium text-limewash transition-colors hover:border-olive-text hover:bg-olive-text"
            >
              Read Compact City Apartment
            </Link>
            <a
              href="#selected-work"
              className="inline-flex min-h-11 items-center text-sm font-medium text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-olive"
            >
              View selected works
            </a>
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-hairline pt-5 text-xs">
            <div>
              <dt className="text-ink-muted">Practice</dt>
              <dd className="mt-1 text-ink">Homes and cafés</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Studios</dt>
              <dd className="mt-1 text-ink">Lyon, Copenhagen</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Palette</dt>
              <dd className="mt-1 text-clay-text">Limewash, oak, stone</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <Link
            href={`/projects/${first.slug}`}
            className="group block no-underline"
          >
            <div className="overflow-hidden border border-hairline bg-plaster">
              <Image
                src={first.imageSrc}
                alt={first.imageAlt}
                width={first.width}
                height={first.height}
                priority
                fetchPriority="high"
                sizes="(max-width: 768px) 100vw, 42vw"
                style={{ viewTransitionName: "city-apartment-hero" }}
                className="editorial-image-zoom block h-auto w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4 text-xs text-ink-muted">
              <span>Featured study: {first.title}</span>
              <span className="text-olive-text">{first.location}</span>
            </div>
          </Link>
        </div>
      </section>

      {/* Selected Work: Uneven Grid with Scroll-Driven Aperture & Depth */}
      <section id="selected-work" className="py-16 md:py-28">
        <div className="mb-14 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            Selected work
          </h2>
          <p className="text-sm text-ink-muted">Four concept commissions</p>
        </div>

        <div className="grid grid-cols-1 gap-y-16 md:grid-cols-12 md:gap-x-8 md:gap-y-28">
          {/* Project 01 — Featured & Live */}
          <article className="md:col-span-6">
            <Link
              href={`/projects/${first.slug}`}
              className="group block no-underline"
            >
              <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
                <Image
                  src={first.imageSrc}
                  alt={first.imageAlt}
                  width={first.width}
                  height={first.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 48vw"
                  className="scroll-aperture-img editorial-image-zoom block h-auto w-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-olive-text md:text-3xl">
                  {first.title}
                </h3>
                <span className="text-sm text-olive-text underline decoration-hairline underline-offset-4 group-hover:decoration-olive">
                  Open story
                </span>
              </div>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
                {first.summary}
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                {first.typology}, {first.location}
              </p>
            </Link>
          </article>

          {/* Project 02 — Offset Right with Scroll Depth Drift */}
          <article className="scroll-drift md:col-span-5 md:col-start-8 md:mt-24">
            <Link
              href={`/projects/${second.slug}`}
              className="group block no-underline"
            >
              <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
                <Image
                  src={second.imageSrc}
                  alt={second.imageAlt}
                  width={second.width}
                  height={second.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="scroll-aperture-img editorial-image-zoom block h-auto w-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-olive-text">
                  {second.title}
                </h3>
                <span className="text-sm text-olive-text underline decoration-hairline underline-offset-4 group-hover:decoration-olive">
                  Open story
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {second.summary}
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                {second.typology}, {second.location}
              </p>
            </Link>
          </article>

          {/* Project 03 — Narrow Left Column */}
          <article className="md:col-span-4 md:col-start-2 md:mt-4">
            <Link
              href={`/projects/${third.slug}`}
              className="group block no-underline"
            >
              <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
                <Image
                  src={third.imageSrc}
                  alt={third.imageAlt}
                  width={third.width}
                  height={third.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 32vw"
                  className="scroll-aperture-img editorial-image-zoom block h-auto w-full object-cover"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
                <h3 className="font-display text-2xl text-ink transition-colors group-hover:text-olive-text">
                  {third.title}
                </h3>
                <span className="text-sm text-olive-text underline decoration-hairline underline-offset-4 group-hover:decoration-olive">
                  Open story
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {third.summary}
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                {third.typology}, {third.location}
              </p>
            </Link>
          </article>

          {/* Project 04 — Square Frame Offset Right with Scroll Depth Drift */}
          <article className="scroll-drift md:col-span-5 md:col-start-7 md:mt-28">
            <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
              <Image
                src={fourth.imageSrc}
                alt={fourth.imageAlt}
                width={fourth.width}
                height={fourth.height}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 40vw"
                className="scroll-aperture-img block h-auto w-full object-cover"
              />
            </div>
            <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-hairline pb-3">
              <h3 className="font-display text-2xl text-ink">{fourth.title}</h3>
              <span className="text-xs text-ink-muted">Concept study</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {fourth.summary}
            </p>
            <p className="mt-2 text-xs text-ink-muted">
              {fourth.typology}, {fourth.location}
            </p>
          </article>
        </div>
      </section>

      {/* Deliberate Pause: Studio Palette & Material Philosophy */}
      <section
        id="practice-note"
        className="border-t border-hairline py-16 md:py-24"
      >
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-lg italic text-olive-text">
              Material approach
            </p>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink md:text-4xl">
              Four quiet tones, repeated until the architecture settles.
            </h2>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <p className="text-base leading-relaxed text-ink-muted">
              Every project begins with a physical tray of four surfaces:
              limewash plaster to soften daylight, near-black iron for crisp
              thresholds, muted olive lacquer for built-in joinery, and raw
              clay for warmth underfoot.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {[
                { name: "Limewash", hex: "#F4F1EA" },
                { name: "Near-black", hex: "#181816" },
                { name: "Olive", hex: "#5D6352" },
                { name: "Muted clay", hex: "#B88B74" },
              ].map((tone) => (
                <div
                  key={tone.name}
                  className="scroll-swatch border border-hairline bg-plaster/50 p-3"
                >
                  <div
                    aria-hidden="true"
                    className="h-11 w-full border border-ink/15"
                    style={{ backgroundColor: tone.hex }}
                  />
                  <p className="mt-2.5 text-xs font-medium text-ink">
                    {tone.name}
                  </p>
                  <p className="text-[11px] text-ink-muted">{tone.hex}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/projects/compact-city-apartment"
                className="inline-flex min-h-11 items-center border border-olive-text px-5 py-2.5 text-sm font-medium text-olive-text transition-colors hover:bg-olive-text hover:text-limewash"
              >
                Explore materials in Compact City Apartment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
