import { useRef } from "react";
import { site } from "../data/site";
import { packages } from "../data/packages";
import { px, pxSrcSet } from "../lib/media";
import { Badge, Button, Reveal, SectionHeading } from "../components/ui";
import { Icon } from "../components/Icon";

const bogoSlugs = [
  "bali-bogo-2027",
  "phuket-bogo-2027",
  "hanoi-bogo-2027",
  "malaysia-bogo-2027",
  "dubai-bogo-2027",
  "baku-bogo-2027",
];

export function BuyOneGetOneSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const bogoPackages = packages.filter((p) => bogoSlugs.includes(p.slug));
  if (bogoPackages.length === 0) return null;

  const scrollByCard = (direction: "prev" | "next") => {
    const el = trackRef.current;
    if (!el) return;
    const step = 328;
    el.scrollBy({
      left: direction === "next" ? step : -step,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="buy-1-get-1"
      className="relative overflow-hidden border-y border-ink-900/10 bg-cream py-10"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="2027 Special · Land Packages Only"
            title="Buy 1 Get 1 Offer"
            subtitle="Book your 2027 land-only getaway now and bring a companion along under our Buy 1 Get 1 deal."
          />

          <Reveal delay={120}>
            <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-semibold">
              <span className="rounded-full border border-gold-500/40 bg-gold-500/15 px-3 py-1 text-ink-900">
                Book by 31 Dec 2026
              </span>
              <span className="rounded-full border border-ink-900/15 bg-white px-3 py-1 text-ink-900">
                Travel by 28 Feb 2027
              </span>
              <span className="rounded-full border border-ink-900/15 bg-white px-3 py-1 text-ink-700">
                Land Only · No Flights/Visa
              </span>

              <div className="ml-1 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollByCard("prev")}
                  aria-label="Previous Buy 1 Get 1 tour"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 transition-colors hover:border-gold-500 hover:bg-gold-500/10"
                >
                  <Icon name="chevron-left" className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard("next")}
                  aria-label="Next Buy 1 Get 1 tour"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-900/15 bg-white text-ink-900 transition-colors hover:border-gold-500 hover:bg-gold-500/10"
                >
                  <Icon name="chevron-right" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 scroll-smooth"
        >
          {bogoPackages.map((pkg) => {
            const whatsappMsg = `Hi Travelbees! I'm interested in the 2027 Buy 1 Get 1 Land Package for ${pkg.name} (${pkg.duration}). Please share pricing and availability.`;
            const whatsappHref = `${site.whatsappHref}?text=${encodeURIComponent(whatsappMsg)}`;

            return (
              <article
                key={pkg.slug}
                className="group flex w-[285px] sm:w-[305px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-ink-900/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-lg"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={px(pkg.imageId, 720, 450)}
                    srcSet={pxSrcSet(pkg.imageId, 450)}
                    sizes="305px"
                    alt={pkg.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-transparent" />

                  <div className="absolute left-3 top-3 flex gap-1.5">
                    <Badge tone="gold">Buy 1 Get 1</Badge>
                    <Badge tone="light">Land Only</Badge>
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-[1.05rem] font-bold leading-tight text-cream">
                        {pkg.name}
                      </h3>
                      <p className="truncate text-[11.5px] text-cream/75">{pkg.destination}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-ink-950/75 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-gold-300 backdrop-blur-sm">
                      {pkg.duration}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <p className="line-clamp-2 text-[12.5px] leading-relaxed text-ink-700">
                    {pkg.description}
                  </p>

                  <div className="mt-3 flex items-baseline justify-between border-t border-ink-900/10 pt-3">
                    <div>
                      <span className="block text-[9.5px] font-semibold uppercase tracking-[0.14em] text-ink-500">
                        Offer Price
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-[15px] font-bold text-ink-900">
                          {pkg.priceLabel}
                        </span>
                        {pkg.originalPriceLabel && (
                          <span className="text-[12px] font-medium text-ink-500 line-through decoration-rose-500/90 decoration-[1.5px]">
                            {pkg.originalPriceLabel}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-ink-500">
                      No Flights / Visa
                    </span>
                  </div>

                  <div className="mt-3.5 flex items-center gap-2 pt-1">
                    <Button
                      href={`/packages/${pkg.slug}`}
                      variant="primary"
                      size="sm"
                      className="flex-1 text-[12px]"
                    >
                      View Itinerary
                    </Button>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-[12px] font-semibold text-white transition-all hover:scale-[1.03] hover:bg-[#1ebe5b]"
                    >
                      <Icon name="whatsapp" className="h-3.5 w-3.5" />
                      Claim Offer
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
