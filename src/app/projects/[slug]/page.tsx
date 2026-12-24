import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FloorPlanDiagram } from "@/components/FloorPlanDiagram";
import { MaterialSwatchCard } from "@/components/MaterialSwatchCard";
import { PROJECT_STORIES } from "@/data/projects";

export function generateStaticParams() {
  return Object.keys(PROJECT_STORIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const story = PROJECT_STORIES[slug];
  if (!story) {
    return { title: "Project not found" };
  }
  return {
    title: story.title,
    description: `${story.conceptNote} — ${story.subtitle}`,
  };
}

export default async function ProjectStoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = PROJECT_STORIES[slug];

  if (!story) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-[1360px] px-5 md:px-10">
      {/* 1. Opening Image & Three Facts */}
      <header className="border-b border-hairline py-12 md:py-16">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <p className="font-display text-base italic text-clay-text">
            {story.conceptNote}
          </p>
          <Link
            href="/projects"
            className="text-sm text-ink-muted underline decoration-hairline underline-offset-4 hover:text-ink"
          >
            All projects
          </Link>
        </div>

        <h1 className="mt-4 font-display text-4xl leading-[1.04] font-normal text-ink sm:text-5xl lg:text-6xl">
          {story.title}
        </h1>
        <p className="mt-4 max-w-2xl font-display text-xl italic text-ink-muted md:text-2xl">
          {story.subtitle}
        </p>

        <div className="mt-10 overflow-hidden border border-hairline bg-plaster">
          <Image
            src={story.openingImage.src}
            alt={story.openingImage.alt}
            width={story.openingImage.width}
            height={story.openingImage.height}
            priority
            fetchPriority="high"
            sizes="(max-width: 1360px) 100vw, 1280px"
            style={{
              viewTransitionName:
                story.slug === "compact-city-apartment"
                  ? "city-apartment-hero"
                  : undefined,
            }}
            className="block h-auto w-full object-cover"
          />
        </div>

        <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-3">
          {story.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-xs text-ink-muted">{fact.label}</dt>
              <dd className="mt-1.5 font-display text-xl text-ink">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 2. The Brief & 3. Main Design Decision */}
      <section className="grid gap-12 border-b border-hairline py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-5">
          <h2 className="font-display text-lg italic text-olive-text">
            The brief
          </h2>
          <div className="mt-4 space-y-4 text-base leading-relaxed text-ink-muted">
            {story.brief.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <h2 className="font-display text-lg italic text-clay-text">
            Main design decision
          </h2>
          <p className="mt-4 font-display text-3xl leading-snug text-ink md:text-4xl">
            {story.mainDecision.headline}
          </p>
          <div className="mt-5 space-y-4 text-base leading-relaxed text-ink-muted">
            {story.mainDecision.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Rooms with Captions & Material Samples Beside Them */}
      <section className="border-b border-hairline py-16 md:py-24">
        <div className="mb-14 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            Room by room
          </h2>
          <p className="text-sm text-ink-muted">
            Spaces paired with their tactile samples
          </p>
        </div>

        <div className="space-y-24 md:space-y-32">
          {story.rooms.map((room, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <section
                key={room.id}
                aria-labelledby={`room-heading-${room.id}`}
                className="grid items-start gap-10 md:grid-cols-12"
              >
                <div
                  className={
                    imageFirst
                      ? "md:col-span-7"
                      : "md:col-span-7 md:col-start-6 md:order-2"
                  }
                >
                  <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
                    <Image
                      src={room.imageSrc}
                      alt={room.imageAlt}
                      width={room.width}
                      height={room.height}
                      loading="lazy"
                      sizes="(max-width: 768px) 100vw, 56vw"
                      className="scroll-aperture-img block h-auto w-full object-cover"
                    />
                  </div>
                </div>

                <div
                  className={
                    imageFirst
                      ? "md:sticky md:top-24 md:col-span-4 md:col-start-9"
                      : "md:sticky md:top-24 md:col-span-4 md:col-start-1 md:order-1"
                  }
                >
                  <h3
                    id={`room-heading-${room.id}`}
                    className="font-display text-2xl text-ink md:text-3xl"
                  >
                    {room.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                    {room.caption}
                  </p>

                  <div className="mt-8 space-y-3">
                    <p className="text-xs font-medium text-olive-text">
                      Materials in this room
                    </p>
                    {room.materialsUsed.map((material) => (
                      <MaterialSwatchCard
                        key={material.name}
                        material={material}
                      />
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </section>

      {/* 5. Consolidated Material Palette */}
      <section className="border-b border-hairline py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            Material palette
          </h2>
          <p className="text-sm text-ink-muted">Key project surfaces</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {story.materialPalette.map((material) => (
            <MaterialSwatchCard key={material.name} material={material} />
          ))}
        </div>
      </section>

      {/* 6. Floor Plan / Sketch */}
      <section className="border-b border-hairline py-16 md:py-20">
        <div className="mb-8">
          <h2 className="font-display text-3xl text-ink md:text-4xl">
            Floor plan
          </h2>
        </div>
        <FloorPlanDiagram
          slug={story.floorPlan.slug}
          title={story.floorPlan.title}
          caption={story.floorPlan.caption}
          areaLabel={story.floorPlan.areaLabel}
        />
      </section>

      {/* 7. Next Project */}
      <section className="py-16 md:py-24">
        <div className="grid items-center gap-10 border border-hairline bg-plaster/40 p-6 md:grid-cols-12 md:p-10">
          <div className="md:col-span-5">
            <p className="font-display text-lg italic text-olive-text">
              Next project
            </p>
            <h2 className="mt-2 font-display text-3xl text-ink md:text-4xl">
              {story.nextProject.title}
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              {story.nextProject.typology}
            </p>
            <p className="mt-4 inline-block border border-hairline bg-limewash px-3 py-1 text-xs text-ink-muted">
              {story.nextProject.statusNote}
            </p>
            <div className="mt-8">
              <Link
                href={`/projects/${story.nextProject.slug}`}
                className="inline-flex min-h-11 items-center border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-limewash transition-colors hover:border-olive-text hover:bg-olive-text"
              >
                Read {story.nextProject.title}
              </Link>
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <Link
              href={`/projects/${story.nextProject.slug}`}
              className="group block"
            >
              <div className="scroll-aperture overflow-hidden border border-hairline bg-plaster">
                <Image
                  src={story.nextProject.imageSrc}
                  alt={story.nextProject.imageAlt}
                  width={story.nextProject.width}
                  height={story.nextProject.height}
                  loading="lazy"
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="scroll-aperture-img editorial-image-zoom block h-auto w-full object-cover"
                />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
