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
  image: string;
  imageAlt: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Our main-floor addition went from foundation to fully framed faster than we thought possible. Straight walls, engineered joists, even the arched doorways we asked for — the framing crew other trades compliment is Andrew's.",
    name: "Mike & Jenna L.",
    location: "St. Catharines",
    project: "Home addition framing",
    image: "/framing-2.avif",
    imageAlt: "New home addition fully framed with engineered floor joists and arched doorways",
  },
  {
    quote:
      "We bought a century home that needed a full gut. Andrew reframed the walls, coordinated the plumbing and electrical rough-ins, and kept the exposed brick we loved. Inspections passed first time, every time.",
    name: "Priya S.",
    location: "Grimsby",
    project: "Whole-home gut renovation",
    image: "/framing.jpg",
    imageAlt: "Gut renovation with new framing and plumbing rough-in against exposed brick",
  },
  {
    quote:
      "Andrew boarded, taped, and mudded our entire workshop garage in under a week. The seams are invisible, the ceiling is dead flat around the steel beam, and it was paint-ready exactly when he promised.",
    name: "Dave K.",
    location: "Jordan Station",
    project: "Garage drywall installation",
    image: "/drywall.avif",
    imageAlt: "Garage interior with freshly installed and taped drywall",
  },
  {
    quote:
      "Our old boiler gave out in the middle of January and Andrew had a new system piped in within days. Every valve and pump is labelled, the mechanical room has never looked so tidy, and the house heats evenly for the first time in years.",
    name: "James & Rita T.",
    location: "Vineland",
    project: "Boiler & heating system replacement",
    image: "/plumbing.jpg",
    imageAlt: "Boiler room with new heating pipes, circulator pumps, and valves",
  },
  {
    quote:
      "Andrew took our kitchen down to the studs and gave us a bright, open space with a quartz waterfall island we can't stop showing off. On time every single day, kept the site clean, and finished on budget. We've already recommended him to three neighbors.",
    name: "Sarah M.",
    location: "Beamsville",
    project: "Kitchen renovation",
    image: "/home-reno.jpg",
    imageAlt: "Renovated kitchen with quartz waterfall island and open shelving",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo: string;
};

export const team = {
  heading: "Built on hard work and honest service",
  story: [
    `Andrew's Contracting is run by two people: Andrew and Alisha. After ${business.yearsInBusiness} years in the trades — starting as an apprentice plumber and working his way up through residential construction — Andrew founded the company to do things the way he believes they should be done: honest quotes, quality workmanship, and treating every home like it's his own.`,
    "Based in Lincoln, Ontario, the team handles projects of every size across the Niagara Region — from emergency pipe repairs to full home renovations. Most of their business comes from repeat customers and word of mouth, and they work hard to keep it that way.",
  ],
  members: [
    {
      name: "Andrew",
      role: "Co-Owner · Lead Contractor",
      bio: `Licensed contractor and plumber with ${business.yearsInBusiness}+ years on the tools. Andrew leads every job site — framing, plumbing, and construction — and personally stands behind the quality of every build.`,
      photo: "/andrew-headshot.jpg",
    },
    {
      name: "Alisha",
      role: "Co-Owner · Operations & Client Care",
      bio: "Alisha keeps every project running on schedule and on budget. She handles estimates, scheduling, permits, and day-to-day communication — so you always know exactly where your project stands.",
      photo: "/alisha-headshot.jpg",
    },
  ] as TeamMember[],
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
