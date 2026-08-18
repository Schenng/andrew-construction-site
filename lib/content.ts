// All site content lives here. Edit this file to update the website —
// no need to touch any components or pages.

export const business = {
  name: "Andrew's Contracting",
  tagline: "Quality contracting, plumbing & construction you can trust",
  phone: "(555) 123-4567",
  phoneHref: "tel:+15551234567",
  email: "andrew@andrewscontracting.com",
  serviceArea:
    "Based in Lincoln, Ontario — serving Beamsville, Vineland, Jordan, and the greater Niagara Region",
  hours: [
    { days: "Monday – Friday", time: "7:00 AM – 6:00 PM" },
    { days: "Saturday", time: "8:00 AM – 2:00 PM" },
    { days: "Sunday", time: "Emergency calls only" },
  ],
  yearsInBusiness: 15,
  emergencyNote: "24/7 emergency plumbing service available",
};

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  features: string[];
};

export const services: Service[] = [
  {
    slug: "general-contracting",
    title: "General Contracting",
    shortDescription:
      "Full-service project management for renovations, remodels, and repairs of every size.",
    description:
      "From kitchen and bathroom remodels to whole-home renovations, Andrew manages every phase of your project — permits, scheduling, subcontractors, and quality control — so you get one point of contact and zero surprises.",
    features: [
      "Kitchen & bathroom remodels",
      "Basement finishing",
      "Home additions",
      "Deck & porch construction",
      "Drywall, painting & trim work",
      "Permit handling & inspections",
    ],
  },
  {
    slug: "plumbing",
    title: "Plumbing",
    shortDescription:
      "Licensed plumbing repairs, installations, and 24/7 emergency service.",
    description:
      "Leaky faucet or burst pipe at midnight — no job is too small or too urgent. Andrew is a licensed plumber with over a decade of experience in residential and light commercial plumbing.",
    features: [
      "Leak detection & repair",
      "Water heater installation & service",
      "Drain cleaning & unclogging",
      "Fixture installation (sinks, toilets, showers)",
      "Sump pumps & backflow prevention",
      "24/7 emergency response",
    ],
  },
  {
    slug: "construction",
    title: "Construction",
    shortDescription:
      "Ground-up builds and structural work, done right the first time.",
    description:
      "New garages, workshops, framing, and structural repairs — built to code with quality materials. Andrew works with trusted local suppliers and stands behind every build.",
    features: [
      "New garages & outbuildings",
      "Framing & structural repair",
      "Concrete work & foundations",
      "Siding & exterior work",
      "Roofing repair & replacement",
      "Window & door installation",
    ],
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  location: string;
  project: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Andrew remodeled our entire kitchen and it came out better than we imagined. He was on time every single day, kept the site clean, and finished on budget. We've already recommended him to three neighbors.",
    name: "Sarah M.",
    location: "Beamsville",
    project: "Kitchen remodel",
  },
  {
    quote:
      "Our water heater died on a Sunday night and Andrew was at our door within the hour. Fair price, fast work, and he walked me through everything he did. That's the kind of service you don't find anymore.",
    name: "James & Rita T.",
    location: "Vineland",
    project: "Emergency water heater replacement",
  },
  {
    quote:
      "We hired Andrew to build a detached garage and he handled everything — permits, concrete, framing, electrical coordination. Zero headaches for us. It's rock solid and looks fantastic.",
    name: "Dave K.",
    location: "Jordan Station",
    project: "Detached garage build",
  },
  {
    quote:
      "Honest, skilled, and dependable. Andrew fixed a leak two other plumbers couldn't find, and charged less than either of their quotes. He's our first call for anything house-related now.",
    name: "Priya S.",
    location: "Grimsby",
    project: "Leak detection & repair",
  },
  {
    quote:
      "The basement Andrew finished for us added a whole new living space to our home. Great communication from the first estimate to the final walkthrough. True professional.",
    name: "Mike & Jenna L.",
    location: "St. Catharines",
    project: "Basement finishing",
  },
];

export const about = {
  heading: "Built on hard work and honest service",
  story: [
    `Andrew has been working with his hands for as long as he can remember. After ${business.yearsInBusiness} years in the trades — starting as an apprentice plumber and working his way up through residential construction — he founded Andrew's Contracting to do things the way he believes they should be done: honest quotes, quality workmanship, and treating every home like it's his own.`,
    "Based in Lincoln, Ontario, Andrew handles projects of every size across the Niagara Region — from emergency pipe repairs to full home renovations. Most of his business comes from repeat customers and word of mouth, and he works hard to keep it that way.",
  ],
  values: [
    {
      title: "Licensed & Insured",
      description:
        "Fully licensed for general contracting and plumbing, with complete liability coverage for your peace of mind.",
    },
    {
      title: "Honest, Upfront Pricing",
      description:
        "Free estimates, clear quotes, and no surprise charges. The price we agree on is the price you pay.",
    },
    {
      title: "On Time, Every Time",
      description:
        "Your time matters. Andrew shows up when he says he will and finishes on schedule.",
    },
    {
      title: "Quality That Lasts",
      description:
        "Quality materials, careful workmanship, and a personal guarantee behind every job.",
    },
  ],
};
