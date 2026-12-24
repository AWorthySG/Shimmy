"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import { useI18n } from "@/lib/i18n";
import FAQ, { faqKeys } from "@/components/FAQ";
import StickyBookBar from "@/components/StickyBookBar";
import ServiceComparison from "@/components/ServiceComparison";
import Glossary from "@/components/Glossary";
import { BROW_SERVICES } from "@/lib/brow-services";
import { Check, TrailingArrow } from "@/components/icons";

const serviceSlug = (id: string) => BROW_SERVICES.find((b) => b.id === id)?.slug;

/* Service text lives in i18n (svc.*). Prices were confirmed by the owner
   in Nov 2026; durations and inclusions have not been reviewed yet. */

export default function ServicesPage() {
  const { t } = useI18n();

  const services = [
    {
      id: "embroidery",
      image: "/images/brows/brow-process-spoolie.jpg",
      title: t("svc.embroidery.title"),
      price: t("svc.embroidery.price"),
      duration: t("svc.embroidery.duration"),
      description: t("svc.embroidery.desc"),
      popular: false,
      includes: [
        t("svc.embroidery.inc.1"),
        t("svc.embroidery.inc.2"),
        t("svc.embroidery.inc.3"),
        t("svc.embroidery.inc.4"),
      ],
    },
    {
      id: "microblading",
      image: "/images/brows/brow-result-hairstroke-2.jpg",
      title: t("svc.microblading.title"),
      price: t("svc.microblading.price"),
      duration: t("svc.microblading.duration"),
      description: t("svc.microblading.desc"),
      popular: false,
      includes: [
        t("svc.microblading.inc.1"),
        t("svc.microblading.inc.2"),
        t("svc.microblading.inc.3"),
        t("svc.microblading.inc.4"),
      ],
    },
    {
      id: "nano",
      image: "/images/brows/brow-result-side-profile.jpg",
      title: t("svc.nano.title"),
      price: t("svc.nano.price"),
      duration: t("svc.nano.duration"),
      description: t("svc.nano.desc"),
      popular: true,
      includes: [
        t("svc.nano.inc.1"),
        t("svc.nano.inc.2"),
        t("svc.nano.inc.3"),
        t("svc.nano.inc.4"),
      ],
    },
    {
      id: "ombre",
      image: "/images/brows/brow-result-eyes-detail.jpg",
      title: t("svc.ombre.title"),
      price: t("svc.ombre.price"),
      duration: t("svc.ombre.duration"),
      description: t("svc.ombre.desc"),
      popular: false,
      includes: [
        t("svc.ombre.inc.1"),
        t("svc.ombre.inc.2"),
        t("svc.ombre.inc.3"),
        t("svc.ombre.inc.4"),
      ],
    },
    {
      id: "shaping",
      image: "/images/brows/brow-result-clean-front.jpg",
      title: t("svc.shaping.title"),
      price: t("svc.shaping.price"),
      duration: t("svc.shaping.duration"),
      description: t("svc.shaping.desc"),
      popular: false,
      includes: [
        t("svc.shaping.inc.1"),
        t("svc.shaping.inc.2"),
        t("svc.shaping.inc.3"),
        t("svc.shaping.inc.4"),
      ],
    },
    {
      id: "lip",
      title: t("svc.lip.title"),
      price: t("svc.lip.price"),
      duration: t("svc.lip.duration"),
      description: t("svc.lip.desc"),
      popular: false,
      includes: [
        t("svc.lip.inc.1"),
        t("svc.lip.inc.2"),
        t("svc.lip.inc.3"),
        t("svc.lip.inc.4"),
      ],
    },
  ];

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-b from-cream-dark to-cream rice-paper py-16 sm:py-20 px-4 sm:px-6 text-center">
        <div className="mx-auto max-w-3xl">
          <p className="eyebrow">
            {t("svcpage.tag")}
          </p>
          <h1 className="mt-4 font-serif text-3xl sm:text-4xl text-charcoal md:text-5xl">
            {t("svcpage.title")}
          </h1>
          <p className="mt-3 sm:mt-4 text-sm sm:text-base text-charcoal-light">
            {t("svcpage.desc")}
          </p>
        </div>
      </section>


      {/* Services list */}
      <section className="bg-soft-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl space-y-5 sm:space-y-6">
          {services.map((service, i) => (
            <AnimateOnScroll key={service.title} animation="fade-up" delay={i * 80}>
            <div
              className="relative group grid md:grid-cols-[320px_1fr] border border-vermillion/15 bg-cream/30 overflow-hidden hover:border-vermillion/40"
            >
              {service.image && (
                <div className="relative aspect-[3/2] overflow-hidden bg-cream-dark md:aspect-auto">
                  <Image
                    src={service.image}
                    alt={`${service.title} at Shimmy brow studio`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 320px"
                  />
                </div>
              )}

              <div className={`p-5 sm:p-8 ${service.image ? "" : "md:col-span-2"}`}>
              <div className="flex flex-col gap-3 sm:gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h2 className="font-serif text-xl sm:text-2xl text-charcoal">
                      {service.title}
                    </h2>
                    {service.popular && (
                      <span className="border border-gold px-2 py-0.5 text-[11px] uppercase tracking-button text-vermillion-dark">
                        {t("badge.popular")}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 sm:mt-4 text-sm leading-relaxed text-charcoal-light">
                    {service.description}
                  </p>
                </div>
                <div className="flex flex-row gap-4 sm:gap-6 md:flex-col md:items-end md:text-right shrink-0">
                  <p className="font-sans font-medium text-lg sm:text-xl text-vermillion">
                    {service.price}
                  </p>
                  <p className="text-[11px] sm:text-xs uppercase tracking-button text-warm-gray">
                    {service.duration}
                  </p>
                </div>
              </div>

              {/* Includes */}
              <div className="mt-4 sm:mt-6 border-t border-vermillion/10 pt-4 sm:pt-6">
                <p className="text-[11px] sm:text-xs uppercase tracking-label text-vermillion-dark mb-3">
                  {t("svcpage.includes")}
                </p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {service.includes.map((item, idx) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-charcoal-light"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-vermillion" />
                      {/* Wrap "Numbing" with glossary tooltip for embroidery inc.2 */}
                      {service.id === "embroidery" && idx === 1 ? (
                        <span>
                          <Glossary term="Numbing" definition={t("glossary.numbing_cream")} /> to keep you comfortable
                        </span>
                      ) : (
                        item
                      )}
                    </li>
                  ))}
                </ul>
              </div>


              {serviceSlug(service.id) && (
                <Link
                  href={`/brows/services/${serviceSlug(service.id)}`}
                  className="mt-4 inline-block text-xs uppercase tracking-button text-vermillion-dark hover:text-vermillion touch-target py-2"
                >
                  {t("svcpage.detail.more")}<TrailingArrow />
                </Link>
              )}
              </div>{/* end padding wrapper */}
            </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>

      {/* Service Comparison Table */}
      <ServiceComparison />

      {/* CTA */}
      <section className="bg-cream py-16 sm:py-20 px-4 sm:px-6 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-xl sm:text-2xl text-charcoal md:text-3xl">
            {t("svcpage.unsure.title")}
          </h2>
          <p className="mt-3 text-sm text-charcoal-light">
            {t("svcpage.unsure.desc")}
          </p>
          {/* Urgency messaging (Task 6) */}
          <p className="text-sm text-vermillion-dark font-medium mt-2">
            {t("urgency.brows")}
          </p>
          <div className="mt-6 sm:mt-8 flex flex-col items-center gap-3 sm:gap-4 sm:flex-row sm:justify-center">
            <a
              href="https://wa.me/6589308973"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg w-full sm:w-auto touch-target"
            >
              {t("cta.whatsapp")}
            </a>
            <Link
              href="/contact"
              className="text-sm uppercase tracking-button text-vermillion-dark transition-colors hover:text-vermillion touch-target py-2"
            >
              {t("nav.contact")}<TrailingArrow />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FAQ Section (Task 12) ─── */}
      <section className="bg-soft-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-8 sm:mb-12">
            <p className="eyebrow">
              {t("faq.tag")}
            </p>
            <h2 className="mt-4 font-serif text-2xl sm:text-3xl text-charcoal md:text-4xl">
              {t("faq.title")}
            </h2>
          </div>
          <FAQ />
        </div>
        {/* FAQ JSON-LD structured data for rich snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faqKeys.map((f) => ({
                '@type': 'Question',
                name: t(f.q),
                acceptedAnswer: { '@type': 'Answer', text: t(f.a) },
              })),
            }),
          }}
        />
      </section>

      {/* ─── Bundle Offer (Task 8) ─── */}
      <section className="relative overflow-hidden bg-charcoal text-soft-white py-16 sm:py-20 px-4 sm:px-6 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--vermillion)_0%,_transparent_70%)] opacity-10" />
        <div className="relative z-10 mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl text-gold md:text-4xl">{t("bundle.title")}</h2>
          <p className="mt-3 text-sm sm:text-base text-soft-white/80">
            {t("bundle.desc")}
          </p>
          <p className="text-xs text-soft-white/50 mt-2 mb-6">
            {t("bundle.note")}
          </p>
          <a
            href="https://wa.me/6589308973?text=Hi%2C%20I'd%20like%20the%20Full%20Shimmy%20bundle"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg touch-target"
          >
            {t("bundle.cta")}
          </a>
        </div>
      </section>
      <StickyBookBar serviceName={t("svcpage.title")} href="https://wa.me/6589308973" />
    </>
  );
}
