import { describe, expect, it } from "vitest";
import { BADGES, FEATURED } from "./badges";
import { MARQUEE_WORDS, NOTEBOOK_PROBLEMS, ROLES } from "./content";
import { PROJECT_FILTERS, PROJECT_TITLES } from "./projects";
import { HEATMAP_LEVELS } from "./stats";

describe("portfolio data", () => {
  it("has 23 LeetCode badges and 5 featured coins with images", () => {
    expect(BADGES).toHaveLength(23);
    expect(FEATURED).toHaveLength(5);
    for (const [, , image] of [...BADGES, ...FEATURED]) expect(image).toBeTruthy();
  });
  it("keeps hero content populated", () => {
    expect(ROLES.length).toBeGreaterThan(0);
    expect(MARQUEE_WORDS).toContain("Java");
    expect(NOTEBOOK_PROBLEMS).toHaveLength(5);
  });
  it("lists 8 projects with filter categories", () => {
    expect(PROJECT_TITLES).toHaveLength(8);
    expect(PROJECT_FILTERS).toContain("all");
  });
  it("heatmap is a full year of levels 0-4", () => {
    expect(HEATMAP_LEVELS.length).toBeGreaterThanOrEqual(365);
    expect(HEATMAP_LEVELS).toMatch(/^[0-4]+$/);
  });
});
