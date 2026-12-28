/**
 * Content for the service pages and the city (service-area) pages.
 * English only: these pages target English searches. The Russian version lives at /ru/.
 * Prices come from src/lib/prices.ts so they stay in sync with the home page.
 */
import { startingPrices } from "./prices";

export type PriceKey = keyof typeof startingPrices;

export type Faq = { q: string; a: string };

export type ServicePageData = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  image: { src: string; w: number; h: number; alt: string } | null;
  offerTitle: string;
  offers: { key: PriceKey; title: string; text: string }[];
  sections: { h2: string; body: string[] }[];
  faqs: Faq[];
  schemaName: string;
};

export const servicePages: ServicePageData[] = [
  {
    slug: "ppf",
    nav: "Paint Protection Film",
    title: "Paint Protection Film & Clear Bra in Bensalem, PA | MST Auto Wraps",
    description:
      "Self-healing, super high gloss paint protection film in Bensalem, PA. Up to 10 years warranty. Partial from $150, full body from $3,000. Call or text 445-226-0808.",
    h1: "Paint Protection Film in Bensalem, PA",
    eyebrow: "Clear bra · Color Paint Protection Film",
    intro: [
      "Paint protection film is a clear (or colored) urethane film installed over your factory paint. It takes the rock chips, road debris and light scratches so your paint does not.",
    ],
    image: { src: "/images/work/gls-matte-ppf-front", w: 808, h: 1132, alt: "Mercedes-Benz GLS with matte paint protection film, front view" },
    offerTitle: "Paint protection film packages and starting prices",
    offers: [
      { key: "ppfPartial", title: "Partial Paint Protection Film", text: "High-impact areas only, like the front bumper, rocker panels, door edges or door cups." },
      { key: "ppfFront", title: "Full Front Paint Protection Film", text: "Front bumper, full hood, front fenders and mirrors: the areas that take most rock chips." },
      { key: "ppfFull", title: "Full Body Clear Paint Protection Film", text: "Every painted panel covered with clear film." },
      { key: "ppfColor", title: "Color Paint Protection Film", text: "Change the color of your car and protect the paint at the same time. Gloss, satin or matte." },
    ],
    sections: [
      {
        h2: "Why our paint protection film",
        body: [
          "Self-healing: light scratches and swirl marks disappear with heat from the sun or warm water.",
          "Super high gloss: the film looks like fresh, deep clear coat.",
          "Anti-yellowing warranty: clear film stays clear and does not turn yellow.",
          "Up to 10 years warranty on the film.",
        ],
      },
      {
        h2: "Clear or color paint protection film?",
        body: [
          "Clear paint protection film keeps your factory color and adds an invisible protective layer. Color paint protection film works like a color change wrap, but with the thickness and protection of paint protection film.",
          "Not sure how much coverage you need? Send us the make and model and how you drive, and we will suggest the right package.",
        ],
      },
      {
        h2: "How it works",
        body: [
          "1. Call or text 445-226-0808, or send the form below with your car and the coverage you want.",
          "2. We give you a price and pick a date.",
          "3. The paint is cleaned and prepped, the film is installed panel by panel, and edges are finished by hand.",
        ],
      },
    ],
    faqs: [
      { q: "How much does paint protection film cost?", a: "Partial paint protection film starts at $150, full front at $1,500, full body clear at $3,000 and full color at $3,500. The final price depends on the car and the coverage." },
      { q: "Is paint protection film the same as a clear bra?", a: "Yes. \"Clear bra\" is the older name for clear paint protection film on the front of the car." },
      { q: "Is there a warranty?", a: "Yes. The film has a warranty of up to 10 years, including an anti-yellowing warranty, and every install is covered by our workmanship warranty." },
    ],
    schemaName: "Paint Protection Film Installation",
  },
  {
    slug: "vinyl-wraps",
    nav: "Vinyl Wraps",
    title: "Vinyl Car Wraps in Bensalem, PA | MST Auto Wraps",
    description:
      "Color change vinyl wraps, chrome delete, roof and accent wraps in Bensalem, PA. Full wraps from $2,500. Call or text 445-226-0808.",
    h1: "Vinyl Car Wraps in Bensalem, PA",
    eyebrow: "Color change · Chrome delete",
    intro: [
      "A vinyl wrap gives your car a new color or finish without repainting it. Gloss, satin or matte, and your factory paint stays underneath.",
    ],
    image: { src: "/images/work/wrap-blue-front", w: 1320, h: 1464, alt: "BMW 5 Series wrapped in satin blue vinyl, front view in the studio" },
    offerTitle: "Vinyl wrap services and starting prices",
    offers: [
      { key: "colorChange", title: "Full Color Change Wrap", text: "The whole car in a new color: gloss, satin or matte." },
      { key: "chromeDelete", title: "Chrome Delete", text: "Chrome window trim, badges and grilles wrapped in black." },
      { key: "roofWrap", title: "Roof Wrap", text: "Gloss black or any color roof." },
      { key: "accentWrap", title: "Accent Wraps", text: "Mirrors, stripes, spoilers, hood and trim pieces." },
    ],
    sections: [
      {
        h2: "Full wrap or just the details?",
        body: [
          "A full color change is the biggest transformation. If you want a smaller change, chrome delete, a black roof or wrapped mirrors change the look of a car for a fraction of the price.",
          "We help you choose the color and finish before the job starts.",
        ],
      },
      {
        h2: "How it works",
        body: [
          "1. Call or text 445-226-0808, or send the form below with your car and the color you have in mind.",
          "2. We give you a price and pick a date.",
          "3. The car is cleaned and prepped, panels are wrapped one by one, and edges and seams are finished by hand.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a car wrap cost?", a: "A full color change wrap starts at $2,500. Chrome delete starts at $300, a roof wrap at $300 and accent wraps at $150. The final price depends on the car and the film." },
      { q: "Will a wrap damage my paint?", a: "A vinyl wrap goes over your factory paint and keeps it covered while the wrap is on." },
      { q: "Is there a warranty?", a: "Yes. Every wrap is covered by our workmanship warranty." },
    ],
    schemaName: "Vinyl Car Wrap Installation",
  },
  {
    slug: "commercial-wraps",
    nav: "Commercial Wraps",
    title: "Commercial Vehicle Wraps in Bensalem, PA | MST Auto Wraps",
    description:
      "Commercial vehicle wraps, logos and lettering for vans, trucks and cars in Bensalem, PA and Philadelphia. Wraps from $1,500. Call 445-226-0808.",
    h1: "Commercial Vehicle Wraps & Lettering in Bensalem, PA",
    eyebrow: "Fleet · Vans · Lettering",
    intro: [
      "Your work vehicle is on the road every day. A commercial wrap or simple lettering turns it into advertising for your business.",
    ],
    image: null,
    offerTitle: "Commercial services and starting prices",
    offers: [
      { key: "adWrap", title: "Commercial Wraps", text: "Full or partial wraps with your brand, colors and design." },
      { key: "adLettering", title: "Logos & Lettering", text: "Logo, phone number, website and services on doors, sides or rear glass." },
    ],
    sections: [
      {
        h2: "Full wrap or lettering?",
        body: [
          "A full or partial wrap covers the vehicle in your brand design. Lettering is the budget option: your logo, phone number and website cut from vinyl and applied to the doors, sides or rear window.",
          "Send us your logo and the vehicle, and we will tell you what fits your budget.",
        ],
      },
      {
        h2: "How it works",
        body: [
          "1. Call or text 445-226-0808, or send the form below with the vehicle and what you want on it.",
          "2. We agree on the layout and price, and pick a date.",
          "3. We install the wrap or lettering.",
        ],
      },
    ],
    faqs: [
      { q: "How much does a commercial wrap cost?", a: "Commercial wraps start at $1,500 and logos & lettering start at $250. The final price depends on the vehicle and how much of it is covered." },
      { q: "Is there a warranty?", a: "Yes. Every commercial wrap and lettering job is covered by our workmanship warranty." },
    ],
    schemaName: "Commercial Vehicle Wraps & Lettering",
  },
  {
    slug: "window-tint",
    nav: "Window Tint",
    title: "Car Window Tint in Bensalem, PA | MST Auto Wraps",
    description:
      "Car window tint and headlight & taillight tint in Bensalem, PA, from $50. Private studio. Call or text 445-226-0808.",
    h1: "Car Window & Light Tint in Bensalem, PA",
    eyebrow: "Windows · Headlights · Taillights",
    intro: [
      "Window tint makes your car more private, keeps the cabin cooler and cuts glare from the sun and headlights.",
      "We also tint headlights and taillights with film for a darker, smoked look.",
    ],
    image: { src: "/images/work/tint-taillights-before-after", w: 1600, h: 1200, alt: "BMW 5 Series taillights side by side: stock on the left, tinted on the right" },
    offerTitle: "Window tint services",
    offers: [
      { key: "tintWindows", title: "Window & Light Tint", text: "Side and rear windows, a sun strip across the top of the windshield, or smoked headlights and taillights. You choose how dark." },
    ],
    sections: [
      {
        h2: "How dark can I go?",
        body: [
          "Tell us the car and how dark you want the windows, and we will help you pick a shade.",
        ],
      },
      {
        h2: "How it works",
        body: [
          "1. Call or text 445-226-0808, or send the form below with your car and the windows you want tinted.",
          "2. We give you a price and pick a date.",
          "3. The glass is cleaned, the film is cut to fit and installed from the inside.",
        ],
      },
    ],
    faqs: [
      { q: "How much does window tint cost?", a: "Tint starts at $50. The final price depends on the car and what you want tinted. Call or text 445-226-0808 with the make and model and we will give you a price." },
    ],
    schemaName: "Car Window Tinting",
  },
  {
    slug: "detailing",
    nav: "Detailing",
    title: "Car Detailing in Bensalem, PA | MST Auto Wraps",
    description:
      "Car detailing in Bensalem, PA: exterior from $99, interior from $149, full detail from $199, plus window tint from $50. Call or text 445-226-0808.",
    h1: "Car Detailing in Bensalem, PA",
    eyebrow: "Interior · Exterior · Full detail · Tint",
    intro: [
      "A deep clean for your car, inside and out. Also the right first step before paint protection film or a wrap.",
    ],
    image: { src: "/images/work/detailing-bmw-steering-wheel", w: 1320, h: 1442, alt: "BMW steering wheel and dashboard after interior detailing" },
    offerTitle: "Detailing services",
    offers: [
      { key: "detailInterior", title: "Interior Detailing", text: "Seats, carpets, mats, panels and glass cleaned in depth." },
      { key: "detailExterior", title: "Exterior Detailing", text: "Hand wash, decontamination and sealant." },
      { key: "detailFull", title: "Full Detailing", text: "Interior and exterior together." },
      { key: "tintWindows", title: "Window Tint", text: "Side and rear windows and a windshield sun strip." },
    ],
    sections: [
      {
        h2: "How it works",
        body: [
          "1. Call or text 445-226-0808, or send the form below with your car and what it needs.",
          "2. We give you a price and pick a date.",
          "3. Bring the car to our private studio in Bensalem.",
        ],
      },
    ],
    faqs: [
      { q: "How much does detailing cost?", a: "Exterior detailing starts at $99, interior at $149 and full detailing at $199. Tint starts at $50. The final price depends on the size of the car and its condition. Call or text 445-226-0808 and we will give you a price." },
    ],
    schemaName: "Car Detailing",
  },
];

export type CityPageData = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  towns: string[];
  local: { h2: string; body: string[] };
  /** schema.org areaServed for this page */
  area: { type: "City" | "AdministrativeArea"; name: string };
};

export const cityPages: CityPageData[] = [
  {
    slug: "bensalem-pa",
    nav: "Bensalem & Bucks County",
    title: "Paint Protection Film & Car Wraps in Bensalem & Bucks County | MST Auto Wraps",
    description:
      "Paint protection film, vinyl wraps and commercial wraps from our private studio in Bensalem, PA, for drivers across Bucks County. Call or text 445-226-0808.",
    h1: "Paint Protection Film & Car Wraps in Bensalem and Bucks County",
    eyebrow: "Bensalem, PA 19020",
    intro: [
      "MST Auto Wraps is based in Bensalem. Our private studio is here, so Bucks County cars are wrapped indoors.",
      "The studio address is not public. You get it when you book.",
    ],
    towns: ["Bensalem", "Trevose", "Feasterville", "Langhorne", "Levittown", "Newtown", "Yardley", "Doylestown", "New Hope", "Huntingdon Valley"],
    local: {
      h2: "Indoor studio work",
      body: [
        "Bring your car to our Bensalem studio from anywhere in Bucks County.",
        "We speak English and Russian.",
      ],
    },
    area: { type: "AdministrativeArea", name: "Bucks County, PA" },
  },
  {
    slug: "main-line",
    nav: "Main Line & King of Prussia",
    title: "Paint Protection Film & Car Wraps on the Main Line, PA | MST Auto Wraps",
    description:
      "Paint protection film and vinyl wraps for King of Prussia, Bryn Mawr, Villanova, Wayne and Gladwyne drivers. Partial paint protection film from $150. Call or text 445-226-0808.",
    h1: "Paint Protection Film & Car Wraps on the Main Line",
    eyebrow: "King of Prussia · Bryn Mawr · Wayne",
    intro: [
      "We protect and wrap cars across the Main Line and Montgomery County, from King of Prussia to Gladwyne.",
      "Bring the car to our private studio in Bensalem.",
    ],
    towns: ["King of Prussia", "Wayne", "Villanova", "Bryn Mawr", "Gladwyne", "Blue Bell", "Ambler"],
    local: {
      h2: "Serving the Main Line",
      body: [
        "Call or text to get a price and book a date at our Bensalem studio.",
        "We speak English and Russian.",
      ],
    },
    area: { type: "AdministrativeArea", name: "Main Line, PA" },
  },
  {
    slug: "philadelphia",
    nav: "Philadelphia",
    title: "Paint Protection Film & Car Wraps in Philadelphia, PA | MST Auto Wraps",
    description:
      "Clear & color paint protection film, vinyl car wraps and commercial wraps for Philadelphia drivers. Studio in nearby Bensalem. Call 445-226-0808.",
    h1: "Paint Protection Film & Car Wraps in Philadelphia",
    eyebrow: "Philadelphia, PA",
    intro: [
      "Our studio in Bensalem is right next to Northeast Philadelphia, so city drivers can easily drop their car off.",
      "We serve all of Philadelphia, including Northeast Philly and Chestnut Hill.",
    ],
    towns: ["Northeast Philadelphia", "Center City", "Chestnut Hill", "Fishtown", "South Philadelphia"],
    local: {
      h2: "Close to Philly",
      body: [
        "Bring the car to our private studio in Bensalem, a short drive from Northeast Philadelphia.",
        "We speak English and Russian.",
      ],
    },
    area: { type: "City", name: "Philadelphia, PA" },
  },
];
