/**
 * One Piece World — Canonical dataset
 * ------------------------------------
 * Hand-curated, high-quality data for the One Piece universe.
 * Bounties, affiliations and Devil Fruits reflect the post-Wano / Egghead era.
 * Sources: One Piece manga canon (up to Egghead arc).
 *
 * NOTE: Bounties use raw integers (Berries). 1,000,000,000 = 1 billion Berries.
 */

export type Affiliation =
  | "Straw Hat Pirates"
  | "Yonko"
  | "Former Yonko"
  | "Warlord"
  | "Marine"
  | "Revolutionary Army"
  | "Worst Generation"
  | "Royal / Ally"
  | "Antagonist";

export type DevilFruitType = "Paramecia" | "Logia" | "Zoan" | "Mythical Zoan" | "Ancient Zoan";

export interface Character {
  id: string;
  name: string;
  epithet: string;
  affiliation: Affiliation;
  bounty: number; // in Berries; 0 means none / unknown
  devilFruit?: string; // devil fruit id, optional
  role: string;
  firstSaga: string;
  description: string;
}

export interface DevilFruit {
  id: string;
  name: string;
  romaji: string;
  english: string;
  type: DevilFruitType;
  user: string; // character id
  description: string;
}

export interface Island {
  id: string;
  name: string;
  saga: string;
  x: number; // 0-100 map position (horizontal progress along Grand Line)
  y: number; // 0-100 map position (vertical band)
  description: string;
  canonical: string; // canonical event
  log: string; // log pose note
}

export interface BountyPoint {
  arc: string;
  bounty: number;
}

export interface BountySeries {
  characterId: string;
  name: string;
  color: string;
  points: BountyPoint[];
}

export interface NetworkNode {
  id: string;
  label: string;
  group: Affiliation;
  bounty: number;
}

export interface NetworkEdge {
  source: string;
  target: string;
  relation: "crew" | "family" | "alliance" | "rival" | "mentor" | "enemy" | "love";
}

/* ------------------------------------------------------------------ */
/* CHARACTERS                                                          */
/* ------------------------------------------------------------------ */

export const characters: Character[] = [
  // --- Straw Hat Pirates ---
  {
    id: "luffy",
    name: "Monkey D. Luffy",
    epithet: "Straw Hat",
    affiliation: "Straw Hat Pirates",
    bounty: 3_000_000_000,
    devilFruit: "gomu-gomu",
    role: "Captain",
    firstSaga: "East Blue",
    description:
      "Captain of the Straw Hat Pirates and one of the Four Emperors. Ate the Gomu Gomu no Mi (truly the Hito Hito no Mi, Model: Nika). Dreams of becoming King of the Pirates.",
  },
  {
    id: "zoro",
    name: "Roronoa Zoro",
    epithet: "Pirate Hunter",
    affiliation: "Straw Hat Pirates",
    bounty: 1_111_000_000,
    role: "Swordsman",
    firstSaga: "East Blue",
    description:
      "Master of the Three-Sword Style. Luffy's first recruit and right hand. Aims to become the world's greatest swordsman, surpassing Dracule Mihawk.",
  },
  {
    id: "nami",
    name: "Nami",
    epithet: "Cat Burglar",
    affiliation: "Straw Hat Pirates",
    bounty: 366_000_000,
    role: "Navigator",
    firstSaga: "East Blue",
    description:
      "Genius navigator who reads the weather like a language. Wields the Clima-Tact and dreams of mapping the entire world.",
  },
  {
    id: "usopp",
    name: "Usopp",
    epithet: "God Usopp",
    affiliation: "Straw Hat Pirates",
    bounty: 500_000_000,
    role: "Sniper",
    firstSaga: "East Blue",
    description:
      "Brave warrior of the sea and the crew's sharpshooter. His tall tales have an uncanny habit of coming true.",
  },
  {
    id: "sanji",
    name: "Vinsmoke Sanji",
    epithet: "Black Leg",
    affiliation: "Straw Hat Pirates",
    bounty: 1_032_000_000,
    role: "Cook",
    firstSaga: "East Blue",
    description:
      "Master chef and Black Leg stylist. Third son of the Vinsmoke family. Sworn never to let anyone starve.",
  },
  {
    id: "chopper",
    name: "Tony Tony Chopper",
    epithet: "Cotton Candy Lover",
    affiliation: "Straw Hat Pirates",
    bounty: 1000,
    devilFruit: "hito-hito",
    role: "Ship Doctor",
    firstSaga: "Drum Island",
    description:
      "A reindeer who ate the Hito Hito no Mi. A brilliant doctor and creator of the Rumble Ball. His low bounty is a running gag.",
  },
  {
    id: "robin",
    name: "Nico Robin",
    epithet: "Devil Child",
    affiliation: "Straw Hat Pirates",
    bounty: 930_000_000,
    devilFruit: "hana-hana",
    role: "Archaeologist",
    firstSaga: "Alabasta",
    description:
      "Last survivor of Ohara and the only person who can read the Poneglyphs. Seeks the True History of the Void Century.",
  },
  {
    id: "franky",
    name: "Cutty Flam (Franky)",
    epithet: "Iron Man",
    affiliation: "Straw Hat Pirates",
    bounty: 394_000_000,
    role: "Shipwright",
    firstSaga: "Water 7",
    description:
      "Cyborg carpenter who built the Thousand Sunny. Powered by Cola and fueled by SUPER enthusiasm.",
  },
  {
    id: "brook",
    name: "Brook",
    epithet: "Soul King",
    affiliation: "Straw Hat Pirates",
    bounty: 383_000_000,
    devilFruit: "yomi-yomi",
    role: "Musician",
    firstSaga: "Thriller Bark",
    description:
      "A skeleton revived by the Yomi Yomi no Mi, formerly of the Rumbar Pirates. Soul-infused swordsman and rockstar.",
  },
  {
    id: "jinbe",
    name: "Jinbe",
    epithet: "First Son of the Sea",
    affiliation: "Straw Hat Pirates",
    bounty: 1_100_000_000,
    role: "Helmsman",
    firstSaga: "Impel Down",
    description:
      "Whale-shark fishman and master of Fishman Karate. Former Warlord and captain of the Sun Pirates, now Luffy's trusted helmsman.",
  },

  // --- Yonko (current) ---
  {
    id: "shanks",
    name: "Shanks",
    epithet: "Red-Haired",
    affiliation: "Yonko",
    bounty: 4_048_900_000,
    role: "Captain, Red Hair Pirates",
    firstSaga: "East Blue",
    description:
      "The Emperor who inspired Luffy to become a pirate. Gave Luffy the straw hat and saved him from the Lord of the Coast at the cost of his arm.",
  },
  {
    id: "blackbeard",
    name: "Marshall D. Teach",
    epithet: "Blackbeard",
    affiliation: "Yonko",
    bounty: 3_996_000_000,
    devilFruit: "yami-yami",
    role: "Captain, Blackbeard Pirates",
    firstSaga: "Jaya",
    description:
      "The only known person to wield two Devil Fruits — the Yami Yami no Mi and the stolen Gura Gura no Mi. Betrayed Whitebeard and delivered Ace to the Marines.",
  },
  {
    id: "buggy",
    name: "Buggy",
    epithet: "The Star Clown",
    affiliation: "Yonko",
    bounty: 3_189_000_000,
    devilFruit: "bara-bara",
    role: "Captain, Buggy's Delivery / Cross Guild",
    firstSaga: "East Blue",
    description:
      "Former apprentice on Roger's ship alongside Shanks. Ate the Bara Bara no Mi. Accidentally rose to Emperor status through the Cross Guild.",
  },

  // --- Former Yonko ---
  {
    id: "kaido",
    name: "Kaido",
    epithet: "King of the Beasts",
    affiliation: "Former Yonko",
    bounty: 4_611_100_000,
    devilFruit: "uo-uo",
    role: "Captain, Beasts Pirates",
    firstSaga: "Wano",
    description:
      "The 'Strongest Creature in the World.' Ate the Uo Uo no Mi, Model: Seiryu. Ruled Wano with an iron fist until defeated by Luffy.",
  },
  {
    id: "bigmom",
    name: "Charlotte Linlin",
    epithet: "Big Mom",
    affiliation: "Former Yonko",
    bounty: 4_388_000_000,
    devilFruit: "soru-soru",
    role: "Captain, Big Mom Pirates",
    firstSaga: "Whole Cake Island",
    description:
      "Matriarch of Totto Land and mother of 85 children. Wielded the Soru Soru no Mi to manipulate souls. Defeated at Onigashima.",
  },
  {
    id: "whitebeard",
    name: "Edward Newgate",
    epithet: "Whitebeard",
    affiliation: "Former Yonko",
    bounty: 5_046_000_000,
    devilFruit: "gura-gura",
    role: "Captain, Whitebeard Pirates",
    firstSaga: "Marineford",
    description:
      "The 'Strongest Man in the World.' Wielder of the Gura Gura no Mi, capable of destroying the world. Died standing at Marineford.",
  },

  // --- Warlords (former) ---
  {
    id: "mihawk",
    name: "Dracule Mihawk",
    epithet: "Hawk-Eyes",
    affiliation: "Warlord",
    bounty: 3_590_000_000,
    role: "Greatest Swordsman",
    firstSaga: "East Blue",
    description:
      "The world's greatest swordsman, wielding the black blade Yoru. Zoro's ultimate rival and former teacher during the timeskip.",
  },
  {
    id: "hancock",
    name: "Boa Hancock",
    epithet: "Pirate Empress",
    affiliation: "Warlord",
    bounty: 1_659_000_000,
    devilFruit: "mero-mero",
    role: "Empress of Amazon Lily",
    firstSaga: "Amazon Lily",
    description:
      "Captain of the Kuja Pirates. Wielder of the Mero Mero no Mi. Fell deeply in love with Luffy after he shielded her sisters' shame.",
  },
  {
    id: "crocodile",
    name: "Crocodile",
    epithet: "Sir",
    affiliation: "Warlord",
    bounty: 1_965_000_000,
    devilFruit: "suna-suna",
    role: "Former Baroque Works boss",
    firstSaga: "Alabasta",
    description:
      "Sand Logia user who sought the ancient weapon Pluton in Alabasta. Now co-leads the Cross Guild with Buggy and Mihawk.",
  },
  {
    id: "doflamingo",
    name: "Donquixote Doflamingo",
    epithet: "Heavenly Yaksha",
    affiliation: "Warlord",
    bounty: 340_000_000,
    devilFruit: "ito-ito",
    role: "Former King of Dressrosa (imprisoned)",
    firstSaga: "Jaya",
    description:
      "String-manipulating former Celestial Dragon who ruled Dressrosa from the shadows. Imprisoned in Impel Down after Luffy's victory.",
  },
  {
    id: "law",
    name: "Trafalgar D. Water Law",
    epithet: "Surgeon of Death",
    affiliation: "Worst Generation",
    bounty: 3_000_000_000,
    devilFruit: "ope-ope",
    role: "Captain, Heart Pirates",
    firstSaga: "Sabaody",
    description:
      "Wielder of the Ope Ope no Mi and former Warlord. Formed the Pirate Alliance with Luffy that toppled Doflamingo and Kaido.",
  },

  // --- Marines ---
  {
    id: "garp",
    name: "Monkey D. Garp",
    epithet: "Garp the Fist",
    affiliation: "Marine",
    bounty: 0,
    role: "Vice Admiral, Marine Hero",
    firstSaga: "East Blue",
    description:
      "Legendary Marine hero who cornered Gol D. Roger. Luffy's grandfather and Ace's adoptive grandfather.",
  },
  {
    id: "akainu",
    name: "Sakazuki",
    epithet: "Akainu (Red Dog)",
    affiliation: "Marine",
    bounty: 0,
    devilFruit: "magu-magu",
    role: "Fleet Admiral",
    firstSaga: "Marineford",
    description:
      "Current Fleet Admiral and absolute-justice zealot. Killed Portgas D. Ace at Marineford, earning Luffy's eternal enmity.",
  },
  {
    id: "kizaru",
    name: "Borsalino",
    epithet: "Kizaru (Yellow Monkey)",
    affiliation: "Marine",
    bounty: 0,
    devilFruit: "pika-pika",
    role: "Admiral",
    firstSaga: "Sabaody",
    description:
      "Light-speed Logia user. Casually devastating, with a laid-back, mocking tone.",
  },
  {
    id: "aokiji",
    name: "Kuzan",
    epithet: "Aokiji (Blue Pheasant)",
    affiliation: "Marine",
    bounty: 0,
    devilFruit: "hie-hie",
    role: "Former Admiral",
    firstSaga: "Long Ring Long Land",
    description:
      "Ice Logia user and former Admiral. Lost the Fleet Admiral duel to Akainu and later affiliated with the Blackbeard Pirates.",
  },
  {
    id: "fujitora",
    name: "Issho",
    epithet: "Fujitora (Wisteria Tiger)",
    affiliation: "Marine",
    bounty: 0,
    devilFruit: "zushi-zushi",
    role: "Admiral",
    firstSaga: "Dressrosa",
    description:
      "Blind swordsman Admiral who controls gravity. Allied with Luffy to end Doflamingo's tyranny in Dressrosa.",
  },

  // --- Revolutionary Army ---
  {
    id: "dragon",
    name: "Monkey D. Dragon",
    epithet: "The Revolutionary",
    affiliation: "Revolutionary Army",
    bounty: 0,
    role: "Supreme Commander",
    firstSaga: "Loguetown",
    description:
      "The 'World's Most Wanted Man' and leader of the Revolutionary Army. Luffy's father and Garp's son.",
  },
  {
    id: "sabo",
    name: "Sabo",
    epithet: "Flame Emperor",
    affiliation: "Revolutionary Army",
    bounty: 602_000_000,
    devilFruit: "mera-mera",
    role: "Chief of Staff",
    firstSaga: "Dressrosa",
    description:
      "Luffy's sworn brother. Inherited Ace's Mera Mera no Mi and now serves as the Revolutionary Army's chief of staff.",
  },

  // --- Allies & key figures ---
  {
    id: "ace",
    name: "Portgas D. Ace",
    epithet: "Fire Fist",
    affiliation: "Royal / Ally",
    bounty: 550_000_000,
    devilFruit: "mera-mera",
    role: "Commander, Whitebeard 2nd Division",
    firstSaga: "Alabasta",
    description:
      "Luffy's sworn older brother and son of Gol D. Roger. Wielder of the Mera Mera no Mi. Died shielding Luffy from Akainu at Marineford.",
  },
  {
    id: "vivi",
    name: "Nefertari Vivi",
    epithet: "Princess",
    affiliation: "Royal / Ally",
    bounty: 0,
    role: "Princess of Alabasta",
    firstSaga: "Whisky Peak",
    description:
      "Beloved princess of Alabasta who infiltrated Baroque Works to save her kingdom. An eternal Straw Hat friend.",
  },
  {
    id: "kid",
    name: "Eustass Kid",
    epithet: "Captain",
    affiliation: "Worst Generation",
    bounty: 3_000_000_000,
    devilFruit: "jiki-jiki",
    role: "Captain, Kid Pirates",
    firstSaga: "Sabaody",
    description:
      "Magnetism-wielding Supernova. Allied with Luffy and Law at Wano to topple Kaido and Big Mom.",
  },
  {
    id: "yamato",
    name: "Yamato",
    epithet: "Oden",
    affiliation: "Royal / Ally",
    bounty: 0,
    devilFruit: "inu-okuchi",
    role: "Kaido's daughter",
    firstSaga: "Wano",
    description:
      "Kaido's daughter who idolizes Kozuki Oden. Ate the Inu Inu no Mi, Model: Okuchi no Makami. Freed Wano alongside Luffy.",
  },
];

/* ------------------------------------------------------------------ */
/* DEVIL FRUITS                                                        */
/* ------------------------------------------------------------------ */

export const devilFruits: DevilFruit[] = [
  {
    id: "gomu-gomu",
    name: "Gomu Gomu no Mi",
    romaji: "Gomu Gomu no Mi",
    english: "Gum-Gum Fruit",
    type: "Mythical Zoan",
    user: "luffy",
    description:
      "Long believed a Paramecia that turns the body to rubber. Revealed to be the Hito Hito no Mi, Model: Nika — the most ridiculous power in the world, awakening the Warrior of Liberation.",
  },
  {
    id: "mera-mera",
    name: "Mera Mera no Mi",
    romaji: "Mera Mera no Mi",
    english: "Flame-Flame Fruit",
    type: "Logia",
    user: "sabo",
    description:
      "Grants the power to become, create, and control fire. Once wielded by Portgas D. Ace, inherited by Sabo.",
  },
  {
    id: "suna-suna",
    name: "Suna Suna no Mi",
    romaji: "Suna Suna no Mi",
    english: "Sand-Sand Fruit",
    type: "Logia",
    user: "crocodile",
    description:
      "Turns the user into living sand. Can drain moisture from anything touched and conjure desert storms.",
  },
  {
    id: "gura-gura",
    name: "Gura Gura no Mi",
    romaji: "Gura Gura no Mi",
    english: "Tremor-Tremor Fruit",
    type: "Paramecia",
    user: "blackbeard",
    description:
      "Considered the strongest Paramecia. Lets the user create devastating vibrations capable of cracking the air and causing tsunamis. Wielded by Whitebeard, stolen by Blackbeard.",
  },
  {
    id: "yami-yami",
    name: "Yami Yami no Mi",
    romaji: "Yami Yami no Mi",
    english: "Dark-Dark Fruit",
    type: "Logia",
    user: "blackbeard",
    description:
      "A unique Logia of darkness that absorbs everything. Nullifies other Devil Fruit powers on contact and can extract fruits from the dead.",
  },
  {
    id: "hie-hie",
    name: "Hie Hie no Mi",
    romaji: "Hie Hie no Mi",
    english: "Ice-Ice Fruit",
    type: "Logia",
    user: "aokiji",
    description:
      "Grants mastery over ice, capable of freezing the ocean itself for a week. Wielded by former Admiral Aokiji.",
  },
  {
    id: "pika-pika",
    name: "Pika Pika no Mi",
    romaji: "Pika Pika no Mi",
    english: "Glint-Glint Fruit",
    type: "Logia",
    user: "kizaru",
    description:
      "Grants the power of light, allowing travel and attacks at light speed. Wielded by Admiral Kizaru.",
  },
  {
    id: "magu-magu",
    name: "Magu Magu no Mi",
    romaji: "Magu Magu no Mi",
    english: "Magma-Magma Fruit",
    type: "Logia",
    user: "akainu",
    description:
      "Turns the user into magma, naturally superior to fire. Fleet Admiral Akainu's overwhelming power.",
  },
  {
    id: "ito-ito",
    name: "Ito Ito no Mi",
    romaji: "Ito Ito no Mi",
    english: "String-String Fruit",
    type: "Paramecia",
    user: "doflamingo",
    description:
      "Produces near-invisible, razor-sharp strings usable for cutting, puppeteering people, and flight via 'Sky Road.'",
  },
  {
    id: "ope-ope",
    name: "Ope Ope no Mi",
    romaji: "Ope Ope no Mi",
    english: "Op-Op Fruit",
    type: "Paramecia",
    user: "law",
    description:
      "Creates a spherical 'ROOM' in which the user can slice, teleport, and surgically rearrange anything. Rumored to grant eternal youth at the cost of the user's life.",
  },
  {
    id: "soru-soru",
    name: "Soru Soru no Mi",
    romaji: "Soru Soru no Mi",
    english: "Soul-Soul Fruit",
    type: "Paramecia",
    user: "bigmom",
    description:
      "Allows the user to manipulate souls — extracting lifespans and implanting them into objects and creatures to create homies.",
  },
  {
    id: "hana-hana",
    name: "Hana Hana no Mi",
    romaji: "Hana Hana no Mi",
    english: "Flower-Flower Fruit",
    type: "Paramecia",
    user: "robin",
    description:
      "Lets the user sprout body parts like blooming flowers on any surface. Robin uses it for graceful, devastating techniques.",
  },
  {
    id: "yomi-yomi",
    name: "Yomi Yomi no Mi",
    romaji: "Yomi Yomi no Mi",
    english: "Revive-Revive Fruit",
    type: "Paramecia",
    user: "brook",
    description:
      "Grants a single resurrection. Brook's soul wandered back to his skeleton, giving him a second life and later soul-manipulation powers.",
  },
  {
    id: "nikyu-nikyu",
    name: "Nikyu Nikyu no Mi",
    romaji: "Nikyu Nikyu no Mi",
    english: "Paw-Paw Fruit",
    type: "Paramecia",
    user: "kuma",
    description:
      "Paws that repel anything — attacks, pain, fatigue, even people across the world. Wielded by Bartholomew Kuma.",
  },
  {
    id: "mero-mero",
    name: "Mero Mero no Mi",
    romaji: "Mero Mero no Mi",
    english: "Love-Love Fruit",
    type: "Paramecia",
    user: "hancock",
    description:
      "Petrifies anyone struck by the user's beauty or beams into stone. Wielded by the Pirate Empress Boa Hancock.",
  },
  {
    id: "bara-bara",
    name: "Bara Bara no Mi",
    romaji: "Bara Bara no Mi",
    english: "Chop-Chop Fruit",
    type: "Paramecia",
    user: "buggy",
    description:
      "Splits the body into floating pieces immune to slashing attacks. The first Devil Fruit shown in the series, wielded by Buggy.",
  },
  {
    id: "jiki-jiki",
    name: "Jiki Jiki no Mi",
    romaji: "Jiki Jiki no Mi",
    english: "Magnet-Magnet Fruit",
    type: "Paramecia",
    user: "kid",
    description:
      "Grants control over magnetism, allowing the user to repel and attract metal — even assign magnetic fields to people.",
  },
  {
    id: "zushi-zushi",
    name: "Zushi Zushi no Mi",
    romaji: "Zushi Zushi no Mi",
    english: "Press-Press Fruit",
    type: "Paramecia",
    user: "fujitora",
    description:
      "Grants the power to summon and control gravity, calling down meteors from the sky. Wielded by Admiral Fujitora.",
  },
  {
    id: "hito-hito",
    name: "Hito Hito no Mi",
    romaji: "Hito Hito no Mi",
    english: "Human-Human Fruit",
    type: "Zoan",
    user: "chopper",
    description:
      "A reindeer that gained human intelligence and form. Enhanced by Chopper's Rumble Ball to unlock seven transformations.",
  },
  {
    id: "uo-uo",
    name: "Uo Uo no Mi, Model: Seiryu",
    romaji: "Uo Uo no Mi, Model: Seiryu",
    english: "Fish-Fish Fruit, Model: Azure Dragon",
    type: "Mythical Zoan",
    user: "kaido",
    description:
      "Transforms the user into a colossal azure dragon, commanding flame clouds, weather, and overwhelming physical might.",
  },
  {
    id: "inu-okuchi",
    name: "Inu Inu no Mi, Model: Okuchi no Makami",
    romaji: "Inu Inu no Mi, Model: Okuchi no Makami",
    english: "Dog-Dog Fruit, Model: Okuchi-no-Makami",
    type: "Mythical Zoan",
    user: "yamato",
    description:
      "Transforms the user into the ancient wolf deity that guards Wano. Grants ice-manipulation and a divine canine form.",
  },
  {
    id: "moku-moku",
    name: "Moku Moku no Mi",
    romaji: "Moku Moku no Mi",
    english: "Plume-Plume Fruit",
    type: "Logia",
    user: "smoker",
    description:
      "Turns the user into smoke. The first Logia encountered, wielded by Captain Smoker of Loguetown.",
  },
  {
    id: "goro-goro",
    name: "Goro Goro no Mi",
    romaji: "Goro Goro no Mi",
    english: "Rumble-Rumble Fruit",
    type: "Logia",
    user: "enel",
    description:
      "Grants the power of lightning, moving at the speed of sound. Called one of the strongest Devil Fruits, wielded by the self-proclaimed god Enel.",
  },
  {
    id: "bari-bari",
    name: "Bari Bari no Mi",
    romaji: "Bari Bari no Mi",
    english: "Barrier-Barrier Fruit",
    type: "Paramecia",
    user: "bartolomeo",
    description:
      "Creates indestructible barriers of any shape. Wielded by the Luffy-obsessed 'Cannibal' Bartolomeo.",
  },
  {
    id: "kage-kage",
    name: "Kage Kage no Mi",
    romaji: "Kage Kage no Mi",
    english: "Shadow-Shadow Fruit",
    type: "Paramecia",
    user: "moria",
    description:
      "Steals and manipulates shadows, implanting them into corpses to create zombie armies. Wielded by Gecko Moria.",
  },
];

/* ------------------------------------------------------------------ */
/* GRAND LINE ISLANDS                                                  */
/* ------------------------------------------------------------------ */

export const islands: Island[] = [
  { id: "loguetown", name: "Loguetown", saga: "East Blue", x: 6, y: 62, description: "The town of beginning and end, where Roger was born and executed.", canonical: "Luffy nearly executed by Buggy; saved by a lightning strike.", log: "Last stop before the Grand Line." },
  { id: "reverse-mountain", name: "Reverse Mountain", saga: "East Blue", x: 12, y: 55, description: "The giant mountain whose currents flow up and into the Grand Line.", canonical: "The Straw Hats officially enter the Grand Line.", log: "Entry point to the Grand Line." },
  { id: "whisky-peak", name: "Whisky Peak", saga: "Whisky Peak", x: 18, y: 70, description: "A town of bounty hunters disguised as hospitable townsfolk.", canonical: "Zoro defeats 100 bounty hunters; Vivi joins the crew.", log: "Cactus Island." },
  { id: "little-garden", name: "Little Garden", saga: "Little Garden", x: 23, y: 58, description: "A prehistoric island where two giants duel eternally.", canonical: "The crew meets Dorry and Brogy.", log: "Log pose takes a full year to set." },
  { id: "drum", name: "Drum Island", saga: "Drum Island", x: 29, y: 72, description: "A snowy medical kingdom ruled by tyranny, now freed.", canonical: "Chopper joins; Wapol is defeated.", log: "Sakura Kingdom." },
  { id: "alabasta", name: "Alabasta", saga: "Alabasta", x: 35, y: 64, description: "A desert kingdom on the verge of civil war.", canonical: "Crocodile is toppled; Robin joins; Poneglyph of Pluton found.", log: "Sandora desert kingdom." },
  { id: "jaya", name: "Jaya", saga: "Jaya", x: 41, y: 68, description: "A lawless jungle island hiding the truth of Sky Island.", canonical: "Bellamy is one-shotted; Cricket reveals the Knock Up Stream.", log: "Mock Town." },
  { id: "skypiea", name: "Skypiea", saga: "Skypiea", x: 44, y: 30, description: "A sky island ruled by a false god.", canonical: "Enel defeated; the Golden Bell rings again.", log: "10,000 meters above the sea." },
  { id: "longring", name: "Long Ring Long Land", saga: "Long Ring Long Land", x: 50, y: 60, description: "An island of elongated animals and a fateful Davy Back Fight.", canonical: "Aokiji's first appearance tests the crew.", log: "Ten-day tides." },
  { id: "water-7", name: "Water 7", saga: "Water 7", x: 56, y: 55, description: "A city of canals and shipwrights sinking into the sea.", canonical: "Franky joins; the crew commissions the Thousand Sunny.", log: "The Galley-La shipyards." },
  { id: "enies-lobby", name: "Enies Lobby", saga: "Enies Lobby", x: 59, y: 48, description: "The World Government's island of justice.", canonical: "Robin is rescued; the Straw Hats declare war on the world.", log: "Gate of Justice." },
  { id: "thriller-bark", name: "Thriller Bark", saga: "Thriller Bark", x: 63, y: 66, description: "A colossal ghost ship and zombie island.", canonical: "Moria defeated; Brook joins; Zoro takes Luffy's pain.", log: "The Florian Triangle." },
  { id: "sabaody", name: "Sabaody Archipelago", saga: "Sabaody", x: 68, y: 54, description: "Mangrove islands where pirates gather before the New World.", canonical: "The crew is scattered by Kuma; Kizaru overwhelms the Supernovas.", log: "Coating for Fishman Island." },
  { id: "amazon-lily", name: "Amazon Lily", saga: "Amazon Lily", x: 71, y: 70, description: "The island of the Kuja, women-only warriors.", canonical: "Luffy befriends Hancock and breaks into Impel Down.", log: "Isle of Women." },
  { id: "impel-down", name: "Impel Down", saga: "Impel Down", x: 73, y: 44, description: "The underwater prison of the World Government.", canonical: "Luffy's desperate rescue of Ace; Jinbe and Crocodile freed.", log: "Six levels of hell." },
  { id: "marineford", name: "Marineford", saga: "Marineford", x: 75, y: 40, description: "Marine headquarters and site of the Paramount War.", canonical: "Ace and Whitebeard fall; the era shifts.", log: "The Great War." },
  { id: "fishman-island", name: "Fishman Island", saga: "Fishman Island", x: 80, y: 58, description: "An underwater kingdom at the seabed, gateway to the New World.", canonical: "Hody Jones defeated; Luffy claims the island; Jinbe pledges to join.", log: "10,000 meters below." },
  { id: "punk-hazard", name: "Punk Hazard", saga: "Punk Hazard", x: 84, y: 50, description: "A half-frozen, half-burning island of forbidden experiments.", canonical: "The Pirate Alliance is formed; Caesar Clown is captured.", log: "Former Vegapunk lab." },
  { id: "dressrosa", name: "Dressrosa", saga: "Dressrosa", x: 86, y: 64, description: "A kingdom of love, passion, and living toys.", canonical: "Doflamingo falls; Law's past revealed; Sabo inherits the Mera Mera.", log: "Flower country." },
  { id: "zou", name: "Zou", saga: "Zou", x: 88, y: 42, description: "A city on the back of a 1,000-year-old elephant.", canonical: "The Road Poneglyph; Jack's assault; Raizo is safe.", log: "The Mokomo Dukedom." },
  { id: "whole-cake", name: "Whole Cake Island", saga: "Whole Cake Island", x: 91, y: 68, description: "Big Mom's territory, a land made of sweets.", canonical: "Sanji's wedding crashed; Jinbe joins; Luffy vs. Katakuri.", log: "Totto Land." },
  { id: "wano", name: "Wano Country", saga: "Wano", x: 94, y: 50, description: "An isolated, industrialized samurai nation.", canonical: "Kaido and Big Mom fall; Luffy becomes an Emperor.", log: "Closed country, now open." },
  { id: "egghead", name: "Egghead", saga: "Egghead", x: 97, y: 58, description: "Vegapunk's futuristic laboratory island.", canonical: "Vegapunk's revelation broadcast; the world learns the truth.", log: "Island of the future." },
  { id: "laugh-tale", name: "Laugh Tale", saga: "Laugh Tale", x: 99, y: 30, description: "The final island, where the One Piece awaits.", canonical: "Roger's crew laughed at what they found. The end of the Grand Line.", log: "Only the Pirate King reaches here." },
];

/* ------------------------------------------------------------------ */
/* BOUNTY PROGRESSION BY ARC                                          */
/* ------------------------------------------------------------------ */

export const arcs = [
  "East Blue",
  "Alabasta",
  "Skypiea",
  "Enies Lobby",
  "Timeskip",
  "Dressrosa",
  "Whole Cake",
  "Wano",
];

export const bountyProgression: BountySeries[] = [
  {
    characterId: "luffy",
    name: "Luffy",
    color: "#ef4444",
    points: [
      { arc: "East Blue", bounty: 30_000_000 },
      { arc: "Alabasta", bounty: 100_000_000 },
      { arc: "Skypiea", bounty: 100_000_000 },
      { arc: "Enies Lobby", bounty: 300_000_000 },
      { arc: "Timeskip", bounty: 400_000_000 },
      { arc: "Dressrosa", bounty: 500_000_000 },
      { arc: "Whole Cake", bounty: 1_500_000_000 },
      { arc: "Wano", bounty: 3_000_000_000 },
    ],
  },
  {
    characterId: "zoro",
    name: "Zoro",
    color: "#10b981",
    points: [
      { arc: "East Blue", bounty: 60_000_000 },
      { arc: "Alabasta", bounty: 120_000_000 },
      { arc: "Skypiea", bounty: 120_000_000 },
      { arc: "Enies Lobby", bounty: 120_000_000 },
      { arc: "Timeskip", bounty: 320_000_000 },
      { arc: "Dressrosa", bounty: 320_000_000 },
      { arc: "Whole Cake", bounty: 320_000_000 },
      { arc: "Wano", bounty: 1_111_000_000 },
    ],
  },
  {
    characterId: "sanji",
    name: "Sanji",
    color: "#f59e0b",
    points: [
      { arc: "East Blue", bounty: 0 },
      { arc: "Alabasta", bounty: 0 },
      { arc: "Skypiea", bounty: 0 },
      { arc: "Enies Lobby", bounty: 77_000_000 },
      { arc: "Timeskip", bounty: 177_000_000 },
      { arc: "Dressrosa", bounty: 177_000_000 },
      { arc: "Whole Cake", bounty: 330_000_000 },
      { arc: "Wano", bounty: 1_032_000_000 },
    ],
  },
  {
    characterId: "robin",
    name: "Robin",
    color: "#8b5cf6",
    points: [
      { arc: "East Blue", bounty: 0 },
      { arc: "Alabasta", bounty: 79_000_000 },
      { arc: "Skypiea", bounty: 79_000_000 },
      { arc: "Enies Lobby", bounty: 80_000_000 },
      { arc: "Timeskip", bounty: 80_000_000 },
      { arc: "Dressrosa", bounty: 130_000_000 },
      { arc: "Whole Cake", bounty: 130_000_000 },
      { arc: "Wano", bounty: 930_000_000 },
    ],
  },
  {
    characterId: "jinbe",
    name: "Jinbe",
    color: "#06b6d4",
    points: [
      { arc: "East Blue", bounty: 250_000_000 },
      { arc: "Alabasta", bounty: 250_000_000 },
      { arc: "Skypiea", bounty: 250_000_000 },
      { arc: "Enies Lobby", bounty: 250_000_000 },
      { arc: "Timeskip", bounty: 438_000_000 },
      { arc: "Dressrosa", bounty: 438_000_000 },
      { arc: "Whole Cake", bounty: 438_000_000 },
      { arc: "Wano", bounty: 1_100_000_000 },
    ],
  },
  {
    characterId: "usopp",
    name: "Usopp",
    color: "#eab308",
    points: [
      { arc: "East Blue", bounty: 0 },
      { arc: "Alabasta", bounty: 0 },
      { arc: "Skypiea", bounty: 0 },
      { arc: "Enies Lobby", bounty: 30_000_000 },
      { arc: "Timeskip", bounty: 30_000_000 },
      { arc: "Dressrosa", bounty: 500_000_000 },
      { arc: "Whole Cake", bounty: 200_000_000 },
      { arc: "Wano", bounty: 500_000_000 },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* CHARACTER RELATIONSHIP NETWORK                                     */
/* ------------------------------------------------------------------ */

export const networkNodes: NetworkNode[] = [
  { id: "luffy", label: "Luffy", group: "Straw Hat Pirates", bounty: 3_000_000_000 },
  { id: "zoro", label: "Zoro", group: "Straw Hat Pirates", bounty: 1_111_000_000 },
  { id: "nami", label: "Nami", group: "Straw Hat Pirates", bounty: 366_000_000 },
  { id: "usopp", label: "Usopp", group: "Straw Hat Pirates", bounty: 500_000_000 },
  { id: "sanji", label: "Sanji", group: "Straw Hat Pirates", bounty: 1_032_000_000 },
  { id: "chopper", label: "Chopper", group: "Straw Hat Pirates", bounty: 1000 },
  { id: "robin", label: "Robin", group: "Straw Hat Pirates", bounty: 930_000_000 },
  { id: "franky", label: "Franky", group: "Straw Hat Pirates", bounty: 394_000_000 },
  { id: "brook", label: "Brook", group: "Straw Hat Pirates", bounty: 383_000_000 },
  { id: "jinbe", label: "Jinbe", group: "Straw Hat Pirates", bounty: 1_100_000_000 },

  { id: "ace", label: "Ace", group: "Royal / Ally", bounty: 550_000_000 },
  { id: "sabo", label: "Sabo", group: "Revolutionary Army", bounty: 602_000_000 },
  { id: "dragon", label: "Dragon", group: "Revolutionary Army", bounty: 0 },
  { id: "garp", label: "Garp", group: "Marine", bounty: 0 },
  { id: "shanks", label: "Shanks", group: "Yonko", bounty: 4_048_900_000 },

  { id: "whitebeard", label: "Whitebeard", group: "Former Yonko", bounty: 5_046_000_000 },
  { id: "blackbeard", label: "Blackbeard", group: "Yonko", bounty: 3_996_000_000 },
  { id: "kaido", label: "Kaido", group: "Former Yonko", bounty: 4_611_100_000 },
  { id: "bigmom", label: "Big Mom", group: "Former Yonko", bounty: 4_388_000_000 },

  { id: "mihawk", label: "Mihawk", group: "Warlord", bounty: 3_590_000_000 },
  { id: "hancock", label: "Hancock", group: "Warlord", bounty: 1_659_000_000 },
  { id: "crocodile", label: "Crocodile", group: "Warlord", bounty: 1_965_000_000 },
  { id: "doflamingo", label: "Doflamingo", group: "Warlord", bounty: 340_000_000 },
  { id: "law", label: "Law", group: "Worst Generation", bounty: 3_000_000_000 },
  { id: "kid", label: "Kid", group: "Worst Generation", bounty: 3_000_000_000 },

  { id: "akainu", label: "Akainu", group: "Marine", bounty: 0 },
  { id: "kizaru", label: "Kizaru", group: "Marine", bounty: 0 },
  { id: "fujitora", label: "Fujitora", group: "Marine", bounty: 0 },
  { id: "vivi", label: "Vivi", group: "Royal / Ally", bounty: 0 },
  { id: "yamato", label: "Yamato", group: "Royal / Ally", bounty: 0 },
  { id: "buggy", label: "Buggy", group: "Yonko", bounty: 3_189_000_000 },
];

export const networkEdges: NetworkEdge[] = [
  // Luffy's crew
  { source: "luffy", target: "zoro", relation: "crew" },
  { source: "luffy", target: "nami", relation: "crew" },
  { source: "luffy", target: "usopp", relation: "crew" },
  { source: "luffy", target: "sanji", relation: "crew" },
  { source: "luffy", target: "chopper", relation: "crew" },
  { source: "luffy", target: "robin", relation: "crew" },
  { source: "luffy", target: "franky", relation: "crew" },
  { source: "luffy", target: "brook", relation: "crew" },
  { source: "luffy", target: "jinbe", relation: "crew" },

  // Brothers & family
  { source: "luffy", target: "ace", relation: "family" },
  { source: "luffy", target: "sabo", relation: "family" },
  { source: "ace", target: "sabo", relation: "family" },
  { source: "luffy", target: "dragon", relation: "family" },
  { source: "luffy", target: "garp", relation: "family" },
  { source: "dragon", target: "garp", relation: "family" },
  { source: "sabo", target: "dragon", relation: "crew" },

  // Mentor & allies
  { source: "luffy", target: "shanks", relation: "mentor" },
  { source: "luffy", target: "vivi", relation: "alliance" },
  { source: "luffy", target: "law", relation: "alliance" },
  { source: "luffy", target: "kid", relation: "alliance" },
  { source: "luffy", target: "hancock", relation: "love" },
  { source: "luffy", target: "yamato", relation: "alliance" },

  // Rivalries
  { source: "zoro", target: "mihawk", relation: "rival" },
  { source: "luffy", target: "buggy", relation: "rival" },

  // Antagonistic / enemy
  { source: "luffy", target: "blackbeard", relation: "enemy" },
  { source: "luffy", target: "kaido", relation: "enemy" },
  { source: "luffy", target: "bigmom", relation: "enemy" },
  { source: "luffy", target: "doflamingo", relation: "enemy" },
  { source: "luffy", target: "crocodile", relation: "enemy" },
  { source: "luffy", target: "akainu", relation: "enemy" },
  { source: "ace", target: "akainu", relation: "enemy" },
  { source: "ace", target: "blackbeard", relation: "enemy" },
  { source: "whitebeard", target: "blackbeard", relation: "enemy" },
  { source: "ace", target: "whitebeard", relation: "family" },
  { source: "whitebeard", target: "akainu", relation: "enemy" },

  // Marines
  { source: "garp", target: "akainu", relation: "crew" },
  { source: "akainu", target: "kizaru", relation: "crew" },
  { source: "akainu", target: "fujitora", relation: "crew" },
  { source: "luffy", target: "fujitora", relation: "alliance" },

  // Warlord cluster
  { source: "crocodile", target: "mihawk", relation: "alliance" },
  { source: "crocodile", target: "buggy", relation: "alliance" },
  { source: "mihawk", target: "buggy", relation: "alliance" },
];

/* ------------------------------------------------------------------ */
/* HELPERS                                                             */
/* ------------------------------------------------------------------ */

export function formatBounty(bounty: number): string {
  if (bounty === 0) return "—";
  if (bounty >= 1_000_000_000) {
    const v = bounty / 1_000_000_000;
    return `${v % 1 === 0 ? v.toFixed(0) : v.toFixed(2)}B`;
  }
  if (bounty >= 1_000_000) return `${(bounty / 1_000_000).toFixed(0)}M`;
  return bounty.toLocaleString();
}

export function getCharacter(id: string): Character | undefined {
  return characters.find((c) => c.id === id);
}

export function getDevilFruit(id: string): DevilFruit | undefined {
  return devilFruits.find((d) => d.id === id);
}

export const affiliationColors: Record<Affiliation, string> = {
  "Straw Hat Pirates": "#ef4444",
  Yonko: "#a855f7",
  "Former Yonko": "#7c3aed",
  Warlord: "#f59e0b",
  Marine: "#0ea5e9",
  "Revolutionary Army": "#10b981",
  "Worst Generation": "#ec4899",
  "Royal / Ally": "#14b8a6",
  Antagonist: "#dc2626",
};
