import { describe, expect, it } from "vitest";
import { PROJECT_STORIES, SELECTED_PROJECTS } from "../data/projects";
import { validateEnquiry } from "./enquirySchema";

describe("validateEnquiry", () => {
  it("accepts a complete, valid enquiry", () => {
    const result = validateEnquiry({
      name: "Claire Moreau",
      email: "claire@example.com",
      projectType: "apartment",
      location: "Lyon",
      timeline: "Autumn 2027",
      notes:
        "We are renovating a 58 sqm apartment and want to open up the central corridor.",
    });

    expect(result.success).toBe(true);
    expect(result.errors).toEqual({});
  });

  it("rejects invalid email and short notes with clear field errors", () => {
    const result = validateEnquiry({
      name: "C",
      email: "not-an-email",
      projectType: "house",
      location: "",
      timeline: "",
      notes: "Too short",
    });

    expect(result.success).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.location).toBeDefined();
    expect(result.errors.timeline).toBeDefined();
    expect(result.errors.notes).toBeDefined();
  });
});

describe("Project data integrity", () => {
  it("defines four selected projects and three complete concept stories", () => {
    expect(SELECTED_PROJECTS).toHaveLength(4);
    expect(Object.keys(PROJECT_STORIES)).toEqual([
      "compact-city-apartment",
      "coastal-house",
      "small-cafe",
    ]);
  });

  it("ensures every story has 3 facts, rooms with materials, palette, and next project link", () => {
    for (const story of Object.values(PROJECT_STORIES)) {
      expect(story.facts).toHaveLength(3);
      expect(story.rooms.length).toBeGreaterThanOrEqual(2);
      for (const room of story.rooms) {
        expect(room.materialsUsed.length).toBeGreaterThanOrEqual(1);
      }
      expect(story.materialPalette.length).toBeGreaterThanOrEqual(4);
      expect(PROJECT_STORIES[story.nextProject.slug]).toBeDefined();
    }
  });
});
