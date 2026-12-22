import inventory from "./catalogue.json" with { type: "json" };
import { confirmedDetails } from "./confirmed-details.ts";

export type Status = "approved";
export type Subtype = {
  id: string;
  categoryId: string;
  slug: string;
  name: string;
  description?: string;
  family?: string;
  status: Status;
};
export type Category = {
  id: string;
  slug: string;
  name: string;
  description: string;
  family: string;
  film: string;
  shot: string;
  order: number;
  status: Status;
  subtypes: Subtype[];
};

export const catalogue = inventory as Category[];
export const featured = [
  "valves-and-flow-control",
  "actuators",
  "seals-and-gaskets",
  "motors-and-gearboxes",
  "lifting-equipment",
  "industrial-tools",
].map((id) => catalogue.find((category) => category.id === id)!);

export type Chapter = {
  title: string;
  description: string;
  media: string;
  status: Status;
};
const chapter = (title: string, description: string, media: string): Chapter => ({
  title,
  description,
  media,
  status: "approved",
});

export const engineering = [
  chapter(
    "Construction",
    "Consider how an engineering design will be built, assembled and maintained on site.",
    "construction",
  ),
  chapter(
    "Civil",
    "Discuss the site, infrastructure and structural requirements that shape a civil works brief.",
    "civil",
  ),
  chapter(
    "Electrical",
    "Set out the electrical equipment, controls and interfaces your project requires.",
    "electrical",
  ),
  chapter(
    "Mechanical",
    "Explore requirements for machinery, mechanical assemblies and industrial equipment.",
    "mechanical",
  ),
  chapter(
    "Manufacturing",
    "Consider materials, processes and practical constraints when planning manufacture.",
    "fabrication",
  ),
];

export const lifecycle = [
  chapter(
    "Project Definition",
    "Set out the objective, scope, constraints and measures of success.",
    "engineering",
  ),
  chapter(
    "Pre-Construction Planning",
    "Plan the sequence of work, resources, access and site requirements.",
    "civil",
  ),
  chapter(
    "Project Execution",
    "Coordinate on-site work against the agreed scope and programme.",
    "construction",
  ),
  chapter(
    "Monitoring and Control",
    "Review progress, document changes and track outstanding decisions.",
    "electrical",
  ),
  chapter(
    "Project Completion",
    "Close out outstanding work and coordinate the handover documentation.",
    "container-conversion",
  ),
];

export const delivery = [
  chapter(
    "Lump-Sum Bidding",
    "Tender against a defined scope and agreed documentation.",
    "construction",
  ),
  chapter(
    "Construction Management",
    "Coordinate the trade packages, programme and on-site delivery.",
    "civil",
  ),
  chapter(
    "Design-Build",
    "Bring design and construction together under a coordinated project brief.",
    "engineering",
  ),
  chapter(
    "Pre-Construction Services",
    "Review buildability, site constraints and procurement before work begins.",
    "civil",
  ),
];

export const fabrication = [
  chapter(
    "Office Setups",
    "Discuss the layout, access and fit-out requirements for a workspace.",
    "container-conversion",
  ),
  chapter(
    "Accommodation Units",
    "Define the intended occupancy, facilities and site requirements.",
    "container-conversion",
  ),
  chapter(
    "Commercial Setups",
    "Describe the space, circulation and services your commercial use requires.",
    "fabrication",
  ),
  chapter(
    "Container Conversion",
    "Adapt a container shell around a defined use, layout and site.",
    "container-conversion",
  ),
];

export const divisions = [
  {
    id: "industrial-supplies",
    title: "Industrial Supplies",
    label: "Industrial supplies",
    route: "/industrial-supplies",
    media: "industrial-supplies",
    summary: "Explore components, equipment and tools for industrial maintenance and operations.",
    status: "approved",
  },
  {
    id: "engineering",
    title: "Engineering",
    label: "Engineering",
    route: "/engineering",
    media: "engineering",
    summary: "Work through technical requirements across five engineering disciplines.",
    status: "approved",
  },
  {
    id: "construction",
    title: "Construction",
    label: "Construction",
    route: "/construction",
    media: "construction",
    summary: "Explore what it takes to move from project definition to site delivery and handover.",
    status: "approved",
  },
  {
    id: "fabrication",
    title: "Fabrication",
    label: "Fabrication",
    route: "/fabrication",
    media: "fabrication",
    summary: "Discuss fabricated spaces, practical fit-outs and container conversions.",
    status: "approved",
  },
] as const;

export const principles = [
  {
    title: "Product knowledge",
    description: "Start by understanding the equipment and the application.",
  },
  {
    title: "Technical understanding",
    description: "Ask the right questions before narrowing the options.",
  },
  {
    title: "Practical solutions",
    description: "Keep the operating environment and the people using it in view.",
  },
  { title: "Continuous improvement", description: "Look for better ways to approach the work." },
  {
    title: "Ethical conduct",
    description: "Be straightforward about scope, requirements and what needs confirming.",
  },
].map((principle) => ({ ...principle, status: "approved" as Status }));

export const company = {
  name: "Baduz Ltd",
  founded: 2016,
  logo: "/brand/baduz-logo-master.webp",
  locale: "en-KE",
  country: "Kenya",
  headline: ["Industrial Solutions.", "Engineered for Progress."],
  introduction:
    "Industrial supplies, engineering, construction and fabrication. Four connected disciplines for the work that keeps industry moving.",
  overview:
    "Baduz is a Kenyan industrial company bringing together industrial supplies, engineering, construction and fabrication. Begin with what you need to source, build or adapt, and explore the relevant division.",
  mission: "",
  vision: "",
  status: "approved",
  contact: confirmedDetails,
  privacy: { status: "approved" },
} as const;

export function catalogueText(value: string) {
  return value
    .toLocaleLowerCase("en-KE")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}

export function matchesSearch(query: string, ...values: string[]) {
  const haystack = catalogueText(values.join(" "));
  return catalogueText(query)
    .split(" ")
    .every((word) => haystack.includes(word));
}
