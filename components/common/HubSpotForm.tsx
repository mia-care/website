"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/data/site";
import { assetPath } from "@/lib/asset";
import { hubspotFormFontCss } from "@/lib/hubspot-form-fonts";

// Injected directly into the HubSpot iframe via cssRequired —
// parent-page CSS cannot reach cross-origin iframes.
const IFRAME_CSS = `
  body { background: transparent; }
  *, *::before, *::after { box-sizing: border-box; color: #f0f0f2 !important; }
  h1, h2, h3, h4, h5, h6 { color: #f0f0f2 !important; }
  p, span, div { color: #f0f0f2 !important; }
  label { color: rgba(240,240,242,0.75) !important; font-size: 0.8125rem; font-weight: 600; }
  input, select, textarea {
    background: #181a22 !important;
    color: #f0f0f2 !important;
    border: 1px solid rgba(255,255,255,0.12) !important;
    border-radius: 0.5rem;
    padding: 0.625rem 0.875rem;
    width: 100%;
  }
  input:focus, select:focus, textarea:focus {
    outline: 2px solid #00f096 !important;
    outline-offset: 2px;
    border-color: #00f096 !important;
  }
  input::placeholder, textarea::placeholder { color: rgba(240,240,242,0.35) !important; }
  .hs-button {
    background: linear-gradient(90deg, #00f096, #00f0f0) !important;
    color: #0b0c10 !important;
    border: none !important;
    border-radius: 0.5rem !important;
    font-weight: 600 !important;
    cursor: pointer;
    width: 100%;
    padding: 0.75rem 1.5rem;
  }
  .hs-button:hover { opacity: 0.9; }
  .hs-form-required, .hsfc-FieldLabel__RequiredIndicator { color: #f87171 !important; font-weight: 700; }
  .hs-error-msgs, .hs-error-msg { color: #f87171 !important; font-size: 0.8125rem; font-weight: 600; list-style: none; padding: 0; margin: 0.375rem 0 0; }
  .hs-error-msgs li { list-style: none; margin: 0; }
  .hs-error-msg::before { content: "⚠ "; }
  .hs-input.error, input.error, select.error, textarea.error { border-color: #f87171 !important; }
  .legal-consent-container, .legal-consent-container * { color: rgba(240,240,242,0.65) !important; font-size: 0.75rem; }
  .legal-consent-container a { color: #00f096 !important; text-decoration: underline; }
  fieldset { max-width: 100% !important; border: none; padding: 0; }
  .hs-form-field { margin-bottom: 1rem; }
  .inputs-list { list-style: none; padding: 0; margin: 0; }
`;

declare global {
  interface Window {
    hbspt?: {
      forms: {
        create: (config: {
          portalId: string;
          formId: string;
          region: string;
          target: string;
          cssRequired?: string;
          redirectUrl?: string;
          onFormReady?: () => void;
          onFormSubmitted?: () => void;
        }) => void;
      };
    };
  }
}

type Props = {
  portalId?: string;
  formId?: string;
  region?: string;
  /** Site path (e.g. "/webinar/x/thank-you") to send the user to after submit.
   *  Overrides the redirect set in HubSpot, so one form can serve several pages. */
  redirectTo?: string;
};

function FormSkeleton() {
  return (
    <div className="space-y-4 animate-pulse" aria-hidden="true">
      <div className="grid grid-cols-2 gap-3">
        <div className="h-10 rounded-lg" style={{ background: "rgba(255,255,255,0.06)" }} />
        <div className="h-10 rounded-lg" style={{ background: "rgba(255,255,255,0.06)" }} />
      </div>
      <div className="h-10 rounded-lg" style={{ background: "rgba(255,255,255,0.06)" }} />
      <div className="h-10 rounded-lg" style={{ background: "rgba(255,255,255,0.06)" }} />
      <div className="h-10 rounded-lg" style={{ background: "rgba(255,255,255,0.06)" }} />
      <div className="h-12 rounded-lg mt-2" style={{ background: "rgba(0,240,150,0.12)" }} />
    </div>
  );
}

export function HubSpotForm({
  portalId = SITE.hubspot.portalId,
  formId = SITE.hubspot.formId,
  region = SITE.hubspot.region,
  redirectTo,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (loaded.current) return;
    loaded.current = true;

    const targetId = `hs-form-${formId}`;
    if (containerRef.current) {
      containerRef.current.id = targetId;
    }

    const initForm = () => {
      if (window.hbspt) {
        window.hbspt.forms.create({
          portalId,
          formId,
          region,
          target: `#${targetId}`,
          cssRequired: `${hubspotFormFontCss()}${IFRAME_CSS}`,
          ...(redirectTo
            ? { redirectUrl: `${window.location.origin}${assetPath(redirectTo)}` }
            : {}),
          onFormReady: () => setIsLoading(false),
        });
      }
    };

    if (window.hbspt) {
      initForm();
      return;
    }

    const script = document.createElement("script");
    script.src = `//js-${region}.hsforms.net/forms/embed/v2.js`;
    script.async = true;
    script.onload = initForm;
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [portalId, formId, region, redirectTo]);

  return (
    <div style={{ minHeight: 400 }}>
      {isLoading && <FormSkeleton />}
      <div
        ref={containerRef}
        className="hs-form-wrapper"
        style={isLoading ? { display: "none" } : undefined}
      />
    </div>
  );
}
