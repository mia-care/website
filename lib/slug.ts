// Content slugs come from file and folder names under content/ and from the
// `slug` frontmatter field. They end up in hrefs and React keys, so they must
// be plain URL path segments: lowercase letters, digits and single hyphens.
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSlug(value: unknown): value is string {
  return typeof value === "string" && SLUG_PATTERN.test(value);
}

// Returns the slug for use in URLs, failing the build on a malformed one so a
// bad file name or frontmatter value never reaches a page. encodeURIComponent
// is a no-op on a valid slug; it makes the URL-safety explicit to static
// analysis (CodeQL js/stored-xss), which does not follow the pattern check.
export function toUrlSlug(value: unknown, source: string): string {
  if (!isValidSlug(value)) {
    throw new Error(
      `Invalid slug ${JSON.stringify(value)} in ${source}: use lowercase letters, digits and single hyphens`,
    );
  }
  return encodeURIComponent(value);
}
