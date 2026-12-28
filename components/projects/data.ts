export type ReraUnit = { label: string; number: string };

export type Project = {
  slug: string;
  status: "Newly Launched" | "Under Development" | "Completed";
  name: string;
  /** Short area shown in the eyebrow, e.g. "Kalyan" */
  locality: string;
  /** Full address */
  location: string;
  description: string;
  /** Unit configuration, e.g. "1, 2 & 3 BHK" */
  config: string;
  /** Property type shown in the eyebrow, e.g. "Residential", "Offices" */
  type: string;
  image: string;
  /** Only Nirvana Gardens has an external project site today */
  externalUrl?: string;
  /** Set for projects that have a detail page */
  detailPath?: string;
  /** Full content for detail pages */
  detail?: {
    about: string;
    specs: { label: string; value: string }[];
    amenities: string[];
    mapQuery: string;
  };
  /** Present for ongoing projects */
  rera?: ReraUnit[];
  /** Present for completed projects */
  stats?: { label: string; value: string }[];
};

const IMG = "https://www.tharwaniinfrastructures.com/image/project/";

export const PROJECTS: Project[] = [
  /* ---------------------------- ONGOING / LAUNCHED --------------------------- */
  {
    slug: "nirvana-gardens",
    status: "Newly Launched",
    name: "Nirvana Gardens",
    locality: "Kalyan",
    location:
      "Survey No.33/1/F, nr. Pawan Atharva, Kolivali, Kalyan - 421301",
    description:
      "A newly launched address in Kolivali offering 1, 2 & 3 BHK homes alongside commercial spaces, spread across three phases - Ivana, Iris and Ivy.",
    config: "1, 2 & 3 BHK",
    type: "Residential & Commercial",
    image: `${IMG}7.jpg`,
    externalUrl: "https://www.nirvanalifespaces.com/",
    rera: [
      { label: "Phase I - Wing A - Ivana", number: "P51700076843" },
      { label: "Phase II - Wing B - Iris", number: "P51700076638" },
      { label: "Phase III - Wing C - Ivy", number: "P51700066500" },
    ],
  },
  {
    slug: "vedant-connect",
    status: "Newly Launched",
    name: "Vedant Connect",
    locality: "Kalyan",
    location: "Prem Auto, Kalyan - 421 301",
    description:
      "A modern commercial development at Prem Auto, Kalyan - built for offices, retail and businesses that want to be part of a growing corridor.",
    config: "Offices & Commercial",
    type: "Commercial / Offices",
    image: `${IMG}1_web%20Banar-368%20x%20282.jpg`,
    rera: [{ label: "RERA Registered", number: "P51700049879" }],
  },
  {
    slug: "vedant-empire",
    status: "Under Development",
    name: "Vedant Empire",
    locality: "Kalyan",
    location: "Khadakpada, Kalyan - 421 301",
    description:
      "A grand residential address at Khadakpada, Kalyan - 2 & 3 BHK homes across three phases: Eagleton, Hampton and Cliffton.",
    config: "2, 3 BHK",
    type: "Residential & Commercial",
    image: `${IMG}2_web%20Banar-368%20x%20282.jpg`,
    rera: [
      { label: "Phase I - Wing A - Eagleton", number: "P51700050201" },
      { label: "Phase II - Wing B - Hampton", number: "P51700049934" },
      { label: "Phase III - Wing C - Cliffton", number: "P51700049801" },
    ],
  },
  {
    slug: "vedant-palacia",
    status: "Under Development",
    name: "Vedant Palacia",
    locality: "Kalyan",
    location: "Godrej Hill, Khadakpada, Gandhare Kalyan",
    description:
      "Kalyan's Roman grace, glory and grandeur - 2 & 3 BHK homes at Godrej Hill, Khadakpada, crafted with a classical character.",
    config: "2, 3 BHK",
    type: "Residential & Commercial",
    image: `${IMG}3_web%20Banar-368%20x%20282.jpg`,
    rera: [
      { label: "Wing A - Phase III", number: "P51700033028" },
      { label: "Wing B - Phase IV", number: "P51700033028" },
    ],
  },
  {
    slug: "vedant-millenia",
    status: "Under Development",
    name: "Vedant Millenia",
    locality: "Titwala",
    location: "Behind Mahaganapati Mandir, Titwala East",
    description:
      "Situated in the holy city of Titwala, Vedant Millenia is beautifully constructed with splendid architecture - 1, 2 & 3 BHK homes behind Mahaganapati Mandir.",
    config: "1, 2 & 3 BHK",
    type: "Residential & Commercial",
    image: `${IMG}4_web%20Banar-368%20x%20282.jpg`,
    rera: [
      { label: "Wing B - Phase II", number: "P51700030699" },
      { label: "Wing C - Phase II", number: "P51700050205" },
    ],
  },
  {
    slug: "vedant-nakshatra",
    status: "Under Development",
    name: "Vedant Nakshatra",
    locality: "Badlapur",
    location: "Ramesh Wadi, Church Road, Badlapur West",
    description:
      "Vedant Nakshatra offers dignified homes built with passion and luxury - 1, 2, 3 & 4 BHK residences in Badlapur West with amazing architecture.",
    config: "1, 2, 3 & 4 BHK",
    type: "Residential & Commercial",
    image: `${IMG}5_web%20Banar-368%20x%20282.jpg`,
    rera: [
      { label: "Wing J - Phase VI", number: "P51700031084" },
      { label: "Wing K - Phase V", number: "P51700051733" },
      { label: "Wing L - Phase III", number: "P51700008415" },
    ],
  },
  {
    slug: "vedant-imperial",
    status: "Under Development",
    name: "Vedant Imperial",
    locality: "Badlapur",
    location: "Hendre Pada, Near Bharat College, Badlapur",
    description:
      "Built with the vision of lavish homes, comfort and community - a royal-themed address of 1 & 2 BHK homes near Bharat College, Badlapur.",
    config: "1, 2 BHK",
    type: "Residential",
    image: `${IMG}6_web%20Banar-368%20x%20282-11.jpg`,
    rera: [{ label: "Wing D - Phase III", number: "P51700007549" }],
  },

  /* -------------------------------- COMPLETED -------------------------------- */
  {
    slug: "ritu-world",
    status: "Completed",
    name: "Ritu World",
    locality: "Badlapur",
    location:
      "Barrage Road, Near Chandrashekhar High School, Badlapur (West), Maharashtra 421503",
    description:
      "An ultra-modern residential complex of 1 & 2 BHK apartments and villas spread over 10 acres - the luxury island for suburban Mumbai living.",
    config: "1, 2 BHK",
    type: "Residential",
    image: `${IMG}4.jpg`,
    detailPath: "/completed-projects/ritu-world",
    stats: [
      { label: "Total Area", value: "6.5 Lacs Sq. Ft." },
      { label: "Buildings", value: "31" },
      { label: "Units", value: "900" },
    ],
    detail: {
      about:
        "Badlapur, probably the fastest developing suburb of Mumbai, which is like a rising star on the residence preference horizon, finally gets what it worth is. An ultra-modern residential complex of 1 & 2 BHK apartments and villas spread over 10 acres, that respects every rupee the buyer spends to get home. True to its claim, Ritu World is indeed the luxury island for suburban Mumbai living.",
      specs: [
        { label: "Total Area", value: "6,50,000 Sq. Feet" },
        { label: "No of Buildings", value: "31" },
        { label: "No of Floors", value: "7" },
        { label: "No of Units", value: "900" },
        { label: "Type of Units", value: "1 & 2 BHK" },
        { label: "Views", value: "River View" },
        { label: "Commercial", value: "NA" },
        { label: "Property Status", value: "Completed" },
        { label: "RERA No", value: "P51700006857" },
      ],
      amenities: [
        "State of the Art A/C Club House",
        "Multipurpose Court",
        "Swimming Pool",
        "Gymnasium",
        "Jogging Track",
        "Skating Rink",
        "Party Lawn",
        "Microwave",
        "Shiv Temple",
        "Children's Play Area",
        "Yoga Room",
        "Mini Theatre",
        "Sauna and steam room with Jacuzzi",
      ],
      mapQuery:
        "Barrage Road, Near Chandrashekhar High School, Badlapur West, Maharashtra 421503",
    },
  },
  {
    slug: "rosalie",
    status: "Completed",
    name: "Rosalie",
    locality: "Kalyan",
    location:
      "Khadakpada, Nr. Godrej Hill, Kalyan (West), Maharashtra 421301",
    description:
      "A landmark 1, 2 & 3 BHK habitat with earthquake-resistant RCC construction, AC entrance lobby, landscaped gardens and a long list of amenities.",
    config: "1, 2 & 3 BHK",
    type: "Residential",
    image: `${IMG}18.jpg`,
    detailPath: "/completed-projects/rosalie",
    stats: [
      { label: "Total Area", value: "6.25 Lacs Sq. Ft." },
      { label: "Buildings", value: "9" },
      { label: "Units", value: "500" },
    ],
    detail: {
      about:
        "Rosalie is a landmark 1/ 2/ 3 BHK habitat, equipped with features like earthquake resistance, RCC design construction, and attractive elevation. It also has an elegant, AC entrance lobby that acts as a perfect usher for all your guests and visitors. Its long and flattering list of amenities includes the likes of a beautiful landscape surrounded by breathtaking view in accordance with naturopathy, Swimming Pool & Kids' Pool, fully air-conditioned Clubhouse, a hi-tech Gymnasium, professionally managed Jacuzzi/ Sauna/ Steam, and Indoor Games like 9 Ball Pool, Table Tennis, Carom and Chess. Also, each apartment here is completely equipped with modern home appliances in kitchens (water purifier, exhaust chimneys, 4 burner gas hob flushed on the platform), beautifully designed bathrooms with door height premium quality tiles, solar water heating system, power inverter with 8 points for all flats and ISI quality wiring.",
      specs: [
        { label: "Total Area", value: "6,25,000 Sq. Feet" },
        { label: "No of Buildings", value: "9" },
        { label: "No of Floors", value: "18" },
        { label: "No of Units", value: "500" },
        { label: "Type of Units", value: "1, 2 & 3 BHK" },
        { label: "Views", value: "Mountain View" },
        { label: "Commercial", value: "8" },
        { label: "Property Status", value: "Completed" },
        { label: "RERA No", value: "NA" },
      ],
      amenities: [
        "State of the Art A/C Club House",
        "Squash Court",
        "Microwave",
        "Music / Dance room",
        "Gymnasium",
        "Community centre",
        "Cafeteria",
        "Basketball Court",
        "Swimming pool",
        "Multipurpose court",
        "Children's Play Area",
        "Yoga Room",
        "Mini Theatre",
        "Sauna and steam room with Jacuzzi",
      ],
      mapQuery:
        "Khadakpada, Nr. Godrej Hill, Kalyan West, Maharashtra 421301",
    },
  },
  {
    slug: "tharwani-riverdale",
    status: "Completed",
    name: "Tharwani Riverdale",
    locality: "Kalyan",
    location:
      "Godrej Hills, Survey No. 10/4, 9/1, 9/7 & 9/8, Village Barave, Khadakpada, Kalyan (West)",
    description:
      "A 9-tower township at Godrej Hills with 15, 12 and 10 storey towers - approximately 500 flats with river and hill views.",
    config: "1, 2 BHK",
    type: "Residential & Commercial",
    image: `${IMG}10.jpg`,
    stats: [
      { label: "Towers", value: "9" },
      { label: "Storeys", value: "10 - 15" },
      { label: "Flats", value: "~500" },
    ],
  },
  {
    slug: "tharwani-rosewood-heights",
    status: "Completed",
    name: "Tharwani Rosewood Heights",
    locality: "Kharghar",
    location: "Plot No. 270, Sector - 10, Kharghar",
    description:
      "Three towers of 16 storeys and two towers of 15 storeys at Kharghar - 234 flats across 3.10 lacs sq. ft. of built-up area.",
    config: "1, 2 & 3 BHK",
    type: "Residential",
    image: `${IMG}11.jpg`,
    stats: [
      { label: "Towers", value: "5" },
      { label: "Flats", value: "234" },
      { label: "Built-up Area", value: "3.10 Lacs Sq. Ft." },
    ],
  },
  {
    slug: "tharwani-riviera",
    status: "Completed",
    name: "Tharwani Riviera",
    locality: "Kharghar",
    location: "Plot No. 37, Sector - 37I, Kharghar",
    description:
      "Three towers of 20 storeys at Sector 37I, Kharghar - 114 flats across 1.5 lacs sq. ft. of built-up area.",
    config: "1, 2 & 3 BHK",
    type: "Residential",
    image: `${IMG}13.jpg`,
    stats: [
      { label: "Towers", value: "3" },
      { label: "Flats", value: "114" },
      { label: "Built-up Area", value: "1.5 Lacs Sq. Ft." },
    ],
  },
  {
    slug: "tharwani-heights",
    status: "Completed",
    name: "Tharwani Heights",
    locality: "Sanpada",
    location: "Plot No. 4 & Sector - 18, Palm Beach Road, Sanpada",
    description:
      "Two towers of 27 storeys on Palm Beach Road, Sanpada - 162 flats across 1.30 lacs sq. ft. of built-up area.",
    config: "1, 2 & 3 BHK",
    type: "Residential",
    image: `${IMG}14.jpg`,
    stats: [
      { label: "Towers", value: "2" },
      { label: "Flats", value: "162" },
      { label: "Built-up Area", value: "1.30 Lacs Sq. Ft." },
    ],
  },
  {
    slug: "tharwani-residency",
    status: "Completed",
    name: "Tharwani Residency",
    locality: "Kamothe",
    location: "Plot No. C-1, Sector - 6A, Kamothe",
    description:
      "Three towers of 14 storeys at Sector 6A, Kamothe - 182 flats across 2.25 lacs sq. ft. of built-up area.",
    config: "1, 2 & 3 BHK",
    type: "Residential",
    image: `${IMG}15.jpg`,
    stats: [
      { label: "Towers", value: "3" },
      { label: "Flats", value: "182" },
      { label: "Built-up Area", value: "2.25 Lacs Sq. Ft." },
    ],
  },
  {
    slug: "tharwani-heritage",
    status: "Completed",
    name: "Tharwani Heritage",
    locality: "Kharghar",
    location: "Plot No. 24, Sector - 7, Kharghar",
    description:
      "One tower of 19 storeys and four towers of 6 storeys at Sector 7, Kharghar - 167 flats across 2.10 lacs sq. ft. of built-up area.",
    config: "1, 2 & 3 BHK",
    type: "Residential",
    image: `${IMG}16.jpg`,
    stats: [
      { label: "Towers", value: "5" },
      { label: "Flats", value: "167" },
      { label: "Built-up Area", value: "2.10 Lacs Sq. Ft." },
    ],
  },
];

export const ONGOING_PROJECTS = PROJECTS.filter((p) => p.status !== "Completed");
export const COMPLETED_PROJECTS = PROJECTS.filter(
  (p) => p.status === "Completed",
);
