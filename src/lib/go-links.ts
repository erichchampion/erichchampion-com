// Short links served under /go/. Share these URLs instead of the destination,
// so the destination can change later without breaking anything.
// Keys are the path after /go/: lowercase letters, digits, hyphens and slashes.
export const goLinks: Record<string, string> = {
  "book-assets":
    "https://drive.google.com/drive/folders/1N5dld1PCm1pLZJLr0kEG264rgilHt26L?usp=sharing",
};

export function findGoLink(slug: string): string | undefined {
  const key = slug.toLowerCase();
  // hasOwn keeps paths like /go/constructor from matching Object internals.
  return Object.hasOwn(goLinks, key) ? goLinks[key] : undefined;
}
