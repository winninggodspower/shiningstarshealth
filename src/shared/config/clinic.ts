export interface NavLink {
  label: string;
  href: string;
}

export interface ServiceLink {
  label: string;
  slug: string;
  href: string;
}

export interface TelehealthState {
  code: string;
  name: string;
}

export const CLINIC_INFO = {
  name: "Shining Stars Healthcare Services",
  shortName: "Shining Stars",
  tagline: "Psychiatry & Wellness",
  providerName: "Dr. Grace Amah",
  providerCredentials: "DNP, PMHNP-BC, FNP, MSN",
  phoneDisplay: "281-406-0104",
  phoneHref: "tel:+12814060104",
  email: "shiningstarshealthcare@gmail.com",
  cityState: "Houston, Texas",
  hours: [
    { days: "Monday – Friday", hours: "9:00 AM – 5:00 PM CST" },
    { days: "Saturday", hours: "By Appointment" },
    { days: "Sunday", hours: "Closed" },
  ],
  telehealthStates: [
    { code: "TX", name: "Texas" },
    { code: "NY", name: "New York" },
    { code: "NM", name: "New Mexico" },
    { code: "MA", name: "Massachusetts" },
    { code: "CA", name: "California" },
    { code: "WA", name: "Washington" },
    { code: "CO", name: "Colorado" },
    { code: "CT", name: "Connecticut" },
  ] satisfies TelehealthState[],
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SERVICE_LINKS: ServiceLink[] = [
  {
    label: "Primary Care",
    slug: "primary-care",
    href: "/services#primary-care",
  },
  {
    label: "Weight Loss Management",
    slug: "weight-loss-management",
    href: "/services#weight-loss-management",
  },
  {
    label: "Vitamin Infusion",
    slug: "vitamin-infusion",
    href: "/services#vitamin-infusion",
  },
  {
    label: "ADHD Testing",
    slug: "adhd-testing",
    href: "/services#adhd-testing",
  },
  {
    label: "Genetic Testing",
    slug: "genetic-testing",
    href: "/services#genetic-testing",
  },
  {
    label: "Psychiatry Services",
    slug: "psychiatry-services",
    href: "/services#psychiatry-services",
  },
  {
    label: "Anxiety & Depression",
    slug: "anxiety-depression",
    href: "/services#anxiety-depression",
  },
];
