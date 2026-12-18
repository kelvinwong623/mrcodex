/**
 * Verified Marvel Rivals competitive map catalog (Season 11.5) and terrain/archetype meta profiles.
 * Map IDs, names, modes, and artwork URLs match the official 17-map competitive rotation.
 */

export const MAP_MODES = ['Convoy', 'Convergence', 'Domination'];

export const COMPETITIVE_MAPS = [
  // ================= CONVOY (6) =================
  {
    id: 'midtown',
    officialId: '1291',
    name: 'Midtown',
    region: 'Empire of Eternal Night',
    mode: 'Convoy',
    image: 'https://rivalsvision.com/static/game/img-map-midtown-640-2ba931.webp',
    favoredArchetypes: ['Brawl', 'Bunker', 'Anti-Dive'],
    disfavoredArchetypes: [],
    priorityBanIds: ['doctor-strange', 'peni-parker', 'namor', 'dracula'],
    strongHeroes: [
      'doctor-strange',
      'magneto',
      'dracula',
      'the-punisher',
      'namor',
      'squirrel-girl',
      'cloak-and-dagger',
      'rocket-raccoon'
    ],
    draftTip: 'Narrow gothic avenues & destructible chokes reward shield frontlines, Doctor Strange portals, and hall spam.'
  },
  {
    id: 'spider-islands',
    officialId: '1245',
    name: 'Spider-Islands',
    region: 'Tokyo 2099',
    mode: 'Convoy',
    image: 'https://rivalsvision.com/static/game/img-map-tokyowebworld-spiderisland-640-d61043.webp',
    favoredArchetypes: ['Dive', 'Poke', 'Brawl'],
    disfavoredArchetypes: ['Bunker'],
    priorityBanIds: ['spider-man', 'hela', 'venom', 'devil-dinosaur'],
    strongHeroes: [
      'venom',
      'thor',
      'spider-man',
      'hela',
      'psylocke',
      'iron-man',
      'loki',
      'luna-snow'
    ],
    draftTip: 'Open vertical web bridges & high roofs strongly favor Dive finishers and high-ground Hitscan/Flyers.'
  },
  {
    id: 'yggdrasill-path',
    officialId: '1231',
    name: 'Yggdrasill Path',
    region: 'Yggsgard',
    mode: 'Convoy',
    image: 'https://rivalsvision.com/static/game/img-map-yggdrasil-640-f65392.webp',
    favoredArchetypes: ['Poke', 'Bunker', 'Anti-Dive'],
    disfavoredArchetypes: [],
    priorityBanIds: ['hela', 'hawkeye', 'peni-parker', 'magneto'],
    strongHeroes: [
      'magneto',
      'peni-parker',
      'hela',
      'hawkeye',
      'the-punisher',
      'namor',
      'invisible-woman',
      'rocket-raccoon'
    ],
    draftTip: 'Long Asgardian bridge sightlines & overhead arches favor Poke damage, shields, and nested lane control.'
  },
  {
    id: 'arakko',
    officialId: '1311',
    name: 'Arakko',
    region: 'Hellfire Gala',
    mode: 'Convoy',
    image: 'https://rivalsvision.com/static/game/img-map-hellfiregala-arakko-640-ba902b.webp',
    favoredArchetypes: ['Poke', 'Dive', 'Sustain'],
    disfavoredArchetypes: [],
    priorityBanIds: ['iron-man', 'storm', 'psylocke', 'hela'],
    strongHeroes: [
      'angela',
      'magneto',
      'iron-man',
      'storm',
      'psylocke',
      'star-lord',
      'loki',
      'ultron'
    ],
    draftTip: 'Layered biotech walkways and long split angles boost vertical flyers, mobile shooters, and elevated supports.'
  },
  {
    id: 'museum-of-contemplation',
    officialId: '1418',
    name: 'Museum of Contemplation',
    region: "Collector's Museum",
    mode: 'Convoy',
    image: 'https://rivalsvision.com/static/game/img-map-museum-collectorpark-640-49080e.webp',
    favoredArchetypes: ['Brawl', 'Anti-Dive', 'Sustain'],
    disfavoredArchetypes: ['Poke'],
    priorityBanIds: ['groot', 'peni-parker', 'dracula', 'magik'],
    strongHeroes: [
      'groot',
      'the-thing',
      'dracula',
      'magik',
      'namor',
      'peni-parker',
      'cloak-and-dagger',
      'mantis'
    ],
    draftTip: 'Interior exhibit galleries compress fights into close-quarters Brawl lanes; static long-range Poke loses angles.'
  },
  {
    id: 'thebes',
    officialId: '1434',
    name: 'Thebes',
    region: 'Ancient Egypt',
    mode: 'Convoy',
    image: 'https://rivalsvision.com/static/game/img-map-egypt-thebes-640-dbf20a.webp',
    favoredArchetypes: ['Poke', 'Dive', 'Sustain'],
    disfavoredArchetypes: [],
    priorityBanIds: ['iron-man', 'hela', 'human-torch', 'angela'],
    strongHeroes: [
      'angela',
      'venom',
      'iron-man',
      'storm',
      'human-torch',
      'hela',
      'moon-knight',
      'ultron'
    ],
    draftTip: 'High desert verticality and open canyon roofs heavily reward aerial heroes, hitscan contest, and mobile dives.'
  },

  // ================= CONVERGENCE (6) =================
  {
    id: 'shin-shibuya',
    officialId: '1230',
    name: 'Shin-Shibuya',
    region: 'Tokyo 2099',
    mode: 'Convergence',
    image: 'https://rivalsvision.com/static/game/img-map-tokyowebworld-metropolis-640-d05c55.webp',
    favoredArchetypes: ['Dive', 'Brawl', 'Anti-Dive'],
    disfavoredArchetypes: [],
    priorityBanIds: ['psylocke', 'peni-parker', 'doctor-strange', 'black-panther'],
    strongHeroes: [
      'hulk-bruce-banner',
      'doctor-strange',
      'psylocke',
      'black-panther',
      'namor',
      'peni-parker',
      'jeff-the-land-shark',
      'luna-snow'
    ],
    draftTip: 'Tight point-A gatehouse & rooftop sign flanks transition to a long escort stretch — draft high-ground contest.'
  },
  {
    id: 'hall-of-djalia',
    officialId: '1267',
    name: 'Hall of Djalia',
    region: 'Wakanda',
    mode: 'Convergence',
    image: 'https://rivalsvision.com/static/game/img-map-hallofdialia-640-8b5fd3.webp',
    favoredArchetypes: ['Poke', 'Anti-Dive', 'Bunker'],
    disfavoredArchetypes: [],
    priorityBanIds: ['peni-parker', 'groot', 'hela', 'hawkeye'],
    strongHeroes: [
      'groot',
      'magneto',
      'peni-parker',
      'hela',
      'hawkeye',
      'namor',
      'rocket-raccoon',
      'invisible-woman'
    ],
    draftTip: 'Elevated statue overlooks & tech archway chokes reward anchor tanks, traps, and disciplined sightline Poke.'
  },
  {
    id: 'symbiotic-surface',
    officialId: '1290',
    name: 'Symbiotic Surface',
    region: 'Klyntar',
    mode: 'Convergence',
    image: 'https://rivalsvision.com/static/game/img-map-klyntar-ruins-640-d4e28d.webp',
    favoredArchetypes: ['Brawl', 'Sustain', 'Anti-Dive'],
    disfavoredArchetypes: ['Poke'],
    priorityBanIds: ['groot', 'venom', 'magik', 'squirrel-girl'],
    strongHeroes: [
      'groot',
      'venom',
      'the-thing',
      'magik',
      'daredevil',
      'squirrel-girl',
      'cloak-and-dagger',
      'mantis'
    ],
    draftTip: 'Shifting symbiote bridges and organic chokepoints favor heavy Brawl sustain and splash/melee pressure.'
  },
  {
    id: 'central-park',
    officialId: '1292',
    name: 'Central Park',
    region: 'Empire of Eternal Night',
    mode: 'Convergence',
    image: 'https://rivalsvision.com/static/game/img-map-centralpark-640-443d63.webp',
    favoredArchetypes: ['Dive', 'Brawl', 'Poke'],
    disfavoredArchetypes: [],
    priorityBanIds: ['venom', 'spider-man', 'hela', 'dracula'],
    strongHeroes: [
      'venom',
      'doctor-strange',
      'spider-man',
      'magik',
      'hela',
      'moon-knight',
      'invisible-woman',
      'gambit'
    ],
    draftTip: 'Cathedral spires and park flanks create strong Dive drop angles alongside long castle bridge push lanes.'
  },
  {
    id: 'lower-manhattan',
    officialId: '1421',
    name: 'Lower Manhattan',
    region: 'Empire of Eternal Night',
    mode: 'Convergence',
    image: 'https://rivalsvision.com/static/game/img-map-newyork-manhattan-640-973139.webp',
    favoredArchetypes: ['Anti-Dive', 'Dive', 'Brawl'],
    disfavoredArchetypes: [],
    priorityBanIds: ['peni-parker', 'black-panther', 'daredevil', 'namor'],
    strongHeroes: [
      'peni-parker',
      'captain-america',
      'black-panther',
      'daredevil',
      'namor',
      'the-punisher',
      'cloak-and-dagger',
      'nightcrawler'
    ],
    draftTip: 'Sharp street corners and vertical fire-escape flanks spike value on Peni nest holds & mobile Dive assassins.'
  },
  {
    id: 'heart-of-heaven',
    officialId: '2042',
    name: 'Heart of Heaven',
    region: "K'un-Lun",
    mode: 'Convergence',
    image: 'https://rivalsvision.com/static/game/img-map-kunlun-heartoftiandu-640-9cfe8a.webp',
    favoredArchetypes: ['Brawl', 'Sustain', 'Dive'],
    disfavoredArchetypes: [],
    priorityBanIds: ['magik', 'dracula', 'iron-fist', 'luna-snow'],
    strongHeroes: [
      'captain-america',
      'dracula',
      'magik',
      'iron-fist',
      'blade',
      'luna-snow',
      'mantis',
      'white-fox'
    ],
    draftTip: 'Stepped pagoda terraces and temple stair chokes reward fast melee engage and multi-target courtyard sustain.'
  },

  // ================= DOMINATION (5) =================
  {
    id: 'birnin-tchalla',
    officialId: '1272',
    name: "Birnin T'Challa",
    region: 'Wakanda',
    mode: 'Domination',
    image: 'https://rivalsvision.com/static/game/img-map-practicerance-640-6da8d4.webp',
    favoredArchetypes: ['Poke', 'Bunker', 'Anti-Dive'],
    disfavoredArchetypes: [],
    priorityBanIds: ['peni-parker', 'storm', 'iron-man', 'hela'],
    strongHeroes: [
      'peni-parker',
      'thor',
      'storm',
      'iron-man',
      'hela',
      'namor',
      'mantis',
      'invisible-woman'
    ],
    draftTip: 'Elevated Wakandan rings and open aerial airspace favor flyers, hitscan control, and mine/turret zone holds.'
  },
  {
    id: 'hells-heaven',
    officialId: '1288',
    name: "Hell's Heaven",
    region: 'Hydra Charteris Base',
    mode: 'Domination',
    image: 'https://rivalsvision.com/static/game/img-map-hydracharterisbase-640-6ca6ee.webp',
    favoredArchetypes: ['Brawl', 'Dive', 'Anti-Dive'],
    disfavoredArchetypes: ['Poke'],
    priorityBanIds: ['black-panther', 'groot', 'magik', 'wolverine'],
    strongHeroes: [
      'groot',
      'captain-america',
      'the-thing',
      'black-panther',
      'magik',
      'wolverine',
      'adam-warlock',
      'luna-snow'
    ],
    draftTip: 'Enclosed Hydra chambers and tight hazard corridors amplify melee Brawl/Dive while choking static Poke.'
  },
  {
    id: 'krakoa',
    officialId: '1310',
    name: 'Krakoa',
    region: 'Hellfire Gala',
    mode: 'Domination',
    image: 'https://rivalsvision.com/static/game/img-map-krakoa-carousel-640-f479f0.webp',
    favoredArchetypes: ['Brawl', 'Sustain', 'Bunker'],
    disfavoredArchetypes: [],
    priorityBanIds: ['groot', 'namor', 'scarlet-witch', 'phoenix'],
    strongHeroes: [
      'groot',
      'venom',
      'scarlet-witch',
      'namor',
      'phoenix',
      'cloak-and-dagger',
      'mantis',
      'loki'
    ],
    draftTip: 'Organic floral portals and dense cover around tight objectives favor AoE control & defensive Sustain comps.'
  },
  {
    id: 'celestial-husk',
    officialId: '1318',
    name: 'Celestial Husk',
    region: 'Klyntar',
    mode: 'Domination',
    image: 'https://rivalsvision.com/static/game/img-map-celestial-heart-640-e8bcf0.webp',
    favoredArchetypes: ['Brawl', 'Dive', 'Sustain'],
    disfavoredArchetypes: ['Poke'],
    priorityBanIds: ['venom', 'dracula', 'magik', 'black-panther'],
    strongHeroes: [
      'venom',
      'hulk-bruce-banner',
      'dracula',
      'magik',
      'black-panther',
      'scarlet-witch',
      'jeff-the-land-shark',
      'rocket-raccoon'
    ],
    draftTip: 'Compact sunken Klyntar pits & fast flank loops favor frontline dive engage, cleaving ultimates & displacement.'
  },
  {
    id: 'god-quarry',
    officialId: '1440',
    name: 'God Quarry',
    region: 'Halls of All-Knowing',
    mode: 'Domination',
    image: 'https://rivalsvision.com/static/game/img-map-godquarry-eternalconfession-640-f1341c.webp',
    favoredArchetypes: ['Dive', 'Brawl', 'Poke'],
    disfavoredArchetypes: [],
    priorityBanIds: ['angela', 'devil-dinosaur', 'hela', 'cyclops'],
    strongHeroes: [
      'angela',
      'thor',
      'devil-dinosaur',
      'hela',
      'cyclops',
      'star-lord',
      'luna-snow',
      'gambit'
    ],
    draftTip: 'Vertical carved monoliths and side quarry tunnels reward hybrid Dive-Poke mobility and strong ranged pressure.'
  }
];

export const MAP_BY_ID = Object.fromEntries(COMPETITIVE_MAPS.map((m) => [m.id, m]));

export function getMapMeta(mapId) {
  if (!mapId || mapId === 'all') return null;
  return MAP_BY_ID[mapId] || null;
}
