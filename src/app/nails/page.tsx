"use client";

import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/format";
import LazyVideo from "@/components/LazyVideo";
import { AnimateOnScroll, Stagger } from "@/components/animate-on-scroll";
import { useI18n } from "@/lib/i18n";
import { collections, products } from "@/lib/products";
import { NailsWithIntro } from "@/components/nails-with-intro";
import SeasonalBanner from "@/components/SeasonalBanner";
import GoogleReviews from "@/components/GoogleReviews";
import { Plus, TrailingArrow } from "@/components/icons";
import CinematicHero from "@/components/CinematicHero";
import ShowcaseSection from "@/components/ShowcaseSection";
import { NAIL_SHOWCASE } from "@/lib/showcase";

export default function NailsPage() {
  const { t } = useI18n();

  // Compute min price per collection for "From $X" display (Task 2)
  const collectionMinPrices: Record<string, number> = {};
  for (const p of products) {
    if (!collectionMinPrices[p.collectionHandle] || p.price < collectionMinPrices[p.collectionHandle]) {
      collectionMinPrices[p.collectionHandle] = p.price;
    }
  }

  return (
    <NailsWithIntro>
    <>
      {/* ─── Hero — full-screen video ─── */}
      <CinematicHero
        clips={[{ src: "/videos/lifestyle-vid-1.mp4", poster: "/videos/lifestyle-vid-1.jpg", alt: "Dark press-on nails with gold rings against black lace" }]}
        eyebrow={t("nails.hero.tag")}
        title={
          <>
            {t("nails.hero.title.1")}
            <br />
            <em className="font-sans italic font-normal text-on-scrim/90">{t("nails.hero.title.2")}</em>
          </>
        }
        desc={t("nails.hero.desc")}
        actions={
          <Link href="/nails/shop" className="btn btn-scrim btn-lg w-full sm:w-auto touch-target">
            {t("nails.hero.cta")}
          </Link>
        }
      />

      {/* ─── Seasonal Banner ─── */}
      <SeasonalBanner />


      {/* ─── Collections Grid — with cinematic video cards ─── */}
      <section className="bg-soft-white py-16 sm:py-20 px-4 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <AnimateOnScroll animation="fade-up">
            <p className="eyebrow">
              {t("nails.shop.tag")}
            </p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">
              {t("nails.shop.title")}
            </h2>
          </AnimateOnScroll>

          <div className="mt-8 grid gap-4 sm:gap-5 md:mt-10 md:grid-cols-6 md:[&>*:nth-child(-n+2)]:col-span-3 md:[&>*:nth-child(n+3)]:col-span-2">
            <Stagger staggerMs={100} animation="fade-up">
              {collections.map((collection) => {
                const src = collection.image;
                const isVideo = src?.endsWith(".mp4");
                const isImage = src && !isVideo;

                return (
                <Link
                  key={collection.handle}
                  href={`/nails/shop/${collection.handle}`}
                  className="group block h-full overflow-hidden border border-vermillion/15 bg-cream/50 transition-colors hover:border-vermillion/40"
                >
                  {/* Collection visual with immersive hover */}
                  <div className="relative w-full aspect-[3/2] bg-gradient-to-br from-cream-dark/50 via-cream to-vermillion/5 overflow-hidden">
                    {isImage ? (
                      <Image
                        src={src}
                        alt={collection.title}
                        fill
                        className="object-cover zoom-smooth"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    ) : isVideo && src ? (
                      <LazyVideo
                        src={src}
                        className="w-full h-full object-cover zoom-smooth"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <div className="text-center px-4">
                          <div className="mx-auto w-10 h-[0.5px] bg-gradient-to-r from-transparent via-vermillion/20 to-transparent mb-2" />
                          <p className="text-[11px] uppercase tracking-eyebrow text-warm-gray/40">
                            {collection.title}
                          </p>
                          <div className="mx-auto w-10 h-[0.5px] bg-gradient-to-r from-transparent via-vermillion/20 to-transparent mt-2" />
                        </div>
                      </div>
                    )}
                    {/* Hover overlay with collection name */}
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-end justify-center pb-4 z-10">
                      <span className="text-[11px] uppercase tracking-label text-soft-white/90">
                        {t("nails.collection.view")}<TrailingArrow />
                      </span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-5">
                    <h3 className="font-sans font-medium text-base sm:text-lg text-charcoal">
                      {collection.title}
                    </h3>
                    {/* Collection price range (Task 2) */}
                    {collectionMinPrices[collection.handle] && (
                      <p className="text-sm font-medium text-gold mt-1">
                        From {formatPrice(collectionMinPrices[collection.handle])}
                      </p>
                    )}
                    <p className="mt-2 text-sm leading-relaxed text-charcoal-light">
                      {collection.description}
                    </p>
                  </div>
                </Link>
                );
              })}
            </Stagger>
          </div>

          <AnimateOnScroll animation="fade-up" delay={300} className="mt-8">
            <Link
              href="/nails/shop"
              className="btn btn-primary btn-lg touch-target"
            >
              {t("nails.shop.all")}<TrailingArrow />
            </Link>
          </AnimateOnScroll>
        </div>
      </section>

      <ShowcaseSection titleKey="showcase.title.nails" items={NAIL_SHOWCASE} />

      {/* ─── Made by Hand — editorial lifestyle band ─── */}
      <section className="bg-cream-dark py-16 sm:py-20 px-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-6 sm:gap-8 md:grid-cols-2">
          <AnimateOnScroll animation="fade-right">
            <div className="relative aspect-[3/2] overflow-hidden bg-cream-dark">
              <Image
                src="/images/nails/main-lifestyle-french-duo.jpg"
                alt="Two handcrafted Nails by Shimmyhands sets styled with florals"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_55%,_rgba(46,51,40,0.15)_100%)] pointer-events-none" />
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-left" delay={150}>
            <p className="eyebrow">
              {t("shop.handcrafted.tag")}
            </p>
            <h2 className="mt-3 font-serif text-2xl sm:text-3xl text-charcoal md:text-4xl">
              {t("shop.handcrafted.title")}
            </h2>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base leading-relaxed text-charcoal-light">
              {t("shop.handcrafted.desc")}
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ─── Google Reviews ─── */}
      <GoogleReviews />

      {/* ─── FAQ Section ─── */}
      <section className="bg-cream py-16 sm:py-20 px-4 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">{t("faq.tag")}</p>
            <h2 className="mt-3 font-serif text-3xl text-charcoal md:text-4xl">{t("faq.title")}</h2>
          </div>
          <div className="divide-y divide-vermillion/15 border-y border-vermillion/15 lg:col-span-7">
            {[1, 2, 3, 4].map((n) => (
              <details key={n} className="group py-4">
                <summary className="flex cursor-pointer list-none justify-between gap-4 font-medium text-charcoal">
                  {t(`faq.nails.${n}.q`)}
                  <Plus className="mt-1 h-4 w-4 shrink-0 text-vermillion transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-light">{t(`faq.nails.${n}.a`)}</p>
              </details>
            ))}
          </div>
        </div>
        {/* FAQ JSON-LD structured data for rich snippets */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                { q: "faq.nails.1.q", a: "faq.nails.1.a" },
                { q: "faq.nails.2.q", a: "faq.nails.2.a" },
                { q: "faq.nails.3.q", a: "faq.nails.3.a" },
                { q: "faq.nails.4.q", a: "faq.nails.4.a" },
              ].map((item) => ({
                '@type': 'Question',
                name: t(item.q),
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: t(item.a),
                },
              })),
            }),
          }}
        />
      </section>


      {/* ─── CTA Banner ─── */}
      <section className="bg-cream-dark py-16 sm:py-20 px-4 sm:px-6 text-center">

        <AnimateOnScroll animation="zoom-in" className="relative z-10 mx-auto max-w-2xl">
          <h2 className="font-serif text-2xl sm:text-3xl text-charcoal md:text-4xl">
            {t("home.cta.title.1")}{" "}
            <span className="">{t("home.cta.title.2")}</span>?
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-charcoal-light">
            {t("home.cta.desc")}
          </p>
          <div className="mt-5 sm:mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <a
              href="https://wa.me/6589308973"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg w-full sm:w-auto touch-target"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {t("cta.whatsapp")}
            </a>
            <a
              href="https://instagram.com/shimmyhands.shop"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-lg w-full sm:w-auto touch-target"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
              {t("cta.instagram")}
            </a>
          </div>
        </AnimateOnScroll>
      </section>
    </>
    </NailsWithIntro>
  );
}
