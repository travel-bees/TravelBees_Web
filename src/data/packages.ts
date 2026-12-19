import type { TravelPackage } from "./types";

import mmMain from "../images/Magical Malaysia/main.jpg";
import mm1 from "../images/Magical Malaysia/1.jpg";
import mm2 from "../images/Magical Malaysia/2.jpg";
import mm3 from "../images/Magical Malaysia/3.jpg";
import mm4 from "../images/Magical Malaysia/4.jpg";

import teMain from "../images/Thailand Escape/main.jpg";
import te1 from "../images/Thailand Escape/1.jpg";
import te2 from "../images/Thailand Escape/2.jpg";
import te3 from "../images/Thailand Escape/3.jpg";
import te4 from "../images/Thailand Escape/4.jpg";

import ttMain from "../images/Tropical Thailand/main.jpg";
import tt1 from "../images/Tropical Thailand/1.jpg";
import tt2 from "../images/Tropical Thailand/2.jpg";
import tt3 from "../images/Tropical Thailand/3.jpg";
import tt4 from "../images/Tropical Thailand/4.jpg";
import thailandImg from "../images/International/Thailand.jfif";
import tpWalkingStreet from "../images/Thailand Party/walking-street.jpg";
import tpTigerTopia from "../images/Thailand Party/tiger-topia.jpg";

import pjJagannath from "../images/Puri Jagannath/jagannath-temple.jpg";
import pjBhubaneswar from "../images/Puri Jagannath/bhubaneswar-lingaraj.jpg";
import pjKonark from "../images/Puri Jagannath/konark-sun-temple.jpg";
import pjChilika from "../images/Puri Jagannath/chilika-lake.jpg";

import bcKuta from "../images/Bali Couple/kuta-resort.jpg";
import bcNusaPenida from "../images/Bali Couple/nusa-penida.jpg";

import pbResort from "../images/Phuket BOGO/phuket-resort.jpg";
import pbJamesBond from "../images/Phuket BOGO/james-bond-island.jpg";

import hnHotel from "../images/Hanoi BOGO/hanoi-hotel.jpg";
import hnHalong from "../images/Hanoi BOGO/halong-bay.jpg";
import hnTamCoc from "../images/Hanoi BOGO/tam-coc.jpg";

import bkSkyline from "../images/Baku BOGO/baku-skyline.jpg";
import bkGobustan from "../images/Baku BOGO/gobustan-mud-volcanoes.jpg";
import bkShahdag from "../images/Baku BOGO/shahdag-mountains.jpg";
import bkAteshgah from "../images/Baku BOGO/yanardag-ateshgah.jpg";

import tbMain from "../images/Tropical Bali/main.jpg";
import tb1 from "../images/Tropical Bali/1.jfif";
import tb2 from "../images/Tropical Bali/2.jfif";
import tb3 from "../images/Tropical Bali/3.jfif";
import tb4 from "../images/Tropical Bali/4.jfif";

import baliImg from "../images/International/Bali.jpg";
import dubaiImg from "../images/International/Dubai.jpg";

import vnMain from "../images/International/Vietnam.avif";
import vn1 from "../images/Vietnam/image1.png";
import vn2 from "../images/Vietnam/image2.png";
import vn3 from "../images/Vietnam/image3.png";
import vn4 from "../images/Vietnam/image4.png";

/**
 * NOTE: Prices are indicative starting prices used as placeholders.
 * Swap this file for a CMS/DB collection when the real catalogue is ready.
 */
export const packages: TravelPackage[] = [
  // {
  //   slug: "japan-explorer",
  //   name: "Japan Explorer",
  //   destination: "Japan",
  //   region: "International",
  //   category: "International",
  //   duration: "9N / 10D",
  //   nights: 9,
  //   tripType: "International · Group & Private",
  //   styles: ["Group Tour", "Private"],
  //   startingCity: "Bengaluru (BLR)",
  //   bestTime: "Mar – May · Oct – Nov",
  //   price: 185000,
  //   priceLabel: "₹1,85,000",
  //   imageId: 29176026,
  //   galleryIds: [16226263, 4058530, 30780336, 2156398],
  //   tagline: "Cherry blossoms, ancient temples and neon nights",
  //   description:
  //     "Tokyo's electric energy, Kyoto's temple trails, Hakone's hot springs and Osaka's street food — one smooth, well-paced loop through Japan.",
  //   overview:
  //     "A ten-day first-timer's route through Japan built around comfortable travel days, walkable neighbourhoods and the kind of food halls you'll still be talking about a year later. Mornings are for temples and gardens, evenings for izakaya lanes and neon crossings. Every transfer is pre-arranged, so all you do is show up.",
  //   highlights: [
  //     "Sunrise walk through Fushimi Inari's torii gates",
  //     "Shinkansen bullet-train ride with reserved seating",
  //     "Hakone ryokan stay with an onsen soak",
  //     "Guided street-food evening in Osaka's Dotonbori",
  //   ],
  //   itinerary: [
  //     { day: "Day 01", title: "Arrive Tokyo", description: "Airport pickup, hotel check-in and an easy orientation walk around Shinjuku." },
  //     { day: "Day 02", title: "Tokyo Classics", description: "Meiji Shrine, Harajuku, Shibuya crossing and an evening in Shinjuku's Omoide Yokocho." },
  //     { day: "Day 03", title: "Asakusa & Ueno", description: "Senso-ji Temple, Nakamise shopping street and the museums and parks of Ueno." },
  //     { day: "Day 04", title: "Day Trip to Kamakura", description: "The Great Buddha, Zen temples and the Enoden coastal railway." },
  //     { day: "Day 05", title: "Tokyo → Hakone", description: "Bullet train and mountain railway to Hakone; lake views and a traditional ryokan dinner." },
  //     { day: "Day 06", title: "Hakone → Kyoto", description: "Morning onsen, then Shinkansen to Kyoto for a Gion evening stroll." },
  //     { day: "Day 07", title: "Kyoto Temples", description: "Fushimi Inari at sunrise, Kiyomizu-dera, Ninenzaka lanes and a tea ceremony." },
  //     { day: "Day 08", title: "Arashiyama & Nara", description: "Bamboo grove, Tenryu-ji garden and the deer park at Todai-ji." },
  //     { day: "Day 09", title: "Kyoto → Osaka", description: "Nishiki Market, Osaka Castle and a Dotonbori food crawl." },
  //     { day: "Day 10", title: "Departure", description: "Leisurely breakfast, last-minute shopping and airport transfer." },
  //   ],
  //   inclusions: [
  //     "9 nights in hand-picked 3–4 star hotels and one ryokan",
  //     "Daily breakfast plus two curated dinners",
  //     "Reserved Shinkansen and limited-express train seats",
  //     "All airport and inter-city transfers in private vehicles",
  //     "English-speaking trip coordinator throughout",
  //     "Visa documentation support and appointment guidance",
  //   ],
  //   exclusions: [
  //     "International airfare (quoted separately on request)",
  //     "Lunches and most dinners",
  //     "Japan tourist visa fee and embassy charges",
  //     "Travel insurance",
  //     "Personal expenses, optional activities and city taxes payable at hotels",
  //   ],
  //   hotels: [
  //     { city: "Tokyo", stay: "4★ business hotel, Shinjuku", nights: "4 nights" },
  //     { city: "Hakone", stay: "Traditional ryokan with onsen", nights: "1 night" },
  //     { city: "Kyoto", stay: "4★ hotel near Kyoto Station", nights: "3 nights" },
  //     { city: "Osaka", stay: "4★ hotel, Namba", nights: "1 night" },
  //   ],
  //   experiences: [
  //     "Tea ceremony with a Kyoto tea master",
  //     "Ramen and takoyaki tasting trail in Osaka",
  //     "Optional kimono rental for a Gion photoshoot",
  //     "Neon night walk through Kabukicho",
  //   ],
  //   importantInfo: [
  //     "A valid passport with at least six months validity and two blank pages is required.",
  //     "Japan visa applications are filed through VFS / embassy-appointed centres and documents must be submitted in person.",
  //     "Trains run to the minute — please be at meeting points five minutes early.",
  //     "Comfortable walking shoes are essential; expect 8,000–12,000 steps a day.",
  //   ],
  //   cancellation: [
  //     "45+ days before departure: 25% of trip cost retained",
  //     "30–44 days before departure: 50% of trip cost retained",
  //     "15–29 days before departure: 75% of trip cost retained",
  //     "Within 14 days: non-refundable",
  //     "Airfare, visa fees and train tickets are non-refundable once issued.",
  //   ],
  //   faqs: [
  //     { q: "Is this a group tour or a private trip?", a: "Both. We run fixed group departures with a coordinator, and the same itinerary can be booked privately for couples, families or friends." },
  //     { q: "Do you arrange flights from Bengaluru?", a: "Yes. Airfare is quoted separately and we can hold the best available routing and fare for your dates." },
  //     { q: "How fit do I need to be?", a: "Moderately. It's a walking-heavy trip with some stairs and hill trails, but the pace is comfortable and rest time is built in." },
  //     { q: "Can the itinerary be extended?", a: "Absolutely. Add nights in Tokyo, a day trip to Mount Fuji's fifth station, or a stop in Hiroshima and Miyajima." },
  //   ],
  //   featured: true,
  // },
  // {
  // slug: "vietnam-highlights",
  // name: "Beautiful Vietnam",
  // destination: "Vietnam",
  // region: "International",
  // category: "International",
  // duration: "6N / 7D",
  // nights: 6,
  // tripType: "International · Group & Private",
  // styles: ["Group Tour", "Family", "Adventure", "Private"],
  // startingCity: "Bengaluru (BLR)",
  // bestTime: "Year-Round · Oct – Apr",
  // price: 72999,
  // priceLabel: "₹72,999",
  // originalPrice: 82999,
  // originalPriceLabel: "₹82,999",
  // imageId: vnMain,
  // galleryIds: [vn1, vn2, vn3, vn4, tt1],
  // tagline: "Hanoi City, Ha Long Bay Luxury Overnight Cruise, Grand World Venice & Phu Quoc 4-Island Cable Car",
  // description:
  // "Discover the enchanting wonders of Vietnam across 7 unforgettable days — from the historic heritage of Hanoi and an overnight luxury cruise amidst Ha Long Bay's dramatic limestone karsts to the tropical paradise of Phu Quoc, featuring European-inspired Grand World, a 4-island speedboat adventure with the world's longest cable car, and a full day at Vinpearl Safari & VinWonders.",
  // overview:
  // "An extraordinary 7-day, 6-night journey through the cultural, natural, and island highlights of Vietnam with tourist e-visa included. Begin in Hanoi with guided tours of the Ho Chi Minh Mausoleum, One Pillar Pagoda, Tran Quoc Pagoda, and the famous Train Street. Sail through UNESCO-listed Ha Long Bay aboard an overnight luxury cruise with fresh seafood, kayaking, and cooking demonstrations. Then fly south to Phu Quoc Island to experience the romantic canals of Grand World, speedboating across 4 pristine coral islands, riding the world's longest Hon Thom Cable Car, and thrilling wildlife and theme park fun at Vinpearl Safari and VinWonders. Available in 3-Star (₹72,999) and 4-Star (₹82,999) hotel & resort packages.",
  // highlights: [
  // "Vietnam single-entry tourist e-visa included",
  // "Guided Hanoi city tour: Ho Chi Minh Mausoleum, One Pillar Pagoda, Tran Quoc Pagoda & Train Street",
  // "Overnight luxury cruise in UNESCO-listed Ha Long Bay with all onboard meals & balcony cabin",
  // "Kayaking through limestone karst grottos and exploring the majestic Surprising Cave (Hang Sung Sot)",
  // "Onboard Vietnamese cooking class and sunrise Tai Chi on the cruise sun-deck",
  // "Grand World Phu Quoc exploration: Venice canals, street performances & bamboo architecture",
  // "Phu Quoc 4-island speedboat tour with snorkeling at Hon Gam Ghi, SUP & flycam photo sessions",
  // "Ride the world's longest 3-wire sea cable car to Hon Thom Island with panoramic ocean views",
  // "Full-day admission to Vinpearl Safari (Southeast Asia's largest open zoo) & VinWonders theme park",
  // "Daily breakfasts, 2 lunches, 1 brunch, and 1 set-menu cruise dinner included",
  // "Private door-to-door airport and sightseeing transfers in comfortable AC vehicles",
  // ],
  // itinerary: [
  // {
  // day: "Day 01",
  // title: "Ha Noi Arrival ➔ Half-Day Sightseeing City Tour (Private Tour)",
  // image: vn1,
  // description:
  // "Upon arrival at Ha Noi International Airport, receive a warm welcome from our Travelbees representative and private transfer to your city center hotel for check-in. In the afternoon, meet your English-speaking guide for a guided Hanoi sightseeing tour. Visit the historic Ho Chi Minh Mausoleum, the final resting place of the revolutionary leader who liberated Vietnam, followed by the iconic 11th-century One Pillar Pagoda rising from a lotus pool. Continue to the historic Train Street to watch trains navigate the narrow residential corridor while enjoying local drinks. Visit Tran Quoc Pagoda, the oldest pagoda in Hanoi, serenely set on an islet in West Lake. Spend your evening at leisure exploring Hanoi's vibrant Old Quarter and strolling around Hoan Kiem Lake (Sword Lake). Overnight stay in Ha Noi.",
  // },
  // {
  // day: "Day 02",
  // title: "Ha Noi to Ha Long Bay ➔ Luxury Overnight Cruise with Kayaking (B, L, D)",
  // image: vnMain,
  // description:
  // "At 08:15 AM, board your comfortable coach transfer from Hanoi to world-famous Ha Long Bay. Arrive at Tuan Chau Harbour around noon, complete safety briefing, and check in to your cruise cabin. Savor a delightful lunch of fresh regional seafood as the vessel glides across emerald waters past thousands of limestone islets. In the afternoon, kayak through magnificent karst landscapes, swim in tranquil bays, or unwind on the sun-deck. Participate in a sunset Vietnamese cooking class hosted by the onboard chef. In the evening, enjoy a sumptuous multi-course dinner of Vietnamese and Asian specialties under the stars, followed by happy-hour drinks or squid fishing. Overnight stay aboard the cruise. (Breakfast, Lunch, Dinner included)",
  // },
  // {
  // day: "Day 03",
  // title: "Ha Long Bay Surprising Cave ➔ Return Transfer to Ha Noi (B, BR)",
  // image: vnMain,
  // description:
  // "Greet the morning at 06:15 AM with a revitalizing Tai Chi session on the sun-deck, followed by breakfast with hot coffee and tea. At 08:00 AM, explore the magnificent Surprising Cave (Hang Sung Sot), renowned for its awe-inspiring chambers of illuminated stalactites and stalagmites. Return to the cruise, check out of your cabin, and relish a traditional Vietnamese brunch buffet while gently cruising back to Tuan Chau Pier. Disembark at noon for your scenic return drive to Ha Noi. Enjoy a free evening to browse night markets, taste authentic pho and egg coffee, and shop for souvenirs. Overnight stay in Ha Noi. (Breakfast, Brunch included)",
  // },
  // {
  // day: "Day 04",
  // title: "Ha Noi to Phu Quoc Flight ➔ Grand World 'Sleepless City' (B)",
  // image: vn2,
  // description:
  // "After breakfast at your hotel, check out and enjoy a private transfer to Hanoi Airport for your domestic flight to the tropical paradise island of Phu Quoc. Upon arrival, meet our representative and transfer to your beachfront hotel or resort to check in. At 04:30 PM, transfer to Grand World Phu Quoc — the dazzling European-inspired entertainment and shopping hub. Take a scenic walking tour along the romantic Venice River canal, explore the Mini Shanghai Food Street, watch dynamic street art and musical performances, and capture photos against the impressive bamboo architecture at Urban Park. Return to your hotel for an overnight stay in Phu Quoc. (Breakfast included)",
  // },
  // {
  // day: "Day 05",
  // title: "Phu Quoc 4-Island Speedboat Tour & Hon Thom Cable Car (B, L)",
  // image: tt1,
  // description:
  // "Start the day with breakfast before embarking on a premier island adventure across the An Thoi archipelago. Visit a local Pearl Farm to discover pearl cultivation techniques. Board a speedboat to explore pristine coral reefs: snorkel in crystal-clear waters at Hon Gam Ghi, relax and swim on the powdery shores of Hon May Rut Trong, and enjoy complimentary flycam video and SUP photography. Cruise to Hon Thom Island for an extensive buffet lunch. Experience the world-famous Hon Thom Cable Car — the Guinness-certified longest 3-wire sea cable car in the world — soaring above fishing villages and turquoise waters with 360-degree panoramic views. Return to your hotel in the evening for an overnight stay in Phu Quoc. (Breakfast, Lunch included)",
  // },
  // {
  // day: "Day 06",
  // title: "Full-Day Vinpearl Safari & VinWonders Theme Park (B)",
  // image: vn3,
  // description:
  // "Enjoy breakfast and set off for an exhilarating day of adventure. Begin at Vinpearl Safari — Southeast Asia's largest open conservation wildlife park. Experience the energetic African 'Zulu' welcome dance, enjoy the intelligent bird show, and ride the open safari bus to get up close with lions, rhinos, and feed friendly giraffes and elephants by hand. In the afternoon, immerse yourself in VinWonders Phu Quoc — one of Asia's top theme parks. Marvel at fairytale castles, conquer adrenaline-pumping rollercoasters and water slides, and discover the gigantic Sea Shell Aquarium housing thousands of exotic marine creatures, complete with a live Mermaid performance. Return to your resort for an overnight stay in Phu Quoc. (Breakfast included)",
  // },
  // {
  // day: "Day 07",
  // title: "Phu Quoc Leisure Morning ➔ Airport Departure (B)",
  // image: vn4,
  // description:
  // "Savor a leisurely breakfast by the sea and enjoy your final moments relaxing at the resort pool or strolling on the beach. Complete check-out formalities and meet your driver for a private air-conditioned transfer to Phu Quoc International Airport for your departure flight, bidding farewell to Vietnam with unforgettable memories! (Breakfast included)",
  // },
  // ],
  // inclusions: [
  // "Vietnam single-entry tourist e-visa included",
  // "6 nights accommodation: 2N Ha Noi + 1N Ha Long Bay Cruise + 3N Phu Quoc",
  // "Pricing options: ₹72,999 per person (3-Star Hotels) / ₹82,999 per person (4-Star Hotels & Resorts)",
  // "Overnight luxury Ha Long Bay cruise with private ocean view cabin",
  // "Meals as stated: Daily breakfasts, 2 lunches, 1 brunch, and 1 set-menu cruise dinner",
  // "Half-day guided Ha Noi city tour: Ho Chi Minh Mausoleum, One Pillar Pagoda, Tran Quoc Pagoda & Train Street",
  // "Ha Long Bay kayaking, morning Tai Chi session, Surprising Cave entry & onboard cooking class",
  // "Phu Quoc 4-Island tour by speedboat with island buffet lunch, snorkeling gear, flycam & SUP photos",
  // "Hon Thom Cable Car ticket — world's longest 3-wire sea cable car ride with panoramic views",
  // "Grand World Phu Quoc visit: Venice River canal sightseeing, Urban Park & street performances",
  // "Full-day Vinpearl Safari admission with safari bus tour, animal shows & giraffe feeding",
  // "Full-day VinWonders theme park admission: thrilling rides, water park & giant Sea Shell Aquarium with Mermaid show",
  // "Private door-to-door airport pickups, drop-offs, and intercity transfers in comfortable AC vehicles",
  // "Experienced English-speaking tour guide for sightseeing excursions",
  // "Complimentary bottled water during all road transfers",
  // "24/7 hotline support & local tour coordination throughout your trip",
  // ],
  // exclusions: [
  // "International and domestic flight tickets (quoted on request with best fares)",
  // "GST – 5% government service tax",
  // "TCS – 2% (refundable tax credit)",
  // "Travel and medical insurance",
  // "Personal expenses, drinks, and optional activities (Train street drinks, Teddy Bear Museum, Hon Roi sea walking)",
  // "Tips for tour guides and drivers (discretionary)",
  // "Early check-in on arrival and late check-out on departure",
  // ],
  // hotels: [
  // { city: "Ha Noi", stay: "3/4 Star Hotels (3★: ₹72,999 / 4★: ₹82,999)", nights: "2 nights" },
  // { city: "Ha Long Bay", stay: "3/4 Star Luxury Cruise (Ocean View Cabin)", nights: "1 night" },
  // { city: "Phu Quoc", stay: "3/4 Star Hotels (Ocean View Resort)", nights: "3 nights" },
  // ],
  // experiences: [
  // "Overnight cruising among Ha Long Bay's UNESCO limestone karsts and kayaking in emerald lagoons",
  // "Walking the romantic Venice canals and Mini Shanghai Food Street at Grand World Phu Quoc",
  // "Soaring over the turquoise ocean on the world's longest 3-wire Hon Thom Cable Car",
  // "Close-up wildlife safari encounters and giraffe feeding at Vinpearl Safari",
  // "Fairytale castles, water park thrills and giant aquarium Mermaid show at VinWonders",
  // "Historic Hanoi sights: Ho Chi Minh Mausoleum, One Pillar Pagoda and iconic Train Street",
  // ],
  // importantInfo: [
  // "Passport must have at least 6 months validity from the date of arrival with minimum 2 blank pages.",
  // "Vietnam single-entry tourist e-visa is included in the package — our team handles all processing and documentation.",
  // "Standard hotel check-in time is 2:00 PM and check-out is 12:00 PM.",
  // "Bring comfortable walking shoes for sightseeing, and swimwear, dry clothes, and sunscreen for Ha Long Bay and Phu Quoc island tours.",
  // "Child policy: Children under 4 years sharing bed and seat with parents are free of charge; age 3-6 years at 50% without bed / 75% with extra bed; age 7-10 years at 75% without bed / 100% with extra bed; age 11+ charged as adult.",
  // ],
  // cancellation: [
  // "30+ days before departure: 10% service fee along with any non-refundable costs retained",
  // "16–29 days before departure: 50% of total tour cost retained",
  // "Within 15 days of departure: 100% of tour cost retained (non-refundable)",
  // "Air tickets, visa fees, and cruise permits are non-refundable once issued.",
  // ],
  // faqs: [
  // { q: "What is the difference between the 3-star (₹72,999) and 4-star (₹82,999) options?", a: "The 3-star option (₹72,999) includes handpicked city hotels (such as La Passion Classic in Hanoi and GAIA in Phu Quoc) with boutique cruise cabins. The 4-star upgrade (₹82,999) features premium properties (such as La Casa Hotel in Hanoi and Amarin Resort & Spa in Phu Quoc) with deluxe cruise suites and enhanced resort amenities. Both tiers include the Vietnam tourist e-visa." },
  // { q: "Are internal flights between Hanoi and Phu Quoc included?", a: "Internal domestic flights can be quoted and booked as an add-on at best live airline fares with checked baggage included." },
  // { q: "Are vegetarian and Indian food options available?", a: "Yes, vegetarian and Indian meal options are readily available in Hanoi and Phu Quoc, and the Ha Long cruise caters to dietary preferences with advance notice." },
  // { q: "Is this package suitable for families with children?", a: "Absolutely! With Vinpearl Safari, VinWonders theme park, the Hon Thom Cable Car, Grand World, and cruise kayaking, it is one of our top-rated family vacation packages." },
  // ],
  // featured: true,
  // },
  {
    slug: "thailand-pattaya-bangkok",
    name: "Thailand Getaway",
    destination: "Thailand",
    region: "International",
    category: "International",
    duration: "4N / 5D",
    nights: 4,
    tripType: "International · Group & Private",
    styles: ["Group Tour", "Family", "Adventure", "Private"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Year-Round · Nov – Apr",
    price: 62999,
    priceLabel: "₹62,999",
    originalPrice: 65000,
    originalPriceLabel: "₹65,000",
    imageId: teMain,
    galleryIds: [te1, te2, te3, te4],
    tagline: "Tiger Topia, Coral Island, Floating Market, Bangkok Temples, Dinner Cruise & Safari World",
    description:
      "Experience the premier highlights of Thailand across 5 days — enroute Tiger Topia with entry ticket, dazzling Alcazar Cabaret with private transfer, speedboat ride to Coral Island, Pattaya City Tour with Big Buddha, Gems Gallery & Floating Market with boat ride, enroute Golden & Marble Buddha temples, a luxury Chao Phraya dinner cruise, and Safari World & Marine Park with all meals included.",
    overview:
      "A thrilling, all-inclusive 5-day holiday covering the very best of Pattaya and Bangkok with all meals included. From unforgettable tiger encounters at Tiger Topia to high-speed boating across turquoise waters to Coral Island, exploring Pattaya's famous Floating Market on a traditional rowing boat, admiring Bangkok's sacred Golden and Marble Buddha temples, cruising the Chao Phraya River by night with dinner and live entertainment, and getting up close with wildlife at Safari World & Marine Park — every transfer, meal, entry ticket, and tour is seamlessly arranged.",
    highlights: [
      "Round-trip international flights included",
      "Enroute Tiger Topia visit with entry ticket & photo opportunities",
      "World-class Alcazar Cabaret Show with private transfers in Pattaya",
      "Coral Island tour by high-speed speedboat with beach fun & water sports",
      "Pattaya City Tour: Big Buddha (Wat Phra Yai) & world-famous Gems Gallery",
      "Pattaya Floating Market exploration with entry ticket & traditional boat ride",
      "Pattaya to Bangkok transfer enroute Golden Buddha & Marble Buddha temples",
      "Chao Phraya River luxury dinner cruise with live entertainment & buffet dinner",
      "Full-day Safari World & Marine Park adventure with dolphin show & lunch",
      "All meals included: Daily breakfasts, lunches, and dinners throughout the tour",
      "All private airport, intercity & sightseeing transfers in comfortable AC vehicles",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "BKK Airport Arrival ➡️ Enroute Tiger Topia ➡️ Pattaya & Alcazar Show 🐯",
        description:
          "Arrive at Bangkok (BKK) International Airport where our friendly Travelbees representative warmly welcomes you. Board your private air-conditioned vehicle and begin your scenic transfer to Pattaya. Enroute, visit Tiger Topia with entry ticket included — marvel at the magnificent tigers, take memorable photos, and enjoy an included breakfast/lunch. Arrive in Pattaya and check in to your hotel with time to relax and refresh. In the evening, enjoy a private transfer to the world-famous Alcazar Cabaret Show, witnessing a dazzling production of music, dance, and state-of-the-art stagecraft. Savor a delicious dinner and relax with an overnight stay in Pattaya. (All meals included)",
      },
      {
        day: "Day 02",
        title: "Coral Island Tour by Speedboat & Beach Leisure 🏝️",
        description:
          "Start your morning with breakfast at the hotel, then hop onto a high-speed speedboat heading across azure waters to Coral Island (Koh Larn). Relax on powdery white beaches, swim in turquoise waters, or indulge in thrilling optional water activities like parasailing, jet skiing, banana boat rides, and undersea walking. Enjoy a sumptuous beachside lunch. In the afternoon, return to Pattaya hotel to unwind or explore the local beachfront markets at your leisure. Relish a delightful dinner and enjoy an overnight stay in Pattaya. (All meals included)",
      },
      {
        day: "Day 03",
        title: "Pattaya City Tour (Big Buddha & Gems Gallery) & Floating Market with Boat Ride 🛶",
        description:
          "Fuel up with breakfast at the hotel and set out on a guided Pattaya City Tour. Visit the revered Big Buddha Temple (Wat Phra Yai) situated atop Pratumnak Hill, offering spiritual blessings and panoramic coastal views of Pattaya Bay. Next, stop by the world-famous Gems Gallery to see master craftsmen shaping precious stones. Continue to the bustling Pattaya Floating Market showcasing authentic Thai riverside culture across four cultural regions, with your entry ticket and traditional rowing boat ride included. Savor an included lunch and dinner, followed by an overnight stay in Pattaya. (All meals included)",
      },
      {
        day: "Day 04",
        title: "Pattaya to Bangkok Enroute Temple Tour & Chao Phraya Dinner Cruise 🛳️",
        description:
          "Enjoy breakfast and check out from your Pattaya hotel as you journey towards the vibrant capital city of Bangkok in comfortable AC transport. Enroute, experience a guided temple tour visiting the celebrated Golden Buddha Temple (Wat Traimit) housing a 5.5-ton solid gold statue, and the magnificent Marble Temple (Wat Benchamabophit) crafted from white Italian Carrara marble. Enjoy an included lunch and check in to your Bangkok hotel. As dusk settles, transfer to the pier for a luxury Chao Phraya River Dinner Cruise. Glide past brilliantly illuminated riverside landmarks while savoring an international buffet dinner accompanied by live musical performances. Transfer back for an overnight stay in Bangkok. (All meals included)",
      },
      {
        day: "Day 05",
        title: "Safari World & Marine Park ➡️ Bangkok (BKK) Airport Departure 🦁",
        description:
          "Have breakfast at the hotel and complete check-out. Head out for an action-packed full day at Thailand's premier wildlife park — Safari World & Marine Park. Drive through the open safari park to see lions, giraffes, zebras, and rhinos roaming freely. In Marine Park, enjoy world-famous spectacles including the dolphin show, sea lion stunts, and action-packed spy war performances. Enjoy a buffet lunch inside the park. In the evening, your private transfer will drop you off at Bangkok (BKK) Airport for your flight back home, carrying unforgettable memories of Thailand! (All meals included)",
      },
    ],
    inclusions: [
      "International round-trip airfare (Bengaluru / India)",
      "4 nights accommodation in handpicked 3–4★ hotels (3N Pattaya + 1N Bangkok)",
      "All meals included: Daily breakfasts, lunches, and dinners as per itinerary",
      "Bangkok (BKK) Airport pickup and departure drop-off in private AC vehicle",
      "Enroute Tiger Topia visit with entry ticket included",
      "Coral Island tour by high-speed speedboat with beach lunch",
      "Evening Alcazar Cabaret Show with private transfers and entry ticket",
      "Pattaya City Tour: Big Buddha Temple & world-famous Gems Gallery visit",
      "Pattaya Floating Market visit with entry ticket and traditional rowing boat ride",
      "Bangkok Temple Tour: Golden Buddha (Wat Traimit) & Marble Buddha (Wat Benchamabophit)",
      "Chao Phraya River luxury dinner cruise with private transfer, international buffet & live music",
      "Full-day Safari World & Marine Park admission with dolphin show & lunch",
      "Inter-city transfers between Pattaya & Bangkok in comfortable AC vehicle",
      "English-speaking local tour guide & coordinator assistance throughout",
    ],
    exclusions: [
      "Optional watersports at Coral Island (parasailing, jet ski, banana boat, sea walking)",
      "Travel and medical insurance",
      "Personal expenses, laundry, tips, and camera/video fees at attractions",
      "Early check-in and late check-out charges at hotels",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
    ],
    hotels: [
      { city: "Pattaya", stay: "3/4 Star Hotels", nights: "3 nights" },
      { city: "Bangkok", stay: "3/4 Star Hotels", nights: "1 night" },
    ],
    experiences: [
      "Thrilling wildlife encounters and photos with big cats at Tiger Topia",
      "VIP seats at the world-renowned Alcazar Cabaret extravaganza",
      "Speedboat cruise across turquoise waters to Coral Island beaches",
      "Scenic rowing boat ride through Pattaya's vibrant Floating Market",
      "Sacred Golden & Marble Buddha temple exploration in Bangkok",
      "Candlelit Chao Phraya dinner cruise under Bangkok's illuminated skyline",
      "Open safari trail drive and dolphin stunts at Safari World & Marine Park",
    ],
    importantInfo: [
      "Passport must be valid for at least 6 months from the intended date of departure with minimum 2 blank pages.",
      "Thailand offers visa exemption / visa on arrival for Indian passport holders — our team assists with all entry documentation.",
      "Dress code for temples: shoulders and knees must be respectfully covered.",
      "For Coral Island, bring comfortable swimwear, extra change of clothes, flip-flops, sunscreen, and beach towels.",
    ],
    cancellation: [
      "30+ days before departure: 20% of trip cost retained",
      "15–29 days before departure: 50% of trip cost retained",
      "Within 14 days: non-refundable",
      "Flight tickets and show entry vouchers are non-refundable once issued.",
    ],
    faqs: [
      { q: "Are Indian vegetarian and Jain meals available on this tour?", a: "Yes, Indian meals (both vegetarian and non-vegetarian) are pre-arranged for lunches and dinners throughout the tour, including on the Chao Phraya cruise and during day excursions." },
      { q: "Is this package suitable for families with young children or elders?", a: "Absolutely. With private AC transfers, included meals, and family favorites like Safari World, Floating Market, and Coral Island, it is one of our top-rated family holidays." },
      { q: "Can we book water sports in advance at Coral Island?", a: "You can book optional watersports (parasailing, jet skiing, banana boat rides, undersea walking) directly on the island through your tour coordinator at reasonable rates." },
      { q: "Can we extend this trip or add extra nights?", a: "Yes, we can easily add extra nights in Bangkok for shopping at Chatuchak or Pratunam, or connect this tour to Phuket and Krabi." },
    ],
    featured: true,
  },
  {
    slug: "thailand-tropical",
    name: "Tropical Thailand",
    destination: "Thailand",
    region: "International",
    category: "International",
    duration: "5N / 6D",
    nights: 5,
    tripType: "International · Group & Private",
    styles: ["Group Tour", "Private", "Honeymoon", "Adventure"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Nov – Mar",
    price: 0,
    priceLabel: "Price on Request",
    imageId: ttMain,
    galleryIds: [tt1, tt2, tt3, tt4],
    tagline: "Krabi 4-Island Tour, Emerald Pool & Tiger Cave, Phuket Old Town & Phi Phi Islands",
    description:
      "Experience southern Thailand's turquoise wonders — Krabi's 4 iconic islands, the mineral-rich Emerald Pool & Tiger Cave Temple, an enroute Phuket Old Town heritage tour, and a full-day speedboat excursion to Maya Bay and the Phi Phi Islands.",
    overview:
      "A scenic 6-day tropical island odyssey taking you through the premier highlights of Krabi and Phuket. Start in Krabi with speedboating across 4 limestone islands, soak in natural hot springs and explore sacred rainforest caves. Transfer scenic bays to Phuket with an enroute Old Town exploration, and cap it off with an unforgettable speedboat voyage across Phi Phi Islands and Maya Bay.",
    highlights: [
      "Krabi 4 Islands speedboat tour (Koh Poda, Chicken Island, Tup Island & Phra Nang Cave Beach)",
      "Krabi Jungle Adventure: Emerald Pool (Sa Morakot), natural Hot Springs & Tiger Cave Temple",
      "Scenic transfer Krabi ➡️ Phuket with enroute half-day Phuket city tour & Phuket Old Town",
      "Sino-Portuguese heritage architecture, colorful street art & panoramic island viewpoints",
      "Full-day Phi Phi Islands & Maya Bay speedboat tour with lagoon snorkeling & buffet lunch",
      "All airport pickups, drop-offs, and inter-city transfers in private air-conditioned vehicles",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Phuket Airport Arrival ➡️ Krabi Hotel Transfer",
        image: ttMain,
        description:
          "Arrive at Phuket International Airport where our friendly Travelbees representative welcomes you. Settle into a comfortable, air-conditioned vehicle for a scenic coastal drive to your hotel in Krabi. Complete check-in and enjoy the remainder of the day at leisure — unwind by the swimming pool, catch a tropical sunset on Ao Nang Beach, or explore lively night markets. Overnight stay in Krabi.",
      },
      {
        day: "Day 02",
        title: "Krabi 4 Islands Tour by Speedboat 🏝️",
        image: tt1,
        description:
          "After breakfast at the hotel, embark on Krabi's famous 4 Islands Tour by speedboat. Visit Chicken Island (Koh Gai) with its unique rock formation, walk across the stunning natural sandbar connecting Tup and Mor Islands at low tide, and relax on the powdery white beaches of Koh Poda. Explore the sacred Phra Nang Cave Beach framed by towering limestone cliffs. Enjoy an included beachside lunch, with plenty of time for swimming and snorkeling over colorful coral reefs. Return to your hotel for dinner and an overnight stay in Krabi.",
      },
      {
        day: "Day 03",
        title: "Krabi Jungle Adventure (Emerald Pool, Hot Springs & Tiger Cave) 🌿",
        image: tt2,
        description:
          "Fuel up with breakfast and head out for a day of inland rainforest exploration. Take a refreshing swim in the crystal-clear turquoise waters of the natural Emerald Pool (Sa Morakot), followed by a soothing dip in the thermal waters of the Klong Thom Hot Springs Waterfall. Enjoy lunch, then visit the iconic Tiger Cave Temple (Wat Tham Suea), famous for its tranquil jungle meditation caves and panoramic 360-degree viewpoint overlooking Krabi's limestone karsts. Return to your hotel for a relaxing evening and overnight stay in Krabi.",
      },
      {
        day: "Day 04",
        title: "Krabi ➡️ Phuket with Enroute Half-Day City Tour & Phuket Old Town 🏛️",
        image: tt3,
        description:
          "Enjoy breakfast and check out from your Krabi hotel as you journey towards Phuket. Enroute, experience a guided half-day Phuket city tour. Walk through the charming Sino-Portuguese architecture, trendy cafés, and vibrant street art of historic Phuket Old Town. Stop at popular scenic viewpoints overlooking Phuket's bays and visit local cultural highlights. Arrive at your Phuket hotel, check in, and spend the evening enjoying the buzzing beach promenade, sunset drinks, or shopping at Patong/Kata. Overnight stay in Phuket.",
      },
      {
        day: "Day 05",
        title: "Full-Day Phi Phi Islands & Maya Bay by Speedboat 🌊",
        image: tt1,
        description:
          "Start your morning with breakfast before boarding a speedboat for a full-day adventure across the world-renowned Phi Phi archipelago. Cruise into legendary Maya Bay (famed from 'The Beach'), swim in the emerald waters of Pileh Lagoon, pass the mysterious Viking Cave, and see wild monkeys at Monkey Beach. Savor a delicious international buffet lunch on Phi Phi Don, followed by incredible snorkeling sessions in crystal-clear waters teeming with tropical marine life. Cruise back to Phuket in the late afternoon for a farewell dinner and overnight stay in Phuket.",
      },
      {
        day: "Day 06",
        title: "Leisure Morning & Phuket Airport Transfer ✈️",
        image: tt4,
        description:
          "Enjoy a leisurely breakfast at your resort. Spend your last hours doing some last-minute souvenir shopping, having a soothing traditional Thai massage, or taking a final dip in the sea. Complete check-out and board your private transfer to Phuket International Airport for your flight back home, filled with wonderful memories and photos of Krabi and Phuket!",
      },
    ],
    inclusions: [
      "International round-trip airfare (Bengaluru / India)",
      "5 nights accommodation in verified 3–4★ handpicked hotels (3 nights Krabi, 2 nights Phuket)",
      "All meals included: Daily breakfasts, lunches, and dinners as per itinerary",
      "Full-day Krabi 4 Islands tour by speedboat with lunch and snorkeling gear",
      "Krabi Rainforest Tour: Emerald Pool, Hot Springs Waterfall & Tiger Cave Temple with lunch",
      "Krabi to Phuket inter-city transfer in private air-conditioned vehicle",
      "Enroute Phuket Half-Day City Tour covering Phuket Old Town & viewpoints",
      "Full-day Phi Phi Islands & Maya Bay tour by speedboat with buffet lunch",
      "Phuket Airport arrival pickup and departure transfer in private AC vehicle",
      "English-speaking tour guide & round-the-clock local coordinator assistance",
    ],
    exclusions: [
      "National Park entrance fees for Krabi & Phi Phi (payable directly on site, per local regulation)",
      "Optional water sports (parasailing, scuba, sea walking)",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
      "Travel and medical insurance",
      "Personal expenses, laundry, tips, and minibar",
    ],
    hotels: [
      { city: "Krabi", stay: "3/4 Star Hotels", nights: "3 nights" },
      { city: "Phuket", stay: "3/4 Star Hotels", nights: "2 nights" },
    ],
    experiences: [
      "Speedboating through Krabi's 4 iconic islands and walking the Tup Island sandbar",
      "Swimming in the mineral-rich Emerald Pool and natural cascading hot spring waterfalls",
      "Walking the Sino-Portuguese heritage quarter and street art trail in Phuket Old Town",
      "Lagoon snorkeling and cruising through breathtaking Maya Bay and Pileh Lagoon",
    ],
    importantInfo: [
      "Passport must have a minimum validity of 6 months from the date of travel with at least 2 blank pages.",
      "Thailand offers visa exemption / visa on arrival for Indian passport holders — our team assists with all entry requirements.",
      "National park fees for Phi Phi and Krabi islands are collected in cash on site by Thai authorities.",
      "Carry swimwear, dry clothes, waterproof bags, sunscreen, and beach towels for island-hopping days.",
    ],
    cancellation: [
      "30+ days before departure: 20% of trip cost retained",
      "15–29 days before departure: 50% of trip cost retained",
      "Within 14 days: non-refundable",
      "Boat excursions and permits are non-refundable once issued.",
    ],
    faqs: [
      { q: "Are Indian vegetarian and Jain food options available?", a: "Yes, vegetarian and Jain meals can be arranged during excursions and lunch stops throughout Krabi and Phuket." },
      { q: "Can we customize or add extra nights to this itinerary?", a: "Yes, you can easily add extra nights in Krabi or Phuket, or add Bangkok for shopping at the beginning or end of your trip." },
      { q: "Is this tour suitable for non-swimmers?", a: "Yes, life jackets and professional boat crew assistance are provided for all water and snorkeling activities." },
      { q: "What is the travel time between Krabi and Phuket?", a: "The scenic overland drive between Krabi and Phuket takes approximately 2.5 to 3 hours, made comfortable with our enroute sightseeing stops." },
    ],
    featured: true,
  },
  // {
  // slug: "thailand-grand-tour",
  // name: "Grand Thailand Explorer",
  // destination: "Thailand",
  // region: "International",
  // category: "International",
  // duration: "8N / 9D",
  // nights: 8,
  // tripType: "International · Group & Private",
  // styles: ["Group Tour", "Family", "Adventure", "Private"],
  // startingCity: "Bengaluru (BLR)",
  // bestTime: "Year-Round · Nov – Apr",
  // price: 104999,
  // priceLabel: "₹1,04,999",
  // originalPrice: 112000,
  // originalPriceLabel: "₹1,12,000",
  // imageId: ttMain,
  // galleryIds: [te1, te2, te3, te4, ttMain, tt1, tt2, tt3, tt4],
  // tagline: "Pattaya Coral Island & Alcazar, Bangkok Temples & Dinner Cruise, Phuket Phi Phi Islands & Krabi 4 Islands",
  // description:
  // "Experience the ultimate complete journey across Thailand over 9 incredible days — Pattaya's Coral Island & Alcazar Cabaret, Bangkok's sacred temples & luxury Chao Phraya Dinner Cruise, flight to Phuket for the iconic Phi Phi Islands & Maya Bay, scenic transfer to Krabi with Phuket Old Town tour, and Krabi's 4 Islands speedboat tour with all meals included.",
  // overview:
  // "The definitive 9-day Thailand holiday combining the lively entertainment of Pattaya, the rich cultural heritage and dinner cruise of Bangkok, the breathtaking turquoise waters of Phuket and Phi Phi Islands, and the dramatic limestone formations of Krabi. Every flight connection, private transfer, 3/4 Star Hotel stay, entry ticket, and meal is seamlessly arranged for an unforgettable vacation.",
  // highlights: [
  // "Round-trip international flights & Bangkok to Phuket domestic flight included",
  // "Enroute Tiger Topia visit with entry ticket & photo opportunities",
  // "World-class Alcazar Cabaret Show with private transfers in Pattaya",
  // "Coral Island tour by high-speed speedboat with beach lunch",
  // "Pattaya City Tour: Big Buddha Temple & world-famous Gems Gallery visit",
  // "Pattaya Floating Market visit with entry ticket and traditional rowing boat ride",
  // "Pattaya to Bangkok transfer with Golden Buddha & Marble Buddha temple tour",
  // "Chao Phraya River luxury dinner cruise with international buffet & live music",
  // "Flight transfer from Bangkok to Phuket with relaxation & beach leisure",
  // "Full-day Phi Phi Islands & Maya Bay tour by speedboat with buffet lunch & snorkeling",
  // "Phuket to Krabi scenic transfer with enroute Phuket Old Town city tour",
  // "Full-day Krabi 4-Island tour by speedboat with beach lunch and snorkeling gear",
  // "All meals included: Daily breakfasts, lunches, and dinners throughout the tour",
  // "All airport, intercity & sightseeing transfers in private AC vehicles",
  // ],
  // itinerary: [
  // {
  // day: "Day 01",
  // title: "BKK Airport Arrival ➔ Enroute Tiger Topia ➔ Pattaya & Alcazar Show 🐯",
  // image: te1,
  // description:
  // "Arrive at Bangkok (BKK) International Airport where our friendly Travelbees representative warmly welcomes you. Board your private air-conditioned vehicle and begin your scenic transfer to Pattaya. Enroute, visit Tiger Topia with entry ticket included — marvel at the magnificent tigers, take memorable photos, and enjoy an included breakfast/lunch. Arrive in Pattaya and check in to your hotel with time to relax and refresh. In the evening, enjoy a private transfer to the world-famous Alcazar Cabaret Show, witnessing a dazzling production of music, dance, and state-of-the-art stagecraft. Savor a delicious dinner and relax with an overnight stay in Pattaya. (All meals included)",
  // },
  // {
  // day: "Day 02",
  // title: "Coral Island Tour by Speedboat & Beach Leisure 🏖️",
  // image: te2,
  // description:
  // "Start your morning with breakfast at the hotel, then hop onto a high-speed speedboat heading across azure waters to Coral Island (Koh Larn). Relax on powdery white beaches, swim in turquoise waters, or indulge in thrilling optional water activities like parasailing, jet skiing, banana boat rides, and undersea walking. Enjoy a sumptuous beachside lunch. In the afternoon, return to Pattaya hotel to unwind or explore the local beachfront markets at your leisure. Relish a delightful dinner and enjoy an overnight stay in Pattaya. (All meals included)",
  // },
  // {
  // day: "Day 03",
  // title: "Pattaya City Tour (Big Buddha & Gems Gallery) & Floating Market with Boat Ride 🛶",
  // image: te3,
  // description:
  // "Fuel up with breakfast at the hotel and set out on a guided Pattaya City Tour. Visit the revered Big Buddha Temple (Wat Phra Yai) situated atop Pratumnak Hill, offering spiritual blessings and panoramic coastal views of Pattaya Bay. Next, stop by the world-famous Gems Gallery to see master craftsmen shaping precious stones. Continue to the bustling Pattaya Floating Market showcasing authentic Thai riverside culture across four cultural regions, with your entry ticket and traditional rowing boat ride included. Savor an included lunch and dinner, followed by an overnight stay in Pattaya. (All meals included)",
  // },
  // {
  // day: "Day 04",
  // title: "Pattaya to Bangkok Enroute Temple Tour & Chao Phraya Dinner Cruise 🚢",
  // image: te4,
  // description:
  // "Enjoy breakfast and check out from your Pattaya hotel as you journey towards the vibrant capital city of Bangkok in comfortable AC transport. Enroute, experience a guided temple tour visiting the celebrated Golden Buddha Temple (Wat Traimit) housing a 5.5-ton solid gold statue, and the magnificent Marble Temple (Wat Benchamabophit) crafted from white Italian Carrara marble. Enjoy an included lunch and check in to your Bangkok hotel. As dusk settles, transfer to the pier for a luxury Chao Phraya River Dinner Cruise. Glide past brilliantly illuminated riverside landmarks while savoring an international buffet dinner accompanied by live musical performances. Transfer back for an overnight stay in Bangkok. (All meals included)",
  // },
  // {
  // day: "Day 05",
  // title: "Bangkok to Phuket Flight Transfer & Leisure Day ✈️",
  // image: ttMain,
  // description:
  // "After breakfast at your Bangkok hotel, check out and board your private transfer to Bangkok Airport for your domestic flight to Phuket. Arrive at Phuket International Airport, where our Travelbees representative warmly receives you and transfers you to your hotel. Complete check-in formalities and spend the remainder of the day at leisure — unwind by the resort swimming pool, stroll along Patong Beach, or explore vibrant local evening markets and seaside restaurants. Enjoy a delightful dinner and an overnight stay in Phuket. (All meals included)",
  // },
  // {
  // day: "Day 06",
  // title: "Full-Day Phi Phi Islands & Maya Bay by Speedboat with Lunch 🏝️",
  // image: tt1,
  // description:
  // "Start your morning with breakfast before boarding a high-speed speedboat for a full-day adventure across the world-renowned Phi Phi archipelago. Cruise into legendary Maya Bay (famed from 'The Beach'), swim in the emerald waters of Pileh Lagoon, pass the mysterious Viking Cave, and see wild monkeys at Monkey Beach. Savor a delicious international buffet lunch on Phi Phi Don, followed by incredible snorkeling sessions in crystal-clear waters teeming with tropical marine life. Cruise back to Phuket in the late afternoon for a farewell dinner and overnight stay in Phuket. (All meals included)",
  // },
  // {
  // day: "Day 07",
  // title: "Phuket to Krabi with Enroute Phuket Old Town City Tour 🏛️",
  // image: tt2,
  // description:
  // "Enjoy breakfast and check out from your Phuket hotel as you begin your transfer towards Krabi. Enroute, experience a guided city tour covering historic Phuket Old Town. Walk through the charming Sino-Portuguese architecture, trendy cafés, and vibrant street murals, stopping at scenic island viewpoints overlooking Phuket's coastline. Continue your picturesque overland journey to Krabi. Check in to your hotel and spend the evening relaxing by the tranquil Ao Nang beachfront or shopping at night markets. Savor a delicious dinner and enjoy an overnight stay in Krabi. (All meals included)",
  // },
  // {
  // day: "Day 08",
  // title: "Krabi 4-Island Tour by Speedboat with Beach Lunch 🌊",
  // image: tt3,
  // description:
  // "After breakfast at the hotel, embark on Krabi's famous 4-Island Tour by speedboat. Visit Chicken Island (Koh Gai) with its unique rock formation, walk across the stunning natural sandbar connecting Tup and Mor Islands at low tide, and relax on the powdery white beaches of Koh Poda. Explore the sacred Phra Nang Cave Beach framed by towering limestone cliffs. Enjoy an included beachside lunch, with plenty of time for swimming and snorkeling over colorful coral reefs. Return to your hotel for dinner and an overnight stay in Krabi. (All meals included)",
  // },
  // {
  // day: "Day 09",
  // title: "Krabi / Phuket Airport Departure 🛫",
  // image: tt4,
  // description:
  // "Enjoy a leisurely breakfast at your resort and complete check-out formalities. Depending on your flight schedule, spend your last hours doing some last-minute souvenir shopping or taking a final dip in the sea. Board your private air-conditioned transfer to Krabi / Phuket International Airport for your flight back home, carrying unforgettable memories of your grand Thailand journey! (Breakfast included)",
  // },
  // ],
  // inclusions: [
  // "International round-trip airfare (Ex-Bengaluru / India)",
  // "Domestic airfare from Bangkok to Phuket (with checked baggage allowance)",
  // "8 nights accommodation in handpicked 3/4 Star Hotels (3N Pattaya + 1N Bangkok + 2N Phuket + 2N Krabi)",
  // "All meals included: Daily breakfasts, lunches, and dinners as per itinerary",
  // "Bangkok (BKK) Airport pickup and Krabi / Phuket Airport departure transfer in private AC vehicle",
  // "Enroute Tiger Topia visit with entry ticket included",
  // "Coral Island tour by high-speed speedboat with beach lunch",
  // "Evening Alcazar Cabaret Show with private transfers and entry ticket",
  // "Pattaya City Tour: Big Buddha Temple & world-famous Gems Gallery visit",
  // "Pattaya Floating Market visit with entry ticket and traditional rowing boat ride",
  // "Bangkok Temple Tour: Golden Buddha (Wat Traimit) & Marble Buddha (Wat Benchamabophit)",
  // "Chao Phraya River luxury dinner cruise with private transfer, international buffet & live music",
  // "Full-day Phi Phi Islands & Maya Bay tour by speedboat with buffet lunch & snorkeling equipment",
  // "Phuket to Krabi inter-city transfer with enroute Phuket Old Town half-day city tour",
  // "Full-day Krabi 4 Islands tour by speedboat with beach lunch and snorkeling gear",
  // "All inter-city & sightseeing transfers between destinations in comfortable AC vehicles",
  // "English-speaking tour guide & round-the-clock local coordinator assistance throughout",
  // ],
  // exclusions: [
  // "National Park entrance fees for Phi Phi and Krabi islands (payable directly on site, per Thai regulation)",
  // "Optional water sports at Coral Island & Phi Phi (parasailing, scuba diving, undersea walking)",
  // "GST – 5% government service tax",
  // "TCS – 2% (refundable tax credit)",
  // "Travel and medical insurance",
  // "Personal expenses, laundry, tips, and minibar charges",
  // "Early check-in and late check-out charges at hotels",
  // ],
  // hotels: [
  // { city: "Pattaya", stay: "3/4 Star Hotels", nights: "3 nights" },
  // { city: "Bangkok", stay: "3/4 Star Hotels", nights: "1 night" },
  // { city: "Phuket", stay: "3/4 Star Hotels", nights: "2 nights" },
  // { city: "Krabi", stay: "3/4 Star Hotels", nights: "2 nights" },
  // ],
  // experiences: [
  // "Tiger Topia encounters and VIP seats at the world-renowned Alcazar Cabaret",
  // "Speedboating to Coral Island and cruising the Pattaya Floating Market",
  // "Golden & Marble Buddha temples and luxury candlelit Chao Phraya dinner cruise",
  // "Cruising into Maya Bay and swimming in the emerald waters of Pileh Lagoon",
  // "Heritage walking tour through Sino-Portuguese Phuket Old Town",
  // "Walking the Tup Island sandbar and swimming at Krabi's 4 iconic islands",
  // ],
  // importantInfo: [
  // "Passport must have a minimum validity of 6 months from the date of departure with at least 2 blank pages.",
  // "Thailand offers visa exemption / visa on arrival for Indian passport holders — our team assists with all entry requirements.",
  // "Dress code for Bangkok temples: shoulders and knees must be respectfully covered.",
  // "National park fees for Phi Phi and Krabi islands are collected in cash on site by Thai authorities.",
  // "Carry swimwear, dry clothes, waterproof phone pouch, sunscreen, and beach towels for island-hopping days.",
  // ],
  // cancellation: [
  // "30+ days before departure: 20% of trip cost retained",
  // "15–29 days before departure: 50% of trip cost retained",
  // "Within 14 days: non-refundable",
  // "Flight tickets and show entry vouchers are non-refundable once issued.",
  // ],
  // faqs: [
  // { q: "Are Indian vegetarian and Jain meals available throughout this tour?", a: "Yes, Indian meals (both vegetarian and non-vegetarian) are pre-arranged for lunches and dinners across Pattaya, Bangkok, Phuket, and Krabi, including on the Chao Phraya cruise and island excursions." },
  // { q: "How do we travel between Bangkok, Phuket, and Krabi?", a: "The transfer from Bangkok to Phuket is via a short domestic flight (approx. 1 hour 20 minutes), while the transfer from Phuket to Krabi is a scenic overland drive (approx. 2.5 to 3 hours) with our guided Phuket Old Town city tour enroute." },
  // { q: "Is this package suitable for families with children and senior citizens?", a: "Yes! With private air-conditioned vehicles, comfortable 3/4 star accommodations, all meals pre-arranged, and a well-balanced pace, it is our most popular comprehensive Thailand family holiday." },
  // { q: "Can we add extra nights or customize the stay?", a: "Absolutely. We can easily adjust the number of nights in Phuket, Krabi, or Bangkok based on your preferences." },
  // ],
  // featured: true,
  // },

  {
    slug: "andaman-escape",
    name: "Andaman Escape",
    destination: "Andaman Islands",
    region: "Domestic",
    category: "Domestic",
    duration: "4N / 5D",
    nights: 4,
    tripType: "Domestic · Couples & Families",
    styles: ["Private", "Honeymoon", "Family"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Oct – May",
    price: 0,
    priceLabel: "Price on Request",
    imageId: 36928174,
    galleryIds: [7898444, 7898438, 39182453, 4428274],
    tagline: "Turquoise water, white sand and easy island days",
    description:
      "Port Blair's history, Havelock's Radhanagar sunset and a glass-bottom boat ride over coral gardens — the classic Andaman short break.",
    overview:
      "Five days in the islands with the logistics handled: ferries, permits, entry tickets and airport transfers. Slow beach mornings, one snorkelling session and the best sunset in India at Radhanagar Beach.",
    highlights: [
      "Sunset at Radhanagar Beach, Havelock",
      "Snorkelling over coral gardens at Elephant Beach",
      "Glass-bottom boat ride for non-swimmers",
      "Cellular Jail light & sound show in Port Blair",
    ],
    itinerary: [
      { day: "Day 01", title: "Arrive Port Blair", description: "Airport pickup, hotel check-in and an evening at Corbyn's Cove." },
      { day: "Day 02", title: "Port Blair → Havelock", description: "Morning ferry to Havelock, check-in and sunset at Radhanagar Beach." },
      { day: "Day 03", title: "Havelock", description: "Elephant Beach snorkelling trip or a relaxed Kalapathar beach day." },
      { day: "Day 04", title: "Havelock → Port Blair", description: "Ferry back, Cellular Jail light & sound show and local shopping." },
      { day: "Day 05", title: "Departure", description: "Breakfast and airport transfer." },
    ],
    inclusions: [
      "4 nights in 3–4★ resorts (2 Port Blair, 2 Havelock)",
      "Daily breakfast",
      "All inter-island ferries in premium class",
      "Airport and jetty transfers in private vehicles",
      "Snorkelling trip with gear and instructor",
      "Entry tickets and permits",
    ],
    exclusions: [
      "Flights to and from Port Blair",
      "Lunches and dinners",
      "Water sports such as scuba diving and sea walking",
      "Travel insurance",
      "Personal expenses",
    ],
    hotels: [
      { city: "Port Blair", stay: "3/4 Star Hotels", nights: "2 nights" },
      { city: "Havelock", stay: "3/4 Star Hotels", nights: "2 nights" },
    ],
    experiences: [
      "Glass-bottom boat ride",
      "Bioluminescence night kayak (seasonal)",
      "Optional scuba diving discovery dive",
      "Seafood dinner by the beach",
    ],
    importantInfo: [
      "Ferry schedules are issued by the island administration and can change with sea conditions.",
      "Carry a valid photo ID — permits are checked at the Port Blair airport.",
      "Reef-safe sunscreen is required at most beaches.",
    ],
    cancellation: [
      "21+ days before departure: 20% of trip cost retained",
      "8–20 days before departure: 50% of trip cost retained",
      "Within 7 days: non-refundable",
      "Ferry tickets are non-refundable once issued.",
    ],
    faqs: [
      { q: "Is Andaman good for honeymooners?", a: "It's one of our most requested honeymoon destinations — quiet beaches, private resorts and no long travel days." },
      { q: "How do we get there from Bengaluru?", a: "Direct flights to Port Blair run from Bengaluru and Chennai; we'll book the routing that suits your dates." },
      { q: "Is it safe for families with kids?", a: "Yes. Radhanagar and Elephant Beach are gentle, and we pace the trip so there's downtime each afternoon." },
    ],
    featured: true,
  },
  // {
  //   slug: "rajasthan-explorer",
  //   name: "Rajasthan Explorer",
  //   destination: "Rajasthan",
  //   region: "Domestic",
  //   category: "Domestic",
  //   duration: "6N / 7D",
  //   nights: 6,
  //   tripType: "Domestic · Family & Group",
  //   styles: ["Group Tour", "Family", "Private"],
  //   startingCity: "Bengaluru (BLR)",
  //   bestTime: "Oct – Mar",
  //   price: 54000,
  //   priceLabel: "₹54,000",
  //   imageId: 32261806,
  //   galleryIds: [18881277, 19446861, 34927924, 31836726],
  //   tagline: "Forts, palaces and desert nights under the stars",
  //   description:
  //     "Jaipur's pink-city palaces, Jodhpur's blue lanes, a camel sunset in Jaisalmer's Thar desert and Udaipur's lakeside calm.",
  //   overview:
  //     "A seven-day royal circuit across Rajasthan's four most photogenic cities, with heritage hotels, folk performances and a night in a desert camp. Long drives are broken up with stops at stepwells, temples and village craft studios.",
  //   highlights: [
  //     "Amber Fort jeep ride and the Sheesh Mahal mirror hall",
  //     "Sunset camel safari and desert camp night in Jaisalmer",
  //     "Boat ride on Lake Pichola at sunset",
  //     "Folk music and Kalbelia dance performance",
  //   ],
  //   itinerary: [
  //     { day: "Day 01", title: "Arrive Jaipur", description: "Airport pickup, hotel check-in and an evening at Bapu Bazaar." },
  //     { day: "Day 02", title: "Jaipur", description: "Amber Fort, Hawa Mahal, City Palace and Jantar Mantar." },
  //     { day: "Day 03", title: "Jaipur → Jodhpur", description: "Drive via Ajmer, evening at Mehrangarh Fort and the clock tower market." },
  //     { day: "Day 04", title: "Jodhpur → Jaisalmer", description: "Drive to the golden city, Patwon Ki Haveli and a Gadisar Lake sunset." },
  //     { day: "Day 05", title: "Jaisalmer Desert", description: "Sam dunes camel safari, desert camp night with folk performances." },
  //     { day: "Day 06", title: "Jaisalmer → Udaipur", description: "Long scenic drive, evening boat ride on Lake Pichola." },
  //     { day: "Day 07", title: "Departure", description: "City Palace visit, shopping and transfer to Udaipur airport." },
  //   ],
  //   inclusions: [
  //     "6 nights in heritage and 4★ hotels plus one desert camp",
  //     "Daily breakfast and dinner",
  //     "All inter-city transfers in private AC vehicles",
  //     "Camel safari and desert camp night with cultural programme",
  //     "English-speaking guide at major monuments",
  //     "Monument entry tickets at listed sites",
  //   ],
  //   exclusions: [
  //     "Flights to Jaipur and from Udaipur",
  //     "Lunches and beverages",
  //     "Camera fees at monuments and museums",
  //     "Travel insurance",
  //     "Optional activities and personal expenses",
  //   ],
  //   hotels: [
  //     { city: "Jaipur", stay: "Heritage haveli hotel", nights: "2 nights" },
  //     { city: "Jodhpur", stay: "4★ hotel near the fort", nights: "1 night" },
  //     { city: "Jaisalmer", stay: "Desert camp with Swiss tents", nights: "1 night" },
  //     { city: "Udaipur", stay: "Lakeside heritage hotel", nights: "2 nights" },
  //   ],
  //   experiences: [
  //     "Block-printing workshop in Bagru",
  //     "Rooftop dinner overlooking Mehrangarh Fort",
  //     "Vintage car museum visit (optional)",
  //     "Rajasthani thali cooking demo",
  //   ],
  //   importantInfo: [
  //     "This is a road trip with drives of 4–6 hours on two days.",
  //     "Winters (Nov–Feb) get cold in the desert — carry a light jacket.",
  //     "Most forts involve uneven steps and steep climbs.",
  //   ],
  //   cancellation: [
  //     "30+ days before departure: 20% of trip cost retained",
  //     "15–29 days before departure: 50% of trip cost retained",
  //     "Within 14 days: non-refundable",
  //     "Hotel deposits are non-refundable during peak season.",
  //   ],
  //   faqs: [
  //     { q: "Can we start and end in the same city?", a: "Yes — we can run the circuit in reverse or arrange a domestic flight to close the loop." },
  //     { q: "Is Rajasthan suitable for senior citizens?", a: "We'd recommend a slower version with fewer drive days and earlier hotel check-ins." },
  //     { q: "What should we pack?", a: "Comfortable walking shoes, modest clothing, sunscreen and a light jacket for desert nights." },
  //   ],
  //   featured: true,
  // },
  {
    slug: "masai-mara-safari",
    name: "Masai Mara Safari",
    destination: "Kenya",
    region: "International",
    category: "Safari",
    duration: "5N / 4D",
    nights: 5,
    tripType: "Safari · Group & Private",
    styles: ["Group Tour", "Private", "Safari"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Jul – Oct (migration)",
    price: 0,
    priceLabel: "Price on Request",
    imageId: 14074141,
    galleryIds: [19530818, 28708299, 16448674, 36702542],
    tagline: "The great migration, up close",
    description:
      "Five days in the Masai Mara with dawn and dusk game drives, a hot-air balloon option over the plains and nights in a tented camp under African stars.",
    overview:
      "A classic first safari. Four full days in the Mara with an expert driver-guide, timed around the migration crossings in season, plus a relaxed day at Lake Naivasha to open and close the trip. Small groups, pop-top vehicles and unlimited photography time.",
    highlights: [
      "Dawn and dusk game drives in the Masai Mara",
      "Optional hot-air balloon safari over the plains",
      "Visit to a Maasai community village",
      "Boat safari and walking safari at Lake Naivasha",
    ],
    itinerary: [
      { day: "Day 01", title: "Arrive Nairobi", description: "Airport pickup, hotel night and a safari briefing over dinner." },
      { day: "Day 02", title: "Nairobi → Masai Mara", description: "Drive to the Mara, afternoon game drive en route, camp check-in." },
      { day: "Day 03", title: "Full Day Mara", description: "Dawn drive, bush breakfast, full-day game viewing and a sundowner." },
      { day: "Day 04", title: "Mara → Lake Naivasha", description: "Morning drive out of the reserve, afternoon boat safari and walking trail." },
      { day: "Day 05", title: "Nairobi & Departure", description: "Return to Nairobi, optional giraffe centre visit and airport transfer." },
    ],
    inclusions: [
      "5 nights: 1 Nairobi hotel, 3 Mara tented camp, 1 Naivasha lodge",
      "All meals on safari (breakfast, lunch, dinner)",
      "Game drives in a pop-top 4x4 with a professional driver-guide",
      "Park entry and conservancy fees",
      "Boat safari and guided walk at Lake Naivasha",
      "Airport and reserve transfers",
    ],
    exclusions: [
      "International airfare",
      "Kenya e-visa fee and travel insurance",
      "Hot-air balloon safari (optional add-on)",
      "Maasai village visit fee",
      "Drinks, tips and personal expenses",
    ],
    hotels: [
      { city: "Nairobi", stay: "4★ hotel", nights: "1 night" },
      { city: "Masai Mara", stay: "Luxury tented camp", nights: "3 nights" },
      { city: "Lake Naivasha", stay: "Lodge on the lake", nights: "1 night" },
    ],
    experiences: [
      "Bush breakfast in the middle of the reserve",
      "Sundowner drinks at a viewpoint",
      "Big-cat tracking with your guide",
      "Optional balloon safari with champagne breakfast",
    ],
    importantInfo: [
      "Yellow fever and malaria precautions are recommended — consult your doctor before travel.",
      "Game viewing is never guaranteed; your guide will position you for the best chances.",
      "Safari vehicles have limited space; soft duffel bags are preferred over hard suitcases.",
    ],
    cancellation: [
      "60+ days before departure: 25% of trip cost retained",
      "30–59 days before departure: 50% of trip cost retained",
      "Within 29 days: non-refundable",
      "Camp and conservancy fees are non-refundable once confirmed.",
    ],
    faqs: [
      { q: "When is the great migration?", a: "Herds are usually in the Mara from July to October, with river crossings most common in August and September." },
      { q: "Is Kenya safe for Indian families?", a: "Yes — with a guided itinerary it's very comfortable, and we adjust the pace for children and senior travellers." },
      { q: "Do you arrange the visa?", a: "We provide complete documentation support for the Kenya e-visa; the application is filed in your name." },
    ],
    featured: true,
  },
  {
    slug: "bali-escape",
    name: "Island of Dreams",
    destination: "Bali",
    region: "International",
    category: "International",
    duration: "5N / 6D",
    nights: 5,
    tripType: "International · Group & Private",
    styles: ["Group Tour", "Family", "Adventure", "Honeymoon"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Year-Round · Apr – Oct",
    price: 0,
    priceLabel: "Price on Request",
    mealPlan: "Meals as specified",
    imageId: tbMain,
    galleryIds: [tb1, tb2, tb3, tb4],
    tagline: "Tanjung Benoa Watersports, Uluwatu Kecak Dance, Nusa Penida, Tanah Lot & Kintamani Ubud",
    description:
      "Experience the ultimate 6-day Bali island adventure — Tanjung Benoa watersports (banana boat, parasailing, jet ski), Uluwatu sunset Kecak fire dance, iconic temples of Taman Ayun, Ulun Danu & Tanah Lot, thrilling Nusa Penida island cruise, and Kintamani volcano with Ubud Palace & art markets.",
    overview:
      "An exhilarating 6-day, 5-night tropical Bali holiday packed with vibrant ocean thrills, world-famous cliff temples, volcanic vistas, and sacred island heritage. From adrenaline-pumping watersports at Tanjung Benoa and the mesmerizing Kecak fire dance on Uluwatu's cliffs to the dramatic sea temples of Ulun Danu and Tanah Lot, sailing to Nusa Penida's breathtaking Kelingking cliffs, and exploring Kintamani's volcano viewpoints and Ubud's artisan markets — every private transfer, stay, excursion, and ticket is seamlessly organized.",
    highlights: [
      "Tanjung Benoa water sports adventure: Banana Boat, Tandem Parasailing & Jet Ski",
      "Iconic Uluwatu cliff temple visit with sunset Kecak & Fire Dance performance",
      "Full-day Nusa Penida Island speedboat excursion (Kelingking Beach, Angel's Billabong & Broken Beach)",
      "Scenic Bali Temple Tour: Royal Taman Ayun, Ulun Danu Beratan on Lake Bratan & oceanfront Tanah Lot",
      "Kintamani volcano adventure with panoramic views of Mount Batur and crater lake",
      "Ubud cultural experience: Ubud Royal Palace, vibrant Ubud Art Market & lush scenery",
      "Comfortable stays in handpicked 4★ hotels/resorts with meals as specified",
      "Private AC transfers for all airport pickups, drops, and sightseeing excursions",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival in Bali (DPS) ➡️ Private Transfer to Kuta & Leisure 🌴",
        description:
          "Arrive at Ngurah Rai International Airport (DPS) in Bali, where our warm Travelbees representative greets you with a traditional welcome. Enjoy a comfortable private air-conditioned transfer to your hotel in Kuta. Complete check-in formalities and settle into your stylish accommodation. Spend the rest of the day at leisure — relax by the swimming pool, stroll along Kuta's bustling beach promenade, or explore local cafés and lively night markets at your own pace. Overnight stay in Kuta.",
        meals: "Meals as specified",
      },
      {
        day: "Day 02",
        title: "Tanjung Benoa Watersports, GWK & Uluwatu Sunset Kecak Fire Dance 🔥",
        description:
          "Get ready for an action-packed day filled with coastal adventure, culture, and breathtaking ocean views! After breakfast, head to Tanjung Benoa in Nusa Dua for exhilarating water sports: zoom across the waves on a Banana Boat ride, take to the skies with Tandem Parasailing for bird's-eye coastal vistas, and feel the adrenaline on a Jet Ski experience. Enjoy an optional visit to Garuda Wisnu Kencana (GWK) Cultural Park, home to the magnificent 122-meter statue of Lord Vishnu. In the late afternoon, visit the iconic Uluwatu Temple, dramatically perched on a 70-meter cliff overlooking the Indian Ocean. Witness the mesmerizing Kecak and Fire Dance performance set against the backdrop of a spectacular sunset. Overnight stay in Kuta.",
        meals: "Meals as specified",
      },
      {
        day: "Day 03",
        title: "Temple Tour — Taman Ayun, Ulun Danu Beratan & Tanah Lot Sunset 🛕",
        description:
          "Fuel up with breakfast before embarking on a scenic cultural temple tour across Bali. Begin at the royal Taman Ayun Temple in Mengwi, famed for its elegant multi-tiered shrines, lotus ponds, and manicured gardens. Continue uphill to the cool Bedugul highlands to visit the iconic Ulun Danu Beratan Temple, floating serenely on the waters of Lake Bratan against mist-covered mountains. In the afternoon, journey to the world-famous Tanah Lot Temple, perched on an offshore rocky outcrop in the sea. Watch waves crash against the temple walls as the golden sun dips into the ocean. Return for an overnight stay in Kuta.",
        meals: "Meals as specified",
      },
      {
        day: "Day 04",
        title: "Nusa Penida Island Adventure — Kelingking, Broken Beach & Angel's Billabong 🚤",
        description:
          "After an early breakfast, transfer to Sanur Harbour and board a high-speed boat to Nusa Penida Island. Embark on an unforgettable island adventure exploring Nusa Penida's most jaw-dropping coastal wonders: marvel at the world-famous T-Rex cliff at Kelingking Beach, capture dramatic photographs at the natural stone arch of Broken Beach (Pasih Uug), and gaze into the emerald infinity pool of Angel's Billabong. Enjoy an included island lunch with panoramic ocean views, followed by time to relax by the crystal-clear waters of Crystal Bay. In the late afternoon, return by speedboat to the Bali mainland and transfer to your hotel. Overnight stay in Kuta.",
        meals: "Meals as specified",
      },
      {
        day: "Day 05",
        title: "Kintamani Volcano, Ubud Palace & Ubud Art Market Exploration 🌋",
        description:
          "Start your morning with breakfast, then journey into the scenic highlands of Kintamani. Gaze upon sweeping panoramic viewpoints of the active Mount Batur volcano and its shimmering crater lake. Stop at a traditional Balinese coffee plantation to sample aromatic spices, herbal teas, and authentic Luwak coffee. In the afternoon, descend to the cultural heartland of Ubud. Tour the historic Ubud Royal Palace (Puri Saren Agung) to admire intricate Balinese stone carvings, then browse the vibrant stalls of the Ubud Traditional Art Market for handcrafted souvenirs, paintings, and woven crafts. Return to your hotel for an overnight stay in Kuta.",
        meals: "Meals as specified",
      },
      {
        day: "Day 06",
        title: "Farewell Bali ➡️ Ngurah Rai Airport Departure ✈️",
        description:
          "Bid farewell to the beautiful island of Bali, taking home unforgettable memories and photographs of your tropical getaway. Enjoy breakfast at the resort and complete check-out formalities. Meet your driver and proceed with a comfortable private transfer to Ngurah Rai International Airport for your departure flight back home.",
        meals: "Meals as specified",
      },
    ],
    inclusions: [
      "International round-trip flights (available on request with best fares)",
      "5 nights accommodation in handpicked 4★ hotels/resorts in Kuta / South Bali with meals as specified",
      "Private AC vehicle for all airport transfers, drops, and sightseeing excursions",
      "Tanjung Benoa water sports package: Banana Boat Ride, Tandem Parasailing & Jet Ski Experience",
      "Full-day Nusa Penida Island tour by high-speed boat with lunch and island transport",
      "Full-day temple tour: Taman Ayun, Ulun Danu Beratan & Tanah Lot Temple entry tickets",
      "Uluwatu Cliff Temple entry and reserved sunset Kecak & Fire Dance ticket",
      "Kintamani tour with Mount Batur & crater lake viewpoints",
      "Ubud cultural tour: Ubud Royal Palace and Ubud Traditional Art Market",
      "English-speaking professional local tour guide and driver assistance throughout",
    ],
    exclusions: [
      "Indonesia Visa on Arrival (approx. 500,000 IDR / ~₹2,700, payable at airport)",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
      "Meals other than specified in the itinerary",
      "Optional visit entry to GWK Cultural Park",
      "Personal expenses, optional tours, camera fees, laundry, and tips",
      "Travel and medical insurance",
    ],
    hotels: [
      { city: "Kuta / South Bali", stay: "3/4 Star Hotels", nights: "5 nights" },
    ],
    experiences: [
      "Tandem parasailing, banana boat & jet ski thrills at Tanjung Benoa",
      "Sunset Kecak and Fire Dance on the 70-meter cliff edge of Uluwatu Temple",
      "Speedboat cruise to Nusa Penida's iconic T-Rex shaped Kelingking Beach",
      "Lake-floating Ulun Danu Beratan temple and sunset at Tanah Lot",
      "Mount Batur volcanic vistas and shopping in Ubud's artisan markets",
    ],
    importantInfo: [
      "Passport must have a minimum validity of 6 months from the date of departure with at least 2 blank pages.",
      "Indonesia provides 30-day Visa on Arrival for Indian passport holders (approx. 500,000 IDR).",
      "Carry swimwear, dry clothes, waterproof phone pouch, and beach towels for watersports and Nusa Penida.",
      "Appropriate temple attire (sarong and sash) is provided or required at Balinese holy temples.",
    ],
    cancellation: [
      "30+ days before departure: 20% of trip cost retained",
      "15–29 days before departure: 50% of trip cost retained",
      "Within 14 days: non-refundable",
      "Boat excursions and event entry vouchers are non-refundable once issued.",
    ],
    faqs: [
      { q: "Are Indian vegetarian and Jain meals available in Bali?", a: "Yes, Kuta, Seminyak, Nusa Dua, and Ubud have numerous pure vegetarian and Indian restaurants serving North and South Indian cuisines." },
      { q: "Can we upgrade to a private pool villa during this tour?", a: "Yes, we can easily upgrade your stay to a private luxury pool villa in Seminyak, Kuta, or Ubud on request." },
      { q: "Is the Nusa Penida tour suitable for families?", a: "Yes, the speedboat ride is comfortable and life jackets are provided. Guided private vehicles accompany you throughout the island." },
      { q: "Can we customize or add extra nights to this itinerary?", a: "Absolutely. You can add extra nights in Ubud for rainforest relaxation, or head to the Gili Islands for snorkeling." },
    ],
    featured: true,
  },
  {
    slug: "singapore-highlights",
    name: "Singapore — City & Sentosa Island",
    destination: "Singapore",
    region: "International",
    category: "International",
    duration: "4N / 5D",
    nights: 4,
    tripType: "International · Family & Leisure",
    styles: ["Family", "Group Tour", "Private"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Year-Round",
    price: 0,
    priceLabel: "Price on Request",
    imageId: 18662417,
    galleryIds: [433942, 1008155, 33209430],
    tagline: "Futuristic gardens, Sentosa fun and world-class street food",
    description:
      "Gardens by the Bay light show, Marina Bay Sands skyline, Universal Studios Singapore and thrilling cable car rides in Sentosa.",
    overview:
      "Experience the ultramodern marvel of the Lion City across 5 fun-filled days. From the glowing Supertree Grove and flower domes to Hollywood movie magic at Universal Studios and panoramic harbour views, this trip is ideal for families and first-timers alike.",
    highlights: [
      "Full-day Universal Studios Singapore pass with blockbuster rides",
      "Gardens by the Bay (Flower Dome, Cloud Forest & Supertree Rhapsody)",
      "Sentosa cable car ride, S.E.A. Aquarium, and Wings of Time light show",
      "Marina Bay Sands SkyPark observation deck access",
    ],
    itinerary: [
      { day: "Day 01", title: "Arrive Singapore & Night Safari", description: "Changi Airport welcome, hotel check-in, and an evening tram ride through the world's first Night Safari." },
      { day: "Day 02", title: "City Tour & Gardens by the Bay", description: "Merlion Park, Chinatown, Marina Bay SkyPark, and the dazzling evening Garden Rhapsody light show." },
      { day: "Day 03", title: "Universal Studios Singapore", description: "Immerse yourself in thrilling rides, rollercoasters, and movie sets across 6 themed zones on Sentosa." },
      { day: "Day 04", title: "Sentosa Island Discoveries", description: "Visit S.E.A. Aquarium, Madame Tussauds, and watch the spectacular Wings of Time fireworks show." },
      { day: "Day 05", title: "Jewel Changi & Departure", description: "Morning shopping at Orchard Road, witness the indoor Rain Vortex waterfall at Jewel Changi, and depart." },
    ],
    inclusions: [
      "4 nights in a 4★ central hotel with breakfast",
      "Universal Studios Singapore one-day ticket",
      "Gardens by the Bay double conservatory tickets",
      "Night Safari tram ride and show admissions",
      "All airport and attraction transfers in AC vehicles",
    ],
    exclusions: ["International airfare", "Singapore e-visa fee", "Meals other than breakfast"],
    hotels: [{ city: "Singapore", stay: "3/4 Star Hotels", nights: "4 nights" }],
    experiences: ["Supertree night light show", "Universal Studios rides", "Jewel Changi Rain Vortex"],
    importantInfo: ["Singapore requires an e-visa prior to departure; our team assists with the documentation."],
    cancellation: ["30+ days: 20% retained", "15–29 days: 50% retained", "Under 14 days: non-refundable"],
    faqs: [
      { q: "Is this package suitable for toddlers and elders?", a: "Yes, Singapore is stroller and wheelchair friendly everywhere with seamless transport." },
    ],
    featured: true,
  },
  {
    slug: "dubai-explorer",
    name: "Dubai & Abu Dhabi — All-Inclusive City & Desert Experience",
    destination: "Dubai",
    region: "International",
    category: "International",
    duration: "5N / 6D",
    nights: 5,
    tripType: "International · All Inclusive",
    styles: ["All Inclusive", "Family", "Luxury", "Group Tour"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Nov – Mar",
    price: 0,
    priceLabel: "Price on Request",
    advancePayment: 45000,
    imageId: dubaiImg,
    galleryIds: [17645589, 28350360, 12565188, 4857556, 20492224],
    tagline: "Burj Khalifa, Desert Safari, Abu Dhabi Grand Mosque & BAPS Temple",
    description:
      "All-inclusive 6-day Dubai & Abu Dhabi holiday featuring Creek Dhow Cruise, 4x4 Desert Safari with BBQ dinner, Burj Khalifa 124th floor, Abu Dhabi City Tour with Grand Mosque & BAPS Hindu Temple, and Miracle Garden / Global Village.",
    overview:
      "Experience the pinnacle of Arabian luxury and futuristic marvels on this 6-day all-inclusive tour. Sail along Dubai Creek on a traditional Dhow with dinner, crash across rolling red dunes in a 4x4 during an evening desert safari, stand atop the 124th floor of Burj Khalifa, discover the cultural splendour of Abu Dhabi including the Sheikh Zayed Grand Mosque and BAPS Hindu Temple, and immerse yourself in the floral wonders of Miracle Garden or cultural pavilions of Global Village — all with seamless private (PVT) transfers.",
    highlights: [
      "Round-trip international flights included",
      "At The Top, Burj Khalifa (124th Floor Non-Prime Time) with Dubai Mall & Fountain Show",
      "Evening Desert Safari with BBQ Dinner by 4x4 Vehicle at Premium Camp (PVT)",
      "Creek Dhow Cruise Dinner with scenic views and transfers (PVT)",
      "Full-Day Abu Dhabi City Tour + Sheikh Zayed Grand Mosque + BAPS Hindu Temple + Ferrari World photo stop (PVT)",
      "Miracle Garden / Global Village with entry tickets and transfers",
      "All tours and airport transfers on Private (PVT) basis",
      "All-inclusive package with meals, admissions, and 5 nights in 4★ / 5★ hotels",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Airport Transfer & Creek Dhow Cruise Dinner (PVT)",
        image: 28350360,
        description:
          "Arrive at Dubai International Airport where our representative welcomes you for a private transfer to your hotel. Settle in and relax. In the evening, proceed for a delightful Creek Dhow Cruise Dinner with private transfers. Sail through historic Dubai Creek aboard a traditionally decorated wooden dhow, enjoying an international buffet dinner, tanoura dance performance, and sparkling waterfront views. (PVT Transfer)",
      },
      {
        day: "Day 02",
        title: "Evening Desert Safari with BBQ Dinner (PVT)",
        image: 12565188,
        description:
          "Morning at leisure to unwind or shop. In the afternoon, board your 4x4 vehicle for an adrenaline-pumping Desert Safari across golden sand dunes. Enjoy thrilling dune bashing, sandboarding, and sunset photo stops. Arrive at the Premium Desert Camp for camel riding, henna painting, live belly dancing, fire shows, and tanoura performances, culminating in a lavish multi-course barbecue dinner under the desert stars. (PVT Transfer)",
      },
      {
        day: "Day 03",
        title: "Dubai City Tour, Dubai Mall & Burj Khalifa (PVT)",
        image: 17645589,
        description:
          "Embark on a half-day morning Dubai City Tour covering prominent landmarks. Later, head to Dubai Mall — the world's largest shopping destination. Witness the spellbinding Dubai Fountain musical choreography and ascend to the 124th Floor (Non-Prime Time) of the iconic Burj Khalifa for breathtaking 360-degree panoramic views of Dubai's skyline and coastline. (PVT Transfer)",
      },
      {
        day: "Day 04",
        title: "Abu Dhabi Tour, Grand Mosque & BAPS Temple (PVT)",
        image: 20492224,
        description:
          "Set out on a comprehensive full-day tour to Abu Dhabi, the UAE capital. Marvel at the architectural masterpiece of the Sheikh Zayed Grand Mosque with its 82 white marble domes and reflective pools. Visit the newly inaugurated, intricately hand-carved BAPS Hindu Temple (Note: BAPS closed on Mondays). Conclude with a scenic drive along the Corniche and an exciting photo stop outside Ferrari World on Yas Island before returning to Dubai. (PVT Transfer)",
      },
      {
        day: "Day 05",
        title: "Miracle Garden & Global Village with Transfers",
        image: 4857556,
        description:
          "Delight your senses with a visit to the Dubai Miracle Garden, the world's largest natural flower garden featuring over 150 million blooming flowers sculpted into whimsical planes, castles, and arches, followed by Global Village — a massive open-air cultural and entertainment festival showcasing pavilions from around the globe with shopping, street food, and live shows. Tickets and transfers included.",
      },
      {
        day: "Day 06",
        title: "Hotel Check-Out & Airport Departure (PVT)",
        image: 28350360,
        description:
          "Savor breakfast at your hotel and spend your remaining time packing or picking up last-minute souvenirs. Complete hotel check-out formalities and board your private vehicle for a comfortable transfer to Dubai International Airport for your departure flight back home, carrying cherished memories of your Dubai journey! (PVT Transfer)",
      },
    ],
    inclusions: [
      "Round-trip international flights from Bengaluru / India",
      "5 nights accommodation in 4★ / 5★ hotels with daily breakfast",
      "All-inclusive meal plan (Breakfast, Lunch & Dinner)",
      "Return Dubai International Airport transfers on Private (PVT) basis",
      "Creek Dhow Cruise with buffet dinner & private transfers",
      "Evening 4x4 Desert Safari with BBQ dinner at Premium Camp (PVT)",
      "Half-day morning Dubai City Tour with private transfers",
      "Burj Khalifa At The Top (124th Floor Non-Prime Time) entry tickets",
      "Dubai Mall visit with Dubai Fountain show experience",
      "Full-Day Abu Dhabi City Tour with Sheikh Zayed Grand Mosque (PVT)",
      "BAPS Hindu Temple visit in Abu Dhabi (closed on Mondays)",
      "Ferrari World Abu Dhabi exterior photo stop",
      "Miracle Garden / Global Village entry tickets with transfers",
      "All sightseeing tours and transfers on Private (PVT) basis",
      "UAE tourist visa assistance & travel insurance",
    ],
    exclusions: [
      "Tourism Dirham fee (payable directly by guest at hotel check-in as per UAE law)",
      "Personal expenses (laundry, telephone calls, alcoholic drinks, extra snacks)",
      "Tips and porterage for guides and drivers",
    ],
    hotels: [{ city: "Dubai", stay: "4/5 Star Hotels", nights: "5 nights" }],
    experiences: [
      "Burj Khalifa 124th floor non-prime view",
      "4x4 Desert Dune Bashing & BBQ dinner",
      "Sheikh Zayed Grand Mosque & BAPS Temple",
      "Creek Dhow Dinner Cruise",
      "Miracle Garden & Global Village",
    ],
    importantInfo: [
      "All-inclusive package covering meals, admissions, and private (PVT) transfers.",
      "Fixed group departure: 12 February 2027.",
      "BAPS Hindu Temple in Abu Dhabi is closed for visitors on Mondays.",
      "Modest dress code (covered shoulders and knees, headscarf for women) is mandatory for visiting Sheikh Zayed Grand Mosque.",
      "Burj Khalifa ticket is for non-prime hours (124th floor observatory).",
      "Tourism Dirham fee is standard UAE municipal tax paid directly at hotel check-in.",
    ],
    cancellation: [
      "30+ days before departure: 20% tour cost retained",
      "15–29 days before departure: 50% tour cost retained",
      "Under 14 days before departure: 100% non-refundable",
    ],
    faqs: [
      {
        q: "Are all transfers on private basis?",
        a: "Yes! All airport transfers, city tours, Abu Dhabi excursion, and cruise transfers are on Private (PVT) vehicle basis for maximum comfort and flexibility.",
      },
      {
        q: "What is the dress code for Abu Dhabi Grand Mosque?",
        a: "Guests must wear conservative, non-transparent clothing covering wrists and ankles. Women must also cover their head with a scarf.",
      },
      {
        q: "Is visa included in the package?",
        a: "Yes, UAE tourist visa assistance and mandatory travel insurance are included in this all-inclusive package.",
      },
    ],
    featured: true,
  },
  // {
  //   slug: "europe-swiss-paris",
  //   name: "Switzerland & Paris Explorer",
  //   destination: "Europe",
  //   region: "International",
  //   category: "International",
  //   duration: "7N / 8D",
  //   nights: 7,
  //   tripType: "International · Honeymoon & Scenic",
  //   styles: ["Scenic", "Honeymoon", "Group Tour"],
  //   startingCity: "Bengaluru (BLR)",
  //   bestTime: "Apr – Oct",
  //   price: 245000,
  //   priceLabel: "₹2,45,000",
  //   imageId: 4050794,
  //   galleryIds: [13927802, 16226263],
  //   tagline: "Snowy alpine peaks, scenic rail and Parisian romantic streets",
  //   description:
  //     "Ride panoramic mountain trains to Mount Titlis and Lucerne, cruise Lake Geneva, and spend 3 unforgettable nights strolling along the Seine in Paris.",
  //   overview:
  //     "The definitive dream European itinerary connecting Swiss alpine majesty with the timeless romantic charm of Paris. Ascend snowy glacier peaks, ride revolving cable cars, enjoy a scenic TGV bullet train across the border, and see the Eiffel Tower sparkle by night.",
  //   highlights: [
  //     "Mount Titlis glacier excursion with revolving Rotair cable car and Cliff Walk",
  //     "Lucerne city tour with Chapel Bridge and scenic lake cruise",
  //     "Interlaken and Jungfraujoch 'Top of Europe' excursion option",
  //     "TGV high-speed train journey from Switzerland into Paris",
  //     "Eiffel Tower 2nd floor access & Seine River sightseeing cruise",
  //   ],
  //   itinerary: [
  //     { day: "Day 01", title: "Arrive Zurich ➡️ Lucerne", description: "Arrive in Zurich, scenic train to Lucerne, check-in, and evening stroll by Chapel Bridge." },
  //     { day: "Day 02", title: "Mount Titlis Alpine Adventure", description: "Ride the world's first revolving cable car to 10,000 ft on Titlis; walk across Europe's highest suspension bridge." },
  //     { day: "Day 03", title: "Lucerne ➡️ Interlaken", description: "GoldenPass scenic rail line to Interlaken nestled between Lakes Thun and Brienz." },
  //     { day: "Day 04", title: "Swiss Alps & Lauterbrunnen", description: "Explore the 72 waterfalls of Lauterbrunnen valley and charming car-free village of Grindelwald." },
  //     { day: "Day 05", title: "Interlaken ➡️ Paris via TGV", description: "High-speed rail into Paris; check into hotel and take an evening Seine River sunset cruise." },
  //     { day: "Day 06", title: "Paris City Tour & Eiffel Tower", description: "Champs-Élysées, Arc de Triomphe, Louvre exterior, and ascend the Eiffel Tower 2nd level." },
  //     { day: "Day 07", title: "Montmartre & Palace of Versailles", description: "Explore bohemian Montmartre and Sacré-Cœur, or take a day trip to the Palace of Versailles." },
  //     { day: "Day 08", title: "Departure", description: "Morning café breakfast, stroll through Luxembourg Gardens, and transfer to CDG Airport." },
  //   ],
  //   inclusions: [
  //     "7 nights in 3–4★ hotels (4 nights Switzerland + 3 nights Paris)",
  //     "Daily buffet breakfast",
  //     "Swiss Travel Pass (or point-to-point rail passes)",
  //     "Mount Titlis cable car excursion tickets",
  //     "2nd class TGV high-speed train ticket Switzerland to Paris",
  //     "Eiffel Tower 2nd floor entry and Seine River cruise",
  //   ],
  //   exclusions: ["International airfare", "Schengen visa fees", "City taxes payable at hotels", "Travel insurance"],
  //   hotels: [
  //     { city: "Lucerne / Interlaken", stay: "4★ alpine hotel", nights: "4 nights" },
  //     { city: "Paris", stay: "4★ central hotel", nights: "3 nights" },
  //   ],
  //   experiences: ["Titlis snow fun", "Seine sunset cruise", "Eiffel Tower night view"],
  //   importantInfo: ["Schengen visa applications require biometric submission at VFS appointment centres."],
  //   cancellation: ["45+ days: 25% retained", "30–44 days: 50% retained", "Under 29 days: non-refundable"],
  //   faqs: [{ q: "How early should we apply for the Schengen visa?", a: "We recommend initiating your visa file at least 2–3 months before your intended travel date." }],
  //   featured: true,
  // },
  // {
  //   slug: "kerala-backwaters",
  //   name: "Kerala — Munnar & Alleppey Backwaters",
  //   destination: "Kerala",
  //   region: "Domestic",
  //   category: "Domestic",
  //   duration: "5N / 6D",
  //   nights: 5,
  //   tripType: "Domestic · Couples & Families",
  //   styles: ["Family", "Honeymoon", "Private"],
  //   startingCity: "Bengaluru (BLR)",
  //   bestTime: "Sep – Mar",
  //   price: 38000,
  //   priceLabel: "₹38,000",
  //   imageId: 12950219,
  //   galleryIds: [7898444, 16498513],
  //   tagline: "Misty tea estates, spice plantations and private houseboat stays",
  //   description:
  //     "Wander through rolling green tea gardens in Munnar, encounter wildlife at Periyar, and drift peacefully through palm-fringed canals on an Alleppey houseboat.",
  //   overview:
  //     "God's Own Country in 6 glorious days. Drive through misty mountain curves surrounded by tea estates in Munnar, inhale aromatic spices in Thekkady, and spend a romantic overnight stay on a traditional thatched houseboat floating on the Alleppey backwaters.",
  //   highlights: [
  //     "Overnight stay on a private deluxe houseboat in Alleppey with all Kerala meals",
  //     "Guided walk through tea plantations and Tata Tea Museum in Munnar",
  //     "Spice garden walk and optional Periyar boat safari in Thekkady",
  //     "Historic Fort Kochi Chinese fishing nets and Mattancherry Palace",
  //   ],
  //   itinerary: [
  //     { day: "Day 01", title: "Cochin Arrival ➡️ Munnar", description: "Airport pickup, scenic mountain drive past Cheeyappara Waterfalls, and tea estate resort check-in." },
  //     { day: "Day 02", title: "Munnar Tea Hills", description: "Visit Eravikulam National Park (Nilgiri Tahr), Mattupetty Dam, Echo Point, and tea factory." },
  //     { day: "Day 03", title: "Munnar ➡️ Thekkady", description: "Scenic drive through Western Ghats, spice plantation guided tour, and evening Kathakali cultural show." },
  //     { day: "Day 04", title: "Thekkady ➡️ Alleppey Houseboat", description: "Check into private houseboat at noon, cruise tranquil backwaters, savor authentic Karimeen lunch, and sleep on the water." },
  //     { day: "Day 05", title: "Alleppey ➡️ Cochin", description: "Breakfast on the water, drive to Fort Kochi, explore colonial streets, Santa Cruz Basilica, and Jewish Synagogue." },
  //     { day: "Day 06", title: "Departure", description: "Last-minute spice and banana chips shopping, and transfer to Cochin Airport." },
  //   ],
  //   inclusions: [
  //     "4 nights in handpicked 4★ resorts + 1 night private deluxe houseboat",
  //     "Daily breakfast at resorts and all meals (lunch, dinner, breakfast) on houseboat",
  //     "Private AC sedan / SUV for all transfers and sightseeing throughout",
  //     "Spice plantation walk and tea museum tickets",
  //   ],
  //   exclusions: ["Airfare to/from Cochin", "Lunches and dinners at hotels", "Personal expenses and boat safari tickets"],
  //   hotels: [
  //     { city: "Munnar", stay: "4★ tea valley resort", nights: "2 nights" },
  //     { city: "Thekkady", stay: "4★ spice village resort", nights: "1 night" },
  //     { city: "Alleppey", stay: "Private AC deluxe houseboat", nights: "1 night" },
  //     { city: "Cochin", stay: "4★ heritage hotel", nights: "1 night" },
  //   ],
  //   experiences: ["Houseboat backwater cruise", "Munnar tea gardens", "Kathakali dance performance"],
  //   importantInfo: ["Houseboat AC operates from 9:00 PM to 6:00 AM in standard deluxe boats."],
  //   cancellation: ["30+ days: 15% retained", "15–29 days: 40% retained", "Under 14 days: non-refundable"],
  //   faqs: [{ q: "Can we start this trip by train or flight from Bengaluru?", a: "Yes, Cochin is well connected with frequent 1-hour flights and overnight trains from Bengaluru." }],
  //   featured: true,
  // },
  // {
  //   slug: "kashmir-valley",
  //   name: "Kashmir — Srinagar, Gulmarg & Pahalgam",
  //   destination: "Kashmir",
  //   region: "Domestic",
  //   category: "Domestic",
  //   duration: "5N / 6D",
  //   nights: 5,
  //   tripType: "Domestic · Scenic & Romantic",
  //   styles: ["Honeymoon", "Family", "Scenic"],
  //   startingCity: "Bengaluru (BLR)",
  //   bestTime: "Apr – Oct",
  //   price: 46000,
  //   priceLabel: "₹46,000",
  //   imageId: 16498513,
  //   galleryIds: [14572763, 12233686],
  //   tagline: "Dal Lake shikaras, snow gondolas and pine meadows",
  //   description:
  //     "Wake up to kahwa on a Dal Lake houseboat, soar high on the Gulmarg gondola over snow-dusted peaks, and stroll through Pahalgam's Betaab Valley.",
  //   overview:
  //     "Paradise on earth across 6 breathtaking days. Glide gently past floating gardens on a sunset Shikara ride, ride the world's second-highest cable car in Gulmarg, and walk along the turquoise Lidder River in Pahalgam.",
  //   highlights: [
  //     "Overnight stay on a heritage cedar-wood houseboat on Dal Lake or Nigeen Lake",
  //     "Sunset Shikara ride across Dal Lake and floating flower markets",
  //     "Gulmarg Gondola ride up to Apharwat Peak for snow activities",
  //     "Pahalgam valley excursion (Betaab Valley, Aru Valley & Chandanwari)",
  //     "Mughal Gardens of Srinagar (Shalimar Bagh & Nishat Bagh)",
  //   ],
  //   itinerary: [
  //     { day: "Day 01", title: "Arrive Srinagar & Dal Lake Shikara", description: "Airport pickup, check into traditional houseboat, sip hot saffron kahwa, and take a sunset Shikara cruise." },
  //     { day: "Day 02", title: "Srinagar ➡️ Gulmarg Meadow of Flowers", description: "Drive through apple orchards to Gulmarg, ride the Phase 1 & 2 Gondola to snowline, and enjoy sledging." },
  //     { day: "Day 03", title: "Gulmarg ➡️ Pahalgam Valley of Shepherds", description: "Scenic drive along saffron fields of Pampore to Pahalgam on the banks of Lidder River." },
  //     { day: "Day 04", title: "Pahalgam Valleys Exploration", description: "Hire local cabs to visit scenic Betaab Valley, Aru Valley, and Chandanwari base camp." },
  //     { day: "Day 05", title: "Pahalgam ➡️ Srinagar Mughal Gardens", description: "Return to Srinagar, visit Nishat Bagh, Shalimar Bagh, Chashme Shahi, and shop for pashmina shawls." },
  //     { day: "Day 06", title: "Departure", description: "Early morning floating vegetable market visit (optional), breakfast, and transfer to Srinagar Airport." },
  //   ],
  //   inclusions: [
  //     "4 nights in 4★ premium hotels + 1 night luxury houseboat with breakfast and dinner",
  //     "1-hour private Shikara ride on Dal Lake",
  //     "Private AC vehicle for all transfers and inter-city drives",
  //     "Toll taxes, parking fees, and driver allowances",
  //   ],
  //   exclusions: ["Airfare to/from Srinagar", "Gondola ride tickets (pre-booked online)", "Union cab fees in Pahalgam / pony rides"],
  //   hotels: [
  //     { city: "Srinagar Houseboat", stay: "Luxury heritage houseboat", nights: "1 night" },
  //     { city: "Gulmarg", stay: "4★ alpine resort", nights: "1 night" },
  //     { city: "Pahalgam", stay: "4★ riverside resort", nights: "2 nights" },
  //     { city: "Srinagar", stay: "4★ city hotel", nights: "1 night" },
  //   ],
  //   experiences: ["Dal Lake shikara ride", "Gulmarg gondola snow experience", "Pahalgam riverside walk"],
  //   importantInfo: ["Gulmarg Gondola tickets sell out weeks in advance; we recommend booking them early."],
  //   cancellation: ["30+ days: 20% retained", "15–29 days: 50% retained", "Under 14 days: non-refundable"],
  //   faqs: [{ q: "When can we see snow in Kashmir?", a: "Snow is present in Gulmarg Phase 2 almost year-round, and peak snowfall in the valleys is from December to February." }],
  //   featured: true,
  // },
  {
    slug: "malaysia-highlights",
    name: "Magical Malaysia",
    destination: "Malaysia",
    region: "International",
    category: "International",
    duration: "3N / 4D",
    nights: 3,
    tripType: "International · City & Culture",
    styles: ["Family", "Group Tour", "Private"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "Year-Round",
    price: 0,
    priceLabel: "Price on Request",
    imageId: mmMain,
    galleryIds: [mm1, mm2, mm3, mm4],
    tagline: "Putrajaya, KL Tower, Batu Caves & Genting Highlands cable car",
    description:
      "Explore the best of Malaysia in 4 days — Putrajaya city sights, panoramic views from KL Tower, the colorful limestone steps of Batu Caves, a mountain cable car to Genting Highlands, and iconic photo stops at Petronas Twin Towers.",
    overview:
      "A curated 4-day, 3-night holiday through Malaysia covering the vibrant capital of Kuala Lumpur and the misty peaks of Genting Highlands. From the grand architecture of Putrajaya and the skyline heights of KL Tower to the colorful steps of Batu Caves, scenic cable car rides, and cultural treasures like Thean Hou Temple, every flight, meal, stay, and transfer is seamlessly organized.",
    highlights: [
      "Putrajaya city tour & panoramic views from KL Tower Observation Deck",
      "Batu Caves visit & scenic 2-way Genting Highlands cable car ride",
      "KL city tour: King's Palace, National Monument, National Mosque & Merdeka Square",
      "Photo stop at the world-famous Petronas Twin Towers",
      "Cultural visit to Thean Hou Temple & shopping time in Kuala Lumpur",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival | Putrajaya | Kuala Lumpur",
        description:
          "Meet & Greet at Kuala Lumpur International Airport, followed by a Putrajaya City Tour exploring Malaysia's administrative capital. Visit vibrant Bukit Bintang, take in panoramic skyline views from the KL Tower Observation Deck, and enjoy lunch & dinner. Hotel check-in at 3:00 PM with free and easy leisure time in the evening.",
      },
      {
        day: "Day 02",
        title: "Batu Caves | Genting Highlands",
        description:
          "Enjoy breakfast at the hotel, then head to the iconic Batu Caves with its 272 colorful steps and towering golden Lord Murugan statue. Proceed to the cool mountain resort of Genting Highlands via a scenic standard 2-way cable car ride. Enjoy free time exploring Genting, then return to Kuala Lumpur for lunch & dinner.",
      },
      {
        day: "Day 03",
        title: "Kuala Lumpur City Tour",
        description:
          "Breakfast at the hotel, followed by a comprehensive Kuala Lumpur city exploration. Photo stop at the grand King's Palace (Istana Negara), visit the historic National Monument and Independence Square (Merdeka Square), admire the National Mosque, stop by a local Chocolate Outlet, and capture photos at the iconic Petronas Twin Towers. Lunch & dinner included.",
      },
      {
        day: "Day 04",
        title: "Thean Hou Temple | Merdeka Square | Departure",
        description:
          "Breakfast at the hotel and complete check-out. Visit the ornate six-tiered Thean Hou (Chinese) Temple and historic Merdeka Square. Enjoy free time for last-minute shopping and lunch before your private transfer to Kuala Lumpur International Airport for your return flight home.",
      },
    ],
    inclusions: [
      "Round-trip international flights from Bengaluru / India",
      "Malaysia tourist visa / MDAC e-visa assistance & registration",
      "3 nights accommodation in 4★ hotel in Kuala Lumpur",
      "Daily breakfast, lunches and dinners as per itinerary",
      "Putrajaya city tour and Kuala Lumpur guided city tour",
      "KL Tower Observation Deck admission ticket",
      "Batu Caves excursion",
      "Genting Highlands day trip with standard 2-way cable car ride",
      "All airport, hotel, and sightseeing transfers in private AC vehicle",
    ],
    exclusions: [
      "Tourism tax payable directly at the hotel (approx. RM 10 per room per night)",
      "Personal expenses, laundry, telephone calls, and optional activities at Genting Highlands",
      "Travel and medical insurance (available on request)",
      "Tips and gratuities for driver and tour guide",
    ],
    hotels: [
      { city: "Kuala Lumpur", stay: "3/4 Star Hotels", nights: "3 nights" },
    ],
    experiences: [
      "Observation deck view from KL Tower",
      "2-way cable car ride across the rainforest to Genting Highlantifds",
      "Climbing the 272 rainbow steps of Batu Caves",
      "Tasting Malaysian chocolates and local street delicacies",
    ],
    importantInfo: [
      "Indian passport holders require a valid passport with at least 6 months validity from travel date.",
      "Malaysia Digital Arrival Card (MDAC) registration is completed by our visa team prior to arrival.",
      "Dress code for Batu Caves and temples: shoulders and knees must be respectfully covered.",
      "Bring light jackets or warm layers for Genting Highlands, where mountain temperatures are cooler.",
    ],
    cancellation: [
      "30+ days before departure: 20% of trip cost retained",
      "15–29 days before departure: 50% of trip cost retained",
      "Under 14 days: non-refundable",
      "Flight tickets and visa fees are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "Are flights, visa, meals and accommodation included?",
        a: "Yes! This package includes round-trip international airfare, tourist visa assistance, 3 nights 4★ hotel accommodation, all daily meals (breakfast, lunch, and dinner), attraction entry tickets, and all transfers.",
      },
      {
        q: "Is Indian vegetarian or Jain food available?",
        a: "Yes, all included lunches and dinners feature delicious Indian meal options with pure vegetarian and Jain choices available upon request.",
      },
      {
        q: "What should we carry for Genting Highlands?",
        a: "Genting Highlands is situated in the mountains and is noticeably cooler than Kuala Lumpur. A light cardigan, sweater, or jacket is recommended.",
      },
    ],
    featured: true,
  },
  {
    slug: "thailand-getaway-feb",
    name: "Thailand Explorer",
    destination: "Thailand",
    region: "International",
    category: "International",
    duration: "5N / 6D",
    nights: 5,
    tripType: "International · Group & Private",
    styles: ["Group Tour", "Family", "Private", "All Inclusive"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "03 – 08 Feb",
    price: 64999,
    priceLabel: "₹64,999",
    originalPrice: 67999,
    originalPriceLabel: "₹67,999",
    mealPlan: "All Meals Included",
    imageId: thailandImg,
    galleryIds: [tpWalkingStreet, te1, te3, tpTigerTopia, te4, te2],
    tagline: "Walking Street, Coral Island, Alcazar Show, Nong Nooch Village, Big Buddha, Tiger Topia, Chao Phraya Cruise, Safari World & Bangkok Temples",
    description:
      "Experience the best of Pattaya and Bangkok across 6 days (03 Feb – 08 Feb) — Walking Street, Coral Island with lunch, Alcazar Show, Nong Nooch Tropical Village & Big Buddha, Tiger Topia with tiger show & photo, Chao Phraya Dinner Cruise, Safari World & Marine Park, and Golden & Marble Buddha temples with all meals included.",
    overview:
      "A complete 5-night, 6-day Thailand getaway from 3rd Feb to 8th Feb covering Pattaya and Bangkok with all meals included. Enjoy Pattaya's lively Walking Street on arrival, a speedboat trip to Coral Island paired with the dazzling Alcazar Show, a cultural day at Nong Nooch Village and Big Buddha, an exciting Tiger Topia stop with tiger show and photo enroute to Bangkok followed by an evening Chao Phraya Dinner Cruise, a full-day wildlife adventure at Safari World & Marine Park, and Bangkok's revered Golden Buddha & Marble Buddha temples before your flight home.",
    highlights: [
      "Round-trip international flights included",
      "5 nights in comfortable 3★ / 4★ hotels (3N Pattaya + 2N Bangkok)",
      "All meals included: Daily breakfasts, lunches, and dinners as per itinerary",
      "Pattaya Walking Street exploration at your convenience",
      "Coral Island speedboat excursion with lunch & Alcazar Cabaret Show",
      "Nong Nooch Village cultural park with lunch & Big Buddha (Wat Phra Yai)",
      "Enroute Tiger Topia visit with tiger show & photo with tiger",
      "Evening Chao Phraya River Dinner Cruise in Bangkok with buffet dinner & live entertainment",
      "Full-day Safari World & Marine Park adventure with lunch",
      "Golden Buddha & Marble Buddha temples (or last-minute shopping) on departure day",
      "All airport, inter-city & sightseeing transfers in private AC vehicle",
    ],
    itinerary: [
      {
        day: "Day 01 (03 Feb)",
        title: "Land in Bangkok (BKK) ➡️ Pattaya & Walking Street 🌃",
        image: tpWalkingStreet,
        description:
          "Arrive at Bangkok (BKK) Airport and meet your transfer to Pattaya. Check in to your hotel and relax. In the evening, enjoy Pattaya's famous Walking Street at your convenience with its vibrant nightlife, street food, and entertainment.",
        meals: "Dinner",
      },
      {
        day: "Day 02 (04 Feb)",
        title: "Coral Island with Lunch & Alcazar Show 🏝️🎭",
        image: te1,
        description:
          "Enjoy breakfast at the hotel, then set off by speedboat to Coral Island (Koh Larn) for white-sand beaches, swimming, and optional water sports, followed by lunch. In the evening, witness the dazzling Alcazar Cabaret Show and finish the day with dinner.",
        meals: "Breakfast, Lunch & Dinner",
      },
      {
        day: "Day 03 (05 Feb)",
        title: "Nong Nooch Village with Lunch & Big Buddha 🌺🛕",
        image: te3,
        description:
          "After breakfast at the hotel, visit the sprawling Nong Nooch Tropical Village for landscaped gardens, cultural shows, and lunch. Later, head up to the iconic Big Buddha Temple (Wat Phra Yai) for panoramic coastal views, and finish the evening with dinner.",
        meals: "Breakfast, Lunch & Dinner",
      },
      {
        day: "Day 04 (06 Feb)",
        title: "Pattaya to Bangkok ➡️ Enroute Tiger Topia & Chao Phraya Dinner Cruise 🐯🛳️",
        image: tpTigerTopia,
        description:
          "Have breakfast at the hotel and check out for your drive to Bangkok. Enroute, stop at Tiger Topia to watch the exciting tiger show and capture a memorable photo with a tiger. Continue to Bangkok and check in to your hotel. In the evening, transfer to the pier for a luxury Chao Phraya Dinner Cruise—glide past illuminated riverside temples and skyscrapers while enjoying a buffet dinner and live entertainment.",
        meals: "Breakfast, Lunch & Dinner Cruise",
      },
      {
        day: "Day 05 (07 Feb)",
        title: "Safari World & Marine Park with Lunch & Evening Relax 🦁🐬",
        image: te4,
        description:
          "After breakfast at the hotel, spend an action-packed day at Safari World & Marine Park—enjoy the open safari drive, dolphin and marine shows, and an included buffet lunch. Spend the evening relaxing at leisure and finish with dinner.",
        meals: "Breakfast, Lunch & Dinner",
      },
      {
        day: "Day 06 (08 Feb)",
        title: "Golden Buddha & Marble Buddha ➡️ Lunch & Airport Drop 🛕✈️",
        image: te2,
        description:
          "Enjoy breakfast at the hotel and complete check-out. Visit Bangkok's celebrated Golden Buddha (Wat Traimit) and Marble Buddha (Wat Benchamabophit) temples—or opt for last-minute shopping. Finish with a farewell lunch before your transfer drops you off at Bangkok (BKK) Airport for your flight home.",
        meals: "Breakfast & Lunch",
      },
    ],
    inclusions: [
      "Round-trip international airfare (Bengaluru / India)",
      "5 nights accommodation in 3★ / 4★ hotels (3N Pattaya + 2N Bangkok)",
      "All meals included: Daily breakfast, lunch, and dinner as per itinerary",
      "Bangkok (BKK) Airport pickup & departure drop-off in private AC vehicle",
      "Coral Island speedboat tour with lunch",
      "Alcazar Cabaret Show entry ticket & transfers",
      "Nong Nooch Village entry ticket with lunch & Big Buddha visit",
      "Enroute Tiger Topia entry ticket, tiger show & photo with tiger",
      "Chao Phraya River Dinner Cruise with buffet dinner & live entertainment",
      "Safari World & Marine Park entry tickets with lunch",
      "Golden Buddha & Marble Buddha temple tour",
      "All inter-city & local sightseeing transfers in AC vehicle",
    ],
    exclusions: [
      "Optional water sports at Coral Island (parasailing, jet ski, banana boat, sea walking)",
      "Personal expenses, laundry, and tips",
      "Travel and medical insurance",
      "GST & TCS as applicable",
    ],
    hotels: [
      { city: "Pattaya", stay: "3/4 Star Hotels", nights: "3 nights" },
      { city: "Bangkok", stay: "3/4 Star Hotels", nights: "2 nights" },
    ],
    experiences: [
      "Pattaya Walking Street evening at your convenience",
      "Coral Island beaches & Alcazar Cabaret Show",
      "Nong Nooch Tropical Village & Big Buddha panoramic viewpoint",
      "Tiger Topia tiger show & photo with tiger",
      "Evening Chao Phraya Dinner Cruise under Bangkok's illuminated skyline",
      "Safari World & Marine Park wildlife & dolphin shows",
      "Golden Buddha & Marble Buddha temples in Bangkok",
    ],
    importantInfo: [
      "Travel dates: 3rd February – 8th February (5 Nights / 6 Days).",
      "Passport must be valid for at least 6 months from the date of travel with a minimum of 2 blank pages.",
      "Dress code for temples: shoulders and knees must be respectfully covered.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Flight tickets and attraction vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "What are the travel dates for this Thailand Getaway?",
        a: "This 5N/6D itinerary is scheduled for 3rd February – 8th February.",
      },
      {
        q: "Are meals included on all days?",
        a: "Yes, daily breakfast, lunch, and dinner are included as per the itinerary, including lunches at Coral Island, Nong Nooch Village, Safari World, and on departure day.",
      },
    ],
    featured: true,
  },
  {
    slug: "puri-jagannath-golden-tour",
    name: "Puri Jagannath Golden Tour",
    destination: "Puri · Bhubaneswar · Konark",
    region: "Domestic",
    category: "Domestic",
    duration: "2N / 3D",
    nights: 2,
    tripType: "Domestic · Heritage & Spiritual",
    styles: ["Family", "Private", "All Inclusive", "Spiritual"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "16 – 18 Feb",
    price: 29999,
    priceLabel: "₹29,999",
    originalPrice: 31999,
    originalPriceLabel: "₹31,999",
    advancePayment: 15000,
    mealPlan: "All Meals Included",
    imageId: pjJagannath,
    galleryIds: [pjBhubaneswar, pjChilika, pjKonark, pjJagannath],
    tagline: "Bhubaneswar temples, Pipili, Shri Jagannath Darshan, Chilika Lake, Konark Sun Temple & Raghurajpur",
    description:
      "Embark on a sacred 2N/3D Puri Jagannath Golden Tour (16 – 18 Feb) featuring 2-way flights, premium accommodation, all meals, Bhubaneswar heritage sightseeing, Shri Jagannath Temple darshan & flag-changing ceremony, Chilika Lake at Satapada, Konark Sun Temple, Chandrabhaga Beach, and Raghurajpur Crafts Village.",
    overview:
      "A thoughtfully paced 3-day spiritual and cultural journey through Odisha's Golden Triangle from 16th Feb to 18th Feb. Includes 2-way flights, premium hotel accommodation in Puri, all meals, airport transfers, and sightseeing in a comfortable AC vehicle with all parking charges, toll taxes, and driver allowances covered.",
    highlights: [
      "2-way flights included",
      "2 nights premium hotel accommodation in Puri with all meals included",
      "Bhubaneswar local sightseeing: Lingaraj, Mukteswar, Rajarani Temples, Dhauli Shanti Stupa & Khandagiri–Udayagiri Jain Caves",
      "Enroute Pipili applique handicrafts village",
      "Early morning Shri Jagannath Temple darshan & evening flag-changing ceremony / Aarti",
      "Satapada, Chilika Lake excursion (Asia's largest brackish water lagoon)",
      "Puri temple circuit: Gundicha Temple, Loknath Temple, Siddha Mahavir Temple & Golden Beach",
      "Konark Sun Temple (UNESCO World Heritage Site), Chandrabhaga Beach & Raghurajpur Heritage Crafts Village",
      "Comfortable AC vehicle with airport transfers, parking charges, toll taxes & driver allowances included",
    ],
    itinerary: [
      {
        day: "Day 01 (16 Feb)",
        title: "Bhubaneswar Arrival ➡️ Local Sightseeing ➡️ Pipili ➡️ Puri 🛕",
        image: pjBhubaneswar,
        description:
          "On arrival at Bhubaneswar Airport, meet and greet and proceed for Bhubaneswar local sightseeing in a comfortable AC vehicle. Visit the famous Lingaraj Temple, Mukteswar Temple, Rajarani Temple, Dhauli Shanti Stupa, and Khandagiri–Udayagiri Jain Caves. Later, proceed towards Puri via Pipili, famous for its colourful applique handicrafts. On arrival at Puri, check in to the hotel. Overnight stay at Puri.",
        meals: "Lunch & Dinner",
      },
      {
        day: "Day 02 (17 Feb)",
        title: "Shri Jagannath Darshan, Chilika Lake, Puri Temples & Golden Beach 🙏🌊",
        image: pjJagannath,
        description:
          "Early Morning: Visit Shri Jagannath Temple for divine darshan and seek the blessings of Lord Jagannath. Return to the hotel for breakfast. Morning: Proceed for an excursion to Satapada, Chilika Lake—enjoy the scenic beauty of Asia's largest brackish water lagoon and a boat ride to explore the lake and spot the famous Irrawaddy dolphins (boat ride at additional cost and subject to availability). Afternoon: Return to Puri and visit Gundicha Temple, Loknath Temple, and Siddha Mahavir Temple. Evening: Witness the sacred flag-changing ceremony at Shri Jagannath Temple, followed by the divine evening Aarti (subject to temple timings). Later, visit Golden Beach for a relaxing evening by the seashore and explore local markets for shopping and souvenirs. Return to the hotel for dinner and overnight stay at Puri.",
        meals: "Breakfast, Lunch & Dinner",
      },
      {
        day: "Day 03 (18 Feb)",
        title: "Konark Sun Temple, Chandrabhaga Beach & Raghurajpur ➡️ Airport Drop ☀️✈️",
        image: pjKonark,
        description:
          "After breakfast, check out from the hotel and proceed towards Konark. Visit the world-famous Sun Temple, a UNESCO World Heritage Site, followed by beautiful Chandrabhaga Beach. Later, visit Raghurajpur Heritage Crafts Village, famous for traditional Pattachitra paintings and handicrafts. After completing sightseeing, proceed towards Bhubaneswar Airport for your return flight.",
        meals: "Breakfast & Lunch",
      },
    ],
    inclusions: [
      "2-way flights included",
      "2 nights premium accommodation in Puri",
      "All meals included (Breakfast, Lunch & Dinner as per itinerary)",
      "Bhubaneswar Airport pickup and drop-off in comfortable AC vehicle",
      "All sightseeing tours as per itinerary in comfortable AC vehicle",
      "All applicable parking charges, toll taxes, and driver allowances",
    ],
    exclusions: [
      "Chilika Lake boat ride at Satapada (at additional cost and subject to availability)",
      "Personal expenses, laundry, tips, and camera/monument fees if any",
      "Travel insurance",
      "GST as applicable",
    ],
    hotels: [
      { city: "Puri", stay: "Premium Hotel", nights: "2 nights" },
    ],
    experiences: [
      "Sacred darshan & flag-changing ceremony at Shri Jagannath Temple",
      "Ancient Kalinga temples & Jain caves of Bhubaneswar",
      "Chilika Lake brackish water lagoon & Irrawaddy dolphin spotting",
      "UNESCO World Heritage Konark Sun Temple & Chandrabhaga Beach",
      "Traditional Pattachitra art at Raghurajpur & Pipili applique crafts",
    ],
    importantInfo: [
      "Travel dates: 16th February – 18th February (2 Nights / 3 Days).",
      "Chilika Lake boat ride is at additional cost and subject to weather and availability.",
      "Shri Jagannath Temple flag-changing ceremony and evening Aarti are subject to temple timings; modest traditional attire is recommended.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Flight tickets are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "Are flights, accommodation, and all meals included?",
        a: "Yes! This package includes 2-way flights, 2 nights premium accommodation in Puri, all meals, airport transfers, sightseeing in an AC vehicle, parking charges, toll taxes, and driver allowances.",
      },
      {
        q: "Is the Chilika Lake boat ride included in the package?",
        a: "The transfer and excursion to Satapada (Chilika Lake) are included; the boat ride to spot Irrawaddy dolphins is at additional cost and subject to availability.",
      },
    ],
    featured: true,
  },
  {
    slug: "bali-private-couple-escape",
    name: "Bali Private Couple Escape",
    destination: "Bali",
    region: "International",
    category: "International",
    duration: "5N / 6D",
    nights: 5,
    tripType: "International · Private Couple",
    styles: ["Private", "Honeymoon", "Couples", "Luxury"],
    startingCity: "Bengaluru (BLR)",
    bestTime: "28 Jan – 02 Feb",
    price: 32000,
    priceLabel: "₹32,000",
    advancePayment: 15000,
    mealPlan: "Daily Breakfast + Nusa Penida Lunch",
    imageId: baliImg,
    galleryIds: [bcKuta, tb3, tb2, tb1, tb4, bcNusaPenida],
    tagline: "Private couple retreat across Kuta, Uluwatu, North Bali, Ubud, Kintamani & Nusa Penida",
    description:
      "An intimate 5N/6D private couple getaway in Bali (28 Jan – 02 Feb) featuring couple water sports, Uluwatu Temple & Kecak Dance, North Bali's Ulun Danu Beratan & Handara Gate, Ubud & Kintamani highlands, and a full-day Nusa Penida island tour.",
    overview:
      "Crafted exclusively for couples from 28th January to 2nd February, this 6-day private Bali retreat blends coastal romance, island adventure, and serene highland culture. Enjoy seamless private airport and sightseeing transfers, thrilling water sports for two, sunset views at Uluwatu with the iconic Kecak Dance, misty North Bali temples and hot springs, Ubud & Kintamani's volcanic panoramas, and an unforgettable fast-boat excursion to Nusa Penida's dramatic cliffs and natural infinity pools.",
    highlights: [
      "Private airport pickup & drop-off at Ngurah Rai International Airport (DPS) with dedicated vehicle & driver",
      "5 nights accommodation in handpicked couple-friendly hotels across Kuta & Ubud with daily breakfast",
      "Couple Water Sports: 1 Round Banana Boat, 1 Round Jet Ski & 1 Couple Parasailing experience",
      "Cliffside Uluwatu Temple sunset visit & traditional Ramayana Kecak Dance (tickets included)",
      "North Bali Tour: Ulun Danu Beratan Temple, Handara Gate ('Gate of Heaven') & Banjar Hot Springs",
      "Full-Day Ubud & Kintamani Tour featuring highland viewpoints and cultural landscapes",
      "Full-Day Nusa Penida Island Tour by fast boat: Kelingking Cliff, Broken Beach, Angel's Billabong & Crystal Bay with local lunch",
    ],
    itinerary: [
      {
        day: "Day 01 (28 Jan)",
        title: "Arrival at Bali (DPS) ➡️ Kuta Hotel Check-In 🌺",
        image: bcKuta,
        description:
          "Arrive at Ngurah Rai International Airport (DPS), where our friendly driver greets you for a smooth, private transfer to your hotel in Kuta. Complete check-in and unwind at leisure, soaking in your first evening in Bali together.",
      },
      {
        day: "Day 02 (29 Jan)",
        title: "Water Sports, Uluwatu Temple & Kecak Fire Dance 🌊🔥",
        image: tb3,
        description:
          "After breakfast at the hotel, head to the coast for an exhilarating morning of ocean adventures—including 1 round of Banana Boat, 1 round of Jet Ski, and 1 Couple Parasailing experience with stunning beach views. In the evening, visit the dramatic cliffside Uluwatu Temple overlooking the Indian Ocean, followed by the mesmerizing Balinese Ramayana Kecak Dance (all tickets included) before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 03 (30 Jan)",
        title: "North Bali Cultural & Scenic Highland Tour ⛩️🌿",
        image: tb1,
        description:
          "After breakfast, embark on a full-day private tour through North Bali's serene highlands. Visit the iconic Ulun Danu Beratan Temple set on the tranquil shores of Lake Beratan, capture timeless photos at the famous Handara Gate ('Gate of Heaven'), and unwind in the soothing natural warm pools of Banjar Hot Springs surrounded by lush countryside before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 04 (31 Jan)",
        title: "Check-out ➡️ Full-Day Ubud & Kintamani Tour 🌋🌴",
        image: tb4,
        description:
          "After breakfast, check out from your Kuta hotel and set out on a scenic full-day Ubud and Kintamani Tour. Journey through Bali's cultural heartland and terraced landscapes to take in breathtaking volcanic views of Mount Batur and Lake Batur from Kintamani, explore Ubud's artistic charm, and check in to your next hotel for a relaxing evening.",
        meals: "Breakfast",
      },
      {
        day: "Day 05 (01 Feb)",
        title: "Full-Day Nusa Penida Island Adventure 🏝️🚤",
        image: bcNusaPenida,
        description:
          "After breakfast, transfer to the harbor and board a fast boat to the breathtaking island of Nusa Penida. Marvel at the iconic T-Rex shaped Kelingking Cliff, admire the natural rock arch of Broken Beach, gaze into the crystal-clear infinity pool at Angel's Billabong, and relax at Crystal Bay with a local lunch included. Return by fast boat to Bali and transfer back to your hotel.",
        meals: "Breakfast & Local Lunch",
      },
      {
        day: "Day 06 (02 Feb)",
        title: "Leisurely Morning & Airport Departure (DPS) ✈️",
        image: baliImg,
        description:
          "Enjoy breakfast at your hotel and pack your memories of Bali. Meet your private driver for a comfortable, punctual transfer with luggage assistance to Ngurah Rai International Airport (DPS) for your departure flight home.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "5 nights accommodation in Bali (3N Kuta + 2N Ubud) with daily breakfast",
      "Private arrival and departure transfers from/to Ngurah Rai International Airport (DPS)",
      "All local and inter-city sightseeing transfers in a private AC vehicle with professional driver",
      "Water sports package: 1 Round Banana Boat, 1 Round Jet Ski & 1 Couple Parasailing",
      "Uluwatu Temple & Kecak Fire Dance entry tickets",
      "North Bali Tour (Ulun Danu Beratan, Handara Gate & Banjar Hot Springs) with entries as per package",
      "Full-day Ubud & Kintamani sightseeing tour",
      "Full-day Nusa Penida Island Tour with return fast-boat transfers and local lunch",
    ],
    exclusions: [
      "International airfare (flights not included)",
      "Indonesia Visa on Arrival / e-VOA fees (visa not included)",
      "Lunches and dinners (except local lunch during Nusa Penida tour)",
      "Bali tourist levy, personal expenses, tips, and optional activities",
      "Travel and medical insurance",
      "GST & TCS as applicable",
    ],
    hotels: [
      { city: "Kuta", stay: "4★ Couple-Friendly Hotel", nights: "3 nights" },
      { city: "Ubud", stay: "4★ Resort / Hotel", nights: "2 nights" },
    ],
    experiences: [
      "Couple parasailing, jet ski & banana boat adventure",
      "Cliffside sunset & Kecak Fire Dance at Uluwatu Temple",
      "Lakefront Ulun Danu Beratan Temple & Handara Gate photos",
      "Natural warm thermal pools at Banjar Hot Springs",
      "Ubud & Kintamani volcanic mountain viewpoints",
      "Nusa Penida's Kelingking Cliff, Broken Beach & Angel's Billabong",
    ],
    importantInfo: [
      "Travel dates: 28th January – 2nd February (5 Nights / 6 Days).",
      "International flights and Indonesia visa fees are not included in the ₹32,000 per person package cost.",
      "Passport must be valid for at least 6 months from the date of travel with a minimum of 2 blank pages.",
      "Water sports and fast-boat crossings to Nusa Penida are subject to sea and weather conditions.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Fast-boat tickets and attraction vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "Are flights and Bali visa included in ₹32,000 per person?",
        a: "No, international flights and Indonesia visa fees are excluded and can be arranged separately on request.",
      },
      {
        q: "Is this a private tour for couples?",
        a: "Yes! All airport transfers, hotel stays, water sports (including couple parasailing), and mainland Bali sightseeing are arranged privately for couples.",
      },
      {
        q: "What are the travel dates for this package?",
        a: "This curated couple retreat is scheduled for 28th January – 2nd February (5 Nights / 6 Days).",
      },
    ],
    featured: true,
  },
  {
    slug: "bali-bogo-2027",
    name: "Island Magic",
    destination: "Bali, Indonesia",
    region: "International",
    category: "International",
    duration: "4N / 5D",
    nights: 4,
    tripType: "Land Package · Buy 1 Get 1",
    styles: ["Buy 1 Get 1", "Land Package", "Private", "Couples", "Family"],
    startingCity: "Ngurah Rai (DPS) · Land Only",
    bestTime: "Book by 31 Dec 2026 · Travel by 28 Feb 2027",
    price: 49999,
    priceLabel: "₹49,999",
    originalPrice: 74999,
    originalPriceLabel: "₹74,999",
    mealPlan: "Meals as per itinerary",
    imageId: tbMain,
    galleryIds: [tb2, tb3, bcNusaPenida, tb4, baliImg],
    tagline: "Buy 1 Get 1 (2027 Land Package) — Uluwatu & Kecak Dance, Water Sports, Tanah Lot, Nusa Penida & Kintamani",
    description:
      "Includes Uluwatu Temple & Kecak Dance, Banana Boat, Jet Ski & Couple Parasailing, Tanah Lot, Nusa Penida Island Tour, and Kintamani sightseeing.",
    overview:
      "A 5-day, 4-night Bali land-only getaway crafted for our 2027 Buy 1 Get 1 offer (booking valid through 31st December 2026; travel valid through 28th February 2027). Enjoy seamless private airport transfers, dramatic cliffside views and the Kecak Fire Dance at Uluwatu, thrilling ocean water sports and Tanah Lot sea temple, a full-day fast-boat adventure to Nusa Penida, and Kintamani's volcanic landscapes, Goa Gajah, coffee plantation, and terraced countryside. Flights and visa are excluded; meals are as per the itinerary.",
    highlights: [
      "Buy 1 Get 1 Offer (Land Package Only) — Book by 31 Dec 2026, Travel until 28 Feb 2027",
      "Private arrival & departure transfers from Ngurah Rai International Airport (DPS)",
      "Uluwatu Temple cliffside sunset views & traditional Kecak Dance",
      "Half-day Water Sports: 1 Round Banana Boat, 1 Round Jet Ski & 1 Couple Parasailing",
      "Tanah Lot offshore sea temple visit with scenic coastal views",
      "Full-Day Nusa Penida Island Tour: Kelingking Cliff, Broken Beach, Angel's Billabong & Crystal Bay with local lunch",
      "Full-Day Kintamani Tour: Mount Batur & Lake Batur views, Goa Gajah (Elephant Cave), coffee plantation & rice terraces",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival at Bali (DPS), Hotel Check-In, Uluwatu Temple & Kecak Dance 🌺🔥",
        image: tb2,
        description:
          "Arrive at Ngurah Rai International Airport (DPS) where our representative greets you with luggage assistance for a smooth private transfer to your hotel. Later, set out for Uluwatu Temple—dramatically perched on a cliff overlooking the Indian Ocean—to take in endless coastal panoramas and enjoy the iconic Balinese Kecak Dance before returning to your hotel.",
      },
      {
        day: "Day 02",
        title: "Water Sports Adventure & Tanah Lot Sea Temple 🌊⛩️",
        image: tb3,
        description:
          "After breakfast, enjoy an exciting half-day of ocean water sports with professional safety briefing—featuring 1 round of Banana Boat Ride, 1 round of Jet Ski Ride, and 1 Couple Parasailing experience. Later, visit the famous Tanah Lot Temple, set on a rocky offshore formation surrounded by breathtaking coastal views.",
        meals: "Breakfast",
      },
      {
        day: "Day 03",
        title: "Full-Day Nusa Penida Island Adventure 🏝️🚤",
        image: bcNusaPenida,
        description:
          "After breakfast, transfer to the harbor and board a fast boat to Nusa Penida. Explore the iconic T-Rex shaped Kelingking Cliff viewpoint, the natural rock arch of Broken Beach, the crystal-clear infinity pool at Angel's Billabong, and scenic Crystal Bay with a local lunch included during the tour. Return by fast boat to Bali and transfer back to your hotel.",
        meals: "Breakfast & Local Lunch",
      },
      {
        day: "Day 04",
        title: "Full-Day Kintamani, Mount Batur, Goa Gajah & Rice Terraces 🌋🌿",
        image: tb4,
        description:
          "After breakfast, embark on a full-day Kintamani sightseeing tour. Admire sweeping panoramic views of Mount Batur and Lake Batur, visit traditional villages and local art centers, explore Goa Gajah (Elephant Cave), experience a Balinese coffee plantation, and stroll through scenic rice terraces and countryside landscapes before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 05",
        title: "Departure Transfer to Ngurah Rai Airport (DPS) ✈️",
        image: baliImg,
        description:
          "After breakfast, meet your private driver at the hotel for luggage assistance and a comfortable, punctual transfer to Ngurah Rai International Airport (DPS) terminal for your onward flight home.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "4 nights accommodation in Bali with meals as per itinerary",
      "Private arrival and departure transfers from/to Ngurah Rai International Airport (DPS)",
      "Uluwatu Temple visit & Kecak Dance performance",
      "Water sports: 1 Round Banana Boat, 1 Round Jet Ski & 1 Couple Parasailing",
      "Tanah Lot Temple tour",
      "Full-day Nusa Penida Island Tour by fast boat with local lunch",
      "Full-day Kintamani sightseeing tour (Mount Batur, Goa Gajah, coffee plantation & rice terraces)",
      "All sightseeing transfers in a private vehicle with professional driver",
    ],
    exclusions: [
      "International airfare (flights not included — Land Package only)",
      "Indonesia Visa on Arrival / e-VOA fees (visa not included)",
      "Meals other than those specified in the itinerary",
      "Bali tourist levy, personal expenses, tips, and optional activities",
      "Travel and medical insurance",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
    ],
    hotels: [
      { city: "Bali", stay: "4★ Hotel / Resort", nights: "4 nights" },
    ],
    experiences: [
      "Uluwatu cliffside ocean views & Kecak Fire Dance",
      "Banana Boat, Jet Ski & Couple Parasailing",
      "Tanah Lot offshore sea temple sunset views",
      "Nusa Penida's Kelingking Cliff, Broken Beach & Angel's Billabong",
      "Mount Batur & Lake Batur views, Goa Gajah & Balinese coffee plantation",
    ],
    importantInfo: [
      "Buy 1 Get 1 Offer (2027) — Land Packages Only (Flights & Visa excluded).",
      "Booking Period: Valid until 31st December 2026.",
      "Travel Period: Valid until 28th February 2027.",
      "Meals are strictly as per itinerary.",
      "Passport must be valid for at least 6 months from travel date with minimum 2 blank pages.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Fast-boat tickets and attraction vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "What are the booking and travel dates for the Buy 1 Get 1 offer?",
        a: "Bookings must be completed by 31st December 2026, for travel valid through 28th February 2027.",
      },
      {
        q: "Are flights and visa included in this Buy 1 Get 1 package?",
        a: "No, this is a Land Package only — international flights and Indonesia visa fees are not included. Meals are as per the itinerary.",
      },
    ],
    featured: false,
  },
  {
    slug: "phuket-bogo-2027",
    name: "Tropical Pulse ",
    destination: "Phuket, Thailand",
    region: "International",
    category: "International",
    duration: "4N / 5D",
    nights: 4,
    tripType: "Land Package · Buy 1 Get 1",
    styles: ["Buy 1 Get 1", "Land Package", "Private", "Couples", "Family"],
    startingCity: "Phuket (HKT) · Land Only",
    bestTime: "Book by 31 Dec 2026 · Travel by 28 Feb 2027",
    price: 49999,
    priceLabel: "₹49,999",
    originalPrice: 74999,
    originalPriceLabel: "₹74,999",
    mealPlan: "Meals as per itinerary",
    imageId: ttMain,
    galleryIds: [pbResort, tt1, tt2, tt4, pbJamesBond],
    tagline: "Buy 1 Get 1 (2027 Land Package) — Phi Phi Islands, Maya Bay, Phuket City Tour & James Bond Island",
    description:
      "Includes Phi Phi Islands & Maya Bay speedboat tour with lunch, private Phuket City Tour, James Bond Island long-tail boat tour (canoeing and lunch)",
    overview:
      "A 5-day, 4-night tropical Phuket land-only escape under our 2027 Buy 1 Get 1 offer (booking valid through 31st December 2026; travel valid through 28th February 2027). Enjoy seamless private transfers from Phuket International Airport, a full-day speedboat adventure to Phi Phi Islands and Maya Bay, a private cultural tour of Phuket Old Town, Wat Chalong and Karon Viewpoint, and a scenic long-tail boat & canoeing excursion to James Bond Island in Phang Nga Bay. Flights and visa are excluded; meals are as per itinerary.",
    highlights: [
      "Buy 1 Get 1 Offer (Land Package Only) — Book by 31 Dec 2026, Travel until 28 Feb 2027",
      "Private arrival & departure transfers from Phuket International Airport (HKT)",
      "Phi Phi Islands speedboat tour: Maya Bay, Viking Cave, Monkey Beach, snorkeling & beachside buffet lunch",
      "Private Phuket City Tour: Karon Viewpoint, Wat Chalong, Phuket Old Town & local markets",
      "James Bond Island (Khao Phing Kan) long-tail boat tour through Phang Nga Bay with cave canoeing & buffet lunch",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival at Phuket (HKT) ➡️ Hotel Check-In 🌴",
        image: pbResort,
        description:
          "Arrive at Phuket International Airport (HKT), where our friendly driver greets you with luggage assistance for a smooth private transfer to your Phuket hotel. Complete check-in and spend the rest of the day relaxing by the pool or exploring the nearby beach at leisure.",
      },
      {
        day: "Day 02",
        title: "Phi Phi Islands & Maya Bay Speedboat Tour 🏝️🚤",
        image: tt1,
        description:
          "After breakfast, transfer to the pier and board a speedboat to the breathtaking Phi Phi Islands. Visit the iconic Maya Bay, cruise past Viking Cave and Monkey Beach, swim and snorkel in crystal-clear turquoise waters, and enjoy a delicious buffet lunch at a beachside restaurant before returning to your hotel.",
        meals: "Breakfast & Buffet Lunch",
      },
      {
        day: "Day 03",
        title: "Private Phuket City Tour, Wat Chalong & Old Town 🛕🌺",
        image: tt4,
        description:
          "After breakfast, set out in a private vehicle for a relaxing Phuket City Tour. Take in panoramic coastal vistas from Karon Viewpoint, explore the revered Wat Chalong temple, stroll through the colorful Sino-Portuguese architecture of Phuket Old Town, and browse local markets (with an optional cashew nut factory stop) before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 04",
        title: "James Bond Island Long-Tail Boat & Canoeing Tour 🛶⛰️",
        image: pbJamesBond,
        description:
          "After breakfast, transfer to the pier and cruise by long-tail boat into dramatic Phang Nga Bay. Visit the famous James Bond Island (Khao Phing Kan), paddle by canoe through hidden sea caves and emerald lagoons, enjoy a buffet lunch at a local restaurant, and take in nearby limestone islands before returning to your hotel.",
        meals: "Breakfast & Buffet Lunch",
      },
      {
        day: "Day 05",
        title: "Departure Transfer to Phuket Airport (HKT) ✈️",
        image: ttMain,
        description:
          "Enjoy breakfast at your hotel and complete check-out. Meet your private driver for a comfortable, punctual transfer with luggage assistance to Phuket International Airport (HKT) for your onward flight home.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "4 nights accommodation in Phuket with daily breakfast",
      "Private arrival and departure transfers from/to Phuket International Airport (HKT)",
      "Phi Phi Islands & Maya Bay speedboat tour with beachside buffet lunch",
      "Private Phuket City Tour (Karon Viewpoint, Wat Chalong & Phuket Old Town)",
      "James Bond Island long-tail boat tour with cave canoeing & local buffet lunch",
    ],
    exclusions: [
      "International airfare (flights not included — Land Package only)",
      "Thailand visa / entry fees if applicable (visa not included)",
      "National Park entry fees if not specified & optional water sports",
      "Meals other than those specified in the itinerary",
      "Personal expenses, tips, and travel insurance",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
    ],
    hotels: [
      { city: "Phuket", stay: "4★ Hotel / Resort", nights: "4 nights" },
    ],
    experiences: [
      "Speedboat island-hopping to Phi Phi Islands & Maya Bay",
      "Snorkeling in crystal-clear Andaman waters",
      "Karon Viewpoint, Wat Chalong & Phuket Old Town heritage walk",
      "Long-tail boat cruise & cave canoeing around James Bond Island",
    ],
    importantInfo: [
      "Buy 1 Get 1 Offer (2027) — Land Packages Only (Flights & Visa excluded).",
      "Booking Period: Valid until 31st December 2026.",
      "Travel Period: Valid until 28th February 2027.",
      "Island speedboat and long-tail boat tours are subject to sea and weather conditions.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Boat tour and attraction vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "What are the booking and travel dates for this Buy 1 Get 1 offer?",
        a: "Bookings must be completed by 31st December 2026, for travel valid through 28th February 2027.",
      },
      {
        q: "Are flights and visa included in this Phuket Buy 1 Get 1 package?",
        a: "No, this is a Land Package only — international flights and visa fees are excluded. Meals are as per the itinerary.",
      },
    ],
    featured: false,
  },
  {
    slug: "hanoi-bogo-2027",
    name: "Peaceful Chaos",
    destination: "Hanoi, Vietnam",
    region: "International",
    category: "International",
    duration: "4N / 5D",
    nights: 4,
    tripType: "Land Package · Buy 1 Get 1",
    styles: ["Buy 1 Get 1", "Land Package", "Private", "Couples", "Family"],
    startingCity: "Hanoi (HAN) · Land Only",
    bestTime: "Book by 31 Dec 2026 · Travel by 28 Feb 2027",
    price: 54999,
    priceLabel: "₹54,999",
    originalPrice: 79999,
    originalPriceLabel: "₹79,999",
    mealPlan: "Meals as per itinerary",
    imageId: hnHalong,
    galleryIds: [hnHotel, vnMain, hnHalong, hnTamCoc, vn4],
    tagline: "Buy 1 Get 1 (2027 Land Package) — Hanoi City Tour, Train Street, Lotte Deck, Ha Long Bay Cruise & Tam Coc",
    description:
      "Includes Hanoi City Tour with Train Street & Lotte Observation Deck, full-day Ha Long Bay Cruise with lunch, and Tam Coc (Ninh Binh') sampan tour.",
    overview:
      "A 5-day, 4-night Hanoi, Ha Long Bay, and Tam Coc land-only escape under our 2027 Buy 1 Get 1 offer (booking valid through 31st December 2026; travel valid through 28th February 2027). Discover Hanoi's cultural landmarks, iconic Train Street, and 360° skyline views from Lotte Observation Deck; cruise the emerald waters and limestone karsts of UNESCO-listed Ha Long Bay; and glide by traditional sampan boat through the caves and rice paddies of Tam Coc in Ninh Binh. Flights and visa are excluded; meals are as per itinerary.",
    highlights: [
      "Buy 1 Get 1 Offer (Land Package Only) — Book by 31 Dec 2026, Travel until 28 Feb 2027",
      "Private arrival & departure transfers from Noi Bai International Airport (HAN)",
      "Hanoi City Tour: Ho Chi Minh Mausoleum, One Pillar Pagoda, Temple of Literature, Train Street & Lotte Observation Deck",
      "Full-Day Ha Long Bay UNESCO Cruise with limestone caves, kayaking/bamboo boat & Vietnamese lunch onboard",
      "Full-Day Tam Coc ('Ha Long Bay on Land') sampan boat ride along Ngo Dong River in Ninh Binh with local lunch",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival at Hanoi (HAN) ➡️ Hotel Check-In 🏮",
        image: hnHotel,
        description:
          "Arrive at Noi Bai International Airport (HAN), where your driver greets you at the arrival hall with luggage assistance for a smooth private AC transfer directly to your Hanoi hotel. Complete check-in and unwind at leisure.",
      },
      {
        day: "Day 02",
        title: "Hanoi City Tour, Train Street & Lotte Observation Deck 🚂🏙️",
        image: vnMain,
        description:
          "After breakfast, explore Hanoi's cultural icons—Ho Chi Minh Mausoleum (outside view if closed), One Pillar Pagoda, and the Temple of Literature (Vietnam's first national university). Continue to the famous Hanoi Train Street (subject to local regulations and train schedule; cafe beverages self-paid), and cap off with 360° city views from the Lotte Observation Deck before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 03",
        title: "Full-Day Ha Long Bay UNESCO Cruise 🛳️⛰️",
        image: hnHalong,
        description:
          "After breakfast, travel comfortably to Ha Long Bay and board your day cruise through this UNESCO World Heritage Site. Sail past towering limestone karsts and emerald waters, explore scenic caves and islands, enjoy kayaking or a bamboo boat ride (as per selected cruise), and savor a fresh local Vietnamese lunch onboard before returning to your Hanoi hotel.",
        meals: "Breakfast & Onboard Lunch",
      },
      {
        day: "Day 04",
        title: "Full-Day Tam Coc ('Ha Long Bay on Land') Sampan Tour 🛶🌾",
        image: hnTamCoc,
        description:
          "After breakfast, take a private scenic drive to Ninh Binh Province and board a traditional sampan boat at Tam Coc. Glide peacefully along the Ngo Dong River through limestone caves and lush green rice paddies framed by dramatic karst peaks, enjoy a local Vietnamese lunch, and return to your Hanoi hotel in the evening.",
        meals: "Breakfast & Local Lunch",
      },
      {
        day: "Day 05",
        title: "Departure Transfer to Hanoi Airport (HAN) ✈️",
        image: vn4,
        description:
          "Enjoy breakfast at your hotel and complete check-out. Meet your professional driver with luggage assistance for a timely, comfortable private AC transfer to Noi Bai International Airport (HAN) departure terminal for your onward flight home.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "4 nights accommodation in Hanoi with daily breakfast",
      "Private arrival and departure transfers from/to Noi Bai International Airport (HAN)",
      "Hanoi half-day city tour with Train Street & Lotte Observation Deck",
      "Full-day Ha Long Bay cruise with transfers, cave visit & Vietnamese lunch onboard",
      "Full-day Tam Coc (Ninh Binh) private tour with sampan boat ride & local lunch",
    ],
    exclusions: [
      "International airfare (flights not included — Land Package only)",
      "Vietnam visa / e-Visa fees (visa not included)",
      "Cafe beverages at Hanoi Train Street & meals other than those specified in the itinerary",
      "Personal expenses, tips, and travel insurance",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
    ],
    hotels: [
      { city: "Hanoi", stay: "4★ Hotel", nights: "4 nights" },
    ],
    experiences: [
      "Hanoi's Ho Chi Minh Mausoleum, One Pillar Pagoda & Temple of Literature",
      "Famous Hanoi Train Street & 360° views from Lotte Observation Deck",
      "Cruising UNESCO-listed Ha Long Bay past emerald limestone karsts",
      "Traditional sampan boat ride through Tam Coc caves & rice paddies",
    ],
    importantInfo: [
      "Buy 1 Get 1 Offer (2027) — Land Packages Only (Flights & Visa excluded).",
      "Booking Period: Valid until 31st December 2026.",
      "Travel Period: Valid until 28th February 2027.",
      "Hanoi Train Street access is subject to local authority regulations and train schedule; Ho Chi Minh Mausoleum is viewed from outside on closure days.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Cruise and attraction vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "What are the booking and travel dates for this Buy 1 Get 1 offer?",
        a: "Bookings must be completed by 31st December 2026, for travel valid through 28th February 2027.",
      },
      {
        q: "Are flights and Vietnam visa included in this package?",
        a: "No, this is a Land Package only — international flights and Vietnam visa fees are excluded. Meals are as per the itinerary.",
      },
    ],
    featured: false,
  },
  {
    slug: "malaysia-bogo-2027",
    name: "Skyline Marvel",
    destination: "Kuala Lumpur, Malaysia",
    region: "International",
    category: "International",
    duration: "3N / 4D",
    nights: 3,
    tripType: "Land Package · Buy 1 Get 1",
    styles: ["Buy 1 Get 1", "Land Package", "Private", "Couples", "Family"],
    startingCity: "Kuala Lumpur (KUL) · Land Only",
    bestTime: "Book by 31 Dec 2026 · Travel by 28 Feb 2027",
    price: 54999,
    priceLabel: "₹54,999",
    originalPrice: 74999,
    originalPriceLabel: "₹74,999",
    mealPlan: "Meals as per itinerary",
    imageId: mm1,
    galleryIds: [mm3, mm2, mm4, mm1, mmMain],
    tagline: "Buy 1 Get 1 (2027 Land Package) — Putrajaya City Tour, Batu Caves, Genting Cable Car, KL City Tour & KL Tower",
    description:
      "Includes Putrajaya City Tour, Batu Caves & Genting Highlands with 2-way cable car, and Kuala Lumpur City Tour with KL Tower Observation Deck.",
    overview:
      "A 4-day, 3-night Malaysia land-only getaway under our 2027 Buy 1 Get 1 offer (booking valid through 31st December 2026; travel valid through 28th February 2027). Begin with an enroute Putrajaya City Tour from Kuala Lumpur Airport, spend a full day at Batu Caves and cool Genting Highlands with a 2-way cable car ride, and discover Kuala Lumpur's iconic landmarks—Petronas Twin Towers, King's Palace, National Monument, National Mosque, Merdeka Square, Sultan Abdul Samad Building, and KL Tower Observation Deck. Flights and visa are excluded; meals are as per itinerary.",
    highlights: [
      "Buy 1 Get 1 Offer (Land Package Only) — Book by 31 Dec 2026, Travel until 28 Feb 2027",
      "Private arrival & departure transfers from/to Kuala Lumpur International Airport (KUL)",
      "Enroute Putrajaya City Tour on arrival day",
      "Batu Caves en-route visit (approx. 30 mins) & Full-Day Genting Highlands excursion with 2-way Genting Cable Car",
      "Half-Day Kuala Lumpur City Tour: Petronas Twin Towers, King's Palace, National Monument, National Mosque, Merdeka Square & Sultan Abdul Samad Building",
      "KL Tower Observation Deck entry included",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Kuala Lumpur Airport (KUL) ➡️ Enroute Putrajaya City Tour ➡️ KL Hotel 🕌",
        image: mm3,
        description:
          "Arrive at Kuala Lumpur International Airport (KUL) where your driver welcomes you. Proceed for an enroute Putrajaya City Tour showcasing Malaysia's picturesque administrative capital, bridges, and lakeside architecture before continuing to your Kuala Lumpur hotel for check-in and rest.",
      },
      {
        day: "Day 02",
        title: "Batu Caves & Full-Day Genting Highlands with 2-Way Cable Car ⛰️🚠",
        image: mm4,
        description:
          "After breakfast, depart for a full-day excursion to Genting Highlands with an en-route 30-minute stop at Batu Caves to admire the towering golden Lord Murugan statue and colorful limestone staircase. Continue to Genting Highlands via a scenic two-way Genting Cable Car ride over the rainforest, and enjoy up to 8 hours exploring shopping outlets, dining, and entertainment at your own pace before returning to your Kuala Lumpur hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 03",
        title: "Kuala Lumpur Half-Day City Tour & KL Tower Observation Deck 🏙️📸",
        image: mm1,
        description:
          "After breakfast, discover Kuala Lumpur's iconic landmarks on a half-day city tour—enjoy photo stops at the Petronas Twin Towers, King's Palace (Istana Negara), National Monument, National Mosque (Masjid Negara, subject to opening hours), Independence Square (Merdeka Square), and the Sultan Abdul Samad Building. Also includes admission to the KL Tower Observation Deck for panoramic skyline views before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 04",
        title: "Private Departure Transfer to Kuala Lumpur Airport (KUL) ✈️",
        image: mmMain,
        description:
          "After breakfast, check out from your Kuala Lumpur City Centre hotel. Meet your professional driver with luggage assistance for a smooth, timely private AC transfer to Kuala Lumpur International Airport (KUL) departure terminal for your onward flight.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "3 nights accommodation in Kuala Lumpur City Centre with daily breakfast",
      "Private arrival and departure transfers from/to Kuala Lumpur International Airport (KUL)",
      "Enroute Putrajaya City Tour on Day 1",
      "Batu Caves en-route stop & Full-Day Genting Highlands excursion with 2-way Genting Cable Car ticket",
      "Half-Day Kuala Lumpur City Tour & KL Tower Observation Deck admission",
    ],
    exclusions: [
      "International airfare (flights not included — Land Package only)",
      "Malaysia visa / MDAC assistance fees if applicable (visa not included)",
      "Tourism tax payable directly at the hotel (approx. RM 10 per room per night)",
      "Meals other than those specified in the itinerary",
      "Personal expenses, optional attractions at Genting Highlands, tips, and travel insurance",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
    ],
    hotels: [
      { city: "Kuala Lumpur", stay: "4★ City Centre Hotel", nights: "3 nights" },
    ],
    experiences: [
      "Lakeside architecture of Putrajaya",
      "Batu Caves rainbow steps & golden Lord Murugan statue",
      "Two-way Genting Highlands cable car above the rainforest",
      "Petronas Twin Towers, Merdeka Square & KL Tower Observation Deck",
    ],
    importantInfo: [
      "Buy 1 Get 1 Offer (2027) — Land Packages Only (Flights & Visa excluded).",
      "Booking Period: Valid until 31st December 2026.",
      "Travel Period: Valid until 28th February 2027.",
      "Modest dress code (shoulders and knees covered) is required at Batu Caves and National Mosque.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Cable car and attraction vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "What are the booking and travel dates for this Buy 1 Get 1 offer?",
        a: "Bookings must be completed by 31st December 2026, for travel valid through 28th February 2027.",
      },
      {
        q: "Are flights and visa included in this Malaysia Land Package?",
        a: "No, this is a Land Package only — international flights and visa fees are excluded. Meals are as per the itinerary.",
      },
    ],
    featured: false,
  },
  {
    slug: "dubai-bogo-2027",
    name: "Seamless Luxury",
    destination: "Dubai, UAE",
    region: "International",
    category: "International",
    duration: "4N / 5D",
    nights: 4,
    tripType: "Land Package · Buy 1 Get 1",
    styles: ["Buy 1 Get 1", "Land Package", "Luxury", "Private", "Family"],
    startingCity: "Dubai (DXB) · Land Only",
    bestTime: "Book by 31 Dec 2026 · Travel by 28 Feb 2027",
    price: 89999,
    priceLabel: "₹89,999",
    originalPrice: 110000,
    originalPriceLabel: "₹1,10,000",
    mealPlan: "Meals as per itinerary",
    imageId: dubaiImg,
    galleryIds: [28350360, 17645589, 12565188, 4857556],
    tagline: "Buy 1 Get 1 (2027 Land Package) — Marina Dhow Cruise, Dubai City Tour, Burj Khalifa 124th Floor, Desert Safari & Miracle Garden / Global Village",
    description:
      "Includes Dubai Marina Dhow Cruise Dinner, Half-Day Dubai City Tour, Burj Khalifa 124th Floor, Desert Safari with BBQ Dinner, and Miracle Garden & Global Village.",
    overview:
      "A 5-day, 4-night Dubai land-only luxury escape under our 2027 Buy 1 Get 1 offer (booking valid through 31st December 2026; travel valid through 28th February 2027). Begin with private DXB Airport transfers and an evening Dubai Marina Dhow Cruise with buffet dinner, explore iconic modern and historic Dubai landmarks, ascend to Burj Khalifa's 124th Floor followed by an exhilarating Desert Safari with BBQ dinner and live shows, and immerse yourself in Miracle Garden & Global Village. Flights and visa are excluded; meals are as per itinerary.",
    highlights: [
      "Buy 1 Get 1 Offer (Land Package Only) — Book by 31 Dec 2026, Travel until 28 Feb 2027",
      "Private arrival & departure transfers from/to Dubai International Airport (DXB)",
      "Evening Dubai Marina Dhow Cruise with buffet dinner & onboard entertainment",
      "Half-Day Dubai City Tour: Jumeirah Beach, Burj Al Arab, Palm Jumeirah, Atlantis, Dubai Marina, Al Fahidi, Dubai Creek & Gold/Spice Souks",
      "Dubai Mall & Burj Khalifa At The Top (124th Floor) 360° observation deck",
      "Desert Safari with dune bashing, sunset photo stop, camel ride, sandboarding, henna, Tanoura/belly dance & BBQ buffet dinner",
      "Dubai Miracle Garden & Global Village entry with transfers",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival at Dubai (DXB) ➡️ Hotel Check-In & Marina Dhow Cruise Dinner 🛳️",
        image: 28350360,
        description:
          "Arrive at Dubai International Airport (DXB), where your professional driver greets you with luggage assistance for a smooth private AC transfer directly to your Dubai hotel. In the evening, transfer to Dubai Marina and board a traditional Dhow Cruise—glide past the illuminated waterfront skyline while enjoying a buffet dinner and onboard entertainment before returning to your hotel.",
        meals: "Dinner",
      },
      {
        day: "Day 02",
        title: "Half-Day Dubai City Tour: Coastline, Downtown & Old Dubai 🏙️🕌",
        image: dubaiImg,
        description:
          "After breakfast, embark on a guided Dubai city tour in an AC vehicle. Enjoy coastal views at Jumeirah Beach, photo stops at Burj Al Arab and Atlantis, The Palm along Palm Jumeirah, drive past Dubai Marina and Sheikh Zayed Road to Downtown Dubai for Burj Khalifa views, and explore historic Al Fahidi, Dubai Creek, and the Gold & Spice Souks before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 03",
        title: "Dubai Mall, Burj Khalifa 124th Floor & Afternoon Desert Safari 🔥🏜️",
        image: 17645589,
        description:
          "After breakfast, visit Dubai Mall and ascend the high-speed elevator to Burj Khalifa At The Top (124th Floor) for 360° panoramic views of the city, Palm Jumeirah, and the Arabian Gulf. In the afternoon, head to the desert for thrilling dune bashing, sunset photos, camel riding, sandboarding, henna painting, Arabic refreshments, Tanoura and belly dance shows, and a lavish BBQ buffet dinner (veg & non-veg) at a Bedouin-style camp.",
        meals: "Breakfast & BBQ Dinner",
      },
      {
        day: "Day 04",
        title: "Dubai Miracle Garden & Global Village Multicultural Tour 🌸🎡",
        image: 4857556,
        description:
          "After breakfast, transfer to Dubai Miracle Garden to stroll through millions of blooming flowers, themed gardens, and creative floral installations. Continue to Global Village Dubai to explore international pavilions, handicraft shopping, global street food, and live cultural performances at your own pace before returning to your hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 05",
        title: "Private Departure Transfer to Dubai Airport (DXB) ✈️",
        image: 12565188,
        description:
          "After breakfast, meet your professional driver at your Dubai hotel with luggage assistance for a comfortable, punctual private AC transfer directly to your departure terminal at Dubai International Airport (DXB).",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "4 nights accommodation in Dubai with daily breakfast",
      "Private arrival and departure transfers from/to Dubai International Airport (DXB)",
      "Evening Dubai Marina Dhow Cruise with buffet dinner & onboard entertainment",
      "Half-Day Dubai City Tour with AC vehicle & driver",
      "Dubai Mall & Burj Khalifa At The Top (124th Floor) entry tickets",
      "Afternoon Desert Safari with dune bashing, camp activities, live shows & BBQ buffet dinner",
      "Dubai Miracle Garden & Global Village entry tickets with transfers",
    ],
    exclusions: [
      "International airfare (flights not included — Land Package only)",
      "UAE tourist visa fees (visa not included)",
      "Tourism Dirham fee (payable directly at hotel check-in as per UAE law)",
      "Meals other than those specified in the itinerary",
      "Personal expenses, tips, and travel insurance",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
    ],
    hotels: [
      { city: "Dubai", stay: "4★ / 5★ Hotel", nights: "4 nights" },
    ],
    experiences: [
      "Traditional Dhow Cruise dinner along Dubai Marina",
      "Burj Al Arab, Palm Jumeirah & Old Dubai Gold/Spice Souks",
      "Burj Khalifa At The Top (124th Floor) 360° observation deck",
      "Red-dune Desert Safari with BBQ dinner & Tanoura dance",
      "Dubai Miracle Garden & Global Village",
    ],
    importantInfo: [
      "Buy 1 Get 1 Offer (2027) — Land Packages Only (Flights & Visa excluded).",
      "Booking Period: Valid until 31st December 2026.",
      "Travel Period: Valid until 28th February 2027.",
      "Live entertainment during Desert Safari and Dhow Cruise is subject to local regulations and operator schedule.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Attraction tickets and cruise vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "What are the booking and travel dates for this Buy 1 Get 1 offer?",
        a: "Bookings must be completed by 31st December 2026, for travel valid through 28th February 2027.",
      },
      {
        q: "Are flights and UAE visa included in this Dubai Land Package?",
        a: "No, this is a Land Package only — international flights and UAE visa fees are excluded. Meals are as per the itinerary.",
      },
    ],
    featured: false,
  },
  {
    slug: "baku-bogo-2027",
    name: "Firelit Horizons",
    destination: "Baku, Azerbaijan",
    region: "International",
    category: "International",
    duration: "4N / 5D",
    nights: 4,
    tripType: "Land Package · Buy 1 Get 1",
    styles: ["Buy 1 Get 1", "Land Package", "Private", "Couples", "Family"],
    startingCity: "Baku (GYD) · Land Only",
    bestTime: "Book by 31 Dec 2026 · Travel by 28 Feb 2027",
    price: 54999,
    priceLabel: "₹54,999",
    originalPrice: 74999,
    originalPriceLabel: "₹74,999",
    mealPlan: "Meals as per itinerary",
    imageId: bkSkyline,
    galleryIds: [bkSkyline, bkGobustan, bkShahdag, bkAteshgah],
    tagline: "Buy 1 Get 1 (2027 Land Package) — Baku, Gobustan & Mud Volcanoes, Candy Cane Mountains, Shahdag & Absheron Fire Temple",
    description:
      "Includes Gobustan Petroglyphs & Mud Volcanoes, Candy Cane Mountains & Shahdag Mountain Resort, and Absheron Peninsula's Ateshgah Fire Temple & Yanar Dag.",
    overview:
      "A 5-day, 4-night Baku & Azerbaijan land-only discovery under our 2027 Buy 1 Get 1 offer (booking valid through 31st December 2026; travel valid through 28th February 2027). Enjoy seamless private airport transfers in Baku, explore prehistoric petroglyphs and bubbling mud volcanoes at Gobustan, marvel at the red-white striped Candy Cane Mountains and Greater Caucasus peaks at Shahdag Mountain Resort, and witness the eternal flames of Ateshgah Fire Temple and Yanar Dag on the Absheron Peninsula. Flights and visa are excluded; meals are as per itinerary.",
    highlights: [
      "Buy 1 Get 1 Offer (Land Package Only) — Book by 31 Dec 2026, Travel until 28 Feb 2027",
      "Private arrival & departure transfers from/to Heydar Aliyev International Airport (GYD)",
      "Half-Day Gobustan Excursion: Gobustan Museum, prehistoric Petroglyphs & Mud Volcanoes by local 4x4/taxi",
      "Full-Day Northern Azerbaijan Tour: Candy Cane Mountains (Khizi) & Shahdag Mountain Resort in the Greater Caucasus",
      "Half-Day Absheron Peninsula Tour: Historic Ateshgah Fire Temple & Yanar Dag (Burning Mountain)",
    ],
    itinerary: [
      {
        day: "Day 01",
        title: "Arrival in Baku (GYD) ➡️ Hotel Check-In & Leisure 🏙️",
        image: bkSkyline,
        description:
          "Arrive at Heydar Aliyev International Airport (GYD), where your driver greets you at the arrival hall with luggage assistance for a smooth private transfer to your Baku hotel. Complete check-in and spend the rest of the day relaxing or exploring Baku at leisure.",
      },
      {
        day: "Day 02",
        title: "Gobustan National Park, Petroglyphs & Mud Volcanoes 🪨🌋",
        image: bkGobustan,
        description:
          "After breakfast, head out for a half-day Gobustan excursion. Visit the Gobustan Museum and protected archaeological site to explore ancient prehistoric rock carvings and petroglyphs, then transfer by local taxi/4x4 vehicle to see Azerbaijan's famous bubbling Mud Volcanoes before returning to your Baku hotel.",
        meals: "Breakfast",
      },
      {
        day: "Day 03",
        title: "Candy Cane Mountains (Khizi) & Shahdag Mountain Resort 🏔️❄️",
        image: bkShahdag,
        description:
          "After breakfast, set off for a full-day scenic drive through northern Azerbaijan's mountains and countryside. Stop en route at the photogenic red-white striped Candy Cane Mountains (Khizi) for panoramic views and walks, then continue to Shahdag Mountain Resort in the Greater Caucasus for breathtaking alpine scenery and optional cable car, alpine coaster, zipline, or skiing before returning to Baku.",
        meals: "Breakfast",
      },
      {
        day: "Day 04",
        title: "Absheron Peninsula: Ateshgah Fire Temple & Yanar Dag 🔥🕌",
        image: bkAteshgah,
        description:
          "After breakfast, embark on a half-day tour of the Absheron Peninsula. Visit the historic Ateshgah Fire Temple and continue to Yanar Dag (Burning Mountain) to witness its natural eternal flames, with an optional tea/snacks break. Return to Baku with free time for leisure and shopping.",
        meals: "Breakfast",
      },
      {
        day: "Day 05",
        title: "Departure Transfer to Baku Airport (GYD) ✈️",
        image: bkSkyline,
        description:
          "Enjoy breakfast at the hotel (subject to flight schedule) and complete check-out. Meet your driver at the hotel lobby for a comfortable private transfer to Heydar Aliyev International Airport (GYD) departure terminal for your onward flight.",
        meals: "Breakfast",
      },
    ],
    inclusions: [
      "4 nights accommodation in Baku with daily breakfast",
      "Private arrival and departure transfers from/to Heydar Aliyev International Airport (GYD)",
      "Half-Day Gobustan excursion (Museum, Petroglyphs & Mud Volcanoes via local taxi/4x4)",
      "Full-Day Candy Cane Mountains (Khizi) & Shahdag Mountain Resort excursion",
      "Half-Day Absheron Peninsula tour (Ateshgah Fire Temple & Yanar Dag)",
    ],
    exclusions: [
      "International airfare (flights not included — Land Package only)",
      "Azerbaijan ASAN e-Visa fees (visa not included)",
      "Optional Shahdag activities (cable car, alpine coaster, zipline, skiing) & snacks/tea",
      "Meals other than those specified in the itinerary",
      "Personal expenses, tips, and travel insurance",
      "GST – 5% government service tax",
      "TCS – 2% (refundable tax credit)",
    ],
    hotels: [
      { city: "Baku", stay: "4★ Hotel", nights: "4 nights" },
    ],
    experiences: [
      "Prehistoric Gobustan Petroglyphs & bubbling Mud Volcanoes",
      "Red-and-white striped Candy Cane Mountains of Khizi",
      "Greater Caucasus alpine views at Shahdag Mountain Resort",
      "Historic Ateshgah Fire Temple & Yanar Dag eternal flame",
    ],
    importantInfo: [
      "Buy 1 Get 1 Offer (2027) — Land Packages Only (Flights & Visa excluded).",
      "Booking Period: Valid until 31st December 2026.",
      "Travel Period: Valid until 28th February 2027.",
      "Passport must be valid for at least 6 months from the date of travel.",
    ],
    cancellation: [
      "30–60 days before departure: 20% of trip cost retained",
      "16–30 days before departure: 50% of trip cost retained",
      "Less than 15 days before departure: 100% non-refundable",
      "Excursion and attraction vouchers are non-refundable once issued.",
    ],
    faqs: [
      {
        q: "What are the booking and travel dates for this Buy 1 Get 1 offer?",
        a: "Bookings must be completed by 31st December 2026, for travel valid through 28th February 2027.",
      },
      {
        q: "Are flights and Azerbaijan visa included in ₹54,999/-?",
        a: "No, this is a Land Package only — international flights and Azerbaijan e-Visa fees are excluded. Meals are as per the itinerary.",
      },
    ],
    featured: false,
  },
];

export const getPackage = (slug: string) =>
  packages.find((p) => p.slug === slug) ||
  (slug === "thailand-escape" ? packages.find((p) => p.slug === "thailand-pattaya-bangkok") : undefined);
export const featuredPackages = packages.filter((p) => p.featured);
