// Content extracted verbatim from the live about-us.html
// (https://www.tharwaniinfrastructures.com/about-us.html)
// Images are hotlinked from the live site.

const LIVE = "https://www.tharwaniinfrastructures.com/";

export const liveImage = (path: string) => LIVE + path;

export type GalleryItem = {
  type: "image" | "video";
  /** Image path (also the video thumbnail) */
  src: string;
  alt: string;
  /** Caption shown below the card */
  caption?: string;
  /** YouTube video id (videos only) */
  videoId?: string;
  /** YouTube Shorts use a different embed path */
  isShort?: boolean;
};

export type GalleryGroup = {
  /** Group caption (original h4 / h3) */
  title?: string;
  /** Paragraph shown above the group (original <p>) */
  intro?: string;
  items: GalleryItem[];
};

export type GallerySectionData = {
  id: string;
  /** Pill tab label */
  label: string;
  /** Section heading, verbatim from the original page */
  heading: string;
  images: GalleryGroup[];
  videos?: GalleryGroup[];
};

/* ------------------------------------------------------------------ */
/* Intro copy                                                          */
/* ------------------------------------------------------------------ */

export const heroSubtext =
  "With 25 years of experience, Tharwani Infrastructures resonates with the building dreams of many people and emerged as one of the most trustworthy allies for the people.";

export const storyParagraphs = [
  "For 25 years, Tharwani Infrastructures has been fulfilling dreams as a trusted real estate builder and developer. With 15 successful projects, we dedicate ourselves to delivering superior-quality construction and homes with exceptional architecture. Inspired by the grandeur of Roman architecture, we are the pioneers and influencers in creating spaces that resonate with the eternal charm of Rome.",
  "Established in 1997 and headquartered in Ulhasnagar, Maharashtra, we have remained a privately held entity, focusing exclusively on real estate. What sets us apart is our mission to craft exceptional living experiences that not only meet but exceed your aspirations. We take immense pride in the quiet yet powerful assurance that \u2018we aspire your dreams.\u2019 Our commitment to timeless design is embodied in every project, reflecting a legacy that withstands the test of time.",
];

export const stats = [
  { value: "25+", label: "Years of experience" },
  { value: "15", label: "Successful projects" },
  { value: "1997", label: "Year established" },
  { value: "100%", label: "Privately held" },
];

export const mission = {
  title: "Our Mission",
  copy: "To escalate and extend our towering presence onto greater heights with our innovative life structures, is our leap into the future.",
};

export const vision = {
  title: "Our Vision",
  copy: "Mounting ahead with our deeply rooted values of integrity and exceptional quality, we envision creating happy communities in delightful living spaces. Offering our esteemed residents maximal comfort, convenience, and proximity to travel zones is our top priority.",
};

/* ------------------------------------------------------------------ */
/* Bento tiles                                                         */
/* ------------------------------------------------------------------ */

export const bento = {
  main: {
    src: liveImage("image/about-us.png"),
    alt: "Tharwani Infrastructures - Roman inspired architecture",
  },
  photos: [
    { src: liveImage("image/gallery/60.jpg"), alt: "Vedant Palacia Channel Partner Meet" },
    { src: liveImage("image/gallery/39.jpg"), alt: "Vedant Imperial Club Elite Inauguration" },
    { src: liveImage("image/gallery/43.jpg"), alt: "Vedant Imperial Club Elite Inauguration event" },
  ],
};

/* ------------------------------------------------------------------ */
/* Hero (full-bleed) + project carousel                                */
/* ------------------------------------------------------------------ */

export const hero = {
  bg: {
    src: liveImage("image/coverimageee.jpg"),
    alt: "Roman relief detail from a Tharwani Infrastructures residence",
  },
  slides: [
    { src: liveImage("gallery/palacia/img-14.jpg"), alt: "Vedant Palacia tower" },
    { src: liveImage("image/palacia/img/3.jpg"), alt: "Vedant Palacia grand portico" },
    { src: liveImage("img/main.jpeg"), alt: "Tharwani Infrastructures skyline of completed projects" },
    { src: liveImage("gallery/palacia/img-20.jpg"), alt: "Classical relief detail" },
    { src: liveImage("image/project/13.jpg"), alt: "Tharwani residential tower" },
    { src: liveImage("image/project/10.jpg"), alt: "Tharwani residential tower" },
    { src: liveImage("image/coverimageee.jpg"), alt: "Roman relief sculpture" },
    { src: liveImage("image/palacia/img/1.jpg"), alt: "Vedant Palacia residence" },
  ],
};

/* ------------------------------------------------------------------ */
/* Gallery sections                                                    */
/* ------------------------------------------------------------------ */

const img = (
  path: string,
  alt: string,
  caption?: string,
): GalleryItem => ({ type: "image", src: liveImage(path), alt, caption });

const vid = (
  videoId: string,
  thumbPath: string,
  alt: string,
  caption: string,
  isShort = false,
): GalleryItem => ({
  type: "video",
  src: liveImage(thumbPath),
  alt,
  caption,
  videoId,
  isShort,
});

export const gallerySections: GallerySectionData[] = [
  {
    id: "awards",
    label: "Awards & Events",
    heading: "AWARDS & EVENTS",
    videos: [
      {
        title:
          "1st Runners up Award, presented by Shamita Shetty, for Best Stall Designing at the MCHI CREDAI 13th Property Expo!",
        items: [
          vid(
            "glUHP5e0lgI",
            "image/gallery/83.jpg",
            "1st Runners up Award for Best Stall Designing at the MCHI CREDAI 13th Property Expo",
            "1st Runners up Award, presented by Shamita Shetty, for Best Stall Designing at the MCHI CREDAI 13th Property Expo!",
            true,
          ),
        ],
      },
      {
        title:
          "Hon\u2019ble Shri Eknath Shinde Saheb, Chief Minister, Government of Maharashtra, was felicitated by Shri Mohan Tharwani, MD Tharwani Infrastructures, at the 13th Property Expo.",
        items: [
          vid(
            "qr_n5tHGBpw",
            "image/gallery/77.jpg",
            "Eknath Shinde felicitated by Mohan Tharwani at the 13th Property Expo",
            "Hon\u2019ble Shri Eknath Shinde Saheb, Chief Minister, Government of Maharashtra, was felicitated by Shri Mohan Tharwani, MD Tharwani Infrastructures, at the 13th Property Expo.",
          ),
          vid(
            "3sVF58LF1gs",
            "image/gallery/82.jpg",
            "Eknath Shinde felicitated at the CREDAI MCHI Kalyan Dombivali 12th Property Expo",
            "Hon. Shri Eknath Shindeji Saheb Chief Minister Government of Maharashtra getting felicitated by Shri Mohan Tharwani MD Tharwani Infrastructures at the CREDAI MCHI Kalyan Dombivali 12th Property Expo presented by Tharwani Infrastructures.",
            true,
          ),
        ],
      },
      {
        title:
          "Unveiling a sneak peek into the exclusive Channel Partner Meet at the grand pre launch of Vedant Connect, Kalyan's first integrated Business and Retail Hub.",
        items: [
          vid(
            "Ly36qxUqQZ8",
            "image/gallery/78.jpg",
            "Channel Partner Meet at the pre launch of Vedant Connect",
            "Unveiling a sneak peek into the exclusive Channel Partner Meet at the grand pre launch of Vedant Connect, Kalyan's first integrated Business and Retail Hub.",
          ),
        ],
      },
      {
        title:
          "Tharwani Infrastructures for the 2nd year in a row was awarded for Best Stall Design at CREDAI MCHI KALYAN DOMBIVLI 12 Property Expo.",
        items: [
          vid(
            "dK3a2PvrjHo",
            "image/gallery/74.jpg",
            "Best Stall Design award at CREDAI MCHI Kalyan Dombivli 12 Property Expo",
            "Tharwani Infrastructures for the 2nd year in a row was awarded for Best Stall Design at CREDAI MCHI KALYAN DOMBIVLI 12 Property Expo.",
          ),
        ],
      },
      {
        title:
          "Presenting the glimpse of Vedant Palacia Exclusive Channel Partner Meet at the mega launch of Tower 2 Brutus Kalyan (W).",
        items: [
          vid(
            "vsTUa63hncU",
            "image/gallery/70.jpg",
            "Vedant Palacia Channel Partner Meet at the launch of Tower 2 Brutus",
            "Presenting the glimpse of Vedant Palacia Exclusive Channel Partner Meet at the mega launch of Tower 2 Brutus Kalyan (W).",
          ),
          vid(
            "duMOyQDRrbc",
            "image/gallery/71.jpg",
            "Vedant Palacia Channel Partner Meet at the launch of Tower 2 Brutus",
            "Presenting the glimpse of Vedant Palacia Exclusive Channel Partner Meet at the mega launch of Tower 2 Brutus Kalyan (W).",
          ),
        ],
      },
      {
        title:
          "Presenting the glimpse of Tharwani Infrastructure Exclusive Channel Partner Meet at Club Sapphire in Vedant Nakshatra Badlapur (W).",
        items: [
          vid(
            "5bOq6n8mtq4",
            "image/img-47.jpg",
            "Channel Partner Meet at Club Sapphire, Vedant Nakshatra Badlapur",
            "Presenting the glimpse of Tharwani Infrastructure Exclusive Channel Partner Meet at Club Sapphire in Vedant Nakshatra Badlapur (W).",
          ),
          vid(
            "g0cmEcSWSj4",
            "image/gallery/72.jpg",
            "Channel Partner Meet at Club Sapphire, Vedant Nakshatra Badlapur",
            "Presenting the glimpse of Tharwani Infrastructure Exclusive Channel Partner Meet at Club Sapphire in Vedant Nakshatra Badlapur (W).",
          ),
        ],
      },
      {
        title: "Tharwani Infrastructures Channel Partner Meet 2022.",
        items: [
          vid(
            "FTKThtKuqck",
            "image/gallery/38.jpg",
            "Tharwani Infrastructures Channel Partner Meet 2022",
            "Tharwani Infrastructures Channel Partner Meet 2022.",
          ),
        ],
      },
    ],
    images: [
      {
        title:
          "Hon\u2019ble Shri Eknath Shinde Saheb, Chief Minister, Government of Maharashtra, was felicitated by Shri Mohan Tharwani, MD Tharwani Infrastructures, at the 13th Property Expo.",
        items: [
          img("image/gallery/79.jpg", "Eknath Shinde felicitated by Mohan Tharwani at the 13th Property Expo"),
          img("image/gallery/80.jpg", "Eknath Shinde felicitated by Mohan Tharwani at the 13th Property Expo"),
          img("image/gallery/81.jpg", "Eknath Shinde felicitated by Mohan Tharwani at the 13th Property Expo"),
        ],
      },
      {
        title:
          "Hon. Shri Eknath Shindeji Saheb Chief Minister Government of Maharashtra getting felicitated by Shri Mohan Tharwani MD Tharwani Infrastructures at the CREDAI MCHI Kalyan Dombivali 12th Property Expo presented by Tharwani Infrastructures.",
        items: [
          img("image/gallery/75.jpg", "Eknath Shinde felicitated at the CREDAI MCHI Kalyan Dombivali 12th Property Expo"),
          img("image/gallery/76.jpg", "Eknath Shinde felicitated at the CREDAI MCHI Kalyan Dombivali 12th Property Expo"),
        ],
      },
      {
        title:
          "Tharwani Infrastructures for the 2nd year in a row was awarded for Best Stall Design at CREDAI MCHI KALYAN DOMBIVLI 12 Property Expo.",
        items: [
          img("image/gallery/73.jpg", "Best Stall Design award at CREDAI MCHI Kalyan Dombivli 12 Property Expo"),
        ],
      },
      {
        title: "Exclusive Channel Partner Meet at Vedant Palacia for the Mega Launch of Tower 2 Brutus",
        items: [
          img("image/gallery/60.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/61.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/62.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/63.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/64.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/65.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/67.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/68.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
          img("image/gallery/69.jpg", "Vedant Palacia Channel Partner Meet for the Mega Launch of Tower 2 Brutus"),
        ],
      },
      {
        title: "Exclusive Channel Partner Meet at Club Sapphire Vedant Nakshatra",
        items: [
          img("image/gallery/55.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/56.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/57.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/58.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/50.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/59.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/54.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/52.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/53.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
          img("image/gallery/51.jpg", "Channel Partner Meet at Club Sapphire, Vedant Nakshatra"),
        ],
      },
      {
        title: "Vedant Imperial Club Elite Inauguration",
        items: [
          img("image/gallery/39.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/40.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/41.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/42.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/43.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/44.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/45.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/46.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/47.jpg", "Vedant Imperial Club Elite Inauguration"),
          img("image/gallery/48.jpg", "Vedant Imperial Club Elite Inauguration"),
        ],
      },
      {
        title: "Tharwani Infrastructures Channel Partner Meet 2022.",
        items: [
          img("image/gallery/34.jpg", "Tharwani Infrastructures Channel Partner Meet 2022"),
          img("image/gallery/35.jpg", "Tharwani Infrastructures Channel Partner Meet 2022"),
          img("image/gallery/36.jpg", "Tharwani Infrastructures Channel Partner Meet 2022"),
          img("image/gallery/37.jpg", "Tharwani Infrastructures Channel Partner Meet 2022"),
        ],
      },
      {
        items: [
          img(
            "image/38.jpg",
            "Kapil Moreshwar Patil felicitating Tharwani Infrastructures for the Best Stall Design Award",
            "Honourable Shri. Kapil Moreshwar Patil, Union Minister of State in the Ministry of Panchayati Raj felicitating Tharwani Infrastructures for winning the \u201cBest Stall Design Award\u201d in 11th MCHI CREDAI KALYAN DOMBIVLI EXHIBITION 2022.",
          ),
        ],
      },
      {
        title: "Tharwani Infrastructures Presents Lokmat Corporate Excellence Awards- 25th Feb 2017.",
        intro:
          "Mr. Mohan Tharwani, Founder Tharwani Infrastructures getting felicitated by Chief Minister Shri. Devendra Fadnavis, Shri Suresh Prabhu Hon. Central Railway Minister also Shri Subhash Desai Hon. Industry and Mining Minister at Lokmat Corporate Excellence Awards.",
        items: [
          img("image/gallery/1.jpg", "Lokmat Corporate Excellence Awards 2017"),
          img("image/gallery/2.jpg", "Lokmat Corporate Excellence Awards 2017"),
          img("image/gallery/3.jpg", "Lokmat Corporate Excellence Awards 2017"),
          img("image/gallery/4.jpg", "Lokmat Corporate Excellence Awards 2017"),
        ],
      },
      {
        title:
          "Tharwani Infrastructures\u2019 Founder Mr. Mohan Tharwani was felicitated by the Honorable Chief Minister Shri. Devendra Fadnavis at Smart City Summit held at ITC Grand Central Hotel, Mumbai on 6th Jan 2016",
        items: [
          img("image/gallery/5.jpg", "Mohan Tharwani felicitated at the Smart City Summit, Mumbai"),
          img("image/gallery/7.jpg", "Mohan Tharwani felicitated at the Smart City Summit, Mumbai"),
          img("image/gallery/8.jpg", "Mohan Tharwani felicitated at the Smart City Summit, Mumbai"),
          img("image/gallery/6.jpg", "Mohan Tharwani felicitated at the Smart City Summit, Mumbai"),
        ],
      },
      {
        items: [
          img(
            "image/gallery/9.jpg",
            "Vedant Nakshatra wins Affordable Homes award at the Midday Real Estate Icon Awards",
            "Vedant Nakshatra (Badlapur), Winner of Affordable Homes in Thane District by Midday Real Estate Icon Awards, 2016. On 18th Dec 2016.",
          ),
          img(
            "image/gallery/11.jpg",
            "Tharwani Infrastructures awarded Integrated Township of the Year 2015 by Lokmat",
            "Tharwani Infrastructures- Awarded as Integrated township of the year, 2015 by Lokmat.",
          ),
          img(
            "image/gallery/12.jpg",
            "Excellence in Innovative Marketing award at the Kalyan Dombivli Expo 2016",
            "Tharwani Infrastructures was awarded by Dr Shrikant Eknath Shinde, MCHI - Credai, Kalyan - Dombivili Expo for Excellence in Innovative Marketing 2016.",
          ),
        ],
      },
      {
        items: [
          img(
            "image/31.jpg",
            "Ravindra Chavan presenting the winners trophy to the Tharwani Infrastructures team",
            "Shri. Ravindra Chavan Hon. Minister of State for Ports, Medical Education, Information and Technology, Food and Civil Supplies, Consumer Protection. Govt of Maharashtra presenting winners trophy to Tharwani Infrastructures team for Excellence in Stall designing at CREDAI MCHI Kalyan Dombivli Unit 7th Property Exhibition.",
          ),
        ],
      },
    ],
  },
  {
    id: "csr",
    label: "CSR Activity",
    heading: "CSR ACTIVITY",
    images: [
      {
        intro:
          "Kalyan Sindhi Welfare Association & Tharwani Infrastructures together Celebrated Grand Chetichand Mela 2018. Shri. Ravindra Chavan Hon. Minister of State for Ports, Medical Education, Information and Technology, Food and Civil Supplies, Consumer Protection. Govt of Maharashtra was the Chief Guest of the occasion. Shri. Ganpat Gaikwad Hon. MLA Kalyan E and Shri. Narendra Pawar Hon. MLA Kalyan (W) were the Guest of Honour all the leaders enlightened us to continue doing such Mela\u2019s as it portrays religious harmony & peace.",
        items: [
          img("image/gallery/13.jpg", "Grand Chetichand Mela 2018"),
          img("image/gallery/14.jpg", "Grand Chetichand Mela 2018"),
          img("image/gallery/15.jpg", "Grand Chetichand Mela 2018"),
          img("image/gallery/16.jpg", "Grand Chetichand Mela 2018"),
        ],
      },
      {
        intro:
          "Kalyan Sindhi Welfare Association & Tharwani Infrastructures together Celebrated Grand Chetichand Mela 2017. Shri Eknath Shinde Hon. Cabinet Minister (PWD) & Guardian Minister was the Chief Guest of the occasion. Shri. Kapil Patil Hon. M.P. was the Guest of Honour both enlightened us to continue doing such Mela\u2019s as it portrays religious harmony & peace. Both the leaders appreciated & acknowledged the crowd for gathering in huge numbers also the importance they hold for the Chetichand Mela.",
        items: [
          img("image/gallery/17.jpg", "Grand Chetichand Mela 2017"),
          img("image/gallery/18.jpg", "Grand Chetichand Mela 2017"),
          img("image/gallery/19.jpg", "Grand Chetichand Mela 2017"),
          img("image/gallery/20.jpg", "Grand Chetichand Mela 2017"),
        ],
      },
      {
        title: "Chetichand Mela 2016- Organised by KSWA in association with Tharwani Infrastructures.",
        items: [
          img(
            "image/32.jpg",
            "Mohan Tharwani felicitating Eknath Rao Shinde at Chetichand Mela 2016",
            "Mr. Mohan Tharwani (Founder \u2013 Tharwani Infrastructures) Felicitating Shri. Eknath Rao Shinde (Maharashtra State Government Cabinet Minister \u2013 PWD) at Chetichand Mela, April 2016, Kalyan.",
          ),
          img(
            "image/34.jpg",
            "Mohan Tharwani and Shivo Bodwani felicitating Jyoti Kalani at Chetichand Mela 2016",
            "Mr. Mohan Tharwani (Founder \u2013 Tharwani Infrastructures) and Prof. Shivo Bodwani (President KSWA) Felicitating Smt. Jyoti Kalani (Honorable MLA \u2013 Ulhasnagar) during Chetichand Mela, April 2016.",
          ),
          img(
            "image/35.jpg",
            "Mohan Tharwani and Shivo Bodwani felicitating Jyoti Kalani at Chetichand Mela 2016",
            "Mr. Mohan Tharwani (Founder \u2013 Tharwani Infrastructures) and Prof. Shivo Bodwani (President KSWA) Felicitating Smt. Jyoti Kalani (Honorable MLA \u2013 Ulhasnagar) during Chetichand Mela, April 2016.",
          ),
          img(
            "image/36.jpg",
            "Mohan Tharwani felicitated by Shivo Bodwani and the KSWA Team at Chetichand Mela 2016",
            "Mr. Mohan Tharwani (Founder \u2013 Tharwani Infrastructures) being Felicitated by Prof. Shivo Bodwani (President KSWA) and KSWA Team during Chetichand Mela, April 2016 for his contribution towards society.",
          ),
          img(
            "image/gallery/33.jpg",
            "Mohan Tharwani in conversation with Rajendra Devlekar at Chetichand Mela 2016",
            "Mr. Mohan Tharwani (Founder \u2013 Tharwani Infrastructures) in conversation with Shri. Rajendra Devlekar Hon.Mayor KDMC during Chetichand Mela, April 2016.",
          ),
          img(
            "image/33.jpg",
            "Arrival of Eknath Rao Shinde at Chetichand Mela 2016",
            "Arrival of Shri. Eknath Rao Shinde (Maharashtra State Government Cabinet Minister \u2013 PWD) at Chetichand Mela, April 2016, Kalyan.",
          ),
        ],
      },
    ],
  },
  {
    id: "camp",
    label: "Breast Cancer Camp",
    heading: "BREAST CANCER DETECTION CAMP",
    images: [
      {
        intro:
          "Breast Cancer Detection camp with NGO- Helping Hand Organised by Tharwani Infrastructures for their residents in Ritu World, Badlapur",
        items: [
          img("image/gallery/21.jpg", "Breast Cancer Detection camp at Ritu World, Badlapur"),
          img("image/gallery/22.jpg", "Breast Cancer Detection camp at Ritu World, Badlapur"),
          img("image/gallery/23.jpg", "Breast Cancer Detection camp at Ritu World, Badlapur"),
          img("image/gallery/24.jpg", "Breast Cancer Detection camp at Ritu World, Badlapur"),
        ],
      },
    ],
  },
  {
    id: "customers",
    label: "Happy Customers",
    heading: "HAPPY CUSTOMERS OF THARWANI INFRASTRUCTURES",
    images: [
      {
        items: [
          img(
            "image/gallery/25.jpg",
            "Jayesh Tare wins a television set in the Vasturang Vastullabh Lucky Draw",
            "Mr. Jayesh Tare got a television set in Vasturang Vastullabh Lucky Draw Contest by booking a flat in Vedant Millenia Titwala at Tharwani Infrastructures.",
          ),
          img(
            "image/gallery/26.jpg",
            "Anil Khirade wins the first prize - a Flat - in the Loksatta Vasturang Vastulabh contest",
            "Mr. Anil Khirade won the first prize- a Flat, courtesy Loksatta Vasturang Vastulabh contest by booking a flat at Tharwani Infrastructures in Ritu World- Badlapur (Flat No. 704, I wing).",
          ),
          img(
            "image/gallery/28.jpg",
            "Sagar Shekhar wins an air-conditioner in the Vasturang Vastullabh Lucky Draw",
            "Mr. Sagar Shekhar won an Air-conditioner in Vasturang Vastullabh Lucky Draw Contest by booking a flat in Vedant Nakshatra Badlapur at Tharwani Infrastructures.",
          ),
        ],
      },
    ],
  },
  {
    id: "ganpati",
    label: "Ganpati Photo Contest",
    heading: "GANPATI PHOTO CONTEST BY THARWANI INFRASTRUCTURES",
    images: [
      {
        items: [
          img(
            "image/gallery/30.jpg",
            "Winners of Ganpati Photo Contest 2015",
            "Winners of Ganpati Photo Contest 2015",
          ),
          img(
            "image/gallery/31.jpg",
            "Winners of Ganpati Photo Contest 2016",
            "Winners of Ganpati Photo Contest 2016",
          ),
          img(
            "image/gallery/32.jpg",
            "Winners of Ganpati Photo Contest 2017",
            "Winners of Ganpati Photo Contest 2017",
          ),
          img(
            "image/gallery/29.jpg",
            "Poonam Mane, winner of Ganpati Photo Contest 2014",
            "Poonam Mane winner of Ganpati Photo Contest 2014",
          ),
        ],
      },
    ],
  },
];
