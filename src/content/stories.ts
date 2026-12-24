import type { SampledPhoto, Story } from "./types";

/** The photo beside the headline on the home page, and the first room of the apartment's story. */
export const LIVING_ROOM: SampledPhoto = {
  src: "/images/home-city-apartment.jpg", width: 864, height: 1152,
  alt: "Living room with a wall of dark oak cupboards, two tall windows, a linen sofa and a low stone table in morning light",
  samples: [
    { material: "smoked-oak", place: "The cupboard wall", areas: [[[0, 26.5], [30, 30], [46.5, 33], [46.5, 58.5], [30, 59.5], [20, 60.5], [13, 64], [12, 70], [0, 71]]] },
    { material: "limewash", place: "The walls and ceiling", areas: [[[0, 0], [100, 0], [100, 17], [90, 20], [91, 60], [87, 66], [72, 62], [70, 58], [69.5, 23], [50, 26], [49.5, 57], [47, 58], [47, 32.5], [30, 29.5], [0, 26]]] },
    { material: "linen", place: "The sofa", areas: [[[12, 65], [20, 61], [40, 60], [55, 58.5], [60, 61], [71.5, 62], [72, 70], [66, 74], [52, 78], [31, 84], [12, 79]]] },
    { material: "travertine", place: "The low table", areas: [[[52, 78.5], [73, 73.5], [96, 76], [87, 81], [87, 84], [75, 89.5], [62, 87], [62, 81]]] },
  ],
};

export const READING_ROOM: SampledPhoto = {
  src: "/images/home-reading-room.jpg", width: 1024, height: 1024,
  alt: "Reading room with olive shelves to the ceiling, a dark oak table and glass doors open to a brick courtyard",
  samples: [
    { material: "olive-lacquer", place: "The shelves", areas: [[[0, 9.5], [46.5, 19.5], [46, 60], [30, 62], [0, 65], [0, 80], [9, 79], [9, 69], [0, 64]], [[19, 70], [42, 65], [42, 71], [36, 75], [19, 78]]] },
    { material: "smoked-oak", place: "The table and chairs", areas: [[[1.5, 64], [20, 61], [29, 59.5], [30, 61.5], [60, 61.5], [60, 63.5], [54.5, 65], [54.5, 85], [52, 89], [43, 93], [32, 89], [26, 85], [20, 82], [19, 94], [9, 88], [9, 68]]] },
    { material: "flagstone", place: "The floor", areas: [[[0, 81], [9, 79], [9, 88], [19, 94], [20, 80], [32, 77], [32, 89], [52, 89], [54.5, 85], [55, 73], [100, 85], [100, 100], [0, 100]]] },
    { material: "iron", place: "The door frames", areas: [[[55, 23], [90, 14], [100, 11.5], [100, 84], [90, 81.5], [55, 73]]] },
  ],
};

export const STORIES: readonly Story[] = [
  {
    slug: "compact-city-apartment",
    name: "Compact City Apartment",
    kind: "Apartment",
    place: "Lyon",
    area: "54 m²",
    summary: "One wall of oak cupboards replaces a dark corridor, and daylight reaches the front door.",
    intro: "A 1920s flat with a dark middle, opened up by a single wall of cupboards.",
    ground: "olive",
    opening: {
      src: "/images/story-city-opening.jpg", width: 1344, height: 756,
      alt: "View along a wall of dark oak cupboards, through two plaster arches, to a kitchen behind a black glazed screen",
      samples: [
        { material: "smoked-oak", place: "The cupboard wall", areas: [[[0, 0], [20.5, 0], [20.5, 100], [0, 100]], [[25.5, 10], [30, 0], [34, 2], [38.5, 14], [38.5, 75], [27, 100], [25.5, 100]]] },
        { material: "limewash", place: "The arches and walls", areas: [[[20.5, 0], [30, 0], [25.5, 10], [25.5, 100], [20.5, 100]], [[70, 0], [100, 0], [100, 100], [76, 100], [75.5, 74], [60.5, 76], [60, 30], [56, 20], [50, 17], [44, 20], [39, 32], [38.5, 14], [75.5, 14]]] },
        { material: "iron", place: "The glazed screen", areas: [[[39, 36], [42, 26], [49.5, 20], [57, 26], [59.8, 36], [59.8, 58.5], [54, 58.5], [54, 37]]] },
      ],
    },
    facts: [["Where", "Croix-Rousse, Lyon"], ["Size", "54 m², one bedroom"], ["Work", "Layout, joinery and finishes"]],
    brief: [
      "The flat is on the fourth floor of a stone building from the 1920s. Two tall windows look onto a quiet courtyard. Behind them was a corridor with four doors and no daylight.",
      "Two people wanted to cook, read and work here, and have four friends to dinner, without the rooms feeling like boxes.",
    ],
    decision: {
      title: "One oak wall instead of four narrow doors.",
      text: [
        "The partitions held nothing up, so they went. Coats, food, laundry and clothes moved into one run of cupboards, 7.4 metres long, against the wall shared with the neighbours.",
        "The rooms now open off that wall through deep plaster arches. From the front door you can see the courtyard windows.",
      ],
    },
    rooms: [
      { id: "living-room", name: "Living room", photo: LIVING_ROOM, text: "The oak wall ends beside the windows, where its doors turn into open shelves. The sofa stands away from the glass, so the morning light crosses the whole floor." },
      {
        id: "window-seat", name: "Window seat", text: "The window sill runs on into a bench, deep enough to sit on sideways with a book. The lid lifts, and blankets go inside.",
        photo: {
          src: "/images/room-living-alcove.jpg", width: 864, height: 1152,
          alt: "Oak bench with a pale cushion and four books, under a tall casement window set deep in a plaster wall",
          samples: [
            { material: "limewash", place: "The window recess", areas: [[[36, 7], [45.5, 6], [57, 0], [100, 0], [100, 96], [79, 91], [79, 76], [62, 71], [49, 69], [36, 69]]] },
            { material: "smoked-oak", place: "The sill and bench", areas: [[[0, 74], [35, 69], [48, 68.5], [48, 70.5], [0, 78]], [[0, 99], [62, 82], [64, 79], [79, 76.5], [79, 97], [68, 100], [0, 100]]] },
            { material: "linen", place: "The cushion", areas: [[[0, 81], [43, 74], [63, 77.5], [62, 82], [0, 99]]] },
          ],
        },
      },
      {
        id: "kitchen", name: "Kitchen", text: "The kitchen sits in the middle of the plan, where there is no window. A strip of glass near the ceiling lets in light from the living room.",
        photo: {
          src: "/images/room-galley-kitchen.jpg", width: 1344, height: 756,
          alt: "Small kitchen with plain olive cupboards, a travertine worktop and wall, and a brass tap",
          samples: [
            { material: "olive-lacquer", place: "The cupboards", areas: [[[11, 75.5], [66.5, 59.5], [66.5, 81], [43, 100], [11, 100]]] },
            { material: "travertine", place: "The worktop and the wall behind it", areas: [[[11, 34], [57, 37], [57.5, 56], [66.5, 57], [66.5, 59.5], [11, 75.5]]] },
            { material: "iron", place: "The high window", areas: [[[16.5, 0], [52.8, 0], [52.8, 21.5], [16.5, 7]]] },
          ],
        },
      },
      {
        id: "bedroom", name: "Bedroom", text: "The bed has its own recess, lined in plaster. Oak panels slide across the opening at night. By day they stay open, and the room lends its light to the hall.",
        photo: {
          src: "/images/room-sleeping-niche.jpg", width: 864, height: 1152,
          alt: "Bed with clay-red and undyed linen in a plaster recess, framed by dark oak panels, with one small wall lamp",
          samples: [
            { material: "smoked-oak", place: "The sliding panels", areas: [[[0, 11], [100, 11], [100, 92], [81, 90], [81, 15.5], [18.5, 15.5], [18.5, 90], [0, 92]]] },
            { material: "clay-linen", place: "The bed cover", areas: [[[18.5, 66], [24, 61], [31, 62], [25, 67], [28, 72], [19, 73]], [[37, 65], [52, 64.5], [51, 76], [50, 85.5], [34, 85], [33, 76]]] },
            { material: "linen", place: "The throw", areas: [[[52, 66], [66, 64.5], [76, 68], [81.5, 76], [81.5, 88], [51, 87]]] },
          ],
        },
      },
      {
        id: "bathroom", name: "Bathroom", text: "Clay plaster covers the walls, floor and shower, so there are no joints to clean. The window is too high to look through, and it lights the whole room.",
        photo: {
          src: "/images/room-bath-threshold.jpg", width: 864, height: 1152,
          alt: "Bathroom covered in clay-red plaster, with a travertine basin, brass taps and a long high window",
          samples: [
            { material: "clay-plaster", place: "Walls, floor and shower", areas: [[[0, 15], [62, 27], [64, 21], [100, 17], [100, 100], [0, 100], [0, 72], [7, 72], [18, 88], [66, 76.5], [66, 62], [40, 60], [7, 64.5], [0, 64.5]]] },
            { material: "travertine", place: "The basin", areas: [[[7.5, 65], [35, 61], [65, 62.5], [65, 76], [18, 87.5], [8, 78]]] },
          ],
        },
      },
    ],
    materials: [
      ["limewash", "Throws the light back without shining. Every wall and ceiling."],
      ["smoked-oak", "Dark enough to make one wall read as one piece of furniture."],
      ["olive-lacquer", "Wipes clean. The only paint colour in the flat."],
      ["travertine", "Its holes are left open, so it looks like stone and not like tile."],
      ["clay-plaster", "Takes water and steam, and feels warm to a bare foot."],
      ["clay-linen", "The bathroom's colour, carried through to the bed."],
    ],
    plan: {
      id: "apartment",
      label: "Floor plan of the apartment. A 7.4 metre wall of cupboards runs along the top. Bathroom, bedroom, kitchen and living room open off the passage beside it. The courtyard windows are on the right.",
      caption: "The oak wall runs along the top. Everything else opens off it, and the passage ends in the courtyard windows.",
      rooms: [["Living room", "living-room"], ["Window seat", "window-seat"], ["Kitchen", "kitchen"], ["Bedroom", "bedroom"], ["Bathroom", "bathroom"], ["Oak wall", null]],
    },
    next: "coastal-house",
  },
  {
    slug: "coastal-house",
    name: "Coastal House",
    kind: "House",
    place: "Northumberland",
    area: "142 m²",
    summary: "A long basalt hearth shelters the bedrooms and leaves the sea in full view.",
    intro: "A single-storey house on the dunes, made warm by one long piece of dark stone.",
    ground: "basalt",
    opening: {
      src: "/images/home-coastal-house.jpg", width: 1248, height: 832,
      alt: "Sea room with fir beams, a black stone hearth, a pale wool armchair and glass from floor to ceiling facing the shore",
      samples: [
        { material: "basalt", place: "The hearth and bench", areas: [[[0, 87], [18, 71], [30.5, 71], [30.5, 78], [14, 100], [0, 100]]] },
        { material: "douglas-fir", place: "The beams and window frames", areas: [[[8, 0], [100, 0], [100, 10], [90, 16], [79, 22], [79, 77], [23, 77], [23, 74], [77.5, 74], [77.5, 24], [22, 24], [21, 20], [17, 12]], [[34.5, 24], [36.5, 24], [36.5, 75], [34.5, 75]], [[49, 24], [51, 24], [51, 75], [49, 75]], [[63.5, 24], [65.5, 24], [65.5, 75], [63.5, 75]], [[89.5, 14], [93.5, 12], [93.5, 86], [89.5, 84]]] },
        { material: "limewash", place: "The chimney wall", areas: [[[0, 0], [8, 0], [17, 12], [21, 21], [22, 70], [18, 71], [14, 74], [14, 61], [5, 64], [5, 82], [0, 86]]] },
        { material: "wool", place: "The armchair", areas: [[[64.5, 62], [70, 61], [76.5, 63], [75, 70], [75, 83], [70, 87.5], [61, 85], [60, 69], [64, 68]]] },
      ],
    },
    facts: [["Where", "On the dunes, Northumberland"], ["Size", "142 m², two bedrooms"], ["Work", "Layout, joinery and finishes"]],
    brief: [
      "The house had plenty of glass and no comfort. Wind found every gap, sound bounced off the hard walls, and the light off the sea was too bright to read in.",
      "The owners wanted to stay through the winter, and to walk straight out to the beach in summer.",
    ],
    decision: {
      title: "Put one heavy thing in the middle and let the rest stay light.",
      text: [
        "A hearth of dark basalt, four metres long, stands between the sea room and the bedrooms. It stores heat from the stove and gives it back at night.",
        "Around it everything is pale: fir beams, brushed limewash, undyed wool. Rough surfaces break up the glare, so the view needs no blinds.",
      ],
    },
    rooms: [
      {
        id: "hearth", name: "Hearth", text: "The stone runs past the stove and becomes a bench for wet boots, a basket of logs or two people. The armchair faces the fire and the dunes.",
        photo: {
          src: "/images/coastal-hearth-room.jpg", width: 1344, height: 756,
          alt: "Long black stone hearth with stacked logs and a small stove, a wool armchair and wide windows onto grassy dunes",
          samples: [
            { material: "basalt", place: "The hearth and bench", areas: [[[11, 60], [37.5, 57], [38, 69], [41, 69], [41, 78], [33, 84], [4.5, 99], [4.5, 81], [11, 79]]] },
            { material: "limewash", place: "The chimney wall", areas: [[[0, 0], [15, 0], [39, 11], [39, 56.5], [11, 59.5], [11, 79], [4.5, 81], [4.5, 100], [0, 100]]] },
            { material: "wool", place: "The armchair", areas: [[[41, 60], [52, 58.5], [54.5, 65], [58, 70], [58, 85], [49, 88], [43, 85], [42, 74]]] },
          ],
        },
      },
      {
        id: "kitchen", name: "Kitchen", text: "Plain fir doors have a notch cut out instead of handles. The sink is cut into the limestone, in front of the window, because that is where people stand longest.",
        photo: {
          src: "/images/coastal-timber-kitchen.jpg", width: 864, height: 1152,
          alt: "Kitchen with pale fir cupboards and a limestone worktop with a sunken sink, beside a tall window facing the sea",
          samples: [
            { material: "douglas-fir", place: "The cupboards", areas: [[[5, 67.5], [100, 83.5], [100, 100], [58, 100], [20, 99], [5, 91]]] },
            { material: "limestone", place: "The worktop and sink", areas: [[[4, 64], [20, 61], [40, 63], [62, 63.5], [89, 65.5], [100, 67], [100, 82.5], [4, 67]]] },
            { material: "limewash", place: "The walls", areas: [[[0, 12], [28, 17], [62, 8], [62, 63], [40, 63], [36, 58], [22, 57], [16, 62], [0, 64]]] },
          ],
        },
      },
    ],
    materials: [
      ["basalt", "Heavy and slow to cool. It keeps the stove's heat for hours."],
      ["douglas-fir", "Beams, frames and cupboards, all from the same timber."],
      ["limewash", "Brushed thick here, so it breaks up the glare off the sea."],
      ["limestone", "Pale and hard. Marks from pans and salt will show, and should."],
      ["wool", "Soaks up the echo that glass and stone make."],
    ],
    plan: {
      id: "house",
      label: "Floor plan of the house. A hearth 4 metres long stands in the middle. The sea room and kitchen are to its right, with glass on the sea side. Two bedrooms and a bathroom are to its left.",
      caption: "The hearth stands between the two halves of the house. On one side people cook and talk. On the other they sleep.",
      rooms: [["Hearth", "hearth"], ["Sea room", null], ["Kitchen", "kitchen"], ["Bedrooms", null], ["Boot room", null]],
    },
    next: "small-cafe",
  },
  {
    slug: "small-cafe",
    name: "Small Café",
    kind: "Café",
    place: "Copenhagen",
    area: "38 m²",
    summary: "One rounded clay counter, one long bench, and room for twelve people to stay a while.",
    intro: "A corner café with room for one big gesture, so the counter is it.",
    ground: "clay",
    opening: {
      src: "/images/home-small-cafe.jpg", width: 864, height: 1152,
      alt: "Café with a large rounded counter in clay-red plaster, an olive bench under the window and sunlight on the wall",
      samples: [
        { material: "clay-plaster", place: "The counter", areas: [[[35, 60], [62, 58.5], [82, 57], [88.5, 61], [88.5, 88], [76, 95], [66, 93], [36, 87]]] },
        { material: "olive-wool", place: "The bench", areas: [[[0, 58], [18, 56], [33, 55.5], [33, 64], [0, 69]]] },
        { material: "limewash", place: "The walls", areas: [[[25, 16], [32, 12], [76, 4], [100, 2], [100, 28], [88, 29], [88, 56], [62, 57], [33, 58], [33, 55], [25, 55]]] },
      ],
    },
    facts: [["Where", "Vesterbro, Copenhagen"], ["Size", "38 m², twelve seats"], ["Work", "Layout, counter and seating"]],
    brief: [
      "The room is a narrow corner, 38 square metres in all. It had to hold an espresso bar, a place to plate cakes, and twelve people.",
      "The owners wanted regulars to come alone, sit with a book, and not feel in the way.",
    ],
    decision: {
      title: "Build the counter big and leave everything else thin.",
      text: [
        "A single rounded block of clay plaster holds the machine, the fridges and the sink. Its corners are round because people squeeze past it all day.",
        "Seating moves to the edges: one long bench and a shelf at the window. The middle of the floor stays empty, so nobody has to ask anyone to move.",
      ],
    },
    rooms: [
      {
        id: "bench", name: "Bench", text: "One bench runs the length of the wall, so a table for two becomes a table for six by sliding along. The wool takes the edge off the noise of the grinder.",
        photo: {
          src: "/images/cafe-olive-banquette.jpg", width: 1344, height: 756,
          alt: "Long olive wool bench along a plaster wall, with small dark oak tables and bentwood chairs",
          samples: [
            { material: "olive-wool", place: "The bench", areas: [[[0, 59], [60.5, 54.5], [60.5, 69], [42, 73], [0, 83]]] },
            { material: "smoked-oak", place: "The tables and chairs", areas: [[[0, 66], [14, 66], [14, 99], [0, 99]], [[21.5, 64], [41, 63], [41, 98], [29, 98], [25, 90], [21.5, 71]], [[42, 62], [60, 61.5], [60.5, 90], [50, 92], [42.5, 85]], [[58, 59.5], [74, 59.5], [74, 85], [62, 84], [62, 66]]] },
          ],
        },
      },
      {
        id: "window-shelf", name: "Window shelf", text: "Two stools face the street. The shelf is 36 centimetres deep, enough for a cup and an open book, and it stops short of the door.",
        photo: {
          src: "/images/cafe-window-bar.jpg", width: 864, height: 1152,
          alt: "Pale oak shelf and two stools at a tall window onto a cobbled street, with a stoneware jug and cup",
          samples: [
            { material: "pale-oak", place: "The shelf and stools", areas: [[[4, 53], [60, 44], [77, 46], [77, 49], [4, 66]], [[28.5, 66], [41, 62], [56.5, 64.5], [58, 91], [46, 98.5], [27, 93.5]], [[50, 60], [58, 57], [72, 59], [74, 81], [65, 86], [57, 80], [56.5, 66]]] },
            { material: "limewash", place: "The wall by the window", areas: [[[61, 0], [84, 0], [84, 70], [77, 75], [77, 46], [61, 44.5]]] },
            { material: "concrete", place: "The floor", areas: [[[58, 72], [83, 71], [100, 74], [100, 100], [5, 100], [5, 97], [28, 91], [46, 98.5], [58, 91], [57, 81], [65, 86], [74, 81], [73, 74]]] },
          ],
        },
      },
    ],
    materials: [
      ["clay-plaster", "Can be shaped in the round, and patched when a chair hits it."],
      ["olive-wool", "Quiet to sit on and hard to stain."],
      ["pale-oak", "Light against the street, so the shelf seems to float."],
      ["smoked-oak", "Tables and chairs. Cup rings disappear in the grain."],
      ["limewash", "Catches the sun, which moves across the wall until noon."],
      ["concrete", "The old floor, ground flat. It takes rain and prams."],
    ],
    plan: {
      id: "cafe",
      label: "Floor plan of the café. The counter stands towards the back. A bench with four tables runs along the left wall. The window shelf and the door are at the bottom, on the street.",
      caption: "Seats line the edges and the counter stands alone. The way from the door to the till stays clear.",
      rooms: [["Counter", null], ["Bench", "bench"], ["Window shelf", "window-shelf"], ["Store and washroom", null]],
    },
    next: "compact-city-apartment",
  },
];

export const story = (slug: string) => STORIES.find((s) => s.slug === slug);

/** Everything on the project index. The reading room is one photo without a story. */
export type Project = { slug: string; name: string; kind: string; place: string; area: string; summary: string; photo: SampledPhoto; href: string };
export const PROJECTS: readonly Project[] = [
  ...STORIES.map((s) => ({ slug: s.slug, name: s.name, kind: s.kind, place: s.place, area: s.area, summary: s.summary, photo: s.opening, href: `/projects/${s.slug}` })),
  { slug: "courtyard-reading-room", name: "Courtyard Reading Room", kind: "Private library", place: "Ghent", area: "32 m²", summary: "Olive shelves to the ceiling, and doors that fold back onto a brick garden.", photo: READING_ROOM, href: "/studio" },
];
