import { existsSync, readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { MATERIALS } from "../src/content/materials";
import { PROJECTS, READING_ROOM, STORIES, story } from "../src/content/stories";

const photosOf = (s: (typeof STORIES)[number]) => [s.opening, ...s.rooms.map((r) => r.photo)];
const PHOTOS = [...STORIES.flatMap(photosOf), READING_ROOM];

describe("photos", () => {
  it("exist, in the size the page reserves for them", () => {
    for (const { src, width, height } of PHOTOS) {
      const file = readFileSync(`public${src}`);
      // The size is in the first "start of frame" part of a JPEG.
      let at = 2;
      while (!(file[at + 1] >= 0xc0 && file[at + 1] <= 0xc3)) at += 2 + file.readUInt16BE(at + 2);
      expect([file.readUInt16BE(at + 7), file.readUInt16BE(at + 5)], src).toEqual([width, height]);
    }
  });

  it("have a description, and none is left over in the folder", () => {
    for (const { src, alt } of PHOTOS) expect(alt.length, src).toBeGreaterThan(40);
    expect(readdirSync("public/images").map((f) => `/images/${f}`).sort()).toEqual([...new Set(PHOTOS.map((p) => p.src))].sort());
  });
});

describe("samples", () => {
  it("have a picture for every material, and no picture is left over", () => {
    expect(readdirSync("public/samples").sort()).toEqual(Object.keys(MATERIALS).map((m) => `${m}.webp`).sort());
  });

  it("mark real shapes that lie inside the photo", () => {
    for (const { src, samples } of PHOTOS) {
      expect(samples.length, src).toBeGreaterThanOrEqual(2);
      expect(new Set(samples.map((s) => s.material)).size, src).toBe(samples.length);
      for (const { material, areas } of samples) {
        for (const points of areas) {
          expect(points.flat().every((n) => n >= 0 && n <= 100), `${src}: ${material}`).toBe(true);
          const size = Math.abs(points.reduce((sum, [x, y], i) => { const [a, b] = points[(i + 1) % points.length]; return sum + x * b - a * y; }, 0)) / 2;
          expect(size, `${src}: ${material}`).toBeGreaterThan(40);
        }
      }
    }
  });
});

describe("stories", () => {
  it("list only materials that can be found in their photos", () => {
    for (const s of STORIES) {
      const seen = new Set(photosOf(s).flatMap((p) => p.samples.map((x) => x.material)));
      for (const [material] of s.materials) expect(seen, `${s.slug}: ${material}`).toContain(material);
    }
  });

  it("have plans whose links lead to rooms, and every room is on the plan", () => {
    for (const s of STORIES) {
      const linked = s.plan.rooms.map(([, id]) => id).filter(Boolean);
      expect([...linked].sort(), s.slug).toEqual(s.rooms.map((r) => r.id).sort());
    }
  });

  it("lead on to each other in one circle", () => {
    const visited = [STORIES[0].slug];
    for (let next = STORIES[0].next; next !== visited[0]; next = story(next)!.next) visited.push(next);
    expect(visited.sort()).toEqual(STORIES.map((s) => s.slug).sort());
  });

  it("are the same size in the text and in the plan", () => {
    const metres = { "compact-city-apartment": 9 * 6, "coastal-house": 17.75 * 8, "small-cafe": 7.6 * 5 } as Record<string, number>;
    for (const s of STORIES) {
      expect(s.area).toBe(`${metres[s.slug]} m²`);
      expect(s.facts.find(([label]) => label === "Size")![1]).toContain(s.area);
    }
  });

  it("are all on the project index, and every link has a page", () => {
    expect(PROJECTS.map((p) => p.slug)).toEqual(expect.arrayContaining(STORIES.map((s) => s.slug)));
    for (const { href } of PROJECTS) expect(href.startsWith("/projects/") ? !!story(href.split("/")[2]) : existsSync(`src/app${href}/page.tsx`), href).toBe(true);
  });
});
