import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "How a project runs at Studio Vellan, from measuring the rooms to moving in, and what you get at each step.",
  alternates: { canonical: "/services" },
};

const STEPS = [
  { name: "Measure, and watch the light", when: "Weeks 1 to 3", text: "We measure every room, and come back at three times of day to see where the sun falls.", get: "A measured plan, and notes on the light in every room" },
  { name: "Fill the tray", when: "Weeks 4 to 8", text: "We bring samples and leave them in your rooms for a week. Whatever still looks right stays on the tray.", get: "Your sample tray, and three layouts to choose from" },
  { name: "Draw it for the builders", when: "Weeks 9 to 14", text: "Light, power, water and joinery, drawn so clearly that two builders would price the same job.", get: "Drawings of the rooms and every fitted piece, and a list of materials with quantities" },
  { name: "See it built", when: "Until you move in", text: "We visit every week and check the plaster by daylight. The furniture comes last.", get: "Notes from every visit, and a care sheet for each material" },
];

export default function ServicesPage() {
  return (
    <div className="page wrap">
      <h1 className="display">From the first measurement to the last cushion.</h1>
      <p className="lead">We take on homes, small cafés and the odd library: the layout, the fitted furniture and every surface. We don&rsquo;t do furniture shopping on its own.</p>
      <ol className="steps">
        {STEPS.map(({ name, when, text, get }) => (
          <li key={name}>
            <h2 className="title">{name}</h2>
            <div><p className="steps-when">{when}</p><p>{text}</p><p><strong>You get:</strong> {get[0].toLowerCase() + get.slice(1)}.</p></div>
          </li>
        ))}
      </ol>
    </div>
  );
}
