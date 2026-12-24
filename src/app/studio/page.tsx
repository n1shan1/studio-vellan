import type { Metadata } from "next";
import { Sampled } from "@/components/sampled";
import { READING_ROOM } from "@/content/stories";

export const metadata: Metadata = {
  title: "Studio",
  description: "How Studio Vellan, an invented interior design studio, thinks about light, materials and age.",
  alternates: { canonical: "/studio" },
};

export default function StudioPage() {
  return (
    <div className="page wrap">
      <h1 className="display">We&rsquo;d rather move a wall than buy a lamp.</h1>
      <p className="lead">Studio Vellan is a small practice with desks in Lyon and Copenhagen. We work on homes and cafés, and we stay until the last cushion is in.</p>
      <div className="beliefs">
        <section><h2 className="title-small">Watch the light</h2><p>We see how the sun crosses your rooms before we suggest anything. Most dark flats need one wall fewer, not more lamps.</p></section>
        <section><h2 className="title-small">Keep the list short</h2><p>Five or six materials are enough for a whole home, and they make its rooms belong together. The budget is easier to follow, too.</p></section>
        <section><h2 className="title-small">Things should wear well</h2><p>Oiled oak darkens, brass dulls, limestone marks. We pick surfaces that look better after ten years of use.</p></section>
      </div>
      <Sampled photo={READING_ROOM} layout="left-wide" sizes="(min-width: 60rem) 62vw, 92vw">
        <h2 className="title">Courtyard Reading Room</h2>
        <p>A private library of 32 m² in Ghent. The shelves are the colour of the olive tree outside, so with the doors folded back the garden seems to come in.</p>
      </Sampled>
    </div>
  );
}
