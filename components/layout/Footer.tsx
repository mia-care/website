import Image from "next/image";
import Link from "next/link";
import { CookiePreferencesButton } from "@/components/common/CookiePreferencesButton";
import { NewsletterSection } from "@/components/common/NewsletterSection";
import { FOOTER_LINKS as FOOTER_LINKS_EN, SITE as SITE_EN } from "@/data/site";
import { FOOTER_LINKS as FOOTER_LINKS_IT, SITE as SITE_IT } from "@/data/site.it";
import { BASE_PATH } from "@/lib/utils";
import { LanguageSwitcher } from "./LanguageSwitcher";

const COPY = {
  en: {
    tagline:
      "AI-native platform for Software as a Medical Device. Compliance built into your SDLC.",
    product: "Product",
    useCases: "Use Cases",
    resources: "Resources",
    company: "Company",
    language: "Language",
    aPrefix: "A",
    companySuffix: "Company",
    homeHref: "/",
  },
  it: {
    tagline:
      "Piattaforma AI-native per Software as a Medical Device. Compliance integrata nel tuo SDLC.",
    product: "Prodotto",
    useCases: "Casi d'Uso",
    resources: "Risorse",
    company: "Azienda",
    language: "Lingua",
    aPrefix: "Parte di",
    companySuffix: "",
    homeHref: "/it",
  },
};

export function Footer({ locale = "en" }: { locale?: "en" | "it" }) {
  const year = new Date().getFullYear();
  const FOOTER_LINKS = locale === "it" ? FOOTER_LINKS_IT : FOOTER_LINKS_EN;
  const SITE = locale === "it" ? SITE_IT : SITE_EN;
  const t = COPY[locale];

  return (
    <footer
      className="border-t pb-10"
      style={{ borderColor: "var(--bg-border)", background: "var(--bg-surface)" }}
    >
      {/* Newsletter */}
      <NewsletterSection />

      <div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10"
        style={{ borderTop: "1px solid var(--bg-border)" }}
      >
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand col */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link href={t.homeHref} className="inline-block mb-4">
              <Image
                src={`${BASE_PATH}/images/logo/Horizontal_Lockup_White.svg`}
                alt="Mia-Care P4SaMD"
                width={176}
                height={41}
              />
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: "var(--text-muted)" }}>
              {t.tagline}
            </p>
            <a
              href={SITE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-4 text-sm transition-colors hover:text-brand-green"
              style={{ color: "var(--text-muted)" }}
            >
              <svg
                width="16"
                height="16"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          </div>

          {/* Product */}
          <div>
            <h3 className="label-caps mb-4">{t.product}</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-text-primary"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Use Cases */}
          <div>
            <h3 className="label-caps mb-4">{t.useCases}</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.useCases.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-text-primary"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="label-caps mb-4 mt-8">{t.resources}</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.resources.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-text-primary"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="label-caps mb-4">{t.company}</h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-text-primary"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Language */}
          <div>
            <h3 className="label-caps mb-4">{t.language}</h3>
            <LanguageSwitcher locale={locale} />
          </div>
        </div>

        {/* Mia-Platform strip */}
        <div
          className="py-6 border-t border-b flex items-center justify-center gap-3"
          style={{ borderColor: "var(--bg-border)" }}
        >
          <span className="text-xs" style={{ color: "var(--text-muted)" }}>
            {t.aPrefix}
          </span>
          <a
            href="https://mia-platform.eu"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 opacity-60 hover:opacity-90 transition-opacity"
          >
            <Image
              src={`${BASE_PATH}/images/logo/Horizontal_Lockup_Full Color.svg`}
              alt="Mia-Platform"
              width={110}
              height={39}
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </a>
          {t.companySuffix && (
            <span className="text-xs" style={{ color: "var(--text-muted)" }}>
              {t.companySuffix}
            </span>
          )}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-xs" style={{ color: "var(--text-muted)" }}>
            © {year} {SITE.company.name} — {SITE.company.address} — VAT {SITE.company.vat}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs transition-colors hover:text-text-primary"
                style={{ color: "var(--text-muted)" }}
              >
                {link.label}
              </Link>
            ))}
            <CookiePreferencesButton locale={locale} />
          </div>
        </div>
      </div>
      {/* max-w-7xl */}
    </footer>
  );
}
