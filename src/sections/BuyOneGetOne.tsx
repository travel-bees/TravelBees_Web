import { site } from "../data/site";
import { packages } from "../data/packages";
import { px, pxSrcSet } from "../lib/media";
import { Badge, Button, Reveal, SectionHeading } from "../components/ui";
import { Icon } from "../components/Icon";

const bogoSlugs = ["bali-bogo-2027", "phuket-bogo-2027"];

export function BuyOneGetOneSection() {
  const bogoPackages = packages.filter((p) => bogoSlugs.includes(p.slug));
  if (bogoPackages.length === 0) return null;

  return (
    <section
      id="buy-1-get-1"
      className="relative overflow-hidden border-y border-ink-900/10 bg-cream py-12"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="2027 Special · Land Packages Only"
            title="Buy 1 Get 1 Offer"
            subtitle="Book your 2027 land-only getaway now and bring a companion along under our Buy 1 Get 1 deal."
          />

          <Reveal delay={120}>
            <div className="flex flex-wrap gap-2.5 text-[12px] font-semibold">
              <span className="rounded-full border border-gold-500/40 bg-gold-500/15 px-3.5 py-1.5 text-ink-900">
                Booking Period: Until 31 Dec 2026
              </span>
              <span className="rounded-full border border-ink-900/15 bg-white px-3.5 py-1.5 text-ink-900">
                Travel Period: Until 28 Feb 2027
              </span>
              <span className="rounded-full border border-ink-900/15 bg-white px-3.5 py-1.5 text-ink-700">
                Land Packages Only · Flights &amp; Visa Excluded
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bogoPackages.map((pkg, index) => {
            const whatsappMsg = `Hi Travelbees! I'm interested in the 2027 Buy 1 Get 1 Land Package for ${pkg.name} (${pkg.duration}). Please share pricing and availability.`;
            const whatsappHref = `${site.whatsappHref}?text=${encodeURIComponent(whatsappMsg)}`;

            return (
              <Reveal key={pkg.slug} delay={index * 70} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-ink-900/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-gold-500/50 hover:shadow-xl">
                  <div className="relative aspect-[16/11] overflow-hidden">
                    <img
                      src={px(pkg.imageId, 900, 620)}
                      srcSet={pxSrcSet(pkg.imageId, 620)}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      alt={pkg.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/85 via-ink-950/15 to-transparent" />

                    <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                      <Badge tone="gold">Buy 1 Get 1</Badge>
                      <Badge tone="light">Land Only</Badge>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                      <div>
                        <h3 className="text-[1.3rem] font-bold leading-tight tracking-tight text-cream">
                          {pkg.name}
                        </h3>
                        <p className="text-[12.5px] text-cream/70">{pkg.destination}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-ink-950/75 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-300 backdrop-blur-sm">
                        {pkg.duration}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[14px] leading-relaxed text-ink-700">
                      {pkg.description}
                    </p>

                    <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-ink-900/10 pt-4 text-[12.5px]">
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-500">
                          Book By
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink-900">31 Dec 2026</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-500">
                          Travel By
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink-900">28 Feb 2027</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-500">
                          Offer Price
                        </dt>
                        <dd className="mt-0.5 flex items-baseline gap-2 flex-wrap">
                          <span className="text-[15px] font-bold text-ink-900">
                            {pkg.priceLabel}
                          </span>
                          {pkg.originalPriceLabel && (
                            <span className="text-[12.5px] font-medium text-ink-500 line-through decoration-rose-500/90 decoration-[1.5px]">
                              {pkg.originalPriceLabel}
                            </span>
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-semibold uppercase tracking-[0.15em] text-ink-500">
                          Inclusions
                        </dt>
                        <dd className="mt-0.5 font-semibold text-ink-900">
                          Land Only
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                      <Button
                        href={`/packages/${pkg.slug}`}
                        variant="primary"
                        size="sm"
                      >
                        View Itinerary
                      </Button>
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-[12.5px] font-semibold text-white transition-all hover:scale-[1.03] hover:bg-[#1ebe5b]"
                      >
                        <Icon name="whatsapp" className="h-4 w-4" />
                        Claim Offer
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
