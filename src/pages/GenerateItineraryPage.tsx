import { useState, useId } from "react";
import { packages, getPackage } from "../data/packages";
import { PrintableItinerary } from "../components/PrintableItinerary";
import { Icon } from "../components/Icon";
import { useSeo } from "../lib/seo";

function getOrdinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function formatDateDisplay(isoDateStr: string): string {
  if (!isoDateStr) return "";
  try {
    const parts = isoDateStr.split("-");
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const monthIdx = parseInt(parts[1], 10) - 1;
      const dayNum = parseInt(parts[2], 10);
      const d = new Date(year, monthIdx, dayNum);
      if (!isNaN(d.getTime())) {
        const dayOrdinal = getOrdinal(dayNum);
        const monthShort = d.toLocaleDateString("en-GB", { month: "short" });
        return `${dayOrdinal} ${monthShort} ${year}`;
      }
    }
  } catch {
    // fallback
  }
  return isoDateStr;
}

export function GenerateItineraryPage() {
  useSeo({
    title: "Itinerary Generator & Quotation Builder | Travel Bees Holidays",
    description: "Internal quotation and itinerary builder tool for Travel Bees Holidays team.",
  });

  const packageSelectId = useId();
  const clientNameId = useId();
  const priceInputId = useId();
  const checkInDateId = useId();
  const checkOutDateId = useId();
  const paxInputId = useId();

  // State
  const [selectedSlug, setSelectedSlug] = useState<string>(packages[0]?.slug || "dubai-explorer");
  const pkg = getPackage(selectedSlug) || packages[0];

  const [price, setPrice] = useState<string>(String(pkg?.price || ""));
  const [checkInDate, setCheckInDate] = useState<string>("");
  const [checkOutDate, setCheckOutDate] = useState<string>("");
  const [pax, setPax] = useState<string>("2 Pax (Twin Sharing)");
  const [clientName, setClientName] = useState<string>("");
  const [previewTab, setPreviewTab] = useState<"document" | "summary">("document");

  // When package changes, update defaults
  const handlePackageChange = (newSlug: string) => {
    setSelectedSlug(newSlug);
    const selectedPkg = getPackage(newSlug);
    if (selectedPkg) {
      setPrice(String(selectedPkg.price || ""));
      // If check-in date is already set, recalculate check-out date
      if (checkInDate) {
        try {
          const parts = checkInDate.split("-");
          const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
          d.setDate(d.getDate() + (selectedPkg.nights || 4));
          const y = d.getFullYear();
          const m = String(d.getMonth() + 1).padStart(2, "0");
          const day = String(d.getDate()).padStart(2, "0");
          setCheckOutDate(`${y}-${m}-${day}`);
        } catch {
          // ignore
        }
      }
      if (selectedPkg.styles?.some((s) => s.toLowerCase().includes("group"))) {
        setPax("Group Departure");
      }
    }
  };

  const handleCheckInChange = (isoStr: string) => {
    setCheckInDate(isoStr);
    if (isoStr) {
      try {
        const parts = isoStr.split("-");
        const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
        d.setDate(d.getDate() + (pkg.nights || 4));
        const y = d.getFullYear();
        const m = String(d.getMonth() + 1).padStart(2, "0");
        const day = String(d.getDate()).padStart(2, "0");
        setCheckOutDate(`${y}-${m}-${day}`);
      } catch {
        // ignore
      }
    }
  };

  const handleReset = () => {
    if (!pkg) return;
    setPrice(String(pkg.price));
    setCheckInDate("");
    setCheckOutDate("");
    setPax(pkg.styles?.some((s) => s.toLowerCase().includes("group")) ? "Group Departure" : "2 Pax (Twin Sharing)");
    setClientName("");
  };

  const handlePrint = () => {
    const originalTitle = document.title;
    const clientPrefix = clientName.trim() ? `${clientName.trim()} - ` : "";
    document.title = `${clientPrefix}${pkg.name} Itinerary | Travel Bees Holidays`;
    setTimeout(() => {
      window.print();
      setTimeout(() => {
        document.title = originalTitle;
      }, 1500);
    }, 150);
  };

  // Formatted labels for the quotation
  const formattedCheckIn = checkInDate ? formatDateDisplay(checkInDate) : undefined;
  const formattedCheckOut = checkOutDate ? formatDateDisplay(checkOutDate) : undefined;
  const numericPrice = Number(String(price).replace(/[^0-9]/g, "")) || pkg.price;
  const formattedPriceLabel =
    numericPrice > 0 ? `₹${numericPrice.toLocaleString("en-IN")}` : pkg.priceLabel;

  return (
    <div className="min-h-screen bg-[#070e1b] text-cream">
      {/* -------------------------------------------------------------
          GENERATOR CONTROL PANEL (Screen only - completely hidden on print)
          ------------------------------------------------------------- */}
      <div className="print:hidden">
        {/* Top Header */}
        <header className="border-b border-gold-500/20 bg-ink-950/90 backdrop-blur-md pt-24 pb-6 px-4 sm:px-8">
          <div className="mx-auto max-w-6xl flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2.5 mb-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold-500/20 text-gold-300 border border-gold-500/30">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Internal Tool
                </span>
                <span className="text-[11px] text-cream/40 tracking-wider uppercase font-semibold">
                  Private URL • Not linked in public navigation
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center gap-2">
                Itinerary & Quotation Generator
              </h1>
              <p className="text-sm text-cream/60 mt-1 max-w-2xl">
                Select an existing package, modify price, check-in, check-out dates and no. of pax. The rest of the details, itinerary photos, hotel categories, inclusions and policies are preserved automatically.
              </p>
            </div>

            {/* Quick Print CTA in Header */}
            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-ink-950 font-bold text-sm shadow-xl shadow-gold-500/20 hover:scale-[1.02] transition-all cursor-pointer"
              >
                <Icon name="file-text" className="w-4 h-4" />
                Print / Save PDF Quotation
              </button>
            </div>
          </div>
        </header>

        {/* Configuration Form */}
        <main className="mx-auto max-w-6xl px-4 sm:px-8 py-8 space-y-8">
          <div className="rounded-3xl border border-gold-500/20 bg-white/[0.03] p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Icon name="compass" className="w-5 h-5 text-gold-400" />
                1. Select Base Package & Customize Quotation Details
              </h2>
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-cream/50 hover:text-gold-300 transition-colors cursor-pointer"
              >
                Reset to Package Defaults
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Package Selection */}
              <div className="lg:col-span-2 space-y-2">
                <label htmlFor={packageSelectId} className="block text-xs font-bold uppercase tracking-wider text-gold-400">
                  Select Package
                </label>
                <div className="relative">
                  <select
                    id={packageSelectId}
                    value={selectedSlug}
                    onChange={(e) => handlePackageChange(e.target.value)}
                    className="w-full appearance-none rounded-xl border border-white/15 bg-ink-900/90 px-4 py-3 text-sm font-semibold text-white focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 cursor-pointer pr-10"
                  >
                    {packages.map((p) => (
                      <option key={p.slug} value={p.slug} className="bg-ink-950 text-white">
                        {p.destination} — {p.name} ({p.duration}) · Starts {p.priceLabel}
                      </option>
                    ))}
                  </select>
                  <Icon
                    name="chevron-down"
                    className="w-4 h-4 text-cream/50 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  />
                </div>
                <p className="text-[11px] text-cream/50">
                  {pkg.destination} • {pkg.duration} ({pkg.nights} Nights) • Category: {pkg.category}
                </p>
              </div>

              {/* Client / Guest Name (Optional) */}
              <div className="space-y-2">
                <label htmlFor={clientNameId} className="block text-xs font-bold uppercase tracking-wider text-cream/70">
                  Client / Guest Name <span className="text-cream/40 font-normal text-[10px]">(Optional)</span>
                </label>
                <input
                  id={clientNameId}
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g. Mr. Rajesh Sharma"
                  className="w-full rounded-xl border border-white/15 bg-ink-900/90 px-4 py-3 text-sm text-white placeholder-cream/30 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
                />
                <p className="text-[11px] text-cream/50">Displayed on the quotation header</p>
              </div>

              {/* Price Per Person */}
              <div className="space-y-2">
                <label htmlFor={priceInputId} className="block text-xs font-bold uppercase tracking-wider text-gold-400">
                  Package Price Per Person (₹)
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-bold text-gold-400 text-sm">
                    ₹
                  </span>
                  <input
                    id={priceInputId}
                    type="number"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="e.g. 110000"
                    className="w-full rounded-xl border border-white/15 bg-ink-900/90 pl-8 pr-4 py-3 text-sm font-bold text-white placeholder-cream/30 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
                  />
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-gold-300 font-semibold">Preview: {formattedPriceLabel}</span>
                  <span className="text-cream/40">+ 5% GST Per Person</span>
                </div>
              </div>

              {/* Date of Check-in */}
              <div className="space-y-2">
                <label htmlFor={checkInDateId} className="block text-xs font-bold uppercase tracking-wider text-gold-400">
                  Date of Check-in
                </label>
                <input
                  id={checkInDateId}
                  type="date"
                  value={checkInDate}
                  onChange={(e) => handleCheckInChange(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-ink-900/90 px-4 py-3 text-sm text-white focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 cursor-pointer"
                />
                <p className="text-[11px] text-gold-300/80 font-medium">
                  {formattedCheckIn ? `Formatted: ${formattedCheckIn}` : "Pick travel start date"}
                </p>
              </div>

              {/* Date of Check-out */}
              <div className="space-y-2">
                <label htmlFor={checkOutDateId} className="block text-xs font-bold uppercase tracking-wider text-gold-400">
                  Date of Check-out
                </label>
                <input
                  id={checkOutDateId}
                  type="date"
                  value={checkOutDate}
                  onChange={(e) => setCheckOutDate(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-ink-900/90 px-4 py-3 text-sm text-white focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400 cursor-pointer"
                />
                <p className="text-[11px] text-gold-300/80 font-medium">
                  {formattedCheckOut ? `Formatted: ${formattedCheckOut}` : "Auto-computed or pick date"}
                </p>
              </div>

              {/* No of Pax */}
              <div className="lg:col-span-3 space-y-2">
                <label htmlFor={paxInputId} className="block text-xs font-bold uppercase tracking-wider text-gold-400">
                  No of Pax (Passenger Count)
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id={paxInputId}
                    type="text"
                    value={pax}
                    onChange={(e) => setPax(e.target.value)}
                    placeholder="e.g. 2 Pax (Twin Sharing)"
                    className="flex-1 rounded-xl border border-white/15 bg-ink-900/90 px-4 py-3 text-sm text-white placeholder-cream/30 focus:border-gold-400 focus:outline-none focus:ring-1 focus:ring-gold-400"
                  />
                  {/* Quick preset buttons */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {[
                      "2 Pax (Twin Sharing)",
                      "4 Pax (Family)",
                      "2 Adults",
                      "Group Departure",
                      "Single Occupancy",
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setPax(preset)}
                        className={`text-xs px-3 py-2 rounded-lg font-semibold transition-all cursor-pointer ${
                          pax === preset
                            ? "bg-gold-500 text-ink-950 shadow-md"
                            : "bg-white/5 text-cream/70 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom summary bar */}
            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-6 text-xs text-cream/70 flex-wrap">
                <div>
                  <span className="text-cream/40">Destination:</span>{" "}
                  <strong className="text-white">{pkg.destination}</strong>
                </div>
                <div>
                  <span className="text-cream/40">Duration:</span>{" "}
                  <strong className="text-white">{pkg.duration}</strong>
                </div>
                <div>
                  <span className="text-cream/40">Price:</span>{" "}
                  <strong className="text-gold-400">{formattedPriceLabel}</strong>
                </div>
                <div>
                  <span className="text-cream/40">Check-In:</span>{" "}
                  <strong className="text-white">{formattedCheckIn || "Not set"}</strong>
                </div>
                <div>
                  <span className="text-cream/40">Pax:</span>{" "}
                  <strong className="text-white">{pax}</strong>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gold-500 text-ink-950 font-bold text-sm hover:bg-gold-400 transition-all shadow-lg shadow-gold-500/20 cursor-pointer"
              >
                <Icon name="printer" className="w-4 h-4" />
                Generate & Print Itinerary
              </button>
            </div>
          </div>

          {/* Document Preview Header Bar */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Icon name="file-text" className="w-5 h-5 text-gold-400" />
                2. Live Quotation Preview
              </h2>
              <span className="text-xs text-cream/50 hidden sm:inline">
                (This preview shows the exact document that will be printed or saved as PDF)
              </span>
            </div>

            <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
              <button
                type="button"
                onClick={() => setPreviewTab("document")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  previewTab === "document"
                    ? "bg-gold-500 text-ink-950"
                    : "text-cream/60 hover:text-white"
                }`}
              >
                Document View
              </button>
              <button
                type="button"
                onClick={() => setPreviewTab("summary")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  previewTab === "summary"
                    ? "bg-gold-500 text-ink-950"
                    : "text-cream/60 hover:text-white"
                }`}
              >
                Overview Details
              </button>
            </div>
          </div>

          {/* Quick Summary Tab if selected */}
          {previewTab === "summary" && (
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 space-y-4">
              <h3 className="font-bold text-base text-gold-400">{pkg.name}</h3>
              <p className="text-sm text-cream/80 leading-relaxed">{pkg.overview}</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-gold-400 mb-2">
                    Package Inclusions
                  </h4>
                  <ul className="list-disc pl-4 text-xs space-y-1 text-cream/80">
                    {pkg.inclusions.map((inc, i) => (
                      <li key={i}>{inc}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-rose-400 mb-2">
                    Package Exclusions
                  </h4>
                  <ul className="list-disc pl-4 text-xs space-y-1 text-cream/80">
                    {pkg.exclusions.map((exc, i) => (
                      <li key={i}>{exc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Realistic A4 Paper Preview Container on Screen */}
          {previewTab === "document" && (
            <div className="rounded-3xl border border-white/15 bg-slate-900/50 p-4 sm:p-8 backdrop-blur-sm overflow-x-auto shadow-2xl">
              <div className="mx-auto max-w-[210mm] bg-white text-slate-950 shadow-2xl rounded-sm p-4 sm:p-8 border border-slate-300">
                <PrintableItinerary
                  pkg={pkg}
                  customPrice={numericPrice}
                  customPriceLabel={formattedPriceLabel}
                  customCheckIn={formattedCheckIn}
                  customCheckOut={formattedCheckOut}
                  customPax={pax}
                  clientName={clientName}
                  previewMode={true}
                />
              </div>
            </div>
          )}

          {/* Bottom Floating Print Button for long scroll */}
          <div className="sticky bottom-6 z-30 flex justify-center">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-amber-500 text-ink-950 font-black text-base shadow-2xl shadow-gold-500/40 hover:scale-105 active:scale-95 transition-all cursor-pointer border border-white/20"
            >
              <Icon name="printer" className="w-5 h-5" />
              Print / Save PDF Quotation
            </button>
          </div>
        </main>
      </div>

      {/* -------------------------------------------------------------
          PRINT ENGINE (Active only during window.print())
          ------------------------------------------------------------- */}
      <div className="hidden print:block bg-white text-black p-0 m-0">
        <PrintableItinerary
          pkg={pkg}
          customPrice={numericPrice}
          customPriceLabel={formattedPriceLabel}
          customCheckIn={formattedCheckIn}
          customCheckOut={formattedCheckOut}
          customPax={pax}
          clientName={clientName}
          previewMode={true}
        />
      </div>
    </div>
  );
}
