// Single source of truth for business details, navigation, services and areas.
// Edit here and every page, schema block, sitemap and llms.txt picks it up.

export const SITE = {
  name: "House Affair",
  legalName: "House Affair",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://houseaffair.in").replace(/\/$/, ""),
  tagline: "Trusted real estate consultants in Palam Vihar, Gurugram since 2004",
  description:
    "House Affair is a Palam Vihar, Gurugram real estate consultancy and builder-floor construction firm. Since 2004 we have helped families buy, sell, build and invest in Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23.",
  foundingYear: 2004,
  projects: "150+",
  clients: "500+",
  phone: "+91 9999 10 20 30",
  phoneHref: "tel:+919999102030",
  whatsapp: "https://wa.me/919999102030",
  email: "houseaffairinfo@gmail.com",
  address: {
    street: "Palam Vihar, Sector 2",
    locality: "Gurugram",
    region: "Haryana",
    postalCode: "122017",
    country: "IN",
  },
  geo: { lat: 28.5068, lng: 77.0398 },
  hours: "Monday to Sunday, 12:00 to 5:00 PM (by appointment)",
  mapEmbed: "https://www.google.com/maps?q=Palam+Vihar+Sector+2+Gurugram+Haryana+122017&output=embed",
  mapLink: "https://maps.google.com/?q=Palam+Vihar+Sector+2+Gurugram+Haryana+122017",
  social: {
    instagram: "https://www.instagram.com/houseaffair.in/",
    linkedin: "https://www.linkedin.com/company/houseaffair.in/",
    pinterest: "https://www.pinterest.com/houseaffair.in/",
    youtube: "https://www.youtube.com/@houseaffair.in",
  },
} as const;

export const yearsActive = (now = 2026) => now - SITE.foundingYear;

export const NAV = [
  { href: "/services/", label: "Services" },
  { href: "/areas/", label: "Areas" },
  { href: "/insights/", label: "Insights" },
  { href: "/tools/", label: "Tools" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
];

export type AreaId = "palam-vihar" | "sector-1" | "sector-2" | "sector-22" | "sector-23";

export type Area = {
  id: AreaId;
  slug: string;
  name: string;
  short: string;
  headline: string;
  summary: string;
  intro: string[];
  highlights: { label: string; value: string }[];
  propertyTypes: string[];
  living: string[];
  connectivity: string[];
  watchOuts: string[];
  howWeHelp: string;
  neighbours: AreaId[];
  faqs: { q: string; a: string }[];
  image: string;
};

const PRICE_NOTE =
  "Listing-portal asking prices change month to month and vary widely by plot size, road width, facing, floor and build quality. House Affair gives a free, property-specific valuation rather than a sector average.";

export const AREAS: Area[] = [
  {
    id: "palam-vihar",
    slug: "palam-vihar",
    name: "Palam Vihar",
    short: "Palam Vihar",
    headline: "Palam Vihar, Gurugram: homes, plots and builder floors",
    summary:
      "A mature, low-density township in north-west Gurugram near the Delhi border, known for independent houses, builder floors, green parks and quick access to Dwarka and IGI Airport.",
    intro: [
      "Palam Vihar is one of Gurugram's most established residential townships. It sits in the north-west of the city, close to the Delhi border on the Dwarka and Bijwasan side, with the pincode 122017. Most homes are independent houses and builder floors on individual plots, which gives the area a quieter, lower-density feel than the high-rise sectors further south.",
      "House Affair has worked in Palam Vihar since 2004 and is headquartered here, in Sector 2. Over that time we have consulted on and built more than 150 floors in and around the township, so we know which blocks command a premium, which roads flood in the monsoon and how a well-built floor differs from a quick flip.",
    ],
    highlights: [
      { label: "Pincode", value: "122017" },
      { label: "Housing", value: "Builder floors, independent houses, plots" },
      { label: "Airport", value: "About 30 min to IGI (traffic dependent)" },
      { label: "Metro", value: "Palam Vihar station planned on Gurugram Metro" },
    ],
    propertyTypes: [
      "Independent builder floors (3 and 4 BHK most common), usually stilt plus three floors",
      "Older independent houses suited to renovation or rebuild",
      "Residential plots, often redeveloped through builder collaboration",
      "A smaller number of group-housing apartments on the periphery",
    ],
    living: [
      "Vyapar Kendra is the everyday market for groceries, services and eating out",
      "Ansal Plaza in neighbouring Sector 23 is the main shopping hub",
      "Manipal Hospital, Palam Vihar (formerly Columbia Asia) is the key multi-speciality hospital",
      "Schools commonly considered include DPSG Palam Vihar, Presidium and Chiranjiv Bharati",
      "Large green belts and neighbourhood parks, including Palam Vihar Central Park",
    ],
    connectivity: [
      "Dwarka Expressway (NH-248BB), whose Haryana section opened in March 2024, links the area to Dwarka, the airport and NH-48",
      "Old Delhi–Gurgaon Road and NH-48 connect to Udyog Vihar and DLF Cyber City",
      "Gurugram Metro's Millennium City Centre–Cyber City line, approved in June 2023 and under construction, plans stations at Palam Vihar Extension, Palam Vihar, Sector 23A and Sector 22",
      "Nearest operational metro today: Dwarka Sector 21 and Yashobhoomi Dwarka Sector 25",
    ],
    watchOuts: [
      "Some internal roads and low-lying pockets see waterlogging in heavy monsoon rain",
      "Parking pressure on narrower streets as more plots are redeveloped into floors",
      "The stilt plus four floor policy is under litigation, so check current DTCP/HSVP rules before planning a fourth floor",
    ],
    howWeHelp:
      "House Affair helps buyers shortlist the right block and floor, sellers price and sell discreetly through our network, and plot owners rebuild with our in-house construction and collaboration model.",
    neighbours: ["sector-1", "sector-2", "sector-22", "sector-23"],
    faqs: [
      {
        q: "Is Palam Vihar a good place to buy a home in Gurugram?",
        a: "Palam Vihar suits buyers who want a settled, low-density neighbourhood with independent floors, parks and quick access to Delhi, Dwarka and IGI Airport. It is less suited to buyers who want gated high-rise amenities. House Affair recommends comparing specific blocks, road widths and the age of the building rather than the township as a whole.",
      },
      {
        q: "What is the price of a builder floor in Palam Vihar?",
        a: "Listing portals in 2026 show Palam Vihar asking prices roughly in the ₹11,000 to ₹16,500 per sq ft range, with large differences between blocks, park-facing and inside plots, and new versus older construction. " + PRICE_NOTE,
      },
      {
        q: "Is there a metro station in Palam Vihar?",
        a: "Not yet. The Gurugram Metro line from Millennium City Centre to Cyber City, approved in June 2023, plans stations at Palam Vihar Extension and Palam Vihar and is under construction. Until it opens, residents use Dwarka Sector 21 or Yashobhoomi Dwarka Sector 25 metro stations.",
      },
      {
        q: "Which sectors are part of Palam Vihar?",
        a: "Sector 1 and Sector 2 are commonly treated as part of Palam Vihar, and Sectors 21, 22, 23 and 23A adjoin it. Palam Vihar Extension and New Palam Vihar are separate areas to the west.",
      },
      {
        q: "Does House Affair build houses in Palam Vihar?",
        a: "Yes. House Affair has built and consulted on more than 150 floors in Palam Vihar and nearby sectors since 2004, including full construction, builder collaboration with plot owners, interiors and project management.",
      },
    ],
    image: "/images/v2/area-palam-vihar.jpg",
  },
  {
    id: "sector-1",
    slug: "sector-1-gurugram",
    name: "Sector 1, Gurugram",
    short: "Sector 1",
    headline: "Sector 1, Gurugram (Palam Vihar): property guide",
    summary:
      "A plotted residential sector within the wider Palam Vihar area, where older independent houses are steadily being rebuilt as modern 3 and 4 BHK builder floors.",
    intro: [
      "Sector 1 is a plotted residential sector that is usually listed as part of Palam Vihar, and many buyers know it simply as \"Sector 1, Palam Vihar\". Its housing stock is dominated by independent houses on individual plots, a growing share of which have been redeveloped into stilt-parked builder floors.",
      "For buyers, Sector 1 offers the Palam Vihar lifestyle with a wider choice of resale and newly built floors. For plot owners, it is one of the sectors where House Affair most often advises on redevelopment, because older single-family houses here can usually be rebuilt as three independent floors.",
    ],
    highlights: [
      { label: "Part of", value: "Palam Vihar, pincode 122017" },
      { label: "Housing", value: "Plots, independent houses, builder floors" },
      { label: "Typical floors", value: "3 and 4 BHK" },
      { label: "Market", value: "Vyapar Kendra and Ansal Plaza nearby" },
    ],
    propertyTypes: [
      "Newly built 3 and 4 BHK builder floors with stilt parking",
      "Resale floors from earlier redevelopment cycles",
      "Older independent houses on plots, often bought for rebuilding",
      "Occasional residential plots for sale",
    ],
    living: [
      "Shares Palam Vihar's markets, parks and community life",
      "Manipal Hospital, Palam Vihar and nearby clinics for healthcare",
      "Schools across Palam Vihar and adjoining sectors within a short drive",
      "Neighbourhood parks between housing blocks",
    ],
    connectivity: [
      "Quick access to Dwarka Expressway (Haryana section opened March 2024)",
      "Old Delhi–Gurgaon Road towards Udyog Vihar and Cyber City",
      "Gurugram Metro stations planned at Palam Vihar and Sector 23A (line under construction)",
      "Roughly 30 minutes to IGI Airport, traffic dependent",
    ],
    watchOuts: [
      "Construction activity on neighbouring plots can be disruptive as redevelopment continues",
      "Check sanctioned building plans and occupation certificates carefully on newer floors",
      "Street parking is tight on some roads",
    ],
    howWeHelp:
      "House Affair sources resale and new floors in Sector 1, values homes for owners who want to sell, and runs redevelopment for plot owners from approvals to handover.",
    neighbours: ["sector-2", "palam-vihar", "sector-23"],
    faqs: [
      {
        q: "Is Sector 1 Gurugram part of Palam Vihar?",
        a: "Yes. Sector 1 is commonly treated as part of Palam Vihar, shares its 122017 pincode and is often listed as \"Sector 1, Palam Vihar\" on property portals.",
      },
      {
        q: "What kind of property is available in Sector 1 Gurugram?",
        a: "Mostly independent builder floors (3 and 4 BHK), older independent houses and occasional plots. Many older houses are being rebuilt as stilt plus three floor buildings.",
      },
      {
        q: "What does a builder floor cost in Sector 1 Gurugram?",
        a: "In 2026 listings, 3 and 4 BHK builder floors in Sector 1 and Sector 2 are commonly asked at roughly ₹1.9 crore to ₹3.7 crore, depending on size, floor, facing and age. " + PRICE_NOTE,
      },
      {
        q: "Can I rebuild my old house in Sector 1 as builder floors?",
        a: "Usually yes, subject to the sanctioned building plan, plot size and current DTCP/HSVP norms. House Affair handles both self-funded construction and builder collaboration where the owner contributes the plot and receives finished floors.",
      },
    ],
    image: "/images/v2/area-sector-1.jpg",
  },
  {
    id: "sector-2",
    slug: "sector-2-gurugram",
    name: "Sector 2, Gurugram",
    short: "Sector 2",
    headline: "Sector 2, Gurugram (Palam Vihar): property guide",
    summary:
      "House Affair's home sector: a settled, plotted part of Palam Vihar with independent houses, modern builder floors and easy access to Vyapar Kendra and Ansal Plaza.",
    intro: [
      "Sector 2 is a plotted residential sector within Palam Vihar and is where House Affair's office is based. Like Sector 1, it is made up mostly of independent houses and builder floors on individual plots, with tree-lined streets and neighbourhood parks.",
      "Because we are based here, Sector 2 is the area we know most closely, from which lanes hold their value best to which builders have delivered good-quality floors over the past two decades. It suits families who want a settled neighbourhood and owners looking to redevelop older homes.",
    ],
    highlights: [
      { label: "Part of", value: "Palam Vihar, pincode 122017" },
      { label: "Housing", value: "Builder floors, independent houses, plots" },
      { label: "House Affair", value: "Office in Sector 2" },
      { label: "Hospital", value: "Manipal Hospital, Palam Vihar nearby" },
    ],
    propertyTypes: [
      "Modern stilt-parked builder floors, 3 and 4 BHK",
      "Resale floors and older independent houses",
      "Corner and park-facing plots that command a premium",
      "Plots available for collaboration or self-construction",
    ],
    living: [
      "Short drive to Vyapar Kendra and Ansal Plaza for daily needs and shopping",
      "Manipal Hospital, Palam Vihar for healthcare",
      "Popular with families, retirees and professionals working in Udyog Vihar or Delhi",
      "Neighbourhood parks and a quieter residential character",
    ],
    connectivity: [
      "Dwarka Expressway access towards Dwarka, IGI Airport and NH-48",
      "Old Delhi–Gurgaon Road for Udyog Vihar and Cyber City",
      "Planned Gurugram Metro stations at Palam Vihar and Sector 23A",
      "Close to the Delhi border on the Bijwasan side",
    ],
    watchOuts: [
      "Older houses may need structural assessment before renovation",
      "Confirm the approved number of floors and stilt rules for any plot you plan to build on",
      "Monsoon drainage varies street to street",
    ],
    howWeHelp:
      "From our Sector 2 office, House Affair handles buying, selling, construction, collaboration and interiors for owners across the sector.",
    neighbours: ["sector-1", "palam-vihar", "sector-23", "sector-22"],
    faqs: [
      {
        q: "Where is Sector 2 Gurugram?",
        a: "Sector 2 is in north-west Gurugram and forms part of Palam Vihar (pincode 122017), close to the Delhi border, Sector 1, Sector 23 and Sector 22.",
      },
      {
        q: "Is Sector 2 Gurugram good for families?",
        a: "Sector 2 is popular with families because of its low-density plotted layout, parks, nearby schools and Manipal Hospital, Palam Vihar. The trade-off is fewer gated-community amenities than high-rise sectors.",
      },
      {
        q: "How much is a builder floor in Sector 2 Gurugram?",
        a: "2026 listings show Sector 2 builder floors around ₹10,000 per sq ft and above, with 3 and 4 BHK floors in Sector 1 and 2 commonly asked at roughly ₹1.9 crore to ₹3.7 crore. " + PRICE_NOTE,
      },
      {
        q: "Where is House Affair's office?",
        a: "House Affair's office is in Palam Vihar, Sector 2, Gurugram, Haryana 122017. Consultations are by appointment; call or WhatsApp +91 9999 10 20 30.",
      },
    ],
    image: "/images/v2/area-sector-2.jpg",
  },
  {
    id: "sector-22",
    slug: "sector-22-gurugram",
    name: "Sector 22, Gurugram",
    short: "Sector 22",
    headline: "Sector 22, Gurugram: property and locality guide",
    summary:
      "A residential sector next to Palam Vihar with a large HUDA park, sub-sectors 22A and 22B, a planned metro station and quick access to the Dwarka Expressway.",
    intro: [
      "Sector 22 adjoins Palam Vihar and is one of the better-connected residential sectors in north-west Gurugram. It includes sub-sectors 22A and 22B and is known locally for the large Sector 22 HUDA Park. Housing is a mix of independent houses, builder floors and plots.",
      "The planned Sector 22 station on the Gurugram Metro and its proximity to the Dwarka Expressway make the sector a frequent subject of buyer and investor questions at House Affair. We help clients weigh those future gains against present-day factors such as traffic pinch points and building age.",
    ],
    highlights: [
      { label: "Sub-sectors", value: "22, 22A and 22B" },
      { label: "Green space", value: "Sector 22 HUDA Park" },
      { label: "Metro", value: "Sector 22 station planned (under construction)" },
      { label: "Housing", value: "Builder floors, houses, plots" },
    ],
    propertyTypes: [
      "Builder floors in 2, 3 and 4 BHK configurations",
      "Independent houses, some suited to redevelopment",
      "Residential plots",
      "Park-facing homes that carry a premium",
    ],
    living: [
      "Sector 22 HUDA Park for walks, play and community events",
      "Ansal Plaza in Sector 23 and Vyapar Kendra in Palam Vihar for shopping",
      "Manipal Hospital, Palam Vihar a short drive away",
      "Mix of long-time owner families and tenants working in Udyog Vihar and Cyber City",
    ],
    connectivity: [
      "Close to the Dwarka Expressway (Haryana section opened March 2024)",
      "Old Delhi–Gurgaon Road and Palam Vihar Road",
      "Sector 22 station planned on the Gurugram Metro Millennium City Centre–Cyber City line",
      "Easy access to the Delhi border, Dwarka and IGI Airport",
    ],
    watchOuts: [
      "Air quality worsens in winter, as across the NCR",
      "Some arterial junctions get congested at peak hours",
      "Portal price averages for Sector 22 vary widely, so insist on comparable recent deals",
    ],
    howWeHelp:
      "House Affair helps Sector 22 buyers judge metro-linked pricing realistically, helps owners sell at the right number and manages redevelopment of older houses.",
    neighbours: ["sector-23", "palam-vihar", "sector-2"],
    faqs: [
      {
        q: "Is there a metro station in Sector 22 Gurugram?",
        a: "A Sector 22 station is planned on the Gurugram Metro line from Millennium City Centre to Cyber City, approved by the Union Cabinet in June 2023. The line is under construction and no opening date should be assumed.",
      },
      {
        q: "What is the difference between Sector 22, 22A and 22B?",
        a: "They are sub-sectors of the same planned sector, each with its own blocks and plot layouts. Prices and character can differ between them, so House Affair compares homes block by block rather than at sector level.",
      },
      {
        q: "Is Sector 22 Gurugram a good investment?",
        a: "Sector 22 benefits from Dwarka Expressway access and a planned metro station, which support long-term demand. Returns depend on buying the right property at the right price; listing-portal averages vary widely, so compare recent comparable transactions.",
      },
      {
        q: "Which park is in Sector 22 Gurugram?",
        a: "Sector 22 is known for its large HUDA park, which is a major draw for families and gives nearby park-facing homes a price premium.",
      },
    ],
    image: "/images/v2/area-sector-22.jpg",
  },
  {
    id: "sector-23",
    slug: "sector-23-gurugram",
    name: "Sector 23, Gurugram",
    short: "Sector 23",
    headline: "Sector 23, Gurugram: property and locality guide",
    summary:
      "A residential sector beside Palam Vihar, home to Ansal Plaza, with builder floors, independent houses and a planned Sector 23A metro station next door.",
    intro: [
      "Sector 23, together with neighbouring Sector 23A, sits just next to Palam Vihar. It is home to Ansal Plaza, one of the area's best-known shopping hubs, and its housing is a mix of builder floors, independent houses and plots.",
      "Sector 23 often offers slightly lower entry prices per sq ft than parts of Palam Vihar, while sharing its schools, hospitals and connectivity. House Affair regularly helps buyers compare a Sector 23 floor with similar options in Palam Vihar and Sector 22 before they commit.",
    ],
    highlights: [
      { label: "Landmark", value: "Ansal Plaza" },
      { label: "Neighbour", value: "Sector 23A (metro station planned)" },
      { label: "Housing", value: "Builder floors, houses, plots" },
      { label: "Asking prices", value: "Roughly ₹9,300–13,800 per sq ft (2026 portals)" },
    ],
    propertyTypes: [
      "3 and 4 BHK builder floors, new and resale",
      "Independent houses on plots",
      "Residential plots for construction or collaboration",
      "Larger floors that suit joint families",
    ],
    living: [
      "Ansal Plaza for shopping, dining and services",
      "Vyapar Kendra in Palam Vihar close by",
      "Manipal Hospital, Palam Vihar within easy reach",
      "Schools across Palam Vihar and Sector 22 within a short drive",
    ],
    connectivity: [
      "Sector 23A station planned on the Gurugram Metro (under construction)",
      "Dwarka Expressway access towards Dwarka and the airport",
      "Old Delhi–Gurgaon Road for Udyog Vihar and Cyber City",
      "Roughly 30 minutes to IGI Airport, traffic dependent",
    ],
    watchOuts: [
      "Traffic around commercial stretches at peak hours",
      "Building quality varies a lot between floors of similar age",
      "Circle rates were revised from 1 April 2026; check the current collector rate before you register",
    ],
    howWeHelp:
      "House Affair helps buyers find well-built floors in Sector 23, advises sellers on pricing against recent deals and supports plot owners with construction and joint ventures.",
    neighbours: ["sector-22", "palam-vihar", "sector-2", "sector-1"],
    faqs: [
      {
        q: "What is the property rate in Sector 23 Gurugram?",
        a: "Listing portals in 2026 show Sector 23 builder floors broadly between ₹9,300 and ₹13,800 per sq ft, with large variation by size, floor and condition. " + PRICE_NOTE,
      },
      {
        q: "Is Sector 23 near Palam Vihar?",
        a: "Yes. Sector 23 adjoins Palam Vihar and shares its markets, schools and hospitals. Ansal Plaza, in Sector 23, is one of the area's main shopping hubs.",
      },
      {
        q: "What is the difference between Sector 23 and Sector 23A?",
        a: "They are neighbouring sectors with their own layouts. Sector 23A is where a Gurugram Metro station is planned, which may benefit both, but plot sizes, housing stock and pricing differ, so compare homes individually.",
      },
      {
        q: "Should I buy a builder floor or an independent house in Sector 23?",
        a: "A builder floor is usually the more affordable entry point with lower upkeep; an independent house gives full control of the plot and redevelopment potential. House Affair can model both against your budget and plans.",
      },
    ],
    image: "/images/v2/area-sector-23.jpg",
  },
];

export const areaById = (id: string) => AREAS.find((a) => a.id === id);
export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug);

export type Service = {
  slug: "build" | "buy" | "sell" | "consult";
  name: string;
  title: string;
  summary: string;
  description: string;
  image: string;
  points: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const SERVICES: Service[] = [
  {
    slug: "build",
    name: "Build",
    title: "House and builder floor construction in Palam Vihar and Gurugram",
    summary: "Custom construction, plot collaboration, interiors and project management, handled end to end.",
    description:
      "House Affair has built and consulted on more than 150 floors in Palam Vihar and neighbouring sectors since 2004. We take a plot from design and approvals through construction, finishing and handover, either as your builder or as your collaboration partner.",
    image: "/images/v2/service-build.jpg",
    points: [
      { title: "Custom construction", text: "Independent houses and stilt-parked builder floors designed around your plot, budget and family." },
      { title: "Plot collaboration", text: "Contribute your plot, receive finished floors. We structure clear agreements on shares, specifications and timelines." },
      { title: "Interior design", text: "Kitchens, wardrobes, lighting and finishes planned with the build, not bolted on afterwards." },
      { title: "Project management", text: "Coordination with architects, structural engineers and construction agencies, with regular quality checks." },
      { title: "Approvals support", text: "Help with building plans, sanctions and completion paperwork under current DTCP/HSVP norms." },
      { title: "Renovation", text: "Structural assessment and renovation of older homes where rebuilding is not the right call." },
    ],
    steps: [
      { title: "Site visit and feasibility", text: "We assess the plot, sanctioned plan, road width and what can legally be built." },
      { title: "Design and budget", text: "Architectural layouts, specifications and a transparent cost estimate." },
      { title: "Approvals", text: "Building plan submission and sanctions before work begins." },
      { title: "Construction", text: "Phased construction with quality inspections at foundation, structure and finishing stages." },
      { title: "Handover", text: "Final inspection, snag list, completion documents and after-handover support." },
    ],
    faqs: [
      { q: "Does House Affair do builder collaboration on plots?", a: "Yes. Plot owners in Palam Vihar, Sector 1, 2, 22 and 23 can collaborate with House Affair: you contribute the plot and receive an agreed share of finished floors, with specifications and timelines written into the agreement." },
      { q: "How long does it take to build a builder floor in Gurugram?", a: "A typical stilt plus three floor project takes around 12 to 18 months from approvals to handover, depending on plot size, specifications, approvals and weather. House Affair shares a phase-by-phase schedule before work starts." },
      { q: "Can you build stilt plus four floors?", a: "The stilt plus four policy has been under litigation and approvals were suspended after a High Court stay. We check the current DTCP/HSVP position for your plot before recommending the number of floors." },
    ],
  },
  {
    slug: "buy",
    name: "Buy",
    title: "Buy a home in Palam Vihar and nearby Gurugram sectors",
    summary: "Discreet property sourcing, including off-market homes, with honest pricing advice and full due diligence.",
    description:
      "House Affair helps you buy the right builder floor, house or plot in Palam Vihar, Sector 1, Sector 2, Sector 22 and Sector 23. Because we also build, we can judge construction quality, not just the paint and fittings.",
    image: "/images/v2/service-buy.jpg",
    points: [
      { title: "Off-market access", text: "Many good homes change hands through our network before they reach the portals." },
      { title: "Construction-quality checks", text: "As builders ourselves, we look at structure, waterproofing, wiring and plumbing quality." },
      { title: "Price benchmarking", text: "We compare against recent comparable deals, not inflated portal averages." },
      { title: "Due diligence", text: "Title chain, sanctioned plans, occupation certificate, dues and encumbrance checks." },
      { title: "Negotiation", text: "Firm, discreet negotiation on price and terms on your behalf." },
      { title: "Registry support", text: "Help with stamp duty, registration and mutation paperwork." },
    ],
    steps: [
      { title: "Requirement brief", text: "Budget, location, size, floor preference, timelines and must-haves." },
      { title: "Shortlist", text: "Curated options from our network and the open market." },
      { title: "Visits and checks", text: "Accompanied site visits with construction and legal checks." },
      { title: "Negotiation", text: "We negotiate price and payment terms." },
      { title: "Closing", text: "Agreement, registry and handover managed end to end." },
    ],
    faqs: [
      { q: "Does House Affair show off-market properties?", a: "Yes. A meaningful share of the homes we help clients buy come through our owner and builder network in Palam Vihar and nearby sectors, often before they are listed online." },
      { q: "What documents should I check before buying a builder floor in Gurugram?", a: "At minimum: the title chain, sanctioned building plan, occupation or completion certificate, the floor-wise sale deed structure, property tax and utility dues, and an encumbrance check. House Affair runs these checks with you." },
      { q: "What is the stamp duty in Gurugram?", a: "In urban Gurugram, stamp duty is about 7% for men, 5% for women and 6% for joint ownership, plus a slab-based registration fee. Verify current rates on the Haryana revenue department portal before registering." },
    ],
  },
  {
    slug: "sell",
    name: "Sell",
    title: "Sell your property in Palam Vihar and Gurugram, discreetly",
    summary: "Accurate pricing, network-led marketing to serious buyers and complete transaction management.",
    description:
      "House Affair sells homes, floors and plots in Palam Vihar and nearby sectors through a network of pre-qualified buyers, so your property is presented to serious people without being over-exposed on the portals.",
    image: "/images/v2/service-sell.jpg",
    points: [
      { title: "Realistic valuation", text: "Pricing based on recent comparable deals, the plot and the construction quality." },
      { title: "Network marketing", text: "Direct introductions to qualified buyers already looking in the area." },
      { title: "Privacy", text: "No mass listings unless you want them; visits are scheduled and screened." },
      { title: "Presentation", text: "Advice on small repairs, staging and photography that lift the price." },
      { title: "Negotiation", text: "We handle offers and counter-offers to protect your price and terms." },
      { title: "Paperwork", text: "Agreement, registry, NOCs and handover handled end to end." },
    ],
    steps: [
      { title: "Valuation", text: "Site visit and a written pricing recommendation." },
      { title: "Preparation", text: "Documents, minor fixes and presentation." },
      { title: "Targeted marketing", text: "Discreet outreach to buyers in our network." },
      { title: "Offers and negotiation", text: "Screened offers and firm negotiation." },
      { title: "Closing", text: "Agreement, registry and handover." },
    ],
    faqs: [
      { q: "How do I sell my house in Palam Vihar quickly?", a: "Price it against recent comparable deals, get your documents in order before marketing and present the home well. House Affair's network of active buyers in Palam Vihar and nearby sectors usually shortens the time to a serious offer." },
      { q: "Can I sell my property without listing it publicly?", a: "Yes. House Affair can market your property privately to pre-qualified buyers in its network, with screened and scheduled visits." },
      { q: "Can NRIs sell property in Gurugram through House Affair?", a: "Yes. We coordinate with NRI owners on power of attorney, documentation, tax considerations and registry, so the sale can progress without repeated travel." },
    ],
  },
  {
    slug: "consult",
    name: "Consult",
    title: "Property valuation and real estate consulting in Gurugram",
    summary: "Independent advice on valuation, investment, redevelopment and long-term property planning.",
    description:
      "House Affair's consulting service gives owners, buyers and investors independent, local advice: what a property is worth, whether to sell, hold or rebuild, and how to plan a property portfolio in Palam Vihar and Gurugram.",
    image: "/images/v2/service-consult.jpg",
    points: [
      { title: "Property valuation", text: "A written, property-specific valuation based on comparables and construction quality." },
      { title: "Investment advice", text: "Where and what to buy for rental yield or long-term appreciation." },
      { title: "Redevelopment feasibility", text: "Sell, renovate, self-build or collaborate: we model each option." },
      { title: "Portfolio planning", text: "Rebalancing, exit planning and succession-friendly ownership structures." },
      { title: "Market insight", text: "Honest views on infrastructure such as the Dwarka Expressway and Gurugram Metro." },
      { title: "NRI advisory", text: "Remote support for NRIs managing or selling property in Gurugram." },
    ],
    steps: [
      { title: "Discovery", text: "Your goals, timeline and current holdings." },
      { title: "Analysis", text: "Market research, comparables and options." },
      { title: "Recommendation", text: "A clear plan with numbers." },
      { title: "Execution", text: "Optional support to buy, sell or build." },
    ],
    faqs: [
      { q: "Is the first consultation free?", a: "Yes. The first consultation with House Affair is complimentary. Detailed feasibility studies or extended advisory work are quoted in advance." },
      { q: "Should I sell my old house or rebuild it as builder floors?", a: "It depends on plot size, location, your cash needs and appetite for a 12 to 18 month project. House Affair models the sale value against self-construction and collaboration so you can compare outcomes in rupees." },
      { q: "Will the Gurugram Metro raise property prices in Palam Vihar?", a: "Metro access usually supports demand near stations, and stations are planned at Palam Vihar, Sector 23A and Sector 22. But the line is still under construction, so House Affair advises buying on present-day value with the metro as upside." },
    ],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

export const TESTIMONIALS = [
  {
    quote:
      "House Affair made buying our home in Palam Vihar simple and stress-free. Their service was personal, professional and always a step ahead. We felt truly cared for throughout.",
    role: "Senior Executive",
    org: "Multinational corporation",
  },
  {
    quote:
      "As an investor exploring Gurugram, I trusted House Affair for property consultation. Their honest advice and tailored approach helped me make confident decisions.",
    role: "Investment Banker",
    org: "Private equity firm",
  },
  {
    quote:
      "I partnered with House Affair to build my floor in Gurgaon. Their commitment to quality is matched only by their market expertise. I highly recommend them.",
    role: "Technology Entrepreneur",
    org: "Startup founder",
  },
];

// Representative visualisations of the finish and design standard House Affair builds to.
// Replace with photos of completed projects when available (keep the same fields).
export const GALLERY = [
  { src: "/images/v2/gallery-facade-night.jpg", title: "Illuminated builder floor facade", tag: "Facades", text: "Stone and wood cladding, glass balconies and warm facade lighting." },
  { src: "/images/v2/area-sector-1.jpg", title: "Stilt plus three floors", tag: "Facades", text: "Vertical louvres, cantilevered balconies and covered stilt parking." },
  { src: "/images/v2/gallery-living.jpg", title: "Living and dining", tag: "Interiors", text: "Marble floors, a statement chandelier and a lit puja niche." },
  { src: "/images/v2/gallery-kitchen.jpg", title: "Modular kitchen", tag: "Interiors", text: "Matte cabinetry, quartz counters and brass detailing." },
  { src: "/images/v2/service-build.jpg", title: "RCC frame under construction", tag: "Construction", text: "Phase-wise structural work with site-engineer quality checks." },
  { src: "/images/v2/gallery-bedroom.jpg", title: "Master bedroom", tag: "Interiors", text: "Fluted wood headboard wall, cove lighting and warm timber floors." },
  { src: "/images/v2/gallery-stilt.jpg", title: "Stilt parking and lift lobby", tag: "Construction", text: "Clad columns, lit ceilings and a stone-finished lift lobby." },
  { src: "/images/v2/gallery-terrace.jpg", title: "Rooftop terrace garden", tag: "Outdoor", text: "Timber deck, pergola and planters for the top-floor owner." },
  { src: "/images/v2/gallery-bathroom.jpg", title: "Bathroom", tag: "Interiors", text: "Large-format stone tiles, floating vanity and brass fittings." },
  { src: "/images/v2/service-buy.jpg", title: "Ready-to-move living room", tag: "Interiors", text: "Light oak panelling and Italian marble in a new floor." },
  { src: "/images/v2/hero-street.jpg", title: "Residential streetscape", tag: "Facades", text: "A row of modern floors with landscaped frontage at dusk." },
  { src: "/images/v2/consultant-desk.jpg", title: "Design and planning", tag: "Construction", text: "Every project starts with plans, models and a clear budget." },
];

/** Infrastructure milestones referenced across the site (from the verified fact brief). */
export const TIMELINE = [
  { date: "Oct 2022", title: "Palam Vihar–Dwarka metro link DPR approved", text: "Haryana cabinet approves the DPR for an ~8.4 km link from Rezangla Chowk (Palam Vihar) to Dwarka Sector 21. Status since is unclear." },
  { date: "Jun 2023", title: "Gurugram Metro line approved", text: "Union Cabinet approves the ~28.5 km Millennium City Centre–Cyber City line with stations planned at Palam Vihar, Sector 23A and Sector 22." },
  { date: "Mar 2024", title: "Dwarka Expressway opens in Haryana", text: "The ~19 km Haryana section is inaugurated on 11 March 2024, linking Dwarka and the Delhi border to NH-48." },
  { date: "Apr 2026", title: "Circle rates revised", text: "Haryana revises collector (circle) rates from 1 April 2026, the registration benchmark for every deal." },
  { date: "Oct 2026", title: "Metro civil works package cleared", text: "A later-phase civil package covering Palam Vihar, Sector 23A and Sector 22 is cleared. The line remains under construction." },
];

/** Plain-language definitions; rendered on /glossary/ with DefinedTermSet schema. */
export const GLOSSARY: { term: string; def: string; link?: string }[] = [
  { term: "Builder floor", def: "An independent residential floor in a low-rise building on a single plot, usually sold floor-wise with a proportionate share of the land. Common across Palam Vihar and Sectors 1, 2, 22 and 23.", link: "/insights/buy-builder-floor-palam-vihar/" },
  { term: "Stilt parking", def: "An open, pillared ground level used for car parking, with residential floors above. 'Stilt plus three' (S+3) is the long-standing norm for plotted floors in Gurugram.", link: "/insights/sector-2-gurugram-stilt-parking-floors/" },
  { term: "Stilt plus four (S+4)", def: "A Haryana policy allowing four residential floors over stilts on eligible plots, introduced with conditions in 2024 and later suspended after a Punjab and Haryana High Court interim stay. Check the current DTCP/HSVP position before planning." },
  { term: "Circle rate (collector rate)", def: "The minimum value set by the state for registering a property. Stamp duty is charged on the higher of the circle value and the deal price. Haryana revised circle rates from 1 April 2026.", link: "/insights/sector-23-gurugram-circle-rate/" },
  { term: "Stamp duty", def: "A state tax paid when a sale deed is registered. In urban Gurugram it is about 7% for men, 5% for women and 6% for joint ownership.", link: "/tools/stamp-duty-calculator/" },
  { term: "Registration fee", def: "A separate, slab-based fee paid to register the sale deed, in addition to stamp duty. Confirm the current slab on the Haryana revenue portal." },
  { term: "Mutation", def: "Updating the owner's name in municipal or revenue records after registration, so that property tax and future dealings are in the buyer's name.", link: "/insights/sector-23-gurugram-registry-mutation/" },
  { term: "Jamabandi", def: "Haryana's record of rights for land, showing ownership and cultivation details. Useful for checking title history on some properties." },
  { term: "Occupation certificate (OC)", def: "A certificate confirming a building was completed in line with its sanctioned plan and is fit to occupy. Always ask for it on a newly built floor." },
  { term: "Sanctioned building plan", def: "The approved drawing for what can be built on a plot. Compare it with the actual building to spot unauthorised additions." },
  { term: "Plot collaboration (joint development)", def: "An arrangement where a plot owner contributes land and a builder funds construction, with the finished floors (or proceeds) split as agreed.", link: "/insights/plot-collaboration-palam-vihar/" },
  { term: "HSVP", def: "Haryana Shehri Vikas Pradhikaran, formerly HUDA: the state authority that developed many Gurugram sectors and handles plot transfers and approvals there." },
  { term: "DTCP", def: "Department of Town and Country Planning, Haryana: the planning regulator that frames building rules such as floor and stilt norms." },
  { term: "MCG", def: "Municipal Corporation of Gurugram, which levies property tax and maintains many civic services." },
  { term: "HRERA Gurugram", def: "The Haryana Real Estate Regulatory Authority for Gurugram, which regulates registered projects such as group housing. Individual plotted floors are generally outside its scope, so due diligence matters more." },
  { term: "Power of attorney (POA)", def: "A legal document letting someone act for an owner, often used by NRIs to buy or sell. A POA signed abroad must be stamped in India within the permitted time.", link: "/insights/sector-2-gurugram-nri-selling/" },
  { term: "TDS on property", def: "Tax deducted at source by the buyer, generally 1% when the purchase price is ₹50 lakh or more (different rules apply when the seller is an NRI). Confirm with a CA." },
  { term: "Carpet, built-up and super area", def: "Carpet area is usable floor inside walls; built-up adds walls and balconies; super area adds a share of common areas. Always compare prices on the same measure." },
];

/** Side-by-side area comparison for /areas/ (qualitative, from the fact brief). */
export const AREA_COMPARE: { label: string; values: Record<AreaId, string> }[] = [
  { label: "Character", values: { "palam-vihar": "Mature township, low density", "sector-1": "Plotted, active redevelopment", "sector-2": "Settled, plotted, family-oriented", "sector-22": "Well connected, big HUDA park", "sector-23": "Mixed, retail hub at Ansal Plaza" } },
  { label: "Main housing", values: { "palam-vihar": "Builder floors, houses, plots", "sector-1": "New and resale floors, plots", "sector-2": "Floors, houses, corner plots", "sector-22": "Floors (2–4 BHK), houses, plots", "sector-23": "Floors, houses, plots" } },
  { label: "Planned metro", values: { "palam-vihar": "Palam Vihar station", "sector-1": "Palam Vihar / 23A nearby", "sector-2": "Palam Vihar / 23A nearby", "sector-22": "Sector 22 station", "sector-23": "Sector 23A next door" } },
  { label: "Signature amenity", values: { "palam-vihar": "Vyapar Kendra, parks", "sector-1": "Palam Vihar markets", "sector-2": "Quiet streets, parks", "sector-22": "Sector 22 HUDA Park", "sector-23": "Ansal Plaza" } },
  { label: "Indicative asking price", values: { "palam-vihar": "₹11,000–16,500 / sq ft", "sector-1": "3–4 BHK ≈ ₹1.9–3.7 cr", "sector-2": "3–4 BHK ≈ ₹1.9–3.7 cr", "sector-22": "Varies widely by source", "sector-23": "₹9,300–13,800 / sq ft" } },
  { label: "Best for", values: { "palam-vihar": "Space, community, airport access", "sector-1": "Buyers wanting new floors", "sector-2": "Families and retirees", "sector-22": "Metro and expressway upside", "sector-23": "Value entry near Palam Vihar" } },
];

/** Guides surfaced in the footer and on the home page. */
export const POPULAR_GUIDES = [
  "palam-vihar-gurugram-locality-guide",
  "palam-vihar-property-prices-2026",
  "plot-collaboration-palam-vihar",
  "sector-22-gurugram-metro-station",
  "sector-23-gurugram-circle-rate",
  "sector-1-gurugram-stamp-duty",
];
