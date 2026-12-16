// Every fact here comes from the business's own entry in Stoke-on-Trent City
// Council's "Trusted Micro Providers" directory (stoke.gov.uk/directory/56),
// reworded. Nothing is invented: no prices, reviews or photos. Those parts of
// the page show clearly marked placeholders instead.

export type IconName =
  | "care"
  | "food"
  | "home"
  | "walk"
  | "broom"
  | "sparkle"
  | "cart"
  | "moon"
  | "paw"
  | "paper"
  | "chat"
  | "leaf";

export type Service = { icon: IconName; title: string; text: string };

export type Business = {
  slug: string;
  name: string;
  owner: string; // contact name as listed
  firstName: string;
  kind: string; // short plain description
  intro: string; // hero sentence, from the listing
  services: Service[];
  areas: string[];
  areasNote?: string;
  trust: string[]; // qualifications / facts from the listing
  languages?: string[];
  phone: string; // as listed
  email: string; // as listed
  accent: string; // brand colour for the demo
  accentSoft: string;
  listingUpdated: string;
};

export const businesses: Business[] = [
  {
    slug: "linda-cares-services",
    name: "Linda Cares Services",
    owner: "Linda Okpere",
    firstName: "Linda",
    kind: "Care and home help",
    intro:
      "Friendly help at home from someone with a social care background, so you or your family member can keep living well in your own home.",
    services: [
      { icon: "care", title: "Personal care", text: "Washing, bathing, styling hair and choosing outfits for the day." },
      { icon: "food", title: "Home cooking", text: "Meals planned and cooked fresh, or in batches for the freezer. Italian, Nigerian, Caribbean and British." },
      { icon: "broom", title: "Cleaning and laundry", text: "Keeping the home clean, taking rubbish out and helping with the washing." },
      { icon: "walk", title: "Company on outings", text: "Going along to medical appointments, the cinema, social events and visits to family and friends." },
    ],
    areas: ["Stoke-on-Trent", "Newcastle-under-Lyme", "Staffordshire"],
    trust: [
      "Social care experience with adults and children",
      "Listed as a Trusted Micro Provider by Stoke-on-Trent City Council",
    ],
    languages: ["English", "Italian", "Pidgin"],
    phone: "07827 371836",
    email: "lindacares.enquiries@gmail.com",
    accent: "#a8441f",
    accentSoft: "#fbeee6",
    listingUpdated: "21 October 2025",
  },
  {
    slug: "diamond-cleaning-services",
    name: "Diamond Cleaning Services",
    owner: "Christine Stubbs",
    firstName: "Christine",
    kind: "House cleaning",
    intro:
      "Full house cleans, one-off or regular, plus a companion and shopping service, across Hanley, Longton, Trentham and nearby.",
    services: [
      { icon: "home", title: "Full house cleans", text: "A one-off clean, or a regular clean on a schedule that suits you." },
      { icon: "sparkle", title: "One-off jobs", text: "Oven cleaning, carpet shampooing and other jobs when you need them." },
      { icon: "broom", title: "Your priorities first", text: "Tell Christine what matters most, like ironing or windows, and that gets done first." },
      { icon: "cart", title: "Companion and shopping", text: "Company and help with the shopping as well as the cleaning." },
    ],
    areas: ["Hanley", "Fenton", "Longton", "Trentham", "Trent Vale", "Middleport", "Birches Head", "Bentilee"],
    areasNote: "and surrounding areas",
    trust: [
      "Fully insured",
      "Enhanced DBS check",
      "References available",
      "First Aid certificate",
      "Safeguarding training",
      "Member of NACAS (National Association for Care and Support Workers)",
    ],
    phone: "07851 766489",
    email: "christinestubbs_1@yahoo.co.uk",
    accent: "#0e5a70",
    accentSoft: "#e5f2f5",
    listingUpdated: "21 October 2025",
  },
  {
    slug: "nickys-bespoke-care-services",
    name: "Nicky's Bespoke Care Services",
    owner: "Nicky Jones",
    firstName: "Nicky",
    kind: "Care, company and respite",
    intro:
      "High quality, affordable care in Burslem, Tunstall and nearby, from personal care and home help to day and overnight sitting so family carers can take a break.",
    services: [
      { icon: "care", title: "Personal care", text: "Help with washing, bathing and dressing, and reminders to take medication." },
      { icon: "chat", title: "Company and outings", text: "A chat over a drink, or a trip to the garden centre, the hairdresser or anything else you miss doing." },
      { icon: "home", title: "Help around the home", text: "Light housework, laundry, changing beds and fresh or batch-cooked meals. Gardening and pet care too." },
      { icon: "cart", title: "Shopping and errands", text: "The weekly food shop, in person or online, collecting prescriptions and other errands." },
      { icon: "moon", title: "Respite and sitting", text: "Daytime and overnight sitting, so family carers can have a proper break." },
    ],
    areas: ["Burslem", "Tunstall", "Goldenhill", "Chell", "Smallthorne", "Sneyd Green"],
    areasNote: "and surrounding areas",
    trust: ["Listed as a Trusted Micro Provider by Stoke-on-Trent City Council"],
    phone: "07403 094093",
    email: "nickybespokecare@gmail.com",
    accent: "#6a3577",
    accentSoft: "#f3ebf5",
    listingUpdated: "3 July 2026",
  },
  {
    slug: "lenient-cleaning-services",
    name: "Lenient Cleaning Services",
    owner: "Lenient Egharevba",
    firstName: "Lenient",
    kind: "Home cleaning",
    intro:
      "Home cleaning for families, new parents, older people and anyone who needs a hand keeping on top of the house, from a cleaner with over 20 years' experience.",
    services: [
      { icon: "home", title: "Family homes", text: "Regular cleaning for busy households." },
      { icon: "care", title: "New parents", text: "Help keeping the house clean while you look after a new baby." },
      { icon: "leaf", title: "Older people", text: "Help keeping the home clean and comfortable." },
      { icon: "chat", title: "A friendly face", text: "Happy to chat while working, for anyone who'd like the company." },
    ],
    areas: ["Stoke-on-Trent", "Newcastle-under-Lyme", "Stafford", "Trentham", "Staffordshire"],
    trust: [
      "Over 20 years as a professional cleaner",
      "COSHH trained",
      "Health and safety trained",
      "DBS checked",
    ],
    phone: "07719 313366",
    email: "lenientcleans@gmail.com",
    accent: "#2c6a3c",
    accentSoft: "#e9f4ec",
    listingUpdated: "6 October 2025",
  },
  {
    slug: "harjis-help-at-home",
    name: "Harji's Help at Home",
    owner: "Harji Kaur",
    firstName: "Harji",
    kind: "Help at home",
    intro:
      "Everyday help at home across south Stoke-on-Trent, in English, Punjabi, Hindi or Urdu.",
    services: [
      { icon: "home", title: "Light housekeeping", text: "Keeping the home tidy and comfortable." },
      { icon: "food", title: "Cooking", text: "British and Asian home cooking." },
      { icon: "cart", title: "Shopping", text: "Help with the shopping." },
      { icon: "paper", title: "Paperwork", text: "A hand with letters and forms." },
      { icon: "walk", title: "Appointments and company", text: "Going along to appointments, companionship and sitting." },
      { icon: "paw", title: "Pets", text: "Help looking after your animals." },
    ],
    areas: ["Fenton", "Longton", "Blurton", "Weston Coyney", "Hanley", "Trentham"],
    areasNote: "across south Stoke-on-Trent",
    trust: ["Listed as a Trusted Micro Provider by Stoke-on-Trent City Council"],
    languages: ["English", "Punjabi", "Hindi", "Urdu"],
    phone: "07597 643664",
    email: "harjihelpathome@gmail.com",
    accent: "#8a4f00",
    accentSoft: "#fbf1e2",
    listingUpdated: "21 October 2025",
  },
];

export const bySlug = (slug: string) => businesses.find((b) => b.slug === slug);
