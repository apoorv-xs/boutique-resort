export type CollectionCategory =
  | "Kasavu Bridal"
  | "Heirloom Gold"
  | "Coastal Suites"
  | "Ayurveda Retreats";

export type CurrencyCode = "INR" | "AED" | "GBP";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "/boutique-resort";
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}

export interface VariantOption {
  id: string;
  label: string;
  swatchHex: string;
  note: string;
  priceDelta: Record<CurrencyCode, string>;
}

export interface LookbookItem {
  id: string;
  index: string;
  title: string;
  category: CollectionCategory;
  origin: string;
  edition: string;
  image: string;
  imageAlt: string;
  basePrice: Record<CurrencyCode, string>;
  summary: string;
  provenance: string;
  directPerk: string;
  variants: VariantOption[];
}

export interface HouseConfig {
  houseName: string;
  tagline: string;
  themeStorageKey: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroImageAlt: string;
  craftAfterImage: string;
  craftBeforeImage: string;
  craftBeforeLabel: string;
  craftAfterLabel: string;
  craftCaption: string;
  showroomAddress: string;
  whatsappNumber: string;
  phoneDisplay: string;
  email: string;
  defaultCurrency: CurrencyCode;
  currencies: CurrencyCode[];
  categories: CollectionCategory[];
  directBookingPerk: string;
  items: LookbookItem[];
}

export const houseConfig: HouseConfig = {
  houseName: "TRAVANCORE HOUSE",
  tagline: "Kasavu Handloom, Fine Gold & Coastal Sanctuary",
  themeStorageKey: "boutique_resort_theme",
  heroTitle: "Woven in gold, held by the sea.",
  heroSubtitle:
    "Bespoke Kerala kasavu bridal weaves, heirloom 22k goldsmithing, and six private cliffside suites above the Arabian Sea.",
  heroImage: "/images/hero-kasavu.webp",
  heroImageAlt: "Heritage Kerala kasavu handloom silk with brushed antique gold zari border on dark obsidian stone",
  craftAfterImage: "/images/craft-finished.webp",
  craftBeforeImage: "/images/craft-study.webp",
  craftBeforeLabel: "Artisan loom study",
  craftAfterLabel: "Finished zari weave",
  craftCaption:
    "Slide to compare the raw loom study against the finished handwoven border. Every meter takes 14 days on traditional pit looms in Balaramapuram.",
  showroomAddress: "Kowdiar Salon, Trivandrum & Kovalam Cliffside",
  whatsappNumber: "917012945209",
  phoneDisplay: "+91 70129 45209",
  email: "concierge@travancorehouse.com",
  defaultCurrency: "INR",
  currencies: ["INR", "AED", "GBP"],
  categories: ["Kasavu Bridal", "Heirloom Gold", "Coastal Suites", "Ayurveda Retreats"],
  directBookingPerk:
    "Book Direct: Best Rate Guaranteed + Complimentary Breakfast & Airport Transfer (avoiding 15 to 22% OTA markups).",
  items: [
    {
      id: "balaramapuram-bridal",
      index: "01",
      title: "The Balaramapuram Bridal Drape",
      category: "Kasavu Bridal",
      origin: "Balaramapuram, Kerala",
      edition: "Numbered Loom Edition",
      image: "/images/hero-kasavu.webp",
      imageAlt: "Handwoven ivory kasavu silk saree with brushed antique gold zari border",
      basePrice: {
        INR: "From ₹48,000",
        AED: "From AED 2,150",
        GBP: "From £460"
      },
      summary:
        "Unbleached kora cotton and mulberry silk finished with tested antique zari borders woven slowly by third-generation master artisans.",
      provenance:
        "Spun without chemical bleaching, each six-yard drape carries the weaver's loom mark and arrives inside a cedar-lined archival trunk.",
      directPerk: "Private home or salon draping consultation included with direct reservations.",
      variants: [
        {
          id: "antique-zari",
          label: "Kasavu Zari",
          swatchHex: "#C8A86B",
          note: "2-inch antique matte gold border",
          priceDelta: { INR: "₹48,000", AED: "AED 2,150", GBP: "£460" }
        },
        {
          id: "tissue-gold",
          label: "Bridal Tissue",
          swatchHex: "#DFC389",
          note: "Full zari weft with soft luster",
          priceDelta: { INR: "₹64,000", AED: "AED 2,850", GBP: "£610" }
        },
        {
          id: "deep-copper",
          label: "Temple Copper",
          swatchHex: "#9E6E4E",
          note: "Oxidized copper-gold heritage weave",
          priceDelta: { INR: "₹56,000", AED: "AED 2,500", GBP: "£535" }
        }
      ]
    },
    {
      id: "heritage-bangles",
      index: "02",
      title: "Malabar Coin & Cuff Suite",
      category: "Heirloom Gold",
      origin: "Thrissur Atelier",
      edition: "BIS 916 Hallmarked",
      image: "/images/jewellery-macro.webp",
      imageAlt: "Minimalist 22k brushed gold heirloom bangles and uncut diamond studs on dark obsidian stone",
      basePrice: {
        INR: "From ₹1,35,000",
        AED: "From AED 5,950",
        GBP: "From £1,280"
      },
      summary:
        "Brushed 22k gold cuffs paired with rose-cut uncut diamond studs, balanced for quiet heirloom weight and everyday wearability.",
      provenance:
        "Hand-forged in small batches using recycled 916 gold and conflict-free rose-cut diamonds with independent gemological certification.",
      directPerk: "Complimentary insured delivery and annual ultrasonic care at our salon.",
      variants: [
        {
          id: "yellow-gold",
          label: "Yellow Gold",
          swatchHex: "#D4AF5F",
          note: "22k brushed satin finish",
          priceDelta: { INR: "₹1,35,000", AED: "AED 5,950", GBP: "£1,280" }
        },
        {
          id: "rose-gold",
          label: "Rose Gold",
          swatchHex: "#C9957E",
          note: "18k warm rose setting",
          priceDelta: { INR: "₹1,22,000", AED: "AED 5,400", GBP: "£1,150" }
        },
        {
          id: "antique-matte",
          label: "Antique Matte",
          swatchHex: "#A6894C",
          note: "Hand-patinated temple tone",
          priceDelta: { INR: "₹1,48,000", AED: "AED 6,500", GBP: "£1,400" }
        }
      ]
    },
    {
      id: "sea-veranda-suite",
      index: "03",
      title: "The Sea Veranda Suite",
      category: "Coastal Suites",
      origin: "Kovalam Cliffside",
      edition: "6 Private Suites",
      image: "/images/coastal-suite.webp",
      imageAlt: "Luxury Kerala coastal resort suite overlooking twilight sea with teak veranda doors and brass lantern",
      basePrice: {
        INR: "From ₹26,000 / night",
        AED: "From AED 1,150 / night",
        GBP: "From £250 / night"
      },
      summary:
        "Tall teak doors frame uninterrupted horizon views above the Arabian Sea, dressed in hand-loomed linen and soft brass twilight lighting.",
      provenance:
        "Built with local laterite, reclaimed Malabar teak, and natural lime plaster that ages gracefully in salt air without synthetic sheen.",
      directPerk: "Direct stays include breakfast, late check-out, and Trivandrum airport transfer.",
      variants: [
        {
          id: "suite-bb",
          label: "Coastal Suite B&B",
          swatchHex: "#C8A86B",
          note: "Daily coastal breakfast & transfer",
          priceDelta: { INR: "₹26,000 / night", AED: "AED 1,150 / night", GBP: "£250 / night" }
        },
        {
          id: "half-board",
          label: "Suite & Tasting Dinner",
          swatchHex: "#8C6F47",
          note: "Four-course Malabar dinner by candlelight",
          priceDelta: { INR: "₹33,500 / night", AED: "AED 1,480 / night", GBP: "£320 / night" }
        }
      ]
    },
    {
      id: "monsoon-ayurveda",
      index: "04",
      title: "Monsoon Renewal Retreat",
      category: "Ayurveda Retreats",
      origin: "Varkala & Kovalam",
      edition: "7 or 14 Night Residency",
      image: "/images/ayurveda-ritual.webp",
      imageAlt: "Handcrafted brass uruli bowl with white jasmine petals and warm oil vessel in Ayurvedic sanctuary",
      basePrice: {
        INR: "From ₹1,65,000 / 7 nights",
        AED: "From AED 7,200 / 7 nights",
        GBP: "From £1,560 / 7 nights"
      },
      summary:
        "Physician-guided classical Ayurveda, seasonal herbal infusions, and quiet coastal rest inside a private garden pavilion.",
      provenance:
        "Small-batch medicated oils prepared in Kerala heritage kitchens and prescribed after a private one-on-one consultation with our resident vaidya.",
      directPerk: "Includes physician intake, personalized meals, and airport pickup when booked direct.",
      variants: [
        {
          id: "ayurveda-7",
          label: "Monsoon Ayurveda (7N)",
          swatchHex: "#7A6A4E",
          note: "Daily therapies, meals & consultation",
          priceDelta: { INR: "₹1,65,000", AED: "AED 7,200", GBP: "£1,560" }
        },
        {
          id: "ayurveda-14",
          label: "Deep Renewal (14N)",
          swatchHex: "#554732",
          note: "Full restorative residency & follow-up",
          priceDelta: { INR: "₹3,05,000", AED: "AED 13,400", GBP: "£2,890" }
        }
      ]
    }
  ]
};
