const MCU_META = {
  "title": "MCU Release Timeline",
  "subtitle": "Every film, series, and legacy universe in one watch order",
  "updated": "November 2026",
  "source": "Marvel Studios' official Phase One–Six slate, Marvel.com release data, and the canonical watch order.",
  "sourceUrl": "https://www.marvel.com/movies"
};

const MCU_PHASES = [
  {
    "name": "Phase One",
    "saga": "The Infinity Saga",
    "subtitle": "The Avengers assemble",
    "years": "2008–2012",
    "accent": "#ff5b3d",
    "deep": "#8f1018"
  },
  {
    "name": "Phase Two",
    "saga": "The Infinity Saga",
    "subtitle": "The Infinity Stones emerge",
    "years": "2013–2015",
    "accent": "#d5dde5",
    "deep": "#53636f"
  },
  {
    "name": "Phase Three",
    "saga": "The Infinity Saga",
    "subtitle": "The road to Infinity War",
    "years": "2016–2019",
    "accent": "#ef5a91",
    "deep": "#5a1030"
  },
  {
    "name": "Phase Four",
    "saga": "The Multiverse Saga",
    "subtitle": "The multiverse opens",
    "years": "2021–2022",
    "accent": "#5bd6b4",
    "deep": "#0b443d"
  },
  {
    "name": "Phase Five",
    "saga": "The Multiverse Saga",
    "subtitle": "The Kang era fractures",
    "years": "2023–2025",
    "accent": "#b88bf0",
    "deep": "#3c1d5a"
  },
  {
    "name": "Phase Six",
    "saga": "The Multiverse Saga",
    "subtitle": "The road to Doom",
    "years": "2025–2027",
    "accent": "#a8d06a",
    "deep": "#3c4f20"
  }
];

const MCU_UNIVERSES = {
  "mcu": {
    "label": "Marvel Cinematic Universe",
    "short": "MCU",
    "color": "#f2eee7",
    "soft": "rgba(242, 238, 231, 0.1)"
  },
  "sony": {
    "label": "Sony's Spider-Man Universes",
    "short": "Sony",
    "color": "#d8cfc0",
    "soft": "rgba(216, 207, 192, 0.1)"
  },
  "fox": {
    "label": "Fox's Marvel Universes",
    "short": "Fox",
    "color": "#c6beb4",
    "soft": "rgba(198, 190, 180, 0.1)"
  },
  "blade": {
    "label": "Blade Universe",
    "short": "Blade",
    "color": "#b9b3aa",
    "soft": "rgba(185, 179, 170, 0.1)"
  },
  "ghost-rider": {
    "label": "Ghost Rider Universe",
    "short": "Ghost Rider",
    "color": "#aaa49b",
    "soft": "rgba(170, 164, 155, 0.1)"
  }
};

const MCU_RELEVANCE = {
  "essential": {
    "label": "Essential",
    "color": "#e62429",
    "description": "Minimum viewing for a newcomer before Doomsday."
  },
  "important": {
    "label": "Important",
    "color": "#f2eee7",
    "description": "Major characters and payoffs worth seeing first."
  },
  "context": {
    "label": "Context",
    "color": "#aaa49a",
    "description": "Useful background, but not required to follow the main thread."
  },
  "optional": {
    "label": "Optional",
    "color": "#746f67",
    "description": "Completionist material with little direct Doomsday setup."
  }
};

const MCU_TYPE_LABELS = {
  "movie": "Film",
  "series": "Series",
  "special": "Special",
  "one-shot": "One-Shot"
};

const MCU_TYPE_ORDER = [
  "movie",
  "series",
  "special",
  "one-shot"
];

const MCU_LANES = [
  {
    "id": "films",
    "type": "movie",
    "label": "Films"
  },
  {
    "id": "series",
    "type": "series",
    "label": "Series"
  },
  {
    "id": "specials",
    "type": "special",
    "label": "Specials"
  },
  {
    "id": "one-shots",
    "type": "one-shot",
    "label": "One-Shots"
  }
];

const MCU_SECTIONS = [
  {
    "id": "xmen-part-1",
    "kind": "section",
    "title": "X-Men: Part 1",
    "short": "X-Men · Part 1",
    "eyebrow": "Earth-10005",
    "earth": "Earth-10005",
    "earthLabel": "Earth-10005",
    "universe": "fox",
    "accent": "#b8c65a",
    "deep": "#3c4718",
    "years": "2000–2006",
    "subtitle": "The original mutant trilogy",
    "saga": "Legacy Universes"
  },
  {
    "id": "spider-man-raimi",
    "kind": "section",
    "title": "Spider-Man",
    "short": "Spider-Man",
    "eyebrow": "Earth-96283",
    "earth": "Earth-96283",
    "earthLabel": "Earth-96283",
    "universe": "sony",
    "accent": "#e0524f",
    "deep": "#4b1212",
    "years": "2002–2007",
    "subtitle": "The Raimi trilogy",
    "saga": "Legacy Universes"
  },
  {
    "id": "daredevil-fox",
    "kind": "section",
    "title": "Daredevil",
    "short": "Daredevil",
    "eyebrow": "Earth-701306",
    "earth": "Earth-701306",
    "earthLabel": "Earth-701306",
    "universe": "fox",
    "accent": "#d06a45",
    "deep": "#3c1a10",
    "years": "2003–2005",
    "subtitle": "The Fox-era Hell's Kitchen",
    "saga": "Legacy Universes"
  },
  {
    "id": "fantastic-four-fox",
    "kind": "section",
    "title": "Fantastic Four",
    "short": "Fantastic Four",
    "eyebrow": "Earth-121698",
    "earth": "Earth-121698",
    "earthLabel": "Earth-121698",
    "universe": "fox",
    "accent": "#5d9bd6",
    "deep": "#15304a",
    "years": "2005–2007",
    "subtitle": "The Tim Story duology",
    "saga": "Legacy Universes"
  },
  {
    "id": "infinity-saga",
    "kind": "saga",
    "title": "The Infinity Saga",
    "subtitle": "The first three phases",
    "years": "2008–2019",
    "accent": "#e62429",
    "deep": "#8e0f13"
  },
  {
    "id": "mcu-phase-1",
    "kind": "section",
    "title": "Marvel Cinematic Universe: Phase 1",
    "short": "MCU · Phase 1",
    "eyebrow": "Phase 01",
    "earth": "Earth-616",
    "earthLabel": "Earth-616 · The Sacred Timeline",
    "universe": "mcu",
    "accent": "#ff5b3d",
    "deep": "#8f1018",
    "years": "2008–2012",
    "subtitle": "The Avengers assemble",
    "saga": "The Infinity Saga",
    "phase": "Phase One"
  },
  {
    "id": "xmen-part-2",
    "kind": "section",
    "title": "X-Men: Part 2",
    "short": "X-Men · Part 2",
    "eyebrow": "Earth-10005",
    "earth": "Earth-10005",
    "earthLabel": "Earth-10005",
    "universe": "fox",
    "accent": "#b8c65a",
    "deep": "#3c4718",
    "years": "2009–2014",
    "subtitle": "The prequel era",
    "saga": "Legacy Universes"
  },
  {
    "id": "amazing-spider-man",
    "kind": "section",
    "title": "The Amazing Spider-Man",
    "short": "Amazing Spider-Man",
    "eyebrow": "Earth-120703",
    "earth": "Earth-120703",
    "earthLabel": "Earth-120703",
    "universe": "sony",
    "accent": "#4fc8d8",
    "deep": "#0e3b44",
    "years": "2012–2014",
    "subtitle": "The Webb duology",
    "saga": "Legacy Universes"
  },
  {
    "id": "fant4stic",
    "kind": "section",
    "title": "Fant4stic",
    "short": "Fant4stic",
    "eyebrow": "Earth-15866",
    "earth": "Earth-15866",
    "earthLabel": "Earth-15866",
    "universe": "fox",
    "accent": "#8794a8",
    "deep": "#262d39",
    "years": "2015",
    "subtitle": "The reboot",
    "saga": "Legacy Universes"
  },
  {
    "id": "mcu-phase-2",
    "kind": "section",
    "title": "Marvel Cinematic Universe: Phase 2",
    "short": "MCU · Phase 2",
    "eyebrow": "Phase 02",
    "earth": "Earth-616",
    "earthLabel": "Earth-616 · The Sacred Timeline",
    "universe": "mcu",
    "accent": "#d5dde5",
    "deep": "#53636f",
    "years": "2013–2015",
    "subtitle": "The Infinity Stones emerge",
    "saga": "The Infinity Saga",
    "phase": "Phase Two"
  },
  {
    "id": "xmen-part-3",
    "kind": "section",
    "title": "X-Men: Part 3",
    "short": "X-Men · Part 3",
    "eyebrow": "Earth-10005",
    "earth": "Earth-10005",
    "earthLabel": "Earth-10005",
    "universe": "fox",
    "accent": "#b8c65a",
    "deep": "#3c4718",
    "years": "2016–2020",
    "subtitle": "The final mutant era",
    "saga": "Legacy Universes"
  },
  {
    "id": "mcu-phase-3",
    "kind": "section",
    "title": "Marvel Cinematic Universe: Phase 3",
    "short": "MCU · Phase 3",
    "eyebrow": "Phase 03",
    "earth": "Earth-616",
    "earthLabel": "Earth-616 · The Sacred Timeline",
    "universe": "mcu",
    "accent": "#ef5a91",
    "deep": "#5a1030",
    "years": "2016–2019",
    "subtitle": "The road to Infinity War",
    "saga": "The Infinity Saga",
    "phase": "Phase Three"
  },
  {
    "id": "multiverse-saga",
    "kind": "saga",
    "title": "The Multiverse Saga",
    "subtitle": "The next three phases",
    "years": "2021–2027",
    "accent": "#b88bf0",
    "deep": "#3c1d5a"
  },
  {
    "id": "ssu-part-1",
    "kind": "section",
    "title": "Sony's Spider-Man Universe: Part 1",
    "short": "SSU · Part 1",
    "eyebrow": "Earth-688",
    "earth": "Earth-688",
    "earthLabel": "Earth-688",
    "universe": "sony",
    "accent": "#c15a9e",
    "deep": "#43122f",
    "years": "2018–2021",
    "subtitle": "The symbiote era",
    "note": "Must be intoxicated",
    "saga": "Legacy Universes"
  },
  {
    "id": "mcu-phase-4",
    "kind": "section",
    "title": "Marvel Cinematic Universe: Phase 4",
    "short": "MCU · Phase 4",
    "eyebrow": "Phase 04",
    "earth": "Earth-616",
    "earthLabel": "Earth-616 / TVA · The Sacred Timeline",
    "universe": "mcu",
    "accent": "#5bd6b4",
    "deep": "#0b443d",
    "years": "2021–2022",
    "subtitle": "The multiverse opens",
    "saga": "The Multiverse Saga",
    "phase": "Phase Four"
  },
  {
    "id": "spider-verse",
    "kind": "section",
    "title": "Spider-Verse",
    "short": "Spider-Verse",
    "eyebrow": "Earth-1610",
    "earth": "Earth-1610",
    "earthLabel": "Earth-1610",
    "universe": "sony",
    "accent": "#e75aa8",
    "deep": "#4a1034",
    "years": "2018–2027",
    "subtitle": "The animated multiverse",
    "saga": "Legacy Universes"
  },
  {
    "id": "ssu-part-2",
    "kind": "section",
    "title": "Sony's Spider-Man Universe: Part 2",
    "short": "SSU · Part 2",
    "eyebrow": "Earth-688",
    "earth": "Earth-688",
    "earthLabel": "Earth-688",
    "universe": "sony",
    "accent": "#c15a9e",
    "deep": "#43122f",
    "years": "2022–2024",
    "subtitle": "The villain era",
    "saga": "Legacy Universes"
  },
  {
    "id": "mcu-phase-5",
    "kind": "section",
    "title": "Marvel Cinematic Universe: Phase 5",
    "short": "MCU · Phase 5",
    "eyebrow": "Phase 05",
    "earth": "Earth-616",
    "earthLabel": "Earth-616 / Earth-10005 / TVA",
    "universe": "mcu",
    "accent": "#b88bf0",
    "deep": "#3c1d5a",
    "years": "2023–2025",
    "subtitle": "The Kang era fractures",
    "saga": "The Multiverse Saga",
    "phase": "Phase Five"
  },
  {
    "id": "mcu-phase-6",
    "kind": "section",
    "title": "Marvel Cinematic Universe: Phase 6",
    "short": "MCU · Phase 6",
    "eyebrow": "Phase 06",
    "earth": "Earth-616",
    "earthLabel": "Earth-616 / Earth-828",
    "universe": "mcu",
    "accent": "#a8d06a",
    "deep": "#3c4f20",
    "years": "2025–2027",
    "subtitle": "The road to Doom",
    "saga": "The Multiverse Saga",
    "phase": "Phase Six"
  },
  {
    "id": "blade",
    "kind": "section",
    "title": "Blade",
    "short": "Blade",
    "eyebrow": "Earth-26320",
    "earth": "Earth-26320",
    "earthLabel": "Earth-26320",
    "universe": "blade",
    "accent": "#8a1f24",
    "deep": "#2a090b",
    "years": "1998–2004",
    "subtitle": "The vampire hunter trilogy",
    "hidden": true,
    "saga": "Legacy Universes"
  },
  {
    "id": "ghost-rider",
    "kind": "section",
    "title": "Ghost Rider",
    "short": "Ghost Rider",
    "eyebrow": "Earth-121347",
    "earth": "Earth-121347",
    "earthLabel": "Earth-121347",
    "universe": "ghost-rider",
    "accent": "#d47a2a",
    "deep": "#3d1d08",
    "years": "2007–2012",
    "subtitle": "The Spirit of Vengeance",
    "hidden": true,
    "saga": "Legacy Universes"
  }
];

const MCU_BRIDGES = [
  {
    "from": "spider-man-no-way-home",
    "to": "spider-man-2002",
    "label": "Raimi Spider-Man"
  },
  {
    "from": "spider-man-no-way-home",
    "to": "the-amazing-spider-man",
    "label": "Webb Spider-Man"
  },
  {
    "from": "spider-man-no-way-home",
    "to": "venom-let-there-be-carnage",
    "label": "Symbiote spillover"
  },
  {
    "from": "morbius",
    "to": "spider-man-homecoming",
    "label": "Vulture tease"
  },
  {
    "from": "doctor-strange-multiverse-of-madness",
    "to": "x-men",
    "label": "Professor X"
  },
  {
    "from": "deadpool-and-wolverine",
    "to": "deadpool-2",
    "label": "Deadpool"
  },
  {
    "from": "deadpool-and-wolverine",
    "to": "logan",
    "label": "Old Man Logan"
  },
  {
    "from": "deadpool-and-wolverine",
    "to": "x-men-origins-wolverine",
    "label": "Weapon X"
  },
  {
    "from": "deadpool-and-wolverine",
    "to": "blade",
    "label": "Blade"
  },
  {
    "from": "deadpool-and-wolverine",
    "to": "elektra",
    "label": "Elektra"
  },
  {
    "from": "deadpool-and-wolverine",
    "to": "fantastic-four-2005",
    "label": "Human Torch"
  },
  {
    "from": "avengers-doomsday",
    "to": "x-men",
    "label": "Mutant convergence"
  },
  {
    "from": "avengers-doomsday",
    "to": "fantastic-four-first-steps",
    "label": "First family"
  },
  {
    "from": "avengers-doomsday",
    "to": "thunderbolts",
    "label": "New Avengers"
  },
  {
    "from": "avengers-doomsday",
    "to": "spider-man-brand-new-day",
    "label": "Spider-Man"
  }
];

const MCU_TIMELINE = [
  {
    "title": "X-Men",
    "type": "movie",
    "year": 2000,
    "era": "Fox's X-Men Universe",
    "setting": "Early 2000s",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Professor X's X-Men and Magneto's Brotherhood clash over the future of mutantkind.",
    "posterSource": {
      "kind": "wiki",
      "page": "X-Men (film)"
    },
    "id": "x-men",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the mutant ensemble and Xavier's school enter the crossover.",
    "poster": "assets/posters/x-men.jpg",
    "releaseDate": "2000-07-14",
    "section": "xmen-part-1",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "X2",
    "type": "movie",
    "year": 2003,
    "era": "Fox's X-Men Universe",
    "setting": "Early 2000s",
    "status": "released",
    "tag": "Fox legacy",
    "description": "The X-Men unite with Magneto against Stryker and the Weapon X program.",
    "posterSource": {
      "kind": "wiki",
      "page": "X2 (film)"
    },
    "id": "x2",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the strongest original-timeline X-Men chapter and Wolverine foundation.",
    "poster": "assets/posters/x2.jpg",
    "releaseDate": "2003-05-02",
    "section": "xmen-part-1",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "X-Men: The Last Stand",
    "type": "movie",
    "year": 2006,
    "era": "Fox's X-Men Universe",
    "setting": "2006",
    "status": "released",
    "tag": "Fox legacy",
    "description": "A mutant cure divides the X-Men as Jean Grey's Dark Phoenix rises.",
    "posterSource": {
      "kind": "wiki",
      "page": "X-Men: The Last Stand"
    },
    "id": "x-men-the-last-stand",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "The original timeline's Dark Phoenix endpoint; informative, not mandatory.",
    "poster": "assets/posters/x-men-the-last-stand.jpg",
    "releaseDate": "2006-05-26",
    "section": "xmen-part-1",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Spider-Man",
    "type": "movie",
    "year": 2002,
    "era": "Sony's Spider-Man Universe",
    "setting": "2002",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Peter Parker becomes Spider-Man and faces the Green Goblin in Sam Raimi's original origin story.",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man (2002 film)"
    },
    "id": "spider-man-2002",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "Tobey Maguire's Peter Parker; his return gives No Way Home its emotional charge.",
    "poster": "assets/posters/spider-man-2002.jpg",
    "releaseDate": "2002-05-03",
    "section": "spider-man-raimi",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Spider-Man 2",
    "type": "movie",
    "year": 2004,
    "era": "Sony's Spider-Man Universe",
    "setting": "2004",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Peter balances heroism and civilian life while Doctor Octopus threatens New York.",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man 2"
    },
    "id": "spider-man-2",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "The definitive Raimi Spider-Man chapter and a key No Way Home reference point.",
    "poster": "assets/posters/spider-man-2.jpg",
    "releaseDate": "2004-06-30",
    "section": "spider-man-raimi",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Spider-Man 3",
    "type": "movie",
    "year": 2007,
    "era": "Sony's Spider-Man Universe",
    "setting": "2005",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Peter faces the Sandman, Venom, and his own darker impulses in the Raimi trilogy's finale.",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man 3"
    },
    "id": "spider-man-3",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "Original-timeline closure for the Raimi Peter; uneven but useful context.",
    "poster": "assets/posters/spider-man-3.jpg",
    "releaseDate": "2007-05-04",
    "section": "spider-man-raimi",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Daredevil",
    "type": "movie",
    "year": 2003,
    "status": "released",
    "description": "Blind lawyer Matt Murdock fights crime in Hell's Kitchen as Daredevil while Wilson Fisk and Bullseye close in.",
    "poster": "assets/posters/daredevil-2003.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Daredevil (film)"
    },
    "relevance": "context",
    "relevanceNote": "The Fox-era Daredevil film; a standalone precursor to the street-level Marvel boom.",
    "setting": "2003",
    "era": "The Fox Era",
    "tag": "Fox era",
    "logo": false,
    "id": "daredevil-2003",
    "releaseDate": "2003-02-14",
    "section": "daredevil-fox",
    "lane": "films",
    "universe": "fox",
    "saga": "Legacy Universes",
    "phase": null,
    "hidden": false
  },
  {
    "title": "Elektra",
    "type": "movie",
    "year": 2005,
    "era": "Fox Legacy",
    "setting": "2005",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Elektra becomes a guardian for a father and daughter targeted by the Hand.",
    "posterSource": {
      "kind": "wiki",
      "page": "Elektra (2005 film)"
    },
    "id": "elektra",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "Elektra's solo film; her Deadpool & Wolverine return is the only major link.",
    "poster": "assets/posters/elektra.jpg",
    "releaseDate": "2005-01-14",
    "section": "daredevil-fox",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Fantastic Four",
    "type": "movie",
    "year": 2005,
    "era": "Fox Legacy",
    "setting": "2005",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Four astronauts gain powers and become the Fantastic Four against Doctor Doom.",
    "posterSource": {
      "kind": "wiki",
      "page": "Fantastic Four (2005 film)"
    },
    "id": "fantastic-four-2005",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "The first Fox Fantastic Four; Chris Evans' Human Torch returns in Deadpool & Wolverine.",
    "poster": "assets/posters/fantastic-four-2005.jpg",
    "releaseDate": "2005-07-08",
    "section": "fantastic-four-fox",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Fantastic Four: Rise of the Silver Surfer",
    "type": "movie",
    "year": 2007,
    "era": "Fox Legacy",
    "setting": "2007",
    "status": "released",
    "tag": "Fox legacy",
    "description": "The Fantastic Four face the Silver Surfer and Galactus.",
    "posterSource": {
      "kind": "wiki",
      "page": "Fantastic Four: Rise of the Silver Surfer"
    },
    "id": "fantastic-four-rise-of-the-silver-surfer",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A sequel to the 2005 Fantastic Four; no direct Doomsday requirement.",
    "poster": "assets/posters/fantastic-four-rise-of-the-silver-surfer.jpg",
    "releaseDate": "2007-06-15",
    "section": "fantastic-four-fox",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "iron-man",
    "title": "Iron Man",
    "type": "movie",
    "year": 2008,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2010",
    "status": "released",
    "description": "Tony Stark builds a powered suit of armor and reinvents himself as Iron Man after being kidnapped.",
    "poster": "assets/posters/iron-man.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Iron Man (2008 film)"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Establishes Tony Stark, the Avengers Initiative, and the MCU's founding arc.",
    "releaseDate": "2008-05-02",
    "section": "mcu-phase-1",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "the-incredible-hulk",
    "title": "The Incredible Hulk",
    "type": "movie",
    "year": 2008,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2011",
    "status": "released",
    "description": "Bruce Banner searches for a cure while the military hunts the monster inside him.",
    "poster": "assets/posters/the-incredible-hulk.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "The Incredible Hulk (film)"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Introduces Bruce Banner and Thunderbolt Ross; useful background for later Avengers politics.",
    "releaseDate": "2008-06-13",
    "section": "mcu-phase-1",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "the-consultant",
    "title": "The Consultant",
    "type": "one-shot",
    "year": 2011,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2011",
    "status": "released",
    "tag": "Marvel One-Shot",
    "description": "Coulson and Sitwell scheme to keep Emil Blonsky out of the Avengers Initiative.",
    "poster": "assets/posters/the-consultant.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "The Consultant (film)"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A connective One-Shot about the Avengers Initiative's backstage politics.",
    "releaseDate": "2011-09-13",
    "section": "mcu-phase-1",
    "lane": "one-shots",
    "hidden": false
  },
  {
    "id": "iron-man-2",
    "title": "Iron Man 2",
    "type": "movie",
    "year": 2010,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2011",
    "status": "released",
    "description": "Tony faces a vengeful Ivan Vanko while the world pressures him to share his arc reactor technology.",
    "poster": "assets/posters/iron-man-2.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Iron Man 2"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Introduces Natasha Romanoff and Rhodey's War Machine; supporting Avengers background.",
    "releaseDate": "2010-05-07",
    "section": "mcu-phase-1",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "a-funny-thing-happened",
    "title": "A Funny Thing Happened on the Way to Thor's Hammer",
    "type": "one-shot",
    "year": 2011,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2011",
    "status": "released",
    "tag": "Marvel One-Shot",
    "description": "Coulson stops for gas and quietly foils a robbery on his way to New Mexico.",
    "poster": "assets/posters/a-funny-thing-happened.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "A Funny Thing Happened on the Way to Thor's Hammer"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A short Coulson sidebar. Charming, but nothing here is required for Doomsday.",
    "releaseDate": "2011-09-13",
    "section": "mcu-phase-1",
    "lane": "one-shots",
    "hidden": false
  },
  {
    "id": "thor",
    "title": "Thor",
    "type": "movie",
    "year": 2011,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2011",
    "status": "released",
    "description": "The arrogant god Thor is exiled to Earth and must prove himself worthy of Mjolnir.",
    "poster": "assets/posters/thor.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Thor (film)"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Introduces Thor, Loki, and the Tesseract, all foundational to the Infinity Saga.",
    "releaseDate": "2011-05-06",
    "section": "mcu-phase-1",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "captain-america-the-first-avenger",
    "title": "Captain America: The First Avenger",
    "type": "movie",
    "year": 2011,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The 1940s",
    "setting": "1943–1945",
    "status": "released",
    "description": "Steve Rogers becomes the world's first super-soldier and sacrifices everything to stop Hydra in World War II.",
    "poster": "assets/posters/captain-america-the-first-avenger.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Captain America: The First Avenger"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: introduces the super-soldier legacy, the Tesseract, and Bucky.",
    "releaseDate": "2011-07-22",
    "section": "mcu-phase-1",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "agent-carter-one-shot",
    "title": "Agent Carter",
    "type": "one-shot",
    "year": 2013,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The 1940s",
    "setting": "1946",
    "status": "released",
    "tag": "Marvel One-Shot",
    "description": "Peggy Carter balances a desk job at the SSR with a secret mission to clear Howard Stark's name.",
    "poster": "assets/posters/agent-carter-one-shot.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Agent Carter (film)"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A small Peggy Carter epilogue to The First Avenger; the TV series is not required.",
    "releaseDate": "2013-09-24",
    "section": "mcu-phase-1",
    "lane": "one-shots",
    "hidden": false
  },
  {
    "id": "the-avengers",
    "title": "The Avengers",
    "type": "movie",
    "year": 2012,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2012",
    "status": "released",
    "description": "Earth's mightiest heroes unite to stop Loki and the Chitauri invasion of New York.",
    "poster": "assets/posters/the-avengers.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "The Avengers (2012 film)"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the team forms and the Battle of New York reshapes the MCU.",
    "releaseDate": "2012-05-04",
    "section": "mcu-phase-1",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "item-47",
    "title": "Item 47",
    "type": "one-shot",
    "year": 2012,
    "saga": "The Infinity Saga",
    "phase": "Phase One",
    "era": "The Avengers Initiative",
    "setting": "2012",
    "status": "released",
    "tag": "Marvel One-Shot",
    "description": "A down-on-their-luck couple finds a Chitauri weapon and turns to bank robbery.",
    "poster": "assets/posters/item-47.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Item 47"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A post-Avengers street-level One-Shot with no direct Doomsday thread.",
    "releaseDate": "2012-09-25",
    "section": "mcu-phase-1",
    "lane": "one-shots",
    "hidden": false
  },
  {
    "title": "X-Men Origins: Wolverine",
    "type": "movie",
    "year": 2009,
    "era": "Fox's X-Men Universe",
    "setting": "1845–1979",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Logan's early life and Weapon X history, including the first big-screen Deadpool.",
    "posterSource": {
      "kind": "wiki",
      "page": "X-Men Origins: Wolverine"
    },
    "id": "x-men-origins-wolverine",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "Early Wolverine and Deadpool material; rough, but useful for legacy context.",
    "poster": "assets/posters/x-men-origins-wolverine.jpg",
    "releaseDate": "2009-05-01",
    "section": "xmen-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "X-Men: First Class",
    "type": "movie",
    "year": 2011,
    "era": "Fox's X-Men Universe",
    "setting": "1962",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Charles Xavier and Erik Lehnsherr forge the first X-Men during the Cuban Missile Crisis.",
    "posterSource": {
      "kind": "wiki",
      "page": "X-Men: First Class"
    },
    "id": "x-men-first-class",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "The Xavier/Magneto split and the revised timeline's foundation.",
    "poster": "assets/posters/x-men-first-class.jpg",
    "releaseDate": "2011-06-03",
    "section": "xmen-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "The Wolverine",
    "type": "movie",
    "year": 2013,
    "era": "Fox's X-Men Universe",
    "setting": "2013",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Logan travels to Japan and confronts his mortality and his past.",
    "posterSource": {
      "kind": "wiki",
      "page": "The Wolverine (film)"
    },
    "id": "the-wolverine",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "Logan's post-Last Stand chapter and a bridge toward Days of Future Past.",
    "poster": "assets/posters/the-wolverine.jpg",
    "releaseDate": "2013-07-26",
    "section": "xmen-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "X-Men: Days of Future Past",
    "type": "movie",
    "year": 2014,
    "era": "Fox's X-Men Universe",
    "setting": "1973 & 2023",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Wolverine travels into the past to prevent a Sentinel future and reset the timeline.",
    "posterSource": {
      "kind": "wiki",
      "page": "X-Men: Days of Future Past"
    },
    "id": "x-men-days-of-future-past",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "Resets the X-Men timeline and links the original and prequel casts.",
    "poster": "assets/posters/x-men-days-of-future-past.jpg",
    "releaseDate": "2014-05-23",
    "section": "xmen-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "The Amazing Spider-Man",
    "type": "movie",
    "year": 2012,
    "era": "Sony's Spider-Man Universe",
    "setting": "2012",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Andrew Garfield's Peter Parker investigates his parents' past and the Lizard.",
    "posterSource": {
      "kind": "wiki",
      "page": "The Amazing Spider-Man (film)"
    },
    "id": "the-amazing-spider-man",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "Andrew Garfield's Peter Parker; essential context for his No Way Home return.",
    "poster": "assets/posters/the-amazing-spider-man.jpg",
    "releaseDate": "2012-07-03",
    "section": "amazing-spider-man",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "The Amazing Spider-Man 2",
    "type": "movie",
    "year": 2014,
    "era": "Sony's Spider-Man Universe",
    "setting": "2014",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Peter confronts Electro and the Green Goblin while Gwen Stacy's fate closes the Webb era.",
    "posterSource": {
      "kind": "wiki",
      "page": "The Amazing Spider-Man 2"
    },
    "id": "the-amazing-spider-man-2",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "Gwen Stacy's fate and the Webb-verse's bittersweet endpoint.",
    "poster": "assets/posters/the-amazing-spider-man-2.jpg",
    "releaseDate": "2014-05-02",
    "section": "amazing-spider-man",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Fantastic Four",
    "type": "movie",
    "year": 2015,
    "era": "Fox Legacy",
    "setting": "2015",
    "status": "released",
    "tag": "Fox legacy",
    "description": "A darker, rebooted origin for Marvel's First Family.",
    "posterSource": {
      "kind": "wiki",
      "page": "Fantastic Four (2015 film)"
    },
    "id": "fantastic-four-2015",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "The rebooted Fox Fantastic Four; a completionist legacy entry.",
    "poster": "assets/posters/fantastic-four-2015.jpg",
    "releaseDate": "2015-08-07",
    "section": "fant4stic",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "iron-man-3",
    "title": "Iron Man 3",
    "type": "movie",
    "year": 2013,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Infinity Stones",
    "setting": "2012",
    "status": "released",
    "description": "Tony Stark faces the Mandarin and a conspiracy that hits him without his armor.",
    "poster": "assets/posters/iron-man-3.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Iron Man 3"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Tony's PTSD and the Extremis fallout explain his later choices and fears.",
    "releaseDate": "2013-05-03",
    "section": "mcu-phase-2",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "all-hail-the-king",
    "title": "All Hail the King",
    "type": "one-shot",
    "year": 2014,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Infinity Stones",
    "setting": "2014",
    "status": "released",
    "tag": "Marvel One-Shot",
    "description": "Trevor Slattery enjoys celebrity in prison until a dangerous visitor arrives.",
    "poster": "assets/posters/all-hail-the-king.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "All Hail the King"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A Trevor Slattery coda; fun, but only loosely connected to later Shang-Chi material.",
    "releaseDate": "2014-02-25",
    "section": "mcu-phase-2",
    "lane": "one-shots",
    "hidden": false
  },
  {
    "id": "thor-the-dark-world",
    "title": "Thor: The Dark World",
    "type": "movie",
    "year": 2013,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Infinity Stones",
    "setting": "2013",
    "status": "released",
    "description": "Thor battles the Dark Elf Malekith as an ancient force threatens the Nine Realms.",
    "poster": "assets/posters/thor-the-dark-world.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Thor: The Dark World"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Introduces the Aether/Reality Stone and Loki's sacrificial turn.",
    "releaseDate": "2013-11-08",
    "section": "mcu-phase-2",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "captain-america-the-winter-soldier",
    "title": "Captain America: The Winter Soldier",
    "type": "movie",
    "year": 2014,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Infinity Stones",
    "setting": "2014",
    "status": "released",
    "description": "Steve Rogers uncovers Hydra's infiltration of S.H.I.E.L.D. and confronts a ghost from his past.",
    "poster": "assets/posters/captain-america-the-winter-soldier.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Captain America: The Winter Soldier"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "The Hydra reveal reshapes SHIELD and sets Bucky on his Winter Soldier arc.",
    "releaseDate": "2014-04-04",
    "section": "mcu-phase-2",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "guardians-of-the-galaxy",
    "title": "Guardians of the Galaxy",
    "type": "movie",
    "year": 2014,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Infinity Stones",
    "setting": "2014",
    "status": "released",
    "description": "Peter Quill and an unlikely crew of outlaws race to keep an Infinity Stone out of Ronan's hands.",
    "poster": "assets/posters/guardians-of-the-galaxy.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Guardians of the Galaxy (film)"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Opens the cosmic MCU, introduces Thanos, and establishes the Guardians.",
    "releaseDate": "2014-08-01",
    "section": "mcu-phase-2",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "daredevil-s1",
    "title": "Daredevil · Season 1",
    "type": "series",
    "year": 2015,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Defenders",
    "setting": "2015",
    "status": "released",
    "tag": "Netflix era",
    "description": "Matt Murdock fights crime as Daredevil while Wilson Fisk tightens his grip on Hell's Kitchen.",
    "poster": "assets/posters/daredevil-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Marvel's Daredevil"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Street-level aftermath of the Battle of New York; introduces Wilson Fisk and Matt Murdock.",
    "releaseDate": "2015-04-10",
    "section": "mcu-phase-2",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "avengers-age-of-ultron",
    "title": "Avengers: Age of Ultron",
    "type": "movie",
    "year": 2015,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Defenders",
    "setting": "2015",
    "status": "released",
    "description": "The Avengers face Ultron, an AI determined to protect Earth by destroying humanity.",
    "poster": "assets/posters/avengers-age-of-ultron.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Avengers: Age of Ultron"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Creates Vision, awakens Wanda, and triggers the Sokovia Accords fallout.",
    "releaseDate": "2015-05-01",
    "section": "mcu-phase-2",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "ant-man",
    "title": "Ant-Man",
    "type": "movie",
    "year": 2015,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Defenders",
    "setting": "2015",
    "status": "released",
    "description": "Scott Lang dons a shrinking suit to pull off a heist that could save the world.",
    "poster": "assets/posters/ant-man.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Ant-Man (film)"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Introduces Scott Lang, Hope van Dyne, and the Quantum Realm.",
    "releaseDate": "2015-07-17",
    "section": "mcu-phase-2",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "jessica-jones-s1",
    "title": "Jessica Jones · Season 1",
    "type": "series",
    "year": 2015,
    "saga": "The Infinity Saga",
    "phase": "Phase Two",
    "era": "The Defenders",
    "setting": "2015",
    "status": "released",
    "tag": "Netflix era",
    "description": "A private investigator with superhuman strength confronts the man who controlled her mind.",
    "poster": "assets/posters/jessica-jones-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Jessica Jones"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "A grounded Defenders-corner story; useful for the street-level New York thread.",
    "releaseDate": "2015-11-20",
    "section": "mcu-phase-2",
    "lane": "series",
    "hidden": false
  },
  {
    "title": "Deadpool",
    "type": "movie",
    "year": 2016,
    "era": "Fox's X-Men Universe",
    "setting": "2016",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Wade Wilson becomes the mercenary Deadpool and hunts the man who ruined his life.",
    "posterSource": {
      "kind": "wiki",
      "page": "Deadpool (film)"
    },
    "id": "deadpool",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "Establishes Wade Wilson's voice, humor, and fourth-wall-breaking world.",
    "poster": "assets/posters/deadpool.jpg",
    "releaseDate": "2016-02-12",
    "section": "xmen-part-3",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "X-Men: Apocalypse",
    "type": "movie",
    "year": 2016,
    "era": "Fox's X-Men Universe",
    "setting": "1983",
    "status": "released",
    "tag": "Fox legacy",
    "description": "The ancient mutant Apocalypse returns and the young X-Men must unite.",
    "posterSource": {
      "kind": "wiki",
      "page": "X-Men: Apocalypse"
    },
    "id": "x-men-apocalypse",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "The 1980s X-Men team forms; useful background for the later mutant era.",
    "poster": "assets/posters/x-men-apocalypse.jpg",
    "releaseDate": "2016-05-27",
    "section": "xmen-part-3",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Logan",
    "type": "movie",
    "year": 2017,
    "era": "Fox's X-Men Universe",
    "setting": "2029",
    "status": "released",
    "tag": "Fox legacy",
    "description": "An aging Wolverine escorts Laura and confronts the end of the mutant era.",
    "posterSource": {
      "kind": "wiki",
      "page": "Logan (film)"
    },
    "id": "logan",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "Old Man Logan's farewell and a direct emotional antecedent to Deadpool & Wolverine.",
    "poster": "assets/posters/logan.jpg",
    "releaseDate": "2017-03-03",
    "section": "xmen-part-3",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Deadpool 2",
    "type": "movie",
    "year": 2018,
    "era": "Fox's X-Men Universe",
    "setting": "2018",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Deadpool forms X-Force and clashes with Cable over a young mutant's future.",
    "posterSource": {
      "kind": "wiki",
      "page": "Deadpool 2"
    },
    "id": "deadpool-2",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "Time travel, Cable, and X-Force; the clearest setup for Deadpool & Wolverine.",
    "poster": "assets/posters/deadpool-2.jpg",
    "releaseDate": "2018-05-18",
    "section": "xmen-part-3",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Dark Phoenix",
    "type": "movie",
    "year": 2019,
    "era": "Fox's X-Men Universe",
    "setting": "1992",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Jean Grey's cosmic transformation fractures the X-Men in the revised timeline.",
    "posterSource": {
      "kind": "wiki",
      "page": "Dark Phoenix (film)"
    },
    "id": "dark-phoenix",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A compromised sequel; completionist X-Men material.",
    "poster": "assets/posters/dark-phoenix.jpg",
    "releaseDate": "2019-06-07",
    "section": "xmen-part-3",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "The New Mutants",
    "type": "movie",
    "year": 2020,
    "era": "Fox's X-Men Universe",
    "setting": "TBA",
    "status": "released",
    "tag": "Fox legacy",
    "description": "Five young mutants are held in a secret facility and confront their powers.",
    "posterSource": {
      "kind": "wiki",
      "page": "The New Mutants (film)"
    },
    "id": "the-new-mutants",
    "phase": null,
    "universe": "fox",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A delayed standalone mutant horror film; little crossover weight.",
    "poster": "assets/posters/the-new-mutants.jpg",
    "releaseDate": "2020-08-28",
    "section": "xmen-part-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "daredevil-s2",
    "title": "Daredevil · Season 2",
    "type": "series",
    "year": 2016,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Defenders",
    "setting": "2016",
    "status": "released",
    "tag": "Netflix era",
    "description": "Matt faces the Punisher and Elektra as Hell's Kitchen descends into war.",
    "poster": "assets/posters/daredevil-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Marvel's Daredevil"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Introduces the Punisher and Elektra while building toward The Defenders.",
    "releaseDate": "2016-03-18",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "captain-america-civil-war",
    "title": "Captain America: Civil War",
    "type": "movie",
    "year": 2016,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2016",
    "status": "released",
    "description": "The Avengers split over accountability after a disastrous mission, with Steve and Tony on opposite sides.",
    "poster": "assets/posters/captain-america-civil-war.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Captain America: Civil War"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "The Avengers split and the Sokovia Accords directly shape the New Avengers era.",
    "releaseDate": "2016-05-06",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "luke-cage-s1",
    "title": "Luke Cage · Season 1",
    "type": "series",
    "year": 2016,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Defenders",
    "setting": "2016",
    "status": "released",
    "tag": "Netflix era",
    "description": "A bulletproof man in Harlem becomes a reluctant hero against a ruthless crime boss.",
    "poster": "assets/posters/luke-cage-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Luke Cage"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Harlem's street-level corner of the MCU; part of the Defenders build.",
    "releaseDate": "2016-09-30",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "doctor-strange",
    "title": "Doctor Strange",
    "type": "movie",
    "year": 2016,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2016–2017",
    "status": "released",
    "description": "An arrogant surgeon learns the mystic arts and becomes the defender of Earth from otherworldly threats.",
    "poster": "assets/posters/doctor-strange.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Doctor Strange (2016 film)"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Introduces magic, the Time Stone, and the multiverse machinery.",
    "releaseDate": "2016-11-04",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "iron-fist-s1",
    "title": "Iron Fist · Season 1",
    "type": "series",
    "year": 2017,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Defenders",
    "setting": "2016",
    "status": "released",
    "tag": "Netflix era",
    "description": "Danny Rand returns to New York with the power of the Iron Fist to reclaim his family's company.",
    "poster": "assets/posters/iron-fist-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Iron Fist"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "The final Defenders lead-in; largely optional unless following the street-level arc.",
    "releaseDate": "2017-03-17",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "guardians-of-the-galaxy-vol-2",
    "title": "Guardians of the Galaxy Vol. 2",
    "type": "movie",
    "year": 2017,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Infinity Stones",
    "setting": "2014",
    "status": "released",
    "description": "The Guardians meet Peter's mysterious father Ego while learning what family really means.",
    "poster": "assets/posters/guardians-of-the-galaxy-vol-2.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Guardians of the Galaxy Vol. 2"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Family themes and Ravager lore; light on direct multiverse setup.",
    "releaseDate": "2017-05-05",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "spider-man-homecoming",
    "title": "Spider-Man: Homecoming",
    "type": "movie",
    "year": 2017,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2016",
    "status": "released",
    "description": "Peter Parker balances high school with stopping the Vulture and proving himself an Avenger.",
    "poster": "assets/posters/spider-man-homecoming.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man: Homecoming"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Introduces Peter Parker, his high-school world, and Vulture.",
    "releaseDate": "2017-07-07",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "the-defenders",
    "title": "The Defenders · Season 1",
    "type": "series",
    "year": 2017,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Defenders",
    "setting": "2016",
    "status": "released",
    "tag": "Netflix era",
    "description": "Daredevil, Jessica Jones, Luke Cage and Iron Fist unite against the Hand.",
    "poster": "assets/posters/the-defenders.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Marvel's The Defenders"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Pays off the Netflix street-level team-up; not required for Doomsday.",
    "releaseDate": "2017-08-18",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "thor-ragnarok",
    "title": "Thor: Ragnarok",
    "type": "movie",
    "year": 2017,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Road to Infinity War",
    "setting": "2017",
    "status": "released",
    "description": "Thor teams with Hulk and Valkyrie to stop Hela and the destruction of Asgard.",
    "poster": "assets/posters/thor-ragnarok.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Thor: Ragnarok"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Destroys Asgard and sends Thor and Loki directly into Infinity War.",
    "releaseDate": "2017-11-03",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "the-punisher-s1",
    "title": "The Punisher · Season 1",
    "type": "series",
    "year": 2017,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2016–2017",
    "status": "released",
    "tag": "Netflix era",
    "description": "Frank Castle uncovers a conspiracy while hunting the people who destroyed his family.",
    "poster": "assets/posters/the-punisher-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Marvel's The Punisher"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Frank Castle's origin and the fallout from Daredevil Season 2.",
    "releaseDate": "2017-11-17",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "black-panther",
    "title": "Black Panther",
    "type": "movie",
    "year": 2018,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2016",
    "status": "released",
    "description": "T'Challa returns to Wakanda to take the throne and faces a challenger with a claim of his own.",
    "poster": "assets/posters/black-panther.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Black Panther (film)"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Establishes Wakanda's politics and the Black Panther legacy before the Blip.",
    "releaseDate": "2018-02-16",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "jessica-jones-s2",
    "title": "Jessica Jones · Season 2",
    "type": "series",
    "year": 2018,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2017",
    "status": "released",
    "tag": "Netflix era",
    "description": "Jessica investigates the experiments that gave her powers and the company behind them.",
    "poster": "assets/posters/jessica-jones-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Jessica Jones"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A slower Defenders-era sequel; little direct relevance to the multiverse plot.",
    "releaseDate": "2018-03-08",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "avengers-infinity-war",
    "title": "Avengers: Infinity War",
    "type": "movie",
    "year": 2018,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Road to Infinity War",
    "setting": "2018",
    "status": "released",
    "description": "The Avengers and Guardians unite to stop Thanos from collecting the Infinity Stones.",
    "poster": "assets/posters/avengers-infinity-war.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Avengers: Infinity War"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the Snap and the Infinity Stone endgame begin.",
    "releaseDate": "2018-04-27",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "luke-cage-s2",
    "title": "Luke Cage · Season 2",
    "type": "series",
    "year": 2018,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2018",
    "status": "released",
    "tag": "Netflix era",
    "description": "Luke's new fame brings new enemies as Harlem's criminal underworld shifts.",
    "poster": "assets/posters/luke-cage-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Luke Cage"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "Harlem's power struggle continues; completionist street-level material.",
    "releaseDate": "2018-06-22",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "ant-man-and-the-wasp",
    "title": "Ant-Man and the Wasp",
    "type": "movie",
    "year": 2018,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Road to Infinity War",
    "setting": "2018",
    "status": "released",
    "description": "Scott Lang teams with Hope van Dyne to rescue Janet from the Quantum Realm.",
    "poster": "assets/posters/ant-man-and-the-wasp.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Ant-Man and the Wasp"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Expands the Quantum Realm and restores Janet van Dyne.",
    "releaseDate": "2018-07-06",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "iron-fist-s2",
    "title": "Iron Fist · Season 2",
    "type": "series",
    "year": 2018,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2018",
    "status": "released",
    "tag": "Netflix era",
    "description": "Danny faces the consequences of his powers as a new threat rises in New York.",
    "poster": "assets/posters/iron-fist-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Iron Fist"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A Defenders-era sequel with minimal Doomsday connectivity.",
    "releaseDate": "2018-09-07",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "daredevil-s3",
    "title": "Daredevil · Season 3",
    "type": "series",
    "year": 2018,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Civil War Aftermath",
    "setting": "2018",
    "status": "released",
    "tag": "Netflix era",
    "description": "Matt returns from the brink to face Wilson Fisk's return as kingpin of New York.",
    "poster": "assets/posters/daredevil-s3.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Marvel's Daredevil"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Kingpin's return and Matt's recovery set up the later Born Again era.",
    "releaseDate": "2018-10-19",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "the-punisher-s2",
    "title": "The Punisher · Season 2",
    "type": "series",
    "year": 2019,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Road to Infinity War",
    "setting": "2018",
    "status": "released",
    "tag": "Netflix era",
    "description": "Frank is pulled back into violence while protecting a young woman with a target on her back.",
    "poster": "assets/posters/the-punisher-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Marvel's The Punisher"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A self-contained Punisher chapter; useful only for completists.",
    "releaseDate": "2019-01-18",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "captain-marvel",
    "title": "Captain Marvel",
    "type": "movie",
    "year": 2019,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The 1990s",
    "setting": "1995",
    "status": "released",
    "description": "Carol Danvers discovers her cosmic powers and her past while caught in a Kree-Skrull war in 1995.",
    "poster": "assets/posters/captain-marvel.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Captain Marvel (film)"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Carol Danvers' origin and the Kree-Skrull war, both revisited later.",
    "releaseDate": "2019-03-08",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "jessica-jones-s3",
    "title": "Jessica Jones · Season 3",
    "type": "series",
    "year": 2019,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Road to Infinity War",
    "setting": "2019",
    "status": "released",
    "tag": "Netflix era",
    "description": "Jessica hunts a serial killer while facing her own choices about being a hero.",
    "poster": "assets/posters/jessica-jones-s3.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Jessica Jones"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "The final Netflix-season epilogue; not needed for the Doomsday thread.",
    "releaseDate": "2019-06-14",
    "section": "mcu-phase-3",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "avengers-endgame",
    "title": "Avengers: Endgame",
    "type": "movie",
    "year": 2019,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "The Road to Infinity War",
    "setting": "2018–2023",
    "status": "released",
    "description": "The surviving Avengers travel through time to undo the Snap and face Thanos one last time.",
    "poster": "assets/posters/avengers-endgame.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Avengers: Endgame"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the Blip, the time heist, and the Multiverse Saga's starting point.",
    "releaseDate": "2019-04-26",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "spider-man-far-from-home",
    "title": "Spider-Man: Far From Home",
    "type": "movie",
    "year": 2019,
    "saga": "The Infinity Saga",
    "phase": "Phase Three",
    "era": "Post-Blip",
    "setting": "2024",
    "status": "released",
    "description": "Peter's European school trip becomes a test of trust against Mysterio.",
    "poster": "assets/posters/spider-man-far-from-home.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man: Far From Home"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Post-Blip Peter, Mysterio, and the identity reveal that leads into No Way Home.",
    "releaseDate": "2019-07-02",
    "section": "mcu-phase-3",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Venom",
    "type": "movie",
    "year": 2018,
    "era": "Sony's Spider-Man Universe",
    "setting": "2018",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Eddie Brock bonds with an alien symbiote and becomes the Lethal Protector.",
    "posterSource": {
      "kind": "wiki",
      "page": "Venom (2018 film)"
    },
    "id": "venom",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "Eddie Brock and the symbiote's origin in Sony's separate universe.",
    "poster": "assets/posters/venom.jpg",
    "releaseDate": "2018-10-05",
    "section": "ssu-part-1",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Venom: Let There Be Carnage",
    "type": "movie",
    "year": 2021,
    "era": "Sony's Spider-Man Universe",
    "setting": "2019",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Eddie and Venom face Cletus Kasady and the symbiote Carnage.",
    "posterSource": {
      "kind": "wiki",
      "page": "Venom: Let There Be Carnage"
    },
    "id": "venom-let-there-be-carnage",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "important",
    "relevanceNote": "Its post-credits scene is the direct Eddie/Venom bridge into No Way Home.",
    "poster": "assets/posters/venom-let-there-be-carnage.jpg",
    "releaseDate": "2021-10-01",
    "section": "ssu-part-1",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "wandavision",
    "title": "WandaVision · Season 1",
    "type": "series",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "The Blip",
    "setting": "2023",
    "status": "released",
    "description": "Wanda and Vision live an idyllic suburban sitcom life hiding a grief-stricken reality.",
    "poster": "assets/posters/wandavision.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "WandaVision"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Wanda's grief, the Scarlet Witch, and the Darkhold lead into Multiverse of Madness.",
    "releaseDate": "2021-01-15",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "the-falcon-and-the-winter-soldier",
    "title": "The Falcon and the Winter Soldier · Season 1",
    "type": "series",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2024",
    "status": "released",
    "description": "Sam Wilson and Bucky Barnes wrestle with Captain America's legacy in a changed world.",
    "poster": "assets/posters/the-falcon-and-the-winter-soldier.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "The Falcon and the Winter Soldier"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Sam becomes Captain America; the shield's legacy feeds Brave New World and Thunderbolts.",
    "releaseDate": "2021-03-19",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "loki-s1",
    "title": "Loki · Season 1",
    "type": "series",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "The Blip",
    "setting": "Outside time",
    "status": "released",
    "tag": "TVA",
    "description": "Loki is taken by the TVA and forced to help hunt a dangerous variant of himself.",
    "poster": "assets/posters/loki-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Loki"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: Sylvie shatters the Sacred Timeline and unleashes the multiverse.",
    "releaseDate": "2021-06-09",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "black-widow",
    "title": "Black Widow",
    "type": "movie",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "The Civil War Aftermath",
    "setting": "2016",
    "status": "released",
    "description": "Natasha Romanoff confronts the family and red-room past she left behind.",
    "poster": "assets/posters/black-widow.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Black Widow (2021 film)"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Natasha's past and Yelena's introduction; direct setup for Thunderbolts.",
    "releaseDate": "2021-07-09",
    "section": "mcu-phase-4",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "shang-chi",
    "title": "Shang-Chi and the Legend of the Ten Rings",
    "type": "movie",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2024",
    "status": "released",
    "description": "Shang-Chi confronts his father's criminal empire and the power of the Ten Rings.",
    "poster": "assets/posters/shang-chi.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Shang-Chi and the Legend of the Ten Rings"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the Ten Rings, Ta Lo, and the Avengers' new power network.",
    "releaseDate": "2021-09-03",
    "section": "mcu-phase-4",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "what-if-s1",
    "title": "What If...? · Season 1",
    "type": "series",
    "animated": true,
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "The Blip",
    "setting": "Alternate realities",
    "status": "released",
    "tag": "Anthology",
    "description": "The Watcher narrates alternate realities where the MCU's biggest moments take different turns.",
    "poster": "assets/posters/what-if-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "What If...?"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "An alternate-universe anthology; useful multiverse texture, not required continuity.",
    "releaseDate": "2021-08-11",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "eternals",
    "title": "Eternals",
    "type": "movie",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2024",
    "status": "released",
    "description": "Immortal beings emerge from the shadows to protect humanity from the Deviants and a cosmic secret.",
    "poster": "assets/posters/eternals.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Eternals (film)"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Celestial scale and cosmic history; relevant texture, but not a required Doomsday thread.",
    "releaseDate": "2021-11-05",
    "section": "mcu-phase-4",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "hawkeye",
    "title": "Hawkeye · Season 1",
    "type": "series",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2024",
    "status": "released",
    "description": "Clint Barton's holiday plans collide with Kate Bishop, the Ronin suit and a deadly conspiracy.",
    "poster": "assets/posters/hawkeye.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Hawkeye"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Kate Bishop, Maya Lopez, and Kingpin join the street-level New York thread.",
    "releaseDate": "2021-11-24",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "spider-man-no-way-home",
    "title": "Spider-Man: No Way Home",
    "type": "movie",
    "year": 2021,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2024",
    "status": "released",
    "description": "A spell gone wrong opens the multiverse and brings old enemies to Peter's world.",
    "poster": "assets/posters/spider-man-no-way-home.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man: No Way Home"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the multiverse crossover that joins three Spider-Man eras.",
    "releaseDate": "2021-12-17",
    "section": "mcu-phase-4",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "moon-knight",
    "title": "Moon Knight · Season 1",
    "type": "series",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "description": "Marc Spector shares a body with a moon god's avatar and struggles to control his identity.",
    "poster": "assets/posters/moon-knight.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Moon Knight"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A self-contained Khonshu mythos with no announced Doomsday connection.",
    "releaseDate": "2022-03-30",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "doctor-strange-multiverse-of-madness",
    "title": "Doctor Strange in the Multiverse of Madness",
    "type": "movie",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "description": "Strange and America Chavez cross alternate realities while a corrupted Wanda hunts them.",
    "poster": "assets/posters/doctor-strange-multiverse-of-madness.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Doctor Strange in the Multiverse of Madness"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: Wanda's turn, the Illuminati, and the multiverse's rules collide.",
    "releaseDate": "2022-05-06",
    "section": "mcu-phase-4",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "ms-marvel",
    "title": "Ms. Marvel · Season 1",
    "type": "series",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "description": "Kamala Khan discovers a family heirloom and a cosmic power tied to her heritage.",
    "poster": "assets/posters/ms-marvel.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Ms. Marvel"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Kamala's origin and the mutant reveal broaden the New Avengers roster.",
    "releaseDate": "2022-06-08",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "thor-love-and-thunder",
    "title": "Thor: Love and Thunder",
    "type": "movie",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "description": "Thor reunites with Jane Foster as Gorr the God Butcher hunts the gods.",
    "poster": "assets/posters/thor-love-and-thunder.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Thor: Love and Thunder"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Gorr and the gods; its end-credits tease is only loosely tied to Doomsday.",
    "releaseDate": "2022-07-08",
    "section": "mcu-phase-4",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "i-am-groot-s1",
    "title": "I Am Groot · Season 1",
    "type": "series",
    "animated": true,
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "The Infinity Stones",
    "setting": "2014",
    "status": "released",
    "tag": "Animated shorts",
    "description": "Baby Groot gets into tiny, wordless adventures between the Guardians' missions.",
    "poster": "assets/posters/i-am-groot-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "I Am Groot"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "Short, charming Groot vignettes with no crossover consequence.",
    "releaseDate": "2022-08-10",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "she-hulk",
    "title": "She-Hulk: Attorney at Law · Season 1",
    "type": "series",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "description": "Jennifer Walters balances being a lawyer with being a superpowered Hulk.",
    "poster": "assets/posters/she-hulk.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "She-Hulk: Attorney at Law"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A legal comedy with a Skaar reveal and a Daredevil cameo; low crossover pressure.",
    "releaseDate": "2022-08-18",
    "section": "mcu-phase-4",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "werewolf-by-night",
    "title": "Werewolf by Night",
    "type": "special",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "tag": "Special presentation",
    "description": "A monster hunter is drawn into a secret ceremony where the prey is not what it seems.",
    "poster": "assets/posters/werewolf-by-night.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Werewolf by Night (TV special)"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A monster-movie special with no direct Doomsday setup.",
    "releaseDate": "2022-10-07",
    "section": "mcu-phase-4",
    "lane": "specials",
    "hidden": false
  },
  {
    "id": "black-panther-wakanda-forever",
    "title": "Black Panther: Wakanda Forever",
    "type": "movie",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "description": "Wakanda grieves T'Challa while facing Namor and a war beneath the sea.",
    "poster": "assets/posters/black-panther-wakanda-forever.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Black Panther: Wakanda Forever"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: Wakanda's succession and Namor's world are central crossover material.",
    "releaseDate": "2022-11-11",
    "section": "mcu-phase-4",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "guardians-holiday-special",
    "title": "The Guardians of the Galaxy Holiday Special",
    "type": "special",
    "year": 2022,
    "saga": "The Multiverse Saga",
    "phase": "Phase Four",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "tag": "Special presentation",
    "description": "The Guardians give Peter Quill a Christmas to remember and welcome Mantis home.",
    "poster": "assets/posters/guardians-holiday-special.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "The Guardians of the Galaxy Holiday Special"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A festive Guardians sidebar; not needed for the Doomsday plot.",
    "releaseDate": "2022-11-25",
    "section": "mcu-phase-4",
    "lane": "specials",
    "hidden": false
  },
  {
    "title": "Spider-Man: Into the Spider-Verse",
    "type": "movie",
    "animated": true,
    "year": 2018,
    "era": "Sony's Spider-Man Universe",
    "setting": "2018",
    "status": "released",
    "tag": "Spider-Verse",
    "description": "Miles Morales becomes Spider-Man as a dimension-spanning team of Spider-People assembles.",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man: Into the Spider-Verse"
    },
    "id": "spider-man-into-the-spider-verse",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "A separate animated Spider-Verse; brilliant multiverse context, not required for Doomsday.",
    "poster": "assets/posters/spider-man-into-the-spider-verse.jpg",
    "releaseDate": "2018-12-14",
    "section": "spider-verse",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Spider-Man: Across the Spider-Verse",
    "type": "movie",
    "animated": true,
    "year": 2023,
    "era": "Sony's Spider-Man Universe",
    "setting": "2023",
    "status": "released",
    "tag": "Spider-Verse",
    "description": "Miles crosses the Spider-Verse and clashes with the Spider Society over canon events.",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man: Across the Spider-Verse"
    },
    "id": "spider-man-across-the-spider-verse",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "Expands the animated Spider-Verse; watch after No Way Home, but not required.",
    "poster": "assets/posters/spider-man-across-the-spider-verse.jpg",
    "releaseDate": "2023-06-02",
    "section": "spider-verse",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Spider-Man: Beyond the Spider-Verse",
    "type": "movie",
    "animated": true,
    "year": 2027,
    "era": "Sony's Spider-Man Universe",
    "setting": "2027",
    "status": "upcoming",
    "releaseNote": "June 18, 2027",
    "tag": "Upcoming · Spider-Verse",
    "description": "The animated Spider-Verse trilogy concludes Miles Morales' multiversal story.",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man: Beyond the Spider-Verse"
    },
    "id": "spider-man-beyond-the-spider-verse",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "The animated Spider-Verse finale; future-facing and separate from Doomsday.",
    "poster": "assets/posters/spider-man-beyond-the-spider-verse.jpg",
    "releaseDate": "2027-06-18",
    "section": "spider-verse",
    "lane": "films",
    "hidden": true
  },
  {
    "title": "Spider-Noir · Season 1",
    "type": "series",
    "year": 2026,
    "era": "Sony's Spider-Man Universe",
    "setting": "1930s",
    "status": "released",
    "tag": "Sony series",
    "description": "A 1930s noir detective story starring an aging, cynical Spider-Man.",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Spider-Noir"
    },
    "id": "spider-noir",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A period-noir Sony side story; completionist multiverse material.",
    "poster": "assets/posters/spider-noir.jpg",
    "releaseDate": "2026-05-25",
    "section": "spider-verse",
    "lane": "series",
    "hidden": false
  },
  {
    "title": "Morbius",
    "type": "movie",
    "year": 2022,
    "era": "Sony's Spider-Man Universe",
    "setting": "2020",
    "status": "released",
    "tag": "Sony legacy",
    "description": "A dying scientist becomes a living vampire after a desperate cure turns monstrous.",
    "posterSource": {
      "kind": "wiki",
      "page": "Morbius (film)"
    },
    "id": "morbius",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A loosely connected Sony antihero film with a much-debated crossover tease.",
    "poster": "assets/posters/morbius.jpg",
    "releaseDate": "2022-04-01",
    "section": "ssu-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Madame Web",
    "type": "movie",
    "year": 2024,
    "era": "Sony's Spider-Man Universe",
    "setting": "2003",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Cassandra Webb gains clairvoyance and protects three future Spider-Women.",
    "posterSource": {
      "kind": "wiki",
      "page": "Madame Web (film)"
    },
    "id": "madame-web",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A standalone Sony origin with little connection to the main crossover.",
    "poster": "assets/posters/madame-web.jpg",
    "releaseDate": "2024-02-14",
    "section": "ssu-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Venom: The Last Dance",
    "type": "movie",
    "year": 2024,
    "era": "Sony's Spider-Man Universe",
    "setting": "2019–2020",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Eddie and Venom go on the run in a final road trip that closes their trilogy.",
    "posterSource": {
      "kind": "wiki",
      "page": "Venom: The Last Dance"
    },
    "id": "venom-the-last-dance",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "Closes the Venom trilogy; useful for Eddie's side of the Sony universe.",
    "poster": "assets/posters/venom-the-last-dance.jpg",
    "releaseDate": "2024-10-25",
    "section": "ssu-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Kraven the Hunter",
    "type": "movie",
    "year": 2024,
    "era": "Sony's Spider-Man Universe",
    "setting": "2024",
    "status": "released",
    "tag": "Sony legacy",
    "description": "Sergei Kravinoff becomes a ruthless hunter and turns on his criminal father.",
    "posterSource": {
      "kind": "wiki",
      "page": "Kraven the Hunter (film)"
    },
    "id": "kraven-the-hunter",
    "phase": null,
    "universe": "sony",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A standalone Sony villain origin; not required for the Doomsday thread.",
    "poster": "assets/posters/kraven-the-hunter.jpg",
    "releaseDate": "2024-12-13",
    "section": "ssu-part-2",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "ant-man-and-the-wasp-quantumania",
    "title": "Ant-Man and the Wasp: Quantumania",
    "type": "movie",
    "year": 2023,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "2026",
    "status": "released",
    "description": "Scott and Cassie are pulled into the Quantum Realm and face Kang the Conqueror.",
    "poster": "assets/posters/ant-man-and-the-wasp-quantumania.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Ant-Man and the Wasp: Quantumania"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Introduces Kang and the Quantum Realm's multiversal threat.",
    "releaseDate": "2023-02-17",
    "section": "mcu-phase-5",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "guardians-of-the-galaxy-vol-3",
    "title": "Guardians of the Galaxy Vol. 3",
    "type": "movie",
    "year": 2023,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "2026",
    "status": "released",
    "description": "The Guardians race to save Rocket while confronting the High Evolutionary and their own pasts.",
    "poster": "assets/posters/guardians-of-the-galaxy-vol-3.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Guardians of the Galaxy Vol. 3"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Rocket's origin and the Guardians' farewell; a major Phase Five character chapter.",
    "releaseDate": "2023-05-05",
    "section": "mcu-phase-5",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "secret-invasion",
    "title": "Secret Invasion · Season 1",
    "type": "series",
    "year": 2023,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "2026",
    "status": "released",
    "description": "Nick Fury uncovers a Skrull plot to take over Earth from within.",
    "poster": "assets/posters/secret-invasion.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Secret Invasion"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A Fury/Skrull conspiracy that has little direct payoff in the Doomsday build so far.",
    "releaseDate": "2023-06-21",
    "section": "mcu-phase-5",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "i-am-groot-s2",
    "title": "I Am Groot · Season 2",
    "type": "series",
    "animated": true,
    "year": 2023,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Infinity Stones",
    "setting": "2014",
    "status": "released",
    "tag": "Animated shorts",
    "description": "Baby Groot returns for another batch of short, mischievous adventures.",
    "poster": "assets/posters/i-am-groot-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "I Am Groot"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "More short Groot vignettes; pure completionist viewing.",
    "releaseDate": "2023-09-06",
    "section": "mcu-phase-5",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "loki-s2",
    "title": "Loki · Season 2",
    "type": "series",
    "year": 2023,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "Outside time",
    "status": "released",
    "tag": "TVA",
    "description": "Loki and the TVA fight to save the branching timelines from collapsing.",
    "poster": "assets/posters/loki-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Loki"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: Loki becomes the multiverse's anchor and the TVA is remade.",
    "releaseDate": "2023-10-05",
    "section": "mcu-phase-5",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "the-marvels",
    "title": "The Marvels",
    "type": "movie",
    "year": 2023,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "2026",
    "status": "released",
    "description": "Carol Danvers, Monica Rambeau and Kamala Khan become entangled by their powers.",
    "poster": "assets/posters/the-marvels.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "The Marvels"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Monica's universe jump and the X-Men tease are key multiverse connective tissue.",
    "releaseDate": "2023-11-10",
    "section": "mcu-phase-5",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "what-if-s2",
    "title": "What If...? · Season 2",
    "type": "series",
    "animated": true,
    "year": 2023,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "2023–2024",
    "status": "released",
    "tag": "Animated anthology",
    "description": "The final two animated seasons of alternate-universe stories, including the culmination of the Watcher's multiverse anthology.",
    "poster": "assets/posters/what-if-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "What If...?"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "Both later What If seasons are an anthology sidebar; included for completeness.",
    "note": "Season 2 of 3",
    "releaseDate": "2023-12-22",
    "section": "mcu-phase-5",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "echo",
    "title": "Echo · Season 1",
    "type": "series",
    "year": 2024,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "Post-Blip",
    "setting": "2025",
    "status": "released",
    "description": "Maya Lopez returns home to reconnect with her roots and defy Wilson Fisk.",
    "poster": "assets/posters/echo.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Echo"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "Maya Lopez's street-level origin and Kingpin fallout; useful, not required.",
    "releaseDate": "2024-01-09",
    "section": "mcu-phase-5",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "deadpool-and-wolverine",
    "title": "Deadpool & Wolverine",
    "type": "movie",
    "year": 2024,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "Multiverse / TVA",
    "status": "released",
    "tag": "Multiverse",
    "description": "Deadpool drags Wolverine across the multiverse to save his world from the TVA.",
    "poster": "assets/posters/deadpool-and-wolverine.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Deadpool & Wolverine"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: the Fox legacy, TVA, and multiverse collide around Wade and Logan.",
    "releaseDate": "2024-07-26",
    "section": "mcu-phase-5",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "agatha-all-along",
    "title": "Agatha All Along · Season 1",
    "type": "series",
    "year": 2024,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The Multiverse Saga",
    "setting": "2026",
    "status": "released",
    "description": "Agatha Harkness walks a magical road with a new coven to regain what she lost.",
    "poster": "assets/posters/agatha-all-along.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Agatha All Along"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Wanda's son and the Witches' Road keep the Scarlet Witch thread alive.",
    "releaseDate": "2024-09-18",
    "section": "mcu-phase-5",
    "lane": "series",
    "hidden": false
  },
  {
    "title": "What If...? · Season 3",
    "type": "series",
    "animated": true,
    "year": 2024,
    "status": "released",
    "description": "The Watcher's final animated anthology season closes out the multiverse's alternate-story experiment.",
    "poster": "assets/posters/what-if-s3.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "What If...?"
    },
    "relevance": "optional",
    "relevanceNote": "Animated anthology sidebar; included for completeness.",
    "setting": "2024",
    "era": "The Multiverse Saga",
    "tag": "Animated anthology",
    "logo": false,
    "note": "Season 3 of 3",
    "id": "what-if-s3",
    "releaseDate": "2024-12-22",
    "section": "mcu-phase-5",
    "lane": "series",
    "universe": "mcu",
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "hidden": false
  },
  {
    "title": "Your Friendly Neighborhood Spider-Man · Season 1",
    "type": "series",
    "animated": true,
    "year": 2025,
    "status": "released",
    "description": "An alternate-Earth Peter Parker starts high school, interns for Norman Osborn, and learns what it costs to be Spider-Man.",
    "poster": "assets/posters/yfnsm-s1.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Your Friendly Neighborhood Spider-Man season 1"
    },
    "relevance": "optional",
    "relevanceNote": "An animated alternate-Earth sidebar; hidden by default because the user's canonical list omits it.",
    "setting": "2025",
    "era": "The Multiverse Saga",
    "tag": "Animated alternate Earth",
    "id": "yfnsm-s1",
    "releaseDate": "2025-01-29",
    "section": "mcu-phase-5",
    "lane": "series",
    "universe": "mcu",
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "hidden": true
  },
  {
    "id": "captain-america-brave-new-world",
    "title": "Captain America: Brave New World",
    "type": "movie",
    "year": 2025,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The New Avengers",
    "setting": "2027",
    "status": "released",
    "description": "Sam Wilson takes on the mantle of Captain America and uncovers a conspiracy inside the White House.",
    "poster": "assets/posters/captain-america-brave-new-world.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Captain America: Brave New World"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: Sam's Captain America era and the Adamantium conflict.",
    "releaseDate": "2025-02-14",
    "section": "mcu-phase-5",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "daredevil-born-again-s1",
    "title": "Daredevil: Born Again · Season 1",
    "type": "series",
    "year": 2025,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The New Avengers",
    "setting": "2027",
    "status": "released",
    "description": "Matt Murdock and Wilson Fisk return to New York on opposite sides of a changing city.",
    "poster": "assets/posters/daredevil-born-again-s1.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Daredevil: Born Again"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Matt Murdock and Wilson Fisk return in the new street-level New York era.",
    "releaseDate": "2025-03-04",
    "section": "mcu-phase-5",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "thunderbolts",
    "title": "Thunderbolts*",
    "type": "movie",
    "year": 2025,
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "era": "The New Avengers",
    "setting": "2027",
    "status": "released",
    "description": "A reluctant team of misfits and former villains find themselves working together.",
    "poster": "assets/posters/thunderbolts.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Thunderbolts*"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: Yelena, Bucky, and the New Avengers' uneasy team-up.",
    "releaseDate": "2025-05-02",
    "section": "mcu-phase-5",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Ironheart",
    "type": "series",
    "year": 2025,
    "status": "released",
    "description": "Riri Williams returns to Chicago and builds a new armored identity while tangled up with Parker Robbins and the Hood.",
    "poster": "assets/posters/ironheart.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Ironheart (miniseries)"
    },
    "relevance": "important",
    "relevanceNote": "Riri Williams' solo follow-up to Black Panther: Wakanda Forever and a Phase Five finale.",
    "setting": "2025",
    "era": "The Multiverse Saga",
    "tag": "Phase Five finale",
    "logo": false,
    "id": "ironheart",
    "releaseDate": "2025-06-24",
    "section": "mcu-phase-5",
    "lane": "series",
    "universe": "mcu",
    "saga": "The Multiverse Saga",
    "phase": "Phase Five",
    "hidden": false
  },
  {
    "id": "fantastic-four-first-steps",
    "title": "The Fantastic Four: First Steps",
    "type": "movie",
    "year": 2025,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "Alternate 1960s",
    "status": "released",
    "tag": "Alternate universe",
    "description": "Marvel's First Family faces Galactus in a retro-futuristic alternate 1960s.",
    "poster": "assets/posters/fantastic-four-first-steps.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "The Fantastic Four: First Steps"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "Source red marker: Marvel's First Family enters the main multiverse era.",
    "releaseDate": "2025-07-25",
    "section": "mcu-phase-6",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "eyes-of-wakanda",
    "title": "Eyes of Wakanda",
    "type": "series",
    "animated": true,
    "year": 2025,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "Ancient History",
    "setting": "1260 BC – 1896",
    "status": "released",
    "tag": "Animated anthology",
    "description": "Animated anthology tracing Wakandan warriors across centuries as they guard the nation's vibranium.",
    "poster": "assets/posters/eyes-of-wakanda.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Eyes of Wakanda"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "An animated Wakandan anthology; historical texture, not required continuity.",
    "releaseDate": "2025-08-01",
    "section": "mcu-phase-6",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "marvel-zombies",
    "title": "Marvel Zombies · Season 1",
    "type": "series",
    "animated": true,
    "year": 2025,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The Blip",
    "setting": "Alternate reality",
    "status": "released",
    "tag": "Alternate reality",
    "description": "An animated branch where a zombie plague turns Earth's heroes into the undead.",
    "poster": "assets/posters/marvel-zombies.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Marvel Zombies"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "An animated alternate-universe horror story; completionist multiverse material.",
    "releaseDate": "2025-09-24",
    "section": "mcu-phase-6",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "wonder-man",
    "title": "Wonder Man · Season 1",
    "type": "series",
    "year": 2026,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "2026",
    "status": "released",
    "description": "Simon Williams navigates Hollywood, superpowers and a very complicated identity.",
    "poster": "assets/posters/wonder-man.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Wonder Man"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A Hollywood satire introducing Simon Williams; not yet a core Doomsday thread.",
    "releaseDate": "2026-01-27",
    "section": "mcu-phase-6",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "daredevil-born-again-s2",
    "title": "Daredevil: Born Again · Season 2",
    "type": "series",
    "year": 2026,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "2027",
    "status": "released",
    "description": "Matt and Fisk's war for New York escalates as old enemies return.",
    "poster": "assets/posters/daredevil-born-again-s2.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "Daredevil: Born Again"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Continues Matt and Fisk's New York war; useful for the street-level corner.",
    "releaseDate": "2026-03-24",
    "section": "mcu-phase-6",
    "lane": "series",
    "hidden": false
  },
  {
    "id": "the-punisher-one-last-kill",
    "title": "The Punisher: One Last Kill",
    "type": "special",
    "year": 2026,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "2027",
    "status": "released",
    "tag": "Special presentation",
    "description": "Frank Castle is drawn back into the fight for one final, personal mission.",
    "poster": "assets/posters/the-punisher-one-last-kill.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "The Punisher: One Last Kill"
    },
    "universe": "mcu",
    "relevance": "optional",
    "relevanceNote": "A Frank Castle special; completionist street-level material.",
    "releaseDate": "2026-05-12",
    "section": "mcu-phase-6",
    "lane": "specials",
    "hidden": false
  },
  {
    "id": "spider-man-brand-new-day",
    "title": "Spider-Man: Brand New Day",
    "type": "movie",
    "year": 2026,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "2028",
    "status": "released",
    "tag": "Sony co-production",
    "description": "Peter Parker starts over in a world that no longer remembers him.",
    "poster": "assets/posters/spider-man-brand-new-day.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Spider-Man: Brand New Day"
    },
    "universe": "mcu",
    "relevance": "important",
    "relevanceNote": "Peter's post-No Way Home restart is a major thread in the Doomsday build.",
    "releaseDate": "2026-07-31",
    "section": "mcu-phase-6",
    "lane": "films",
    "hidden": false
  },
  {
    "id": "visionquest",
    "title": "Vision Quest · Season 1",
    "type": "series",
    "year": 2026,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "2025–2026",
    "status": "released",
    "description": "Vision searches for meaning and a new purpose after the events of WandaVision.",
    "poster": "assets/posters/visionquest.jpg",
    "posterSource": {
      "kind": "tvmaze",
      "query": "VisionQuest"
    },
    "universe": "mcu",
    "relevance": "context",
    "relevanceNote": "Vision's next chapter follows WandaVision and keeps the synthezoid thread alive.",
    "releaseDate": "2026-10-13",
    "section": "mcu-phase-6",
    "lane": "series",
    "hidden": false
  },
  {
    "title": "Your Friendly Neighborhood Spider-Man · Season 2",
    "type": "series",
    "animated": true,
    "year": 2027,
    "status": "upcoming",
    "description": "Peter Parker's alternate-Earth animated story continues in the second season of the Friendly Neighborhood saga.",
    "poster": "assets/posters/yfnsm-s2.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Your Friendly Neighborhood Spider-Man season 2"
    },
    "relevance": "optional",
    "relevanceNote": "Animated alternate-Earth sidebar arriving after the current Phase Six film slate.",
    "setting": "2027",
    "era": "The Multiverse Saga",
    "tag": "Animated alternate Earth",
    "releaseNote": "January 13, 2027",
    "id": "yfnsm-s2",
    "releaseDate": "2027-01-13",
    "section": "mcu-phase-6",
    "lane": "series",
    "universe": "mcu",
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "hidden": false
  },
  {
    "id": "avengers-doomsday",
    "title": "Avengers: Doomsday",
    "type": "movie",
    "year": 2026,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "TBA",
    "status": "upcoming",
    "releaseNote": "December 18, 2026",
    "tag": "Upcoming",
    "description": "Earth's heroes face Doctor Doom as the multiverse threatens to collide.",
    "poster": "assets/posters/avengers-doomsday.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Avengers: Doomsday"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "The destination: heroes from every corner of the multiverse face Doctor Doom.",
    "releaseDate": "2026-12-18",
    "section": "mcu-phase-6",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Daredevil: Born Again · Season 3",
    "type": "series",
    "year": 2027,
    "status": "upcoming",
    "description": "Matt Murdock's final season picks up with the mayor of New York City and a power vacuum in the streets.",
    "poster": "assets/posters/daredevil-born-again-s3.svg",
    "posterSource": {
      "kind": "custom"
    },
    "relevance": "important",
    "relevanceNote": "The final season of the Daredevil: Born Again storyline.",
    "setting": "2027",
    "era": "The Multiverse Saga",
    "tag": "Final season",
    "releaseNote": "March 2027",
    "logo": false,
    "id": "daredevil-born-again-s3",
    "releaseDate": "2027-03-01",
    "section": "mcu-phase-6",
    "lane": "series",
    "universe": "mcu",
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "hidden": false
  },
  {
    "id": "avengers-secret-wars",
    "title": "Avengers: Secret Wars",
    "type": "movie",
    "year": 2027,
    "saga": "The Multiverse Saga",
    "phase": "Phase Six",
    "era": "The New Avengers",
    "setting": "TBA",
    "status": "upcoming",
    "releaseNote": "December 17, 2027",
    "tag": "Upcoming",
    "description": "The Multiverse Saga reaches its climactic battle for the fate of every reality.",
    "poster": "assets/posters/avengers-secret-wars.jpg",
    "posterSource": {
      "kind": "wiki",
      "page": "Avengers: Secret Wars"
    },
    "universe": "mcu",
    "relevance": "essential",
    "relevanceNote": "The Multiverse Saga's finale and the reason this timeline exists.",
    "releaseDate": "2027-12-17",
    "section": "mcu-phase-6",
    "lane": "films",
    "hidden": false
  },
  {
    "title": "Blade",
    "type": "movie",
    "year": 1998,
    "era": "Blade Universe",
    "setting": "1998",
    "status": "released",
    "tag": "Blade legacy",
    "description": "The half-vampire Blade hunts the vampire underworld and its rising leader.",
    "posterSource": {
      "kind": "wiki",
      "page": "Blade (1998 film)"
    },
    "id": "blade",
    "phase": null,
    "universe": "blade",
    "saga": "Legacy Universes",
    "relevance": "context",
    "relevanceNote": "Wesley Snipes' Blade returns in Deadpool & Wolverine; the solo film gives him context.",
    "poster": "assets/posters/blade.jpg",
    "releaseDate": "1998-08-21",
    "section": "blade",
    "lane": "films",
    "hidden": true
  },
  {
    "title": "Blade II",
    "type": "movie",
    "year": 2002,
    "era": "Blade Universe",
    "setting": "2002",
    "status": "released",
    "tag": "Blade legacy",
    "description": "Blade joins a vampire strike team against a new, evolved threat.",
    "posterSource": {
      "kind": "wiki",
      "page": "Blade II"
    },
    "id": "blade-ii",
    "phase": null,
    "universe": "blade",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "A strong sequel, but not required for the Deadpool & Wolverine cameo.",
    "poster": "assets/posters/blade-ii.jpg",
    "releaseDate": "2002-03-22",
    "section": "blade",
    "lane": "films",
    "hidden": true
  },
  {
    "title": "Blade: Trinity",
    "type": "movie",
    "year": 2004,
    "era": "Blade Universe",
    "setting": "2004",
    "status": "released",
    "tag": "Blade legacy",
    "description": "Blade teams with the Nightstalkers against Dracula and the vampire establishment.",
    "posterSource": {
      "kind": "wiki",
      "page": "Blade: Trinity"
    },
    "id": "blade-trinity",
    "phase": null,
    "universe": "blade",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "The final original Blade film; legacy completionist material.",
    "poster": "assets/posters/blade-trinity.jpg",
    "releaseDate": "2004-12-08",
    "section": "blade",
    "lane": "films",
    "hidden": true
  },
  {
    "title": "Ghost Rider",
    "type": "movie",
    "year": 2007,
    "era": "Ghost Rider Universe",
    "setting": "2007",
    "status": "released",
    "tag": "Ghost Rider legacy",
    "description": "Johnny Blaze becomes the Ghost Rider and faces Blackheart and Mephistopheles.",
    "posterSource": {
      "kind": "wiki",
      "page": "Ghost Rider (2007 film)"
    },
    "id": "ghost-rider",
    "phase": null,
    "universe": "ghost-rider",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "Nic Cage's Ghost Rider; a legacy sidebar with no confirmed Doomsday role.",
    "poster": "assets/posters/ghost-rider.jpg",
    "releaseDate": "2007-02-16",
    "section": "ghost-rider",
    "lane": "films",
    "hidden": true
  },
  {
    "title": "Ghost Rider: Spirit of Vengeance",
    "type": "movie",
    "year": 2012,
    "era": "Ghost Rider Universe",
    "setting": "2011",
    "status": "released",
    "tag": "Ghost Rider legacy",
    "description": "Johnny Blaze fights to stop the devil's son from taking human form.",
    "posterSource": {
      "kind": "wiki",
      "page": "Ghost Rider: Spirit of Vengeance"
    },
    "id": "ghost-rider-spirit-of-vengeance",
    "phase": null,
    "universe": "ghost-rider",
    "saga": "Legacy Universes",
    "relevance": "optional",
    "relevanceNote": "The Ghost Rider sequel; included for a complete legacy timeline.",
    "poster": "assets/posters/ghost-rider-spirit-of-vengeance.jpg",
    "releaseDate": "2012-02-17",
    "section": "ghost-rider",
    "lane": "films",
    "hidden": true
  }
];

const MCU_RUNTIME_DATA = {
  "x-men": {
    "runtime": 104,
    "episodeCount": 1
  },
  "x2": {
    "runtime": 133,
    "episodeCount": 1
  },
  "x-men-the-last-stand": {
    "runtime": 104,
    "episodeCount": 1
  },
  "spider-man-2002": {
    "runtime": 121,
    "episodeCount": 1
  },
  "spider-man-2": {
    "runtime": 127,
    "episodeCount": 1
  },
  "spider-man-3": {
    "runtime": 139,
    "episodeCount": 1
  },
  "daredevil-2003": {
    "runtime": 103,
    "episodeCount": 1
  },
  "elektra": {
    "runtime": 97,
    "episodeCount": 1
  },
  "fantastic-four-2005": {
    "runtime": 106,
    "episodeCount": 1
  },
  "fantastic-four-rise-of-the-silver-surfer": {
    "runtime": 92,
    "episodeCount": 1
  },
  "iron-man": {
    "runtime": 126,
    "episodeCount": 1
  },
  "the-incredible-hulk": {
    "runtime": 112,
    "episodeCount": 1
  },
  "the-consultant": {
    "runtime": 4,
    "episodeCount": 1
  },
  "iron-man-2": {
    "runtime": 125,
    "episodeCount": 1
  },
  "a-funny-thing-happened": {
    "runtime": 4,
    "episodeCount": 1
  },
  "thor": {
    "runtime": 114,
    "episodeCount": 1
  },
  "captain-america-the-first-avenger": {
    "runtime": 124,
    "episodeCount": 1
  },
  "agent-carter-one-shot": {
    "runtime": 15,
    "episodeCount": 1
  },
  "the-avengers": {
    "runtime": 143,
    "episodeCount": 1
  },
  "item-47": {
    "runtime": 12,
    "episodeCount": 1
  },
  "x-men-origins-wolverine": {
    "runtime": 107,
    "episodeCount": 1
  },
  "x-men-first-class": {
    "runtime": 132,
    "episodeCount": 1
  },
  "the-wolverine": {
    "runtime": 126,
    "episodeCount": 1
  },
  "x-men-days-of-future-past": {
    "runtime": 131,
    "episodeCount": 1
  },
  "the-amazing-spider-man": {
    "runtime": 136,
    "episodeCount": 1
  },
  "the-amazing-spider-man-2": {
    "runtime": 142,
    "episodeCount": 1
  },
  "fantastic-four-2015": {
    "runtime": 100,
    "episodeCount": 1
  },
  "iron-man-3": {
    "runtime": 130,
    "episodeCount": 1
  },
  "all-hail-the-king": {
    "runtime": 14,
    "episodeCount": 1
  },
  "thor-the-dark-world": {
    "runtime": 112,
    "episodeCount": 1
  },
  "captain-america-the-winter-soldier": {
    "runtime": 136,
    "episodeCount": 1
  },
  "guardians-of-the-galaxy": {
    "runtime": 122,
    "episodeCount": 1
  },
  "daredevil-s1": {
    "runtime": 780,
    "episodeCount": 13
  },
  "avengers-age-of-ultron": {
    "runtime": 141,
    "episodeCount": 1
  },
  "ant-man": {
    "runtime": 117,
    "episodeCount": 1
  },
  "jessica-jones-s1": {
    "runtime": 772,
    "episodeCount": 13
  },
  "deadpool": {
    "runtime": 108,
    "episodeCount": 1
  },
  "x-men-apocalypse": {
    "runtime": 144,
    "episodeCount": 1
  },
  "logan": {
    "runtime": 137,
    "episodeCount": 1
  },
  "deadpool-2": {
    "runtime": 119,
    "episodeCount": 1
  },
  "dark-phoenix": {
    "runtime": 114,
    "episodeCount": 1
  },
  "the-new-mutants": {
    "runtime": 94,
    "episodeCount": 1
  },
  "daredevil-s2": {
    "runtime": 711,
    "episodeCount": 13
  },
  "captain-america-civil-war": {
    "runtime": 147,
    "episodeCount": 1
  },
  "luke-cage-s1": {
    "runtime": 756,
    "episodeCount": 13
  },
  "doctor-strange": {
    "runtime": 115,
    "episodeCount": 1
  },
  "iron-fist-s1": {
    "runtime": 718,
    "episodeCount": 13
  },
  "guardians-of-the-galaxy-vol-2": {
    "runtime": 136,
    "episodeCount": 1
  },
  "spider-man-homecoming": {
    "runtime": 133,
    "episodeCount": 1
  },
  "the-defenders": {
    "runtime": 401,
    "episodeCount": 8
  },
  "thor-ragnarok": {
    "runtime": 130,
    "episodeCount": 1
  },
  "the-punisher-s1": {
    "runtime": 723,
    "episodeCount": 13
  },
  "black-panther": {
    "runtime": 134,
    "episodeCount": 1
  },
  "jessica-jones-s2": {
    "runtime": 673,
    "episodeCount": 13
  },
  "avengers-infinity-war": {
    "runtime": 149,
    "episodeCount": 1
  },
  "luke-cage-s2": {
    "runtime": 764,
    "episodeCount": 13
  },
  "ant-man-and-the-wasp": {
    "runtime": 118,
    "episodeCount": 1
  },
  "iron-fist-s2": {
    "runtime": 526,
    "episodeCount": 10
  },
  "daredevil-s3": {
    "runtime": 669,
    "episodeCount": 13
  },
  "the-punisher-s2": {
    "runtime": 690,
    "episodeCount": 13
  },
  "captain-marvel": {
    "runtime": 124,
    "episodeCount": 1
  },
  "jessica-jones-s3": {
    "runtime": 660,
    "episodeCount": 13
  },
  "avengers-endgame": {
    "runtime": 181,
    "episodeCount": 1
  },
  "spider-man-far-from-home": {
    "runtime": 129,
    "episodeCount": 1
  },
  "venom": {
    "runtime": 112,
    "episodeCount": 1
  },
  "venom-let-there-be-carnage": {
    "runtime": 97,
    "episodeCount": 1
  },
  "wandavision": {
    "runtime": 321,
    "episodeCount": 9
  },
  "the-falcon-and-the-winter-soldier": {
    "runtime": 302,
    "episodeCount": 6
  },
  "loki-s1": {
    "runtime": 285,
    "episodeCount": 6
  },
  "black-widow": {
    "runtime": 134,
    "episodeCount": 1
  },
  "shang-chi": {
    "runtime": 132,
    "episodeCount": 1
  },
  "what-if-s1": {
    "runtime": 294,
    "episodeCount": 9
  },
  "eternals": {
    "runtime": 156,
    "episodeCount": 1
  },
  "hawkeye": {
    "runtime": 288,
    "episodeCount": 6
  },
  "spider-man-no-way-home": {
    "runtime": 148,
    "episodeCount": 1
  },
  "moon-knight": {
    "runtime": 298,
    "episodeCount": 6
  },
  "doctor-strange-multiverse-of-madness": {
    "runtime": 126,
    "episodeCount": 1
  },
  "ms-marvel": {
    "runtime": 275,
    "episodeCount": 6
  },
  "thor-love-and-thunder": {
    "runtime": 119,
    "episodeCount": 1
  },
  "i-am-groot-s1": {
    "runtime": 20,
    "episodeCount": 5
  },
  "she-hulk": {
    "runtime": 296,
    "episodeCount": 9
  },
  "werewolf-by-night": {
    "runtime": 53,
    "episodeCount": 1
  },
  "black-panther-wakanda-forever": {
    "runtime": 161,
    "episodeCount": 1
  },
  "guardians-holiday-special": {
    "runtime": 42,
    "episodeCount": 1
  },
  "spider-man-into-the-spider-verse": {
    "runtime": 117,
    "episodeCount": 1
  },
  "spider-man-across-the-spider-verse": {
    "runtime": 140,
    "episodeCount": 1
  },
  "spider-man-beyond-the-spider-verse": {
    "episodeCount": 1
  },
  "spider-noir": {
    "runtime": 370,
    "episodeCount": 8
  },
  "morbius": {
    "runtime": 104,
    "episodeCount": 1
  },
  "madame-web": {
    "runtime": 116,
    "episodeCount": 1
  },
  "venom-the-last-dance": {
    "runtime": 109,
    "episodeCount": 1
  },
  "kraven-the-hunter": {
    "runtime": 127,
    "episodeCount": 1
  },
  "ant-man-and-the-wasp-quantumania": {
    "runtime": 124,
    "episodeCount": 1
  },
  "guardians-of-the-galaxy-vol-3": {
    "runtime": 150,
    "episodeCount": 1
  },
  "secret-invasion": {
    "runtime": 264,
    "episodeCount": 6
  },
  "i-am-groot-s2": {
    "runtime": 23,
    "episodeCount": 5
  },
  "loki-s2": {
    "runtime": 309,
    "episodeCount": 6
  },
  "the-marvels": {
    "runtime": 105,
    "episodeCount": 1
  },
  "what-if-s2": {
    "runtime": 268,
    "episodeCount": 9,
    "note": "Season 2 of 3"
  },
  "echo": {
    "runtime": 203,
    "episodeCount": 5
  },
  "deadpool-and-wolverine": {
    "runtime": 128,
    "episodeCount": 1
  },
  "agatha-all-along": {
    "runtime": 359,
    "episodeCount": 9
  },
  "what-if-s3": {
    "runtime": 238,
    "episodeCount": 8,
    "note": "Season 3 of 3"
  },
  "yfnsm-s1": {
    "runtime": 308,
    "episodeCount": 10
  },
  "captain-america-brave-new-world": {
    "runtime": 118,
    "episodeCount": 1
  },
  "daredevil-born-again-s1": {
    "runtime": 429,
    "episodeCount": 9
  },
  "thunderbolts": {
    "runtime": 127,
    "episodeCount": 1
  },
  "ironheart": {
    "runtime": 289,
    "episodeCount": 6
  },
  "fantastic-four-first-steps": {
    "runtime": 114,
    "episodeCount": 1
  },
  "eyes-of-wakanda": {
    "runtime": 121,
    "episodeCount": 4
  },
  "marvel-zombies": {
    "runtime": 133,
    "episodeCount": 4
  },
  "wonder-man": {
    "runtime": 265,
    "episodeCount": 8
  },
  "daredevil-born-again-s2": {
    "runtime": 389,
    "episodeCount": 8
  },
  "the-punisher-one-last-kill": {
    "runtime": 51,
    "episodeCount": 1
  },
  "spider-man-brand-new-day": {
    "runtime": 145,
    "episodeCount": 1
  },
  "visionquest": {
    "runtime": 411,
    "episodeCount": 8
  },
  "yfnsm-s2": {},
  "avengers-doomsday": {
    "episodeCount": 1
  },
  "daredevil-born-again-s3": {
    "episodeCount": 8
  },
  "avengers-secret-wars": {
    "episodeCount": 1
  },
  "blade": {
    "runtime": 120,
    "episodeCount": 1
  },
  "blade-ii": {
    "runtime": 117,
    "episodeCount": 1
  },
  "blade-trinity": {
    "runtime": 113,
    "episodeCount": 1
  },
  "ghost-rider": {
    "runtime": 110,
    "episodeCount": 1
  },
  "ghost-rider-spirit-of-vengeance": {
    "runtime": 95,
    "episodeCount": 1
  }
};

MCU_TIMELINE.forEach((item) => {
  const runtime = MCU_RUNTIME_DATA[item.id];
  if (runtime) {
    Object.assign(item, runtime);
  }
});
