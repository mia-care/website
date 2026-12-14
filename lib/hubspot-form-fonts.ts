import { assetPath } from "./asset";

// HubSpot forms render in an about:blank iframe that the site's CSS cannot reach.
// This CSS, passed as cssRequired, makes them use Styrene served from our own
// domain. Call it in the browser only: font URLs must be absolute, because the
// iframe has no URL of its own.
//
// It does not stop HubSpot from requesting the font set in the form's style from
// fonts.googleapis.com: that only stops when the form style in HubSpot uses a
// system font (Arial, Helvetica, …).
const FACES = [
  { family: "Styrene A", file: "StyreneA-Regular.otf", weight: 400 },
  { family: "Styrene A", file: "StyreneA-Medium.otf", weight: 500 },
  { family: "Styrene A", file: "StyreneA-Bold.otf", weight: 700 },
  { family: "Styrene B", file: "StyreneB-Regular.otf", weight: 400 },
  { family: "Styrene B", file: "StyreneB-Medium.otf", weight: 500 },
];

export function hubspotFormFontCss(): string {
  const base = `${window.location.origin}${assetPath("/fonts/")}`;
  const faces = FACES.map(
    ({ family, file, weight }) =>
      `@font-face { font-family: "${family}"; src: url("${base}${file}") format("opentype"); font-weight: ${weight}; font-style: normal; font-display: swap; }`,
  ).join("\n");
  return `
${faces}
html, body, body * { font-family: "Styrene B", ui-sans-serif, system-ui, sans-serif !important; }
h1, h2, h3, h4, h5, h6 { font-family: "Styrene A", ui-sans-serif, system-ui, sans-serif !important; }
`;
}
