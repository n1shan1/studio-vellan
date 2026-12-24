import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Sampled } from "@/components/sampled";
import { LIVING_ROOM, PROJECTS, type Project } from "@/content/stories";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  const [apartment, house, cafe, library] = PROJECTS;
  return (
    <>
      <Sampled photo={LIVING_ROOM} layout="hero" sizes="(min-width: 60rem) 44vw, 100vw" first>
        <h1 className="display">We choose the materials first. The rooms follow.</h1>
        <p className="lead">Studio Vellan designs apartments, houses and small cafés. Pick up a sample to see where it went in this living room.</p>
      </Sampled>

      <section className="work wrap" aria-labelledby="work">
        <h2 id="work" className="title">Four projects</h2>
        <div className="work-columns">
          <div><Card project={apartment} /><Card project={house} /></div>
          <div><Card project={cafe} /><Card project={library} /></div>
        </div>
      </section>

      <section className="pause ground-clay" aria-labelledby="tray">
        <div className="pause-photo"><Image src="/images/room-bath-threshold.jpg" alt="" width={864} height={1152} sizes="(min-width: 60rem) 50vw, 100vw" /></div>
        <div className="pause-text">
          <h2 id="tray" className="title">Before we draw a line, we fill a tray.</h2>
          <p>Samples stay in your rooms for a week. We look at them in the morning, at night and in the rain. What still looks right becomes the project.</p>
          <p><Link href="/services" className="button">See how a project runs</Link></p>
        </div>
      </section>
    </>
  );
}

function Card({ project: { slug, name, kind, place, area, summary, photo, href } }: { project: Project }) {
  return (
    <article className="card">
      <Link href={href} className="project">
        <ViewTransition name={`photo-${slug}`} share="open" default="none">
          <div className="photo daylight"><Image src={photo.src} alt="" width={photo.width} height={photo.height} sizes="(min-width: 60rem) 55vw, 92vw" /></div>
        </ViewTransition>
        <h3 className="title-small">{name}</h3>
        <p className="project-facts">{kind} in {place}, {area}</p>
        <p className="project-summary">{summary}</p>
      </Link>
    </article>
  );
}
