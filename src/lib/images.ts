/**
 * Image registry. Every image used on the site is listed here once, with its
 * dimensions, accurate alt text and licence/source note. Content files refer to
 * images by key (e.g. `image: bed-bugs-under-fabric`).
 *
 * To replace a photo: drop the new file into /public/images, add or update its
 * entry here, and change the key in the relevant content file.
 *
 * Source: unless marked otherwise, images were migrated from cleantique.co.ke (Oct 2026).
 * Files originally named "pexels-*" are Pexels-licensed stock; the others were
 * uploaded to the old site as Cleantique assets. Replace stock with genuine
 * Cleantique project photography as it becomes available (see docs/IMAGE-BRIEF.md).
 */
export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  source: "cleantique-site" | "pexels" | "client-supplied";
};

const img = (
  file: string,
  width: number,
  height: number,
  alt: string,
  source: SiteImage["source"] = "cleantique-site",
): SiteImage => ({ src: `/images/${file}.webp`, width, height, alt, source });

export const images = {
  "fumigation-technician-protective-suit": img(
    "fumigation-technician-protective-suit", 820, 547,
    "Pest control technician in a full protective suit and hood carrying out a fumigation treatment in a storeroom",
  ),
  "bed-bug-treatment-in-bedroom": img(
    "bed-bug-treatment-in-bedroom", 820, 547,
    "Technician in protective gear treating a bed and bedroom furniture for bed bugs",
  ),
  "cleaner-scrubbing-kitchen-counter": img(
    "cleaner-scrubbing-kitchen-counter", 760, 507,
    "Cleaner in an apron and yellow gloves scrubbing a kitchen counter with a brush",
  ),
  "modern-office-lounge-interior": img(
    "modern-office-lounge-interior", 820, 547,
    "Clean, modern office lounge with sofas, armchairs and wooden shelving", "pexels",
  ),
  "cargo-truck-on-open-highway": img(
    "cargo-truck-on-open-highway", 1280, 1600,
    "Cargo truck travelling on an open highway at dusk",
  ),
  // Supplied by Cleantique (Oct 2026).
  "technician-thermal-fogging-courtyard": img(
    "technician-thermal-fogging-courtyard", 1536, 1024,
    "Pest control technician in blue overalls, goggles and a respirator thermal fogging a building courtyard", "client-supplied",
  ),
  "bed-bug-on-bedding-close-up": img(
    "bed-bug-on-bedding-close-up", 1600, 900,
    "Close-up of an adult bed bug on white bedding", "client-supplied",
  ),
  "cockroach-on-kitchen-floor": img(
    "cockroach-on-kitchen-floor", 1600, 900,
    "Cockroach on a kitchen floor among food crumbs beside a bin", "client-supplied",
  ),
  "mosquito-feeding-on-skin": img(
    "mosquito-feeding-on-skin", 1600, 901,
    "Close-up of a mosquito feeding on skin in a bedroom", "client-supplied",
  ),
  "rat-on-wooden-floor": img(
    "rat-on-wooden-floor", 1600, 900,
    "Rat on a wooden floor", "client-supplied",
  ),
  "mop-and-cleaning-supplies-on-tiled-floor": img(
    "mop-and-cleaning-supplies-on-tiled-floor", 1600, 900,
    "Microfibre mop on a freshly cleaned tiled floor, with a bucket of gloves, cloths and spray bottles behind", "client-supplied",
  ),
  "movers-loading-boxes-into-truck": img(
    "movers-loading-boxes-into-truck", 1536, 1024,
    "Three movers loading packed cardboard boxes into a container truck outside a home", "client-supplied",
  ),
  "truck-on-nairobi-expressway": img(
    "truck-on-nairobi-expressway", 1600, 900,
    "Cargo truck seen in a car wing mirror on a Nairobi highway, with the city skyline behind", "client-supplied",
  ),
  "steam-cleaning-sofa-upholstery": img(
    "steam-cleaning-sofa-upholstery", 760, 507,
    "Cleaner using a steam machine to deep clean a fabric armchair",
  ),
  // Supplied by Cleantique (Dec 2026).
  "woman-with-headphones-at-home": img(
    "woman-with-headphones-at-home", 1254, 940,
    "Woman with blue headphones relaxing beside a grey sofa in a clean living room, one arm raised", "client-supplied",
  ),
  "basket-of-cleaning-supplies": img(
    "basket-of-cleaning-supplies", 1254, 836,
    "Cleaner in yellow gloves carrying a basket with a brush, cloth and cleaning products", "client-supplied",
  ),
  "carpet-extraction-cleaning": img(
    "carpet-extraction-cleaning", 1126, 844,
    "Gloved hand using an extraction tool to lift dirt out of a beige carpet", "client-supplied",
  ),
  "sofa-extraction-cleaning": img(
    "sofa-extraction-cleaning", 1254, 836,
    "Gloved hand cleaning a stained fabric sofa with an extraction tool, leaving a clean strip", "client-supplied",
  ),
  "mattress-dust-mites-illustration": img(
    "mattress-dust-mites-illustration", 1122, 842,
    "White mattress in a bedroom with a magnified view of dust mites", "client-supplied",
  ),
  "vacuum-on-brown-carpet": img(
    "vacuum-on-brown-carpet", 1254, 940,
    "Vacuum head leaving a clean strip across a brown carpet", "client-supplied",
  ),
  "cleaner-wiping-ceiling-fan": img(
    "cleaner-wiping-ceiling-fan", 1086, 814,
    "Cleaner in a navy uniform and blue gloves wiping a ceiling fan in a living room", "client-supplied",
  ),
  "cleaning-bathroom-tap": img(
    "cleaning-bathroom-tap", 1254, 836,
    "Yellow-gloved hands polishing a bathroom tap with a cloth and spray bottle", "client-supplied",
  ),
  "bedding-packed-in-wheeled-boxes": img(
    "bedding-packed-in-wheeled-boxes", 1108, 831,
    "Folded bedding packed in clear wheeled storage boxes at the foot of a bed", "client-supplied",
  ),
  "bed-bugs-under-fabric": img(
    "bed-bugs-under-fabric", 1122, 842,
    "Three bed bugs hiding under the edge of a piece of fabric", "client-supplied",
  ),
  "mosquito-close-up": img(
    "mosquito-close-up", 1121, 841,
    "Close-up of a striped mosquito with a blood-filled abdomen", "client-supplied",
  ),
  "rat-at-kitchen-sink": img(
    "rat-at-kitchen-sink", 1122, 842,
    "Rat climbing over unwashed dishes at a kitchen sink, with a cockroach and mosquitoes nearby", "client-supplied",
  ),
  "cockroaches-beside-cooker": img(
    "cockroaches-beside-cooker", 1162, 775,
    "Cockroaches and flies on a kitchen counter beside a gas cooker", "client-supplied",
  ),
  "office-cleaning-trolley": img(
    "office-cleaning-trolley", 1672, 941,
    "Cleaning trolley stocked with supplies in a tidy office with a desk and plants", "client-supplied",
  ),
  "wiping-cooker-hood": img(
    "wiping-cooker-hood", 1536, 1024,
    "Yellow-gloved hand wiping a stainless steel cooker hood with a blue cloth", "client-supplied",
  ),
  "wiping-black-worktop": img(
    "wiping-black-worktop", 1536, 1024,
    "Cleaner in yellow gloves wiping a shiny black worktop with a green cloth", "client-supplied",
  ),
  "organised-bedroom-shelves": img(
    "organised-bedroom-shelves", 1106, 830,
    "Wooden bedroom shelves neatly stacked with bedding and storage baskets", "client-supplied",
  ),
  "bedding-packed-in-storage-boxes": img(
    "bedding-packed-in-storage-boxes", 1536, 1024,
    "Stacked clear storage boxes packed with folded bedding", "client-supplied",
  ),
  "pests-watching-tv-on-sofa": img(
    "pests-watching-tv-on-sofa", 1122, 748,
    "Humorous illustration of a rat, a cockroach and a mosquito eating popcorn on a sofa", "client-supplied",
  ),
  "pests-asleep-in-bed": img(
    "pests-asleep-in-bed", 1122, 748,
    "Humorous illustration of a rat, a cockroach and an ant asleep in a bed", "client-supplied",
  ),
  "cleaner-with-bucket-and-supplies": img(
    "cleaner-with-bucket-and-supplies", 1024, 768,
    "Cleaner in an apron and yellow gloves holding a tub of cleaning products, with a mop beside them", "client-supplied",
  ),
  "mosquito-holding-criminal-sign": img(
    "mosquito-holding-criminal-sign", 1122, 748,
    "Humorous illustration of a mosquito holding a sign that reads Criminal", "client-supplied",
  ),
  "woman-on-sofa-using-phone": img(
    "woman-on-sofa-using-phone", 1024, 768,
    "Smiling woman lying on a grey sofa using her phone", "client-supplied",
  ),
  "woman-offering-handshake": img(
    "woman-offering-handshake", 1254, 940,
    "Smiling woman in a blue blazer reaching out to shake hands", "client-supplied",
  ),
  "scrubbing-glass-hob": img(
    "scrubbing-glass-hob", 1254, 836,
    "Cleaner in an apron and yellow gloves scrubbing a glass hob with a sponge", "client-supplied",
  ),
  "living-room-with-cleaning-equipment": img(
    "living-room-with-cleaning-equipment", 952, 714,
    "Bright living room with a bucket of cleaning supplies and a vacuum cleaner on a blue rug", "client-supplied",
  ),
  "mattress-extraction-cleaning": img(
    "mattress-extraction-cleaning", 1254, 836,
    "Hand using an extraction tool to clean a white mattress", "client-supplied",
  ),
  "wiping-leather-sofa": img(
    "wiping-leather-sofa", 1085, 814,
    "Yellow-gloved hand wiping a black leather sofa with a blue cloth", "client-supplied",
  ),
  "wiping-kitchen-worktop": img(
    "wiping-kitchen-worktop", 1254, 836,
    "Yellow-gloved hand wiping a stone kitchen worktop beside the sink", "client-supplied",
  ),
  "cleaning-gas-hob": img(
    "cleaning-gas-hob", 1536, 1024,
    "Yellow-gloved hand cleaning soap suds off a black gas hob", "client-supplied",
  ),
  "shelving-with-folded-bedding": img(
    "shelving-with-folded-bedding", 1107, 830,
    "Metal shelving neatly filled with colourful folded bedding and clothes", "client-supplied",
  ),
  "pest-technician-in-office": img(
    "pest-technician-in-office", 1536, 1024,
    "Pest control technician in a white protective suit with a green backpack sprayer in an office", "client-supplied",
  ),
  "inspecting-bed-for-bed-bugs": img(
    "inspecting-bed-for-bed-bugs", 1254, 836,
    "Magnifying glass showing bed bugs on a bed in a tidy bedroom", "client-supplied",
  ),
  "cockroaches-on-food": img(
    "cockroaches-on-food", 1122, 842,
    "Two large cockroaches crawling over a bowl of chicken and rice", "client-supplied",
  ),
  "cockroach-on-sofa-illustration": img(
    "cockroach-on-sofa-illustration", 1254, 836,
    "Humorous illustration of a giant cockroach lying on a white sofa with a drink", "client-supplied",
  ),
  "hanging-wardrobe-organisers": img(
    "hanging-wardrobe-organisers", 1254, 940,
    "Mesh hanging organisers filled with rolled clothes in a wooden wardrobe", "client-supplied",
  ),
  "bags-and-caps-on-wardrobe-hooks": img(
    "bags-and-caps-on-wardrobe-hooks", 1536, 1024,
    "Handbags and caps hung on hooks inside a tidy wardrobe", "client-supplied",
  ),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export function getImage(key: string | undefined): SiteImage {
  if (key && key in images) return images[key as ImageKey];
  return images["basket-of-cleaning-supplies"];
}
