import { findGoLink, goLinks } from "../go-links";

describe("go links", () => {
  it("uses safe slugs and https destinations", () => {
    for (const [slug, destination] of Object.entries(goLinks)) {
      expect(slug).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*$/);
      expect(new URL(destination).protocol).toBe("https:");
    }
  });

  it("looks up a link regardless of case", () => {
    expect(goLinks["book-assets"]).toBeDefined();
    expect(findGoLink("Book-Assets")).toBe(goLinks["book-assets"]);
  });

  it("returns nothing for unknown paths", () => {
    expect(findGoLink("nope")).toBeUndefined();
    expect(findGoLink("constructor")).toBeUndefined();
  });
});
