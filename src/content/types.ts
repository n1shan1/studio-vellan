export type Photo = { src: string; alt: string; width: number; height: number };

/** A corner of a shape on a photo, in percent of its width and height. */
export type Point = readonly [x: number, y: number];

/** A material sample, and the parts of one photo where that material is. */
export type Sample = { material: MaterialId; place: string; areas: readonly (readonly Point[])[] };

export type SampledPhoto = Photo & { samples: readonly Sample[] };

export type MaterialId =
  | "limewash" | "smoked-oak" | "linen" | "clay-linen" | "travertine" | "olive-lacquer" | "clay-plaster" | "iron"
  | "basalt" | "douglas-fir" | "limestone" | "wool" | "olive-wool" | "pale-oak" | "concrete" | "flagstone";

export type Room = { id: string; name: string; text: string; photo: SampledPhoto };

export type PlanId = "apartment" | "house" | "cafe";

export type Story = {
  slug: string;
  name: string;
  kind: string;
  place: string;
  area: string;
  summary: string;
  intro: string;
  ground: "olive" | "basalt" | "clay";
  opening: SampledPhoto;
  facts: readonly (readonly [label: string, value: string])[];
  brief: readonly string[];
  decision: { title: string; text: readonly string[] };
  rooms: readonly Room[];
  materials: readonly (readonly [material: MaterialId, why: string])[];
  plan: { id: PlanId; label: string; caption: string; rooms: readonly (readonly [name: string, roomId: string | null])[] };
  next: string;
};
