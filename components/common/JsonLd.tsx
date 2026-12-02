// JSON.stringify leaves "<", ">" and "&" as they are, so a value containing
// "</script>" would close the tag and let the rest run as HTML. Escaping them
// as \u sequences keeps the JSON identical for parsers and inert for the HTML
// parser.
function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026");
}

export function JsonLd({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
    />
  );
}
