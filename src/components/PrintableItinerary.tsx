import logo from "../assets/logo.png";
import { departures } from "../data/departures";
import { site } from "../data/site";
import type { ItineraryDay, TravelPackage } from "../data/types";
import { px } from "../lib/media";
import { cn } from "../utils/cn";

export interface PrintableItineraryProps {
  pkg: TravelPackage;
  customCheckIn?: string;
  customCheckOut?: string;
  customPax?: string;
  customPrice?: string | number;
  customPriceLabel?: string;
  clientName?: string;
  previewMode?: boolean;
}

function getOrdinal(n: number) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function formatDate(date: Date) {
  const day = getOrdinal(date.getDate());
  const month = date.toLocaleDateString("en-GB", { month: "short" });
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
}

function getTripDates(pkg: TravelPackage) {
  const dep = departures.find((d) => d.packageSlug === pkg.slug);
  if (dep?.departureDate) {
    try {
      const cleaned = dep.departureDate.replace(/(st|nd|rd|th)/gi, "").trim();
      const d = new Date(cleaned);
      if (!isNaN(d.getTime())) {
        const out = new Date(d);
        out.setDate(out.getDate() + (pkg.nights || 4));
        return {
          checkIn: formatDate(d),
          checkOut: formatDate(out),
        };
      }
    } catch {
      // fallback
    }
    const checkIn = dep.departureDate.replace(/January/i, "Jan");
    return { checkIn, checkOut: `${pkg.duration} after check-in` };
  }
  return {
    checkIn: "Upcoming Fixed Departures / Flexible on Request",
    checkOut: `${pkg.duration} as per confirmation`,
  };
}

function extractBullets(day: ItineraryDay): string[] {
  if (day.bullets && day.bullets.length > 0) {
    return day.bullets;
  }
  if (day.description.includes("●") || day.description.includes("•")) {
    return day.description
      .split(/[●•]/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }
  const sentences = day.description
    .split(/(?<=[.?!])\s+(?=[A-Z0-9])/)
    .map((s) => s.trim().replace(/\.$/, ""))
    .filter((s) => s.length > 4);
  return sentences.length > 0 ? sentences : [day.description];
}

export function PrintableItinerary({
  pkg,
  customCheckIn,
  customCheckOut,
  customPax,
  customPrice,
  customPriceLabel,
  clientName,
  previewMode = false,
}: PrintableItineraryProps) {
  const isGroupTour =
    pkg.styles?.some((s) => s.toLowerCase().includes("group")) ||
    pkg.tripType?.toLowerCase().includes("group");

  const dates = getTripDates(pkg);

  const effectiveCheckIn = customCheckIn || dates.checkIn;
  const effectiveCheckOut = customCheckOut || dates.checkOut;
  const effectivePax = customPax || (isGroupTour ? "GROUP DEPARTURE" : "MIN 2 PAX (TWIN SHARING)");
  const effectivePriceLabel =
    customPriceLabel ||
    (customPrice != null && customPrice !== ""
      ? typeof customPrice === "number"
        ? `₹${customPrice.toLocaleString("en-IN")}`
        : String(customPrice).startsWith("₹")
        ? String(customPrice)
        : `₹${customPrice}`
      : pkg.priceLabel);

  const numericPrice =
    typeof customPrice === "number"
      ? customPrice
      : customPrice != null && customPrice !== ""
      ? Number(String(customPrice).replace(/[^0-9]/g, "")) || pkg.price
      : pkg.price;

  const destinationSummary =
    pkg.hotels && pkg.hotels.length > 0
      ? pkg.hotels
          .map((h) => {
            const nightsCount = h.nights.replace(/[^0-9]/g, "") || "1";
            return `${h.city.toUpperCase()} (${nightsCount}N)`;
          })
          .join(" - ")
      : pkg.destination.toUpperCase();

  const destinationTitle =
    pkg.hotels && pkg.hotels.length > 1
      ? pkg.hotels.map((h) => h.city.toUpperCase()).join(" - ")
      : pkg.name.toUpperCase();

  const gallery = [pkg.imageId, ...(pkg.galleryIds || [])];
  const advanceAmount = pkg.advancePayment
    ? `${pkg.advancePayment.toLocaleString("en-IN")}/-`
    : numericPrice >= 60000
    ? "30,000/-"
    : "25,000/-";

  const days = pkg.itinerary;

  // Build pages for days after Day 2 (and inclusions)
  const remainingDayPages: { daySlice: ItineraryDay[]; startIdx: number; showInclusions: boolean }[] = [];
  const remaining = days.slice(2);
  if (remaining.length <= 3) {
    // Up to 5 days total: remaining (Days 3-5) + Inclusions
    remainingDayPages.push({ daySlice: remaining, startIdx: 2, showInclusions: true });
  } else if (remaining.length <= 4) {
    // 6 days total: Page 2 (Days 3-4), Page 3 (Days 5-6 + Inclusions)
    remainingDayPages.push({ daySlice: remaining.slice(0, 2), startIdx: 2, showInclusions: false });
    remainingDayPages.push({ daySlice: remaining.slice(2), startIdx: 4, showInclusions: true });
  } else {
    // 7+ remaining days (e.g. 9-day tour: Page 2 has Days 3-6 together, Page 3 has Days 7-9 together + Inclusions)
    remainingDayPages.push({ daySlice: remaining.slice(0, 4), startIdx: 2, showInclusions: false });
    remainingDayPages.push({ daySlice: remaining.slice(4), startIdx: 6, showInclusions: true });
  }

  // Render an itinerary day row
  const renderDayBlock = (day: ItineraryDay, dayIndex: number) => {
    const dayPhoto = day.image ?? gallery[dayIndex % gallery.length];
    const cleanTitle = day.title.replace(/[\u{1F300}-\u{1F9FF}]/gu, "").trim();
    const bullets = extractBullets(day);

    return (
      <div key={day.day} className="mb-2.5 break-inside-avoid">
        <div className="border-b border-[#c25e00] pb-0.5 mb-1">
          <h3 className="text-xs font-bold text-[#c25e00] uppercase tracking-wide">
            {day.day}: {cleanTitle}
          </h3>
        </div>
        <div className="flex items-start justify-between gap-3">
          <ul className="flex-1 list-disc pl-5 text-[10px] text-slate-950 space-y-0.5 leading-snug">
            {bullets.map((b, bIdx) => (
              <li key={bIdx}>{b}</li>
            ))}
          </ul>
          <div className="w-[170px] shrink-0 self-start">
            <div className="border border-slate-600 p-0.5 bg-white rounded-sm shadow-sm">
              <img
                src={px(dayPhoto, 500, 360)}
                alt={day.title}
                className="w-full h-24 object-cover rounded-sm"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Top logo on each page
  const PageLogo = ({ size = "h-14" }: { size?: string }) => (
    <div className="flex items-center gap-3 mb-2.5">
      <img src={logo} alt="Travel Bees Holidays" className={`${size} w-auto object-contain`} />
      <div>
        <div className="text-lg font-black tracking-tight text-slate-950 flex items-center gap-1.5 leading-none">
          <span>Travel</span>
          <span className="text-[#ec9f2d]">Bees</span>
          <span className="text-slate-900 font-bold">Holidays</span>
        </div>
        <div className="text-[9.5px] font-semibold tracking-wider text-slate-600 mt-1 uppercase">
          Flights · Hotels · Experiences
        </div>
      </div>
    </div>
  );

  // Footer on bottom of every page
  const PageFooter = () => (
    <div className="text-center pt-2 mt-auto text-[10px] text-slate-800 leading-tight">
      <div className="font-bold text-[10.5px] text-slate-950 uppercase tracking-wide">
        TRAVEL BEES HOLIDAYS, 1181/m, 12th Main Rd, Srinagar, Banashankari 1st Stage, Bengaluru, Karnataka 560050
      </div>
      <div className="mt-0.5">
        Ph: {site.phone} | Email: {site.email}
      </div>
      <div className="text-blue-700 font-medium mt-0.5">
        www.travelbeesholidays.com
      </div>
    </div>
  );

  return (
    <div
      className={cn(
        previewMode ? "block" : "hidden print:block",
        "font-sans text-slate-950 bg-white printable-quotation text-[10pt] leading-normal",
      )}
    >
      {/* ==============================================================
          PAGE 1: Logo + Title + Basic Details + Hotels Table + Days 1-2
          ============================================================== */}
      <div className="print-page">
        <div className="print-page-border">
          <div className="flex-1">
            <PageLogo size="h-14" />

            {/* Destination & Duration Title */}
            <div className="text-center mb-2.5">
              <h1 className="text-2xl font-black text-[#c25e00] tracking-wide uppercase">
                {destinationTitle}
              </h1>
              <h2 className="text-sm font-bold text-[#c25e00] uppercase mt-0.5">
                {pkg.duration}
              </h2>
            </div>

            {/* BASIC DETAILS Banner */}
            <div className="bg-[#0066cc] text-white font-bold text-xs py-1 px-4 text-center uppercase tracking-wider mb-2">
              BASIC DETAILS:
            </div>

            {/* Basic Details List */}
            <div className="text-xs space-y-0.5 mb-2.5 text-slate-950">
              {clientName && (
                <div>
                  <span className="font-bold">Quotation For:</span> {clientName}
                </div>
              )}
              <div>
                <span className="font-bold">Destination:</span> {destinationSummary}
              </div>
              <div>
                <span className="font-bold">Date of Check-in:</span> {effectiveCheckIn}
              </div>
              <div>
                <span className="font-bold">Date of Check-out:</span> {effectiveCheckOut}
              </div>
              <div>
                <span className="font-bold">No of Pax:</span> {effectivePax}
              </div>
            </div>

            {/* Hotels & Cost Table */}
            <div className="mb-2">
              <table className="w-full border-collapse border border-black text-xs">
                <thead>
                  <tr className="border-b border-black bg-slate-100 font-bold">
                    <th className="border-r border-black py-1 px-3 text-left w-1/4">PLACE</th>
                    <th className="border-r border-black py-1 px-3 text-left">HOTEL CATEGORY</th>
                    <th className="py-1 px-3 text-center w-28">No Of Nights</th>
                  </tr>
                </thead>
                <tbody>
                  {pkg.hotels.map((h) => (
                    <tr key={h.city} className="border-b border-black">
                      <td className="border-r border-black py-1 px-3 font-semibold uppercase">
                        {h.city}
                      </td>
                      <td className="border-r border-black py-1 px-3 uppercase">{h.stay}</td>
                      <td className="py-1 px-3 text-center font-semibold">{h.nights}</td>
                    </tr>
                  ))}
                  <tr className="border-b border-black font-bold text-red-600">
                    <td className="border-r border-black py-1 px-3">Package Cost Per Person</td>
                    <td className="border-r border-black py-1 px-3 text-sm">
                      {effectivePriceLabel === "Price on Request"
                        ? "Price on Request"
                        : `${effectivePriceLabel}/-${pkg.hideGst ? "" : " + 5% GST"} Per Person`}
                    </td>
                    <td className="py-1 px-3 text-center">-</td>
                  </tr>
                </tbody>
              </table>

              {/* Advance Payment Highlight */}
              <div className="text-center font-bold text-red-600 text-xs py-1">
                Advance payment {advanceAmount} Non Refundable
              </div>

              {/* Standard Check-in / Check-out */}
              <div className="text-xs space-y-0.5 pt-0.5 mb-3">
                <div className="font-bold uppercase tracking-wide text-slate-950">
                  STANDARD CHECK- IN / CHECK- OUT
                </div>
                <ul className="list-disc pl-5 text-slate-900">
                  <li>Check-in time is 14.00 hrs</li>
                  <li>Check-out time is 12.00 hrs</li>
                </ul>
              </div>
            </div>

            {/* Page 1 Itinerary Days: Days 1 & 2 */}
            {days.slice(0, 2).map((day, idx) => renderDayBlock(day, idx))}
          </div>

          <PageFooter />
        </div>
      </div>

      {/* ==============================================================
          REMAINING DAYS & INCLUSIONS PAGES
          ============================================================== */}
      {remainingDayPages.map((page, pIdx) => (
        <div key={pIdx} className="print-page">
          <div className="print-page-border">
            <div className="flex-1">
              <PageLogo size="h-11" />

              {page.daySlice.map((day, idx) =>
                renderDayBlock(day, page.startIdx + idx),
              )}

              {page.showInclusions && (
                <div className="pt-1.5 mb-2">
                  <div className="border-b border-[#c25e00] pb-0.5 mb-1.5">
                    <h3 className="text-xs font-bold text-[#c25e00] uppercase tracking-wide">
                      TOUR PRICE INCLUDES:
                    </h3>
                  </div>
                  <ul className="list-disc pl-5 text-[9.5px] text-slate-950 space-y-0.5 leading-snug">
                    {pkg.inclusions.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <PageFooter />
          </div>
        </div>
      ))}

      {/* ==============================================================
          EXCLUSIONS & TERMS AND CONDITIONS PAGE
          ============================================================== */}
      <div className="print-page">
        <div className="print-page-border">
          <div className="flex-1">
            <PageLogo size="h-11" />

            {/* Tour Price Excludes */}
            <div className="mb-3.5">
              <div className="border-b border-[#c25e00] pb-0.5 mb-1.5">
                <h3 className="text-xs font-bold text-[#c25e00] uppercase tracking-wide">
                  TOUR PRICE EXCLUDES:
                </h3>
              </div>
              <ul className="list-disc pl-5 text-[10px] text-slate-950 space-y-0.5 leading-snug">
                {pkg.exclusions.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Terms and Conditions */}
            <div>
              <div className="border-b border-[#c25e00] pb-0.5 mb-1.5">
                <h3 className="text-xs font-bold text-[#c25e00] uppercase tracking-wide">
                  TERMS AND CONDITIONS:
                </h3>
              </div>
              <ul className="list-disc pl-5 text-[9.5px] text-slate-950 space-y-1 leading-snug">
                <li>
                  Travelbees will not be liable for any decision by the consulate or Immigration and
                  Customs Enforcement.
                </li>
                <li>
                  Maximum 3 adults allowed per room. As a Third person in a Triple room, most of the
                  hotels use roll-away beds and room size may be the same as the Double room.
                </li>
                <li>
                  Additional supplements on account of fuel hikes as and when received would be
                  applicable with immediate effect.
                </li>
                <li>
                  Once an air ticket or hotel voucher is issued, date change / cancellation penalty
                  will be applicable as per supplier policies.
                </li>
                <li>
                  The rights to vary, amend, alter or withdraw any itinerary, departure or excursion
                  rests entirely with the company due to unforeseen operational, traffic, or weather
                  circumstances.
                </li>
                <li>
                  Indian dinners and local meals are pre-set fixed menus and à-la-carte is not
                  possible.
                </li>
                <li>
                  Any damage caused to hotel rooms or vehicles during your stay shall be borne by
                  the concerned passengers.
                </li>
                <li>
                  The company shall not accept any liability or responsibility for damages, loss of
                  baggage, injury, accident, death, breakdown or irregularity due to weather,
                  strikes, flight delays or force majeure events.
                </li>
                <li>
                  The tour manager and the driver will do their best to get you as close to monuments
                  as possible, subject to local city coach restrictions.
                </li>
                <li>
                  On days when certain attractions, sights, or museums are closed, the Tour Manager
                  reserves the right to amend the itinerary or substitute visits.
                </li>
                <li>
                  There are no refunds for any unutilized services, i.e., meals, sightseeing,
                  transfers, etc. not utilized on your tour.
                </li>
                <li>
                  Standard check-in time at hotels is 14.00 hrs and check-out time is 12.00 hrs. Early
                  check-in or late check-out is subject to availability and hotel charges.
                </li>
                <li>Children aged 12 years or above are fully charged by the hotel.</li>
                <li>
                  Refunds shall be processed within 15–20 Working Days from the date of formal
                  cancellation request receipt.
                </li>
              </ul>
            </div>
          </div>

          <PageFooter />
        </div>
      </div>

      {/* ==============================================================
          FINAL PAGE: Payment Terms + Cancellation Policy
          ============================================================== */}
      <div className="print-page">
        <div className="print-page-border">
          <div className="flex-1">
            <PageLogo size="h-11" />

            {/* Payment Terms */}
            <div className="mb-3.5">
              <div className="border-b border-[#c25e00] pb-0.5 mb-1.5">
                <h3 className="text-xs font-bold text-[#c25e00] uppercase tracking-wide">
                  PAYMENT TERMS
                </h3>
              </div>
              <p className="text-[10px] text-slate-950 mb-1 leading-relaxed">
                Travelbees shall confirm the booking against the payment policy listed below.
                Payments can be made through the following modes:
              </p>
              <ul className="list-disc pl-5 text-[9.5px] text-slate-950 space-y-0.5 mb-2">
                <li>Bank Transfer (NEFT / RTGS / IMPS)</li>
                <li>UPI / Net Banking / QR Code</li>
                <li>
                  Credit Card / Debit Card – There will be an additional 2.5% surcharge on total
                  billing amount
                </li>
                <li>
                  Cheque / Demand Draft – To be drawn in favour of "TRAVELBEES" payable at Bangalore
                </li>
                <li>CASH (within statutory regulatory limits)</li>
              </ul>
              <p className="text-[10px] text-slate-950 mb-1.5 font-medium">
                All payments towards the tour cost must be made by the client to the company in
                accordance with the procedure and time frame mentioned below:
              </p>

              <table className="w-full border-collapse border border-black text-xs mb-2.5">
                <thead>
                  <tr className="border-b border-black bg-slate-100 font-bold">
                    <th className="border-r border-black py-1 px-3 text-left w-1/2">
                      Advance Payment (To block the seats)
                    </th>
                    <th className="py-1 px-3 text-left">
                      Final Balance Payment 40 days prior to departure
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border-r border-black py-1 px-3 font-semibold">
                      * INR {advanceAmount} immediate at the time of confirmation
                    </td>
                    <td className="py-1 px-3 font-semibold">Final Balance Amount</td>
                  </tr>
                </tbody>
              </table>

              <div className="border-b border-[#c25e00] pb-0.5 mb-1.5">
                <h4 className="text-[11px] font-bold text-[#c25e00] uppercase tracking-wide">
                  BANK DETAILS
                </h4>
              </div>
              <table className="w-full border-collapse border border-black text-[10px]">
                <tbody>
                  <tr className="border-b border-black">
                    <td className="border-r border-black bg-slate-100 py-1 px-3 font-bold w-1/4">
                      Account Name
                    </td>
                    <td className="border-r border-black py-1 px-3 font-semibold w-1/4">
                      Travel Bees Holidays
                    </td>
                    <td className="border-r border-black bg-slate-100 py-1 px-3 font-bold w-1/4">
                      Account Number
                    </td>
                    <td className="py-1 px-3 font-semibold w-1/4">50200120795567</td>
                  </tr>
                  <tr>
                    <td className="border-r border-black bg-slate-100 py-1 px-3 font-bold">
                      IFSC Code
                    </td>
                    <td className="border-r border-black py-1 px-3 font-semibold">HDFC0001750</td>
                    <td className="border-r border-black bg-slate-100 py-1 px-3 font-bold">
                      Branch
                    </td>
                    <td className="py-1 px-3 font-semibold">Girinagar Branch</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Cancellation Policy */}
            <div>
              <div className="border-b border-[#c25e00] pb-0.5 mb-1.5">
                <h3 className="text-xs font-bold text-[#c25e00] uppercase tracking-wide">
                  CANCELLATION POLICY:
                </h3>
              </div>
              <p className="text-[10px] font-semibold text-slate-950 mb-0.5">
                Cancellation charges per person will be applicable as follows:
              </p>
              <ul className="list-disc pl-5 text-[9.5px] text-slate-950 space-y-0.5 mb-1.5">
                <li>
                  If cancellation is made 30 to 60 days prior to departure, 20% of Package Cost
                  shall be deducted.
                </li>
                <li>
                  If cancellation is made 16 to 30 days prior to departure, 50% of tour cost shall
                  be deducted.
                </li>
                <li>
                  If cancellation is made less than 15 days prior to departure or in case of no
                  show, 100% of tour cost shall be deducted.
                </li>
              </ul>
              <p className="text-[9.5px] text-slate-900 mb-1.5 leading-relaxed">
                All services such as Airline seats / Hotel accommodation / ground transportation etc.
                for group tours are pre-blocked well in advance. We are still liable to pay to all our
                suppliers / vendors the agreed charges including penalties, if these services are
                released / cancelled within the below mentioned time frame. If circumstances make you
                cancel the Tour, the cancellation must be intimated to us in writing via email to {site.email}.
              </p>

              <table className="w-full border-collapse border border-black text-xs">
                <thead>
                  <tr className="border-b border-black bg-slate-100 font-bold text-center">
                    <th className="border-r border-black py-1 px-3 text-left w-3/5">
                      NUMBER OF DAYS PRIOR TO DEPARTURE
                      <span className="block font-normal text-[8.5px] text-slate-600">
                        (written cancellation application received by the company)
                      </span>
                    </th>
                    <th className="py-1 px-3 text-center">
                      AMOUNT YOU MUST PAY
                      <span className="block font-normal text-[8.5px] text-slate-600">
                        (Cancellation charges % on total tour price)
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-black text-center">
                    <td className="border-r border-black py-0.5 px-3 text-left font-medium">
                      30 - 60 days
                    </td>
                    <td className="py-0.5 px-3 font-bold">20 %</td>
                  </tr>
                  <tr className="border-b border-black text-center">
                    <td className="border-r border-black py-0.5 px-3 text-left font-medium">
                      16 - 30 days
                    </td>
                    <td className="py-0.5 px-3 font-bold">50 %</td>
                  </tr>
                  <tr className="border-b border-black text-center">
                    <td className="border-r border-black py-0.5 px-3 text-left font-medium">
                      &lt; 15 days
                    </td>
                    <td className="py-0.5 px-3 font-bold">100 %</td>
                  </tr>
                  <tr className="bg-slate-50 text-[8.5px] font-semibold text-slate-700">
                    <td colSpan={2} className="py-0.5 px-3 text-center">
                      *Above cancellation charges will apply on the Tour Price excluding the discount
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <PageFooter />
        </div>
      </div>
    </div>
  );
}
