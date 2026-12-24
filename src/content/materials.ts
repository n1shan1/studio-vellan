import type { MaterialId } from "./types";

/**
 * `shape` is width divided by height, so that the samples on a tray are cut to different sizes.
 * `dark` materials would disappear in a darkened photo, so the rest of the photo turns pale instead.
 */
export const MATERIALS: Record<MaterialId, { name: string; finish: string; shape: number; dark?: true }> = {
  limewash: { name: "Limewash", finish: "Brushed on by hand, matte", shape: 1 },
  "smoked-oak": { name: "Smoked oak", finish: "Oiled, no varnish", shape: 0.66 },
  linen: { name: "Undyed linen", finish: "Washed, loose weave", shape: 0.9 },
  "clay-linen": { name: "Clay-red linen", finish: "Washed, heavy weave", shape: 0.72 },
  travertine: { name: "Travertine", finish: "Honed, holes left open", shape: 1.35 },
  "olive-lacquer": { name: "Olive lacquer", finish: "Low sheen", shape: 0.95 },
  "clay-plaster": { name: "Clay plaster", finish: "Polished by hand, waxed", shape: 1 },
  iron: { name: "Blackened iron", finish: "Waxed", shape: 0.3, dark: true },
  basalt: { name: "Basalt", finish: "Honed, matte", shape: 1.45, dark: true },
  "douglas-fir": { name: "Douglas fir", finish: "Brushed, white oil", shape: 0.78 },
  limestone: { name: "Limestone", finish: "Honed, matte", shape: 1.5 },
  wool: { name: "Undyed wool", finish: "Looped weave", shape: 1.15 },
  "olive-wool": { name: "Olive wool", finish: "Felted, hard-wearing", shape: 0.9 },
  "pale-oak": { name: "Pale oak", finish: "Hard wax oil", shape: 1.6 },
  concrete: { name: "Concrete floor", finish: "Ground and sealed", shape: 1.2 },
  flagstone: { name: "Limestone flags", finish: "Worn edges, sealed", shape: 1.35 },
};
