import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Plan } from "@/components/plan";
import { Cut, Sampled } from "@/components/sampled";
import { MATERIALS } from "@/content/materials";
import { STORIES, story } from "@/content/stories";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false; // Any other address is a 404.
export const generateStaticParams = () => STORIES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = story(slug);
  if (!s) return {};
  const { src, width, height, alt } = s.opening;
  return {
    title: s.name,
    description: `${s.summary} A concept project by an invented studio.`,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title: s.name, description: s.summary, type: "article", images: [{ url: src, width, height, alt }] },
  };
}

export default async function StoryPage({ params }: Props) {
  const s = story((await params).slug);
  if (!s) notFound();
  const next = story(s.next)!;
  const tall = s.opening.height > s.opening.width;
  return (
    <article>
      <header className={`story-head ground-${s.ground}`}>
        <div className="wrap">
          <Sampled photo={s.opening} layout={tall ? "tall" : "wide"} sizes={tall ? "(min-width: 60rem) 45vw, 92vw" : "(min-width: 60rem) 70vw, 92vw"} name={`photo-${s.slug}`} first>
            <h1 className="display">{s.name}</h1>
            <div className="story-intro">
              <p className="lead">{s.intro}</p>
              <dl className="facts">{s.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
            </div>
          </Sampled>
        </div>
      </header>

      <div className="story-idea wrap">
        <section aria-labelledby="brief">
          <h2 id="brief" className="title-small">The brief</h2>
          {s.brief.map((p) => <p key={p}>{p}</p>)}
        </section>
        <section aria-labelledby="decision">
          <h2 id="decision" className="title">{s.decision.title}</h2>
          {s.decision.text.map((p) => <p key={p}>{p}</p>)}
        </section>
      </div>

      <div className="rooms wrap">
        {s.rooms.map(({ id, name, text, photo }, i) => {
          const side = i % 2 ? "right" : "left";
          const wide = photo.width > photo.height;
          return (
            <section key={id} id={id} aria-labelledby={`${id}-name`}>
              <Sampled photo={photo} layout={wide ? `${side}-wide` : side} sizes={wide ? "(min-width: 60rem) 62vw, 92vw" : "(min-width: 60rem) 45vw, 92vw"}>
                <h2 id={`${id}-name`} className="title">{name}</h2>
                <p>{text}</p>
              </Sampled>
            </section>
          );
        })}
      </div>

      <section className="made-of" aria-labelledby="materials">
        <div className="wrap">
          <h2 id="materials" className="title">What it&rsquo;s made of</h2>
          <ul>
            {s.materials.map(([material, why]) => (
              <li key={material}><Cut material={material} /><h3 className="title-small">{MATERIALS[material].name}</h3><p>{MATERIALS[material].finish}.</p><p>{why}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="plan-section wrap" aria-labelledby="plan">
        <h2 id="plan" className="title">The plan</h2>
        <Plan plan={s.plan} />
      </section>

      <Link href={`/projects/${next.slug}`} className={`next ground-${next.ground}`}>
        <span className="next-words"><span>Next project</span> <strong className="display">{next.name}</strong></span>
        <ViewTransition name={`photo-${next.slug}`} share="open" default="none">
          <span className="photo"><Image src={next.opening.src} alt="" width={next.opening.width} height={next.opening.height} sizes="(min-width: 60rem) 50vw, 100vw" /></span>
        </ViewTransition>
      </Link>
    </article>
  );
}
