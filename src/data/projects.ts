export interface MaterialSample {
  name: string;
  finish: string;
  origin: string;
  hex: string;
  role: string;
}

export interface ProjectSummary {
  slug: string;
  indexLabel: string;
  title: string;
  typology: string;
  location: string;
  year: string;
  summary: string;
  width: number;
  height: number;
  imageSrc: string;
  imageAlt: string;
  isAvailable: boolean;
}

export interface RoomEntry {
  id: string;
  title: string;
  caption: string;
  width: number;
  height: number;
  imageSrc: string;
  imageAlt: string;
  materialsUsed: MaterialSample[];
}

export interface ProjectStory {
  slug: string;
  indexLabel: string;
  title: string;
  subtitle: string;
  conceptNote: string;
  openingImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  facts: {
    label: string;
    value: string;
  }[];
  brief: string[];
  mainDecision: {
    headline: string;
    body: string[];
  };
  rooms: RoomEntry[];
  materialPalette: MaterialSample[];
  floorPlan: {
    slug: "compact-city-apartment" | "coastal-house" | "small-cafe";
    title: string;
    caption: string;
    areaLabel: string;
  };
  nextProject: {
    slug: string;
    title: string;
    typology: string;
    statusNote: string;
    imageSrc: string;
    imageAlt: string;
    width: number;
    height: number;
  };
}

export const SELECTED_PROJECTS: ProjectSummary[] = [
  {
    slug: "compact-city-apartment",
    indexLabel: "01",
    title: "Compact City Apartment",
    typology: "Residential · 54 m²",
    location: "Lyon, Croix-Rousse",
    year: "2026 · Concept",
    summary:
      "Replacing a dark central corridor with a continuous smoked-oak storage spine that draws courtyard daylight into every room.",
    width: 864,
    height: 1152,
    imageSrc: "/images/home-city-apartment.jpg",
    imageAlt:
      "Living room of Compact City Apartment with warm limewash walls, smoked-oak built-in storage, oatmeal linen sofa, and morning light from tall casement windows",
    isAvailable: true,
  },
  {
    slug: "coastal-house",
    indexLabel: "02",
    title: "Coastal House",
    typology: "Residential · 142 m²",
    location: "Northumberland Coast",
    year: "2026 · Concept",
    summary:
      "Wind-sheltered timber rooms anchored by a honed basalt hearth and salted limewash surfaces.",
    width: 1248,
    height: 832,
    imageSrc: "/images/home-coastal-house.jpg",
    imageAlt:
      "Nordic coastal living room with salted limewash walls, honed dark basalt hearth, douglas fir beams, and floor-to-ceiling glass overlooking a misty sea horizon",
    isAvailable: true,
  },
  {
    slug: "small-cafe",
    indexLabel: "03",
    title: "Small Café",
    typology: "Hospitality · 38 m²",
    location: "Copenhagen, Vesterbro",
    year: "2026 · Concept",
    summary:
      "A single monolithic clay-plaster counter and acoustic wool banquettes for unhurried morning coffee.",
    width: 864,
    height: 1152,
    imageSrc: "/images/home-small-cafe.jpg",
    imageAlt:
      "Minimalist neighborhood café with a monolithic muted-clay plaster counter, olive banquette seating, and morning sunlight on limewash walls",
    isAvailable: true,
  },
  {
    slug: "courtyard-reading-room",
    indexLabel: "04",
    title: "Courtyard Reading Room",
    typology: "Private Library · 32 m²",
    location: "Ghent",
    year: "2026 · Concept",
    summary:
      "Floor-to-ceiling olive-lacquered shelving framing a quiet brick garden.",
    width: 1024,
    height: 1024,
    imageSrc: "/images/home-reading-room.jpg",
    imageAlt:
      "Private courtyard reading room with floor-to-ceiling muted-olive lacquered bookshelves, smoked-oak reading table, and steel-framed doorway to a brick garden",
    isAvailable: false,
  },
];

export const PROJECT_STORIES: Record<string, ProjectStory> = {
  "compact-city-apartment": {
    slug: "compact-city-apartment",
    indexLabel: "01",
    title: "Compact City Apartment",
    subtitle: "Carving calm, borrowable daylight out of a 54 m² 1920s plan.",
    conceptNote: "Concept project · Studio Vellan",
    openingImage: {
      src: "/images/story-city-opening.jpg",
      alt: "Wide view of the renovated 1920s Lyon apartment showing deep limewash plaster arches, continuous smoked-oak joinery spine, and daylight flowing toward the kitchen transom",
      width: 1344,
      height: 756,
    },
    facts: [
      { label: "Location & Area", value: "Lyon · 54 m²" },
      { label: "Status", value: "2026 (Concept)" },
      { label: "Scope", value: "Interior architecture & joinery" },
    ],
    brief: [
      "Set on the fourth floor of a 1920s stone building, the apartment had two tall south-east windows facing a quiet courtyard and a deep, windowless middle.",
      "The brief called for a home where two people could cook, read, host four friends for dinner, and work from home without feeling boxed in by partitions or visual clutter.",
    ],
    mainDecision: {
      headline: "One continuous smoked-oak spine instead of four narrow doors.",
      body: [
        "Rather than keeping the original drywall corridor, we removed the non-structural partitions and consolidated wardrobe, pantry, laundry, and coat storage into a single 7.4-metre smoked-oak volume along the party wall.",
        "Every threshold is framed in deep limewash plaster with concealed pocket doors, allowing morning light from the living room windows to travel all the way into the galley kitchen and study alcove.",
      ],
    },
    rooms: [
      {
        id: "living-alcove",
        title: "01. Living & Reading Alcove",
        caption:
          "Low linen seating sits away from the perimeter so the tall casement windows remain unobstructed. A built-in oak bench extends the window sill into a reading ledge.",
        width: 864,
        height: 1152,
        imageSrc: "/images/room-living-alcove.jpg",
        imageAlt:
          "Living and reading alcove with tall casement window, built-in smoked-oak window bench with linen cushion, and textured limewash plaster wall",
        materialsUsed: [
          {
            name: "Limewash Plaster",
            finish: "Hand-brushed matte mineral",
            origin: "Natural chalk & pigment",
            hex: "#F4F1EA",
            role: "Reflects soft daylight deep into the plan without glare.",
          },
          {
            name: "Smoked European Oak",
            finish: "Matte raw oil",
            origin: "FSC-certified quarter-sawn",
            hex: "#6B5644",
            role: "Forms the continuous storage spine and window bench.",
          },
        ],
      },
      {
        id: "galley-kitchen",
        title: "02. Galley Kitchen",
        caption:
          "Positioned in the middle of the plan, the kitchen borrows daylight through an open timber transom. Honed travertine wraps the splashback and worktop in one quiet plane.",
        width: 1344,
        height: 756,
        imageSrc: "/images/room-galley-kitchen.jpg",
        imageAlt:
          "Compact galley kitchen with handleless muted olive-green cabinetry, honed Roman travertine worktop and splashback, and unlacquered brass faucet",
        materialsUsed: [
          {
            name: "Olive Joinery Lacquer",
            finish: "20% low-sheen waterborne",
            origin: "Custom studio tint",
            hex: "#5D6352",
            role: "Grounds the lower cabinetry and conceals appliances.",
          },
          {
            name: "Honed Roman Travertine",
            finish: "Unfilled, matte sealed",
            origin: "Tivoli quarry cut",
            hex: "#D7CEC0",
            role: "Worktop and full-height splashback with soft veining.",
          },
        ],
      },
      {
        id: "sleeping-niche",
        title: "03. Sleeping Niche",
        caption:
          "A recessed timber-lined alcove closes off with a floor-to-ceiling pocket panel at night, turning the bedroom into a quiet acoustic cocoon.",
        width: 864,
        height: 1152,
        imageSrc: "/images/room-sleeping-niche.jpg",
        imageAlt:
          "Recessed sleeping alcove framed by smoked-oak pocket timber panels with muted clay and oatmeal Belgian linen bedding",
        materialsUsed: [
          {
            name: "Muted Clay Linen",
            finish: "Heavyweight Belgian weave",
            origin: "Unbleached earth dye",
            hex: "#B88B74",
            role: "Headboard upholstery and acoustic curtain.",
          },
        ],
      },
      {
        id: "bath-threshold",
        title: "04. Bath & Threshold",
        caption:
          "Terracotta-toned clay plaster meets unlacquered brass fittings in a compact wet room lit by borrowed clerestory glass.",
        width: 864,
        height: 1152,
        imageSrc: "/images/room-bath-threshold.jpg",
        imageAlt:
          "Minimalist wet room bathroom finished in seamless muted terracotta clay tadelakt plaster with carved travertine basin and unlacquered brass taps",
        materialsUsed: [
          {
            name: "Tadelakt Clay Plaster",
            finish: "Soap-burnished water-resistant",
            origin: "Mineral lime & clay",
            hex: "#B88B74",
            role: "Seamless wet-room walls without grout lines.",
          },
          {
            name: "Unlacquered Brass",
            finish: "Brushed living finish",
            origin: "Solid milled hardware",
            hex: "#A58A5B",
            role: "Taps, pocket-door pulls, and robe hooks.",
          },
        ],
      },
    ],
    materialPalette: [
      {
        name: "Limewash White",
        finish: "Matte mineral brush coat",
        origin: "Walls & ceilings",
        hex: "#F4F1EA",
        role: "Primary light-diffusing envelope",
      },
      {
        name: "Olive Lacquer",
        finish: "Low-sheen cabinetry",
        origin: "Kitchen & study",
        hex: "#5D6352",
        role: "Calm grounded joinery tone",
      },
      {
        name: "Muted Clay",
        finish: "Tadelakt & heavy linen",
        origin: "Bath & sleeping niche",
        hex: "#B88B74",
        role: "Warm tactile counterpoint",
      },
      {
        name: "Smoked Oak",
        finish: "Raw matte oil",
        origin: "7.4 m storage spine",
        hex: "#6B5644",
        role: "Structural warmth & shelving",
      },
      {
        name: "Honed Travertine",
        finish: "Unfilled matte stone",
        origin: "Counters & thresholds",
        hex: "#D7CEC0",
        role: "Durable mineral work surface",
      },
      {
        name: "Near-Black Iron",
        finish: "Waxed steel",
        origin: "Transom & lamp stems",
        hex: "#181816",
        role: "Crisp architectural linework",
      },
    ],
    floorPlan: {
      slug: "compact-city-apartment",
      title: "Spatial reorganization · 54 m²",
      caption:
        "Schematic plan showing the continuous smoked-oak storage spine along the north party wall, freeing the south-east courtyard elevation for uninterrupted light flow.",
      areaLabel: "54 m² · 1 Bed + Study Alcove",
    },
    nextProject: {
      slug: "coastal-house",
      title: "Coastal House",
      typology: "Residential · 142 m²",
      statusNote: "Concept 02 · Next project story",
      imageSrc: "/images/home-coastal-house.jpg",
      imageAlt:
        "Coastal House living room looking out through timber-framed glass to a misty sea horizon",
      width: 1248,
      height: 832,
    },
  },

  "coastal-house": {
    slug: "coastal-house",
    indexLabel: "02",
    title: "Coastal House",
    subtitle: "Wind-sheltered timber rooms anchored by a honed basalt hearth.",
    conceptNote: "Concept project · Studio Vellan",
    openingImage: {
      src: "/images/home-coastal-house.jpg",
      alt: "Coastal House living room with salted limewash walls, dark basalt hearth, douglas fir beams, and floor-to-ceiling glazing facing the sea",
      width: 1248,
      height: 832,
    },
    facts: [
      { label: "Location & Area", value: "Northumberland · 142 m²" },
      { label: "Status", value: "2026 (Concept)" },
      { label: "Scope", value: "Full interior & custom millwork" },
    ],
    brief: [
      "Exposed to salt wind and bright horizontal glare off the North Sea, the single-storey house felt cold and echoey despite panoramic glazing.",
      "The owners wanted a year-round retreat that felt grounded during winter storms while opening effortlessly to the dunes in summer.",
    ],
    mainDecision: {
      headline: "Anchor the open plan around a 4-metre basalt hearth and deep Douglas fir soffits.",
      body: [
        "Instead of fighting the overcast coastal light with stark white drywall, we introduced brushed pale Douglas fir ceiling beams and thick salted-limewash walls that absorb glare.",
        "A low honed basalt hearth acts as the thermal and visual anchor, separating the quiet sleeping wing from the windward kitchen and sea room without blocking the horizon.",
      ],
    },
    rooms: [
      {
        id: "hearth-room",
        title: "01. Hearth & Sea Room",
        caption:
          "A continuous basalt plinth runs beneath the wood-burning niche and extends into a low bench for boots, logs, and binoculars.",
        width: 1344,
        height: 756,
        imageSrc: "/images/coastal-hearth-room.jpg",
        imageAlt:
          "Salted limewash living room with low honed basalt hearth, pale Douglas fir ceiling beams, and undyed wool armchair facing coastal dunes",
        materialsUsed: [
          {
            name: "Honed Basalt",
            finish: "Dense matte volcanic stone",
            origin: "Whinstone quarry cut",
            hex: "#2B2C2A",
            role: "Thermal mass hearth and window-sill plinth.",
          },
          {
            name: "Salted Limewash",
            finish: "Chalk-mineral coat",
            origin: "Natural bone & sea-salt pigment",
            hex: "#EFECE4",
            role: "Softens bright horizontal coastal glare.",
          },
        ],
      },
      {
        id: "timber-kitchen",
        title: "02. Timber Kitchen & Larder",
        caption:
          "Brushed Douglas fir cabinetry sits beneath a pale limestone counter with an integrated trough sink lit by a tall, sheltered north window.",
        width: 864,
        height: 1152,
        imageSrc: "/images/coastal-timber-kitchen.jpg",
        imageAlt:
          "Minimalist coastal kitchen with brushed Douglas fir cabinetry, honed limestone counter, matte ceramic vessels, and tall vertical window",
        materialsUsed: [
          {
            name: "Brushed Douglas Fir",
            finish: "Lye-washed & white-oiled",
            origin: "Long-board European fir",
            hex: "#C5B097",
            role: "Cabinetry fronts and exposed ceiling rafters.",
          },
          {
            name: "Honed Limestone",
            finish: "Softly fossilized matte",
            origin: "Portland-type slab",
            hex: "#DDD7CA",
            role: "Worktop, upstand, and carved trough sink.",
          },
        ],
      },
    ],
    materialPalette: [
      {
        name: "Salted Limewash",
        finish: "Matte mineral plaster",
        origin: "Living & sleeping walls",
        hex: "#EFECE4",
        role: "Glare-free coastal envelope",
      },
      {
        name: "Honed Basalt",
        finish: "Matte volcanic stone",
        origin: "Hearth & threshold",
        hex: "#2B2C2A",
        role: "Dark grounding thermal mass",
      },
      {
        name: "Brushed Douglas Fir",
        finish: "Lye & white oil",
        origin: "Beams & kitchen joinery",
        hex: "#C5B097",
        role: "Warm pale timber rhythm",
      },
      {
        name: "Honed Limestone",
        finish: "Unpolished matte slab",
        origin: "Kitchen & wet room",
        hex: "#DDD7CA",
        role: "Chalky coastal work surface",
      },
      {
        name: "Undyed Herdwick Wool",
        finish: "Heavy woven textile",
        origin: "Armchairs & cushions",
        hex: "#A89F91",
        role: "Acoustic softness in windward rooms",
      },
      {
        name: "Weathered Olive",
        finish: "Matte oil paint",
        origin: "Storm porch & boot room",
        hex: "#5D6352",
        role: "Durable utility joinery",
      },
    ],
    floorPlan: {
      slug: "coastal-house",
      title: "Hearth-anchored plan · 142 m²",
      caption:
        "The basalt hearth core shelters the leeward kitchen and sleeping wing from North Sea winds while keeping an unbroken sightline to the dunes.",
      areaLabel: "142 m² · 2 Bed + Boot Room",
    },
    nextProject: {
      slug: "small-cafe",
      title: "Small Café",
      typology: "Hospitality · 38 m²",
      statusNote: "Concept 03 · Next project story",
      imageSrc: "/images/home-small-cafe.jpg",
      imageAlt:
        "Small Café interior with monolithic clay counter and morning sunbeam",
      width: 864,
      height: 1152,
    },
  },

  "small-cafe": {
    slug: "small-cafe",
    indexLabel: "03",
    title: "Small Café",
    subtitle: "One monolithic clay counter for unhurried morning coffee.",
    conceptNote: "Concept project · Studio Vellan",
    openingImage: {
      src: "/images/home-small-cafe.jpg",
      alt: "Minimalist Copenhagen café with monolithic muted-clay plaster espresso counter, olive banquette, and crisp morning sunlight",
      width: 864,
      height: 1152,
    },
    facts: [
      { label: "Location & Area", value: "Copenhagen · 38 m²" },
      { label: "Status", value: "2026 (Concept)" },
      { label: "Scope", value: "Hospitality interior & furniture" },
    ],
    brief: [
      "At only 38 square metres on a narrow corner in Vesterbro, the space needed to fit an espresso bar, pastry preparation, and seating for fourteen guests without feeling crowded.",
      "The owners asked for a quiet, acoustic room where solo morning regulars feel comfortable lingering with a book.",
    ],
    mainDecision: {
      headline: "Replace freestanding tables with one clay counter and a continuous perimeter banquette.",
      body: [
        "By casting a single monolithic clay-plaster bar parallel to the back wall and wrapping the opposite corner in an olive wool banquette, we eliminated narrow service aisles.",
        "Acoustic limewash on the ceiling and wool upholstery absorb clatter from the espresso grinder, keeping conversation calm even at peak morning service.",
      ],
    },
    rooms: [
      {
        id: "clay-counter",
        title: "01. The Clay Espresso Bar",
        caption:
          "Hand-trowelled terracotta clay plaster wraps the entire service island, hiding refrigeration and knock-boxes behind flush olive doors.",
        width: 864,
        height: 1152,
        imageSrc: "/images/home-small-cafe.jpg",
        imageAlt:
          "Monolithic muted-clay terracotta plaster espresso counter with matte stoneware cups in morning light",
        materialsUsed: [
          {
            name: "Terracotta Clay Plaster",
            finish: "Hand-trowelled & waxed",
            origin: "Pigmented mineral clay",
            hex: "#B88B74",
            role: "Monolithic bar body that catches morning sun.",
          },
          {
            name: "Matte Stoneware",
            finish: "Raw unglazed exterior",
            origin: "Local wheel-thrown",
            hex: "#D7CEC0",
            role: "Espresso vessels and pour-over carafes.",
          },
        ],
      },
      {
        id: "olive-banquette",
        title: "02. Acoustic Banquette Corner",
        caption:
          "Deep olive wool bench seating pairs with compact smoked-oak tables spaced for elbows, newspapers, and laptops.",
        width: 1344,
        height: 756,
        imageSrc: "/images/cafe-olive-banquette.jpg",
        imageAlt:
          "Intimate café corner with muted olive-green wool banquette seating, solid smoked-oak bistro tables, and acoustic limewash ceiling",
        materialsUsed: [
          {
            name: "Olive Felted Wool",
            finish: "Heavy contract weave",
            origin: "Scandinavian wool",
            hex: "#5D6352",
            role: "Absorbs clatter and anchors the seating wall.",
          },
          {
            name: "Smoked Oak",
            finish: "Hardwax matte oil",
            origin: "Solid 30 mm plank",
            hex: "#6B5644",
            role: "Bistro tabletops and window bar.",
          },
        ],
      },
      {
        id: "window-bar",
        title: "03. Street Window Bar",
        caption:
          "A narrow 36 cm oak ledge along the street glazing gives two solo guests a sunlit perch without obstructing the entrance.",
        width: 864,
        height: 1152,
        imageSrc: "/images/cafe-window-bar.jpg",
        imageAlt:
          "Street-facing pale oak window counter with two minimal timber stools and morning sunlight through tall timber-framed glass",
        materialsUsed: [
          {
            name: "Limewash Ceiling",
            finish: "Acoustic mineral plaster",
            origin: "Warm chalk white",
            hex: "#F4F1EA",
            role: "Diffuses street light deep into the 38 m² room.",
          },
        ],
      },
    ],
    materialPalette: [
      {
        name: "Terracotta Clay",
        finish: "Waxed mineral plaster",
        origin: "Monolithic bar",
        hex: "#B88B74",
        role: "Warm focal anchor",
      },
      {
        name: "Olive Felted Wool",
        finish: "Upholstery weave",
        origin: "Perimeter banquette",
        hex: "#5D6352",
        role: "Acoustic dampening",
      },
      {
        name: "Smoked Oak",
        finish: "Hardwax oil",
        origin: "Tables & window bar",
        hex: "#6B5644",
        role: "Durable touch surfaces",
      },
      {
        name: "Limewash White",
        finish: "Acoustic mineral",
        origin: "Walls & ceiling",
        hex: "#F4F1EA",
        role: "Daylight bounce",
      },
      {
        name: "Matte Stoneware",
        finish: "High-fired ceramic",
        origin: "Tableware & vessels",
        hex: "#D7CEC0",
        role: "Tactile serviceware",
      },
      {
        name: "Near-Black Steel",
        finish: "Oiled mild steel",
        origin: "Table bases & shelves",
        hex: "#181816",
        role: "Slim structural support",
      },
    ],
    floorPlan: {
      slug: "small-cafe",
      title: "Single-aisle service plan · 38 m²",
      caption:
        "One clear service aisle separates the clay espresso bar from the olive banquette, maximizing seating to 14 covers without pinching circulation.",
      areaLabel: "38 m² · 14 Covers",
    },
    nextProject: {
      slug: "compact-city-apartment",
      title: "Compact City Apartment",
      typology: "Residential · 54 m²",
      statusNote: "Concept 01 · Return to first story",
      imageSrc: "/images/home-city-apartment.jpg",
      imageAlt:
        "Compact City Apartment living room with limewash walls and smoked-oak joinery",
      width: 864,
      height: 1152,
    },
  },
};
