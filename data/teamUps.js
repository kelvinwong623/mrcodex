import { HEROES, HERO_BY_ID } from './heroes.js';

/**
 * Verified Marvel Rivals Team-Up Abilities (covering Season 9–11.5 loadout & classic pairings).
 * Every hero ID matches data/heroes.js exactly.
 */
export const TEAM_UPS = [
  // --- Deadpool & Jeff the Land Shark Multi-Link Core ---
  {
    id: 'mr-pools-interdimensional-toy-box',
    name: "Mr. Pool's Interdimensional Toy Box",
    anchorIds: ['deadpool'],
    partnerIds: ['jeff-the-land-shark', 'elsa-bloodstone'],
    allHeroIds: ['deadpool', 'jeff-the-land-shark', 'elsa-bloodstone'],
    effect:
      'Deploys a Deadpool plushie that taunts nearby enemies, obstructs sightlines, and sprays healing mist on allies (stronger taunt and radius damage when anchored).',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'gumbo-chimichangas',
    name: 'Gumbo Chimichangas',
    anchorIds: ['gambit'],
    partnerIds: ['deadpool'],
    allHeroIds: ['gambit', 'deadpool'],
    effect:
      'Infuses Deadpool with kinetic energy for a forward leap scattering chimichangas (damaging enemies or healing allies in Strategist form); stuns enemies on landing when Gambit is present.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'hel-yeah-honey',
    name: 'Hel-Yeah, Honey',
    anchorIds: ['hela'],
    partnerIds: ['deadpool'],
    allHeroIds: ['hela', 'deadpool'],
    effect:
      "Lets Deadpool's Desert Eagles and Katanas level up an extra tier for piercing homing death-rattle shots or extra undead sustain.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'loudmouth-mercs',
    name: 'Loudmouth Mercs',
    anchorIds: ['deadpool'],
    partnerIds: ['elsa-bloodstone'],
    allHeroIds: ['deadpool', 'elsa-bloodstone'],
    effect:
      "Modifies Elsa Bloodstone's Living Bullet to fire rounds that taunt enemies while accelerating Deadpool's resource generation.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'guardian-of-the-deep',
    name: 'Guardian of the Deep',
    anchorIds: ['venom'],
    partnerIds: ['jeff-the-land-shark'],
    allHeroIds: ['venom', 'jeff-the-land-shark'],
    effect:
      "Upgrades Jeff's healing with symbiote tendrils that continuously heal linked teammates (converting overflow to Bonus Health) while lashing nearby enemies.",
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'bubble-buddies',
    name: 'Bubble Buddies',
    anchorIds: ['jeff-the-land-shark'],
    partnerIds: ['groot'],
    allHeroIds: ['jeff-the-land-shark', 'groot'],
    effect:
      "Grants Groot protective water barriers on cast and shoulder-riding damage reduction synergy with Jeff.",
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'jaws-of-fate',
    name: 'Jaws of Fate',
    anchorIds: ['jeff-the-land-shark'],
    partnerIds: ['storm'],
    allHeroIds: ['jeff-the-land-shark', 'storm'],
    effect:
      'Unleashes a healing downpour and lets Jeff swim inside Storm’s cyclone to create a devastating Jeff-nado combo.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'surf-and-turf',
    name: 'Surf & Turf',
    anchorIds: ['jeff-the-land-shark'],
    partnerIds: ['devil-dinosaur'],
    allHeroIds: ['jeff-the-land-shark', 'devil-dinosaur'],
    effect:
      "Replaces Devil Dinosaur's Impact Beam with a frontal water spray that damages enemies, heals teammates, and grants damage reduction.",
    sourceUrl: 'https://marvelrivals.gg'
  },

  // --- Vanguard Anchors & Frontline Synergies ---
  {
    id: 'primal-punishment',
    name: 'Primal Punishment',
    anchorIds: ['the-punisher'],
    partnerIds: ['devil-dinosaur'],
    allHeroIds: ['the-punisher', 'devil-dinosaur'],
    effect:
      "Replaces Devil Dinosaur's Primal Bite with twin magnetic cannons that fire explosive cannonballs forward.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'prehistoric-trap',
    name: 'Prehistoric Trap',
    anchorIds: ['devil-dinosaur'],
    partnerIds: ['elsa-bloodstone'],
    allHeroIds: ['devil-dinosaur', 'elsa-bloodstone'],
    effect:
      "Enhances Elsa Bloodstone's Smoky Snare trap so Devil Dinosaur monitors the area for expanded zone-denial pressure.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'vampiric-verses',
    name: 'Vampiric Verses',
    anchorIds: ['doctor-strange'],
    partnerIds: ['dracula'],
    allHeroIds: ['doctor-strange', 'dracula'],
    effect:
      "Integrates Doctor Strange's mystic arts into Dracula's blood-economy kit to empower Crimson and Thrall health conversion.",
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'feast-of-fangs',
    name: 'Feast of Fangs',
    anchorIds: ['wolverine'],
    partnerIds: ['dracula'],
    allHeroIds: ['wolverine', 'dracula'],
    effect:
      'Generates Blood Crystals below 50% HP; pairing with Wolverine raises Dracula’s max Blood Crystal cap from 5 to 6 for heavier frontline sustain.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'odins-unacknowledged',
    name: "Odin's Unacknowledged",
    anchorIds: ['loki'],
    partnerIds: ['angela'],
    allHeroIds: ['loki', 'angela'],
    effect:
      "Projects an illusion forward that executes Assassin's Charge to carry and thrust enemies through the air.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'asgardians-of-the-galaxy',
    name: 'Asgardians of the Galaxy',
    anchorIds: ['star-lord'],
    partnerIds: ['angela'],
    allHeroIds: ['star-lord', 'angela'],
    effect:
      'Grants Angela a targeted area reveal and a follow-up slam attack that grounds enemies and scales Bonus Health per hit.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'divine-armory',
    name: 'Divine Armory',
    anchorIds: ['angela'],
    partnerIds: ['thor'],
    allHeroIds: ['angela', 'thor'],
    effect:
      'Empowers Asgardian frontline combat between Angela and Thor with coordinated weapon and armor synergy.',
    sourceUrl: 'https://mobalytics.gg'
  },
  {
    id: 'voltaic-union',
    name: 'Voltaic Union',
    anchorIds: ['thor'],
    partnerIds: ['captain-america'],
    allHeroIds: ['thor', 'captain-america'],
    effect:
      "Infuses Captain America's shield with lightning, giving Lightning Shield throws a homing effect and boosted damage.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'stars-aligned',
    name: 'Stars Aligned',
    anchorIds: ['captain-america'],
    partnerIds: ['winter-soldier'],
    allHeroIds: ['captain-america', 'winter-soldier'],
    effect:
      'Allows Captain America to leap directly to Winter Soldier, granting Bonus Health and redirecting incoming damage.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'gamma-maelstrom',
    name: 'Gamma Maelstrom',
    anchorIds: ['hulk-bruce-banner'],
    partnerIds: ['doctor-strange'],
    allHeroIds: ['hulk-bruce-banner', 'doctor-strange'],
    effect:
      "Infuses Doctor Strange's Maelstrom of Madness with Gamma energy retention and stronger burst conversion.",
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'gamma-charge',
    name: 'Gamma Charge',
    anchorIds: ['hulk-bruce-banner'],
    partnerIds: ['iron-man'],
    allHeroIds: ['hulk-bruce-banner', 'iron-man'],
    effect:
      'Upgrades Iron Man’s Armor Overdrive to Gamma Overdrive, granting a Gamma shield and empowered repulsors/unibeam.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'gamma-fastball',
    name: 'Gamma Fastball',
    anchorIds: ['hulk-bruce-banner'],
    partnerIds: ['wolverine'],
    allHeroIds: ['hulk-bruce-banner', 'wolverine'],
    effect:
      'Unlocks the Fastball Special, allowing Hulk to hurl Wolverine directly into enemy backlines or frontlines.',
    sourceUrl: 'https://marvelrivals.com'
  },
  {
    id: 'gamma-monstro',
    name: 'Gamma Monstro',
    anchorIds: ['hulk-bruce-banner'],
    partnerIds: ['namor'],
    allHeroIds: ['hulk-bruce-banner', 'namor'],
    effect:
      'Summons an extra Gamma Monstro turret and infuses Blessing of the Deep with a Gamma barrier that boosts turret cooldowns and damage.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'psionic-vortex',
    name: 'Psionic Vortex',
    anchorIds: ['invisible-woman'],
    partnerIds: ['doctor-strange'],
    allHeroIds: ['invisible-woman', 'doctor-strange'],
    effect:
      'Grants Doctor Strange a Psionic Vortex that converts damage dealt into self-Bonus Health and bolsters Shield of the Seraphim.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'sorcerers-supreme',
    name: 'Sorcerers Supreme',
    anchorIds: ['doctor-strange'],
    partnerIds: ['scarlet-witch'],
    allHeroIds: ['doctor-strange', 'scarlet-witch'],
    effect:
      "Replaces Scarlet Witch's Chthonian Burst with Mystic Burst, enabling free magic missile spam without energy cost.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'chain-of-cyttorak',
    name: 'Chain of Cyttorak',
    anchorIds: ['doctor-strange'],
    partnerIds: ['magik'],
    allHeroIds: ['doctor-strange', 'magik'],
    effect:
      'Allows Magik to tether two enemies simultaneously and drag them together for high-winrate dive follow-ups.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'iced-out-diamond',
    name: 'Iced Out Diamond',
    anchorIds: ['luna-snow'],
    partnerIds: ['emma-frost'],
    allHeroIds: ['luna-snow', 'emma-frost'],
    effect:
      "Projects slowing ice energy and enhances Emma Frost's Diamond Form into an Absolute Zero barrier blocking attacks and movement.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'magnetic-resonance',
    name: 'Magnetic Resonance',
    anchorIds: ['emma-frost'],
    partnerIds: ['magneto'],
    allHeroIds: ['emma-frost', 'magneto'],
    effect:
      'Creates a mental link allowing Magneto to summon a magnetic projection clone that mimics his movements and casts with boosted health.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'metallic-chaos',
    name: 'Metallic Chaos',
    anchorIds: ['scarlet-witch'],
    partnerIds: ['magneto'],
    allHeroIds: ['scarlet-witch', 'magneto'],
    effect:
      'Scarlet Witch infuses Chaos Energy into Magneto to empower his greatsword strikes with heavy burst damage.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'favorable-odds',
    name: 'Favorable Odds',
    anchorIds: ['magneto'],
    partnerIds: ['gambit'],
    allHeroIds: ['magneto', 'gambit'],
    effect:
      'Gambit throws two magnetic playing cards that repel and spin in place, healing teammates while damaging and launching enemies.',
    sourceUrl: 'https://mobalytics.gg'
  },
  {
    id: 'explosive-entanglement',
    name: 'Explosive Entanglement',
    anchorIds: ['magneto'],
    partnerIds: ['rogue'],
    allHeroIds: ['magneto', 'rogue'],
    effect:
      "Fortifies Rogue's Defensive Stance with an expanded magnetic field that boosts damage reduction and feeds Southern Brawl power.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'mr-and-mrs-x',
    name: 'Mr. & Mrs. X',
    anchorIds: ['gambit'],
    partnerIds: ['rogue'],
    allHeroIds: ['gambit', 'rogue'],
    effect:
      "Causes Rogue's attacks after activation to trigger kinetic explosions that deal AoE damage while healing nearby allies.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'vibrant-vitality',
    name: 'Vibrant Vitality',
    anchorIds: ['mantis'],
    partnerIds: ['groot', 'loki'],
    allHeroIds: ['mantis', 'groot', 'loki'],
    effect:
      "Grants Groot a healing/DR Wild Wall and expands Loki's Regeneration Domain radius while adding an upward-launching energy shockwave.",
    sourceUrl: 'https://marvel.church'
  },
  {
    id: 'planet-x-pals',
    name: 'Planet X Pals',
    anchorIds: ['groot'],
    partnerIds: ['rocket-raccoon'],
    allHeroIds: ['groot', 'rocket-raccoon'],
    effect:
      "Lets Rocket ride Groot's shoulders for damage reduction and converts Bombard Mode into thorny spores that damage enemies and heal allies.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'rocket-network',
    name: 'Rocket Network',
    anchorIds: ['rocket-raccoon'],
    partnerIds: ['peni-parker'],
    allHeroIds: ['rocket-raccoon', 'peni-parker'],
    effect:
      "Equips Peni's Spider-Nest to drop extra armor packs and upgrades Rocket's B.R.B. beacon with defensive mines and webs.",
    sourceUrl: 'https://marvel.church'
  },
  {
    id: 'parker-power-up',
    name: 'Parker Power-Up',
    anchorIds: ['peni-parker'],
    partnerIds: ['spider-man'],
    allHeroIds: ['peni-parker', 'spider-man'],
    effect:
      'Peni grants Spider-Man a Sticky Spider-Bomb that damages enemies, applies a Spider-Tracer, and yields Bonus Health on detonation.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'vibranium-mech',
    name: 'Vibranium Mech',
    anchorIds: ['black-panther'],
    partnerIds: ['peni-parker'],
    allHeroIds: ['black-panther', 'peni-parker'],
    effect:
      "Reinforces Peni Parker's mech systems with Wakandan vibranium for increased frontline survivability.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'spdr-sync',
    name: 'SP//DR Sync',
    anchorIds: ['peni-parker'],
    partnerIds: ['ultron'],
    allHeroIds: ['peni-parker', 'ultron'],
    effect:
      "Upgrades Ultron's Encephalo-Ray to Nano-Ray (healing allies and damaging enemies) and spreads Imperative: Firewall across all active Drones.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'chaos-collision',
    name: 'Chaos Collision',
    anchorIds: ['scarlet-witch'],
    partnerIds: ['the-hood'],
    allHeroIds: ['scarlet-witch', 'the-hood'],
    effect:
      'Creates a damaging arcane zone that applies stacking damage/healing reduction and lets The Hood teleport to its center.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'new-moons-shadow',
    name: "New Moon's Shadow",
    anchorIds: ['moon-knight'],
    partnerIds: ['the-hood'],
    allHeroIds: ['moon-knight', 'the-hood'],
    effect:
      "Upgrades The Hood's Abyssal Veil into a lunar barrier that blocks projectiles, damages passersby, and explodes when destroyed.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'hellfire-sparks',
    name: 'Hellfire Sparks',
    anchorIds: ['the-hood'],
    partnerIds: ['jubilee'],
    allHeroIds: ['the-hood', 'jubilee'],
    effect:
      "Turns Jubilee's energy plasmoids into critical-capable hitscan attacks that heal her on hit when attack speed is boosted.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'two-in-one',
    name: 'Two-In-One',
    anchorIds: ['human-torch'],
    partnerIds: ['the-thing'],
    allHeroIds: ['human-torch', 'the-thing'],
    effect:
      'Human Torch lifts and slams The Thing down to stun enemies, lock down mobility skills, and ignite his splash-damage jabs.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'unbreakable-forces',
    name: 'Unbreakable Forces',
    anchorIds: ['invisible-woman'],
    partnerIds: ['the-thing'],
    allHeroIds: ['invisible-woman', 'the-thing'],
    effect:
      "Bolsters The Thing's brawl staying power with Invisible Woman's psionic force shielding.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'iron-and-stone',
    name: 'Iron & Stone',
    anchorIds: ['the-thing'],
    partnerIds: ['iron-fist'],
    allHeroIds: ['the-thing', 'iron-fist'],
    effect:
      'Grants Iron Fist a heavy launcher uppercut chained into a sweeping leg follow-up.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'clobberin-research-dept',
    name: "Clobberin' Research Dept.",
    anchorIds: ['the-thing'],
    partnerIds: ['mister-fantastic'],
    allHeroIds: ['the-thing', 'mister-fantastic'],
    effect:
      "Enhances Mister Fantastic's close-quarters brawling capabilities and offensive output alongside The Thing.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'gods-of-thunder',
    name: 'Gods of Thunder',
    anchorIds: ['thor'],
    partnerIds: ['storm'],
    allHeroIds: ['thor', 'storm'],
    effect:
      "Upgrades Storm's Wind Blade into a hitscan lightning beam that detonates on impact.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'thunder-overdrive',
    name: 'Thunder Overdrive',
    anchorIds: ['thor'],
    partnerIds: ['iron-man'],
    allHeroIds: ['thor', 'iron-man'],
    effect:
      "Enhances Iron Man's Unibeam by generating a volatile ring of lightning energy around the beam's edge.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'symbiote-bond',
    name: 'Symbiote Bond',
    anchorIds: ['venom'],
    partnerIds: ['spider-man'],
    allHeroIds: ['venom', 'spider-man'],
    effect:
      'Venom shares his symbiote with Spider-Man, converting basic strikes into explosive Klyntar spikes that knock back enemies.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'hel-tendrils',
    name: 'Hel Tendrils',
    anchorIds: ['venom'],
    partnerIds: ['hela'],
    allHeroIds: ['venom', 'hela'],
    effect:
      "Replaces Hela's Soul Drainer with Hel Tendrils that pull enemies inward, link them, and slow anyone escaping.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'hive-mind',
    name: 'Hive Mind',
    anchorIds: ['venom'],
    partnerIds: ['gorr-the-god-butcher'],
    allHeroIds: ['venom', 'gorr-the-god-butcher'],
    effect:
      'Grants Gorr a piercing Symbiote Claw attack and empowers his shadow minion swarm with crowd-control grabs.',
    sourceUrl: 'https://marvelrivals.gg'
  },

  // --- Duelist & Cross-Role Synergies ---
  {
    id: 'feline-alliance',
    name: 'Feline Alliance',
    anchorIds: ['black-panther'],
    partnerIds: ['black-cat'],
    allHeroIds: ['black-panther', 'black-cat'],
    effect:
      'Black Cat stores Vibranium Energy as she takes damage to unleash a disruptive shockwave explosion.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'binding-ties',
    name: 'Binding Ties',
    anchorIds: ['spider-man'],
    partnerIds: ['black-cat'],
    allHeroIds: ['spider-man', 'black-cat'],
    effect:
      "Replaces Black Cat's Turn of Fortune with a 2-charge Spider-Web Grapple that steals Fortune resource and applies Spider-Tracers.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'lucky-loan',
    name: 'Lucky Loan',
    anchorIds: ['black-cat'],
    partnerIds: ['white-fox'],
    allHeroIds: ['black-cat', 'white-fox'],
    effect:
      'Grants White Fox an Orb of Life that recovers Spirit Tail energy and triggers a Nine-Tailed Aura burst dealing AoE damage and healing.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'damisa-yao',
    name: 'Damisa-Yao',
    anchorIds: ['storm'],
    partnerIds: ['black-panther'],
    allHeroIds: ['storm', 'black-panther'],
    effect:
      "Triggers elemental armor power around Black Panther to damage and slow nearby enemies while applying Vibranium Marks.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'dimensional-shortcut',
    name: 'Dimensional Shortcut',
    anchorIds: ['magik'],
    partnerIds: ['black-panther'],
    allHeroIds: ['magik', 'black-panther'],
    effect:
      'Opens a Limbo stepping disc letting Black Panther rewind to a prior position with Bonus Health while leaving an exploding mark disc.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'allied-agents',
    name: 'Allied Agents',
    anchorIds: ['hawkeye'],
    partnerIds: ['black-widow'],
    allHeroIds: ['hawkeye', 'black-widow'],
    effect:
      'Landing Red Room Rifle hits builds Focus stacks; at 3 stacks, Black Widow gains pierce, bonus damage, and Bonus Health.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'burning-bullets',
    name: 'Burning Bullets',
    anchorIds: ['phoenix'],
    partnerIds: ['black-widow'],
    allHeroIds: ['phoenix', 'black-widow'],
    effect:
      'Increases Red Room Rifle fire rate and turns Black Widow’s Plasma Cannon into an instant hitscan laser.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'devilish-affair',
    name: 'Devilish Affair',
    anchorIds: ['black-widow'],
    partnerIds: ['daredevil'],
    allHeroIds: ['black-widow', 'daredevil'],
    effect:
      "Swings Devil's Chain in a wide criss-cross pattern that slows targets and restores Fury on hit.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'comprehensive-defense',
    name: 'Comprehensive Defense',
    anchorIds: ['iron-fist'],
    partnerIds: ['daredevil'],
    allHeroIds: ['iron-fist', 'daredevil'],
    effect:
      'Enhances Daredevil’s Objection! with 360-degree deflecting clubs that passively recover Health during the spin.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'bestial-hunt',
    name: 'Bestial Hunt',
    anchorIds: ['daredevil'],
    partnerIds: ['the-punisher'],
    allHeroIds: ['daredevil', 'the-punisher'],
    effect:
      "Boosts The Punisher's piercing bullet speed through enemy summon walls and shields.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'blade-of-khonshu',
    name: 'Blade of Khonshu',
    anchorIds: ['moon-knight'],
    partnerIds: ['blade'],
    allHeroIds: ['moon-knight', 'blade'],
    effect:
      'Grants a heavy forward Ancestral Sword cleave and dash finishing with bouncing Darkmoon Blades.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'bleed-for-battle',
    name: 'Bleed For Battle',
    anchorIds: ['captain-america'],
    partnerIds: ['blade'],
    allHeroIds: ['captain-america', 'blade'],
    effect:
      'Allows Blade to build Bloodline Awakening stacks from damage taken and raises his maximum stack cap.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'vampiric-kin',
    name: 'Vampiric Kin',
    anchorIds: ['blade'],
    partnerIds: ['jubilee'],
    allHeroIds: ['blade', 'jubilee'],
    effect:
      'Deploys a Vampiric Field granting allies life steal on attacks, enhanced with continuous healing when Blade is on the team.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'slim-and-red',
    name: 'Slim and Red',
    anchorIds: ['phoenix'],
    partnerIds: ['cyclops'],
    allHeroIds: ['phoenix', 'cyclops'],
    effect:
      "Hitting enemies with Cyclops' Ricochet Force summons the Phoenix Force to apply continuous burn damage-over-time.",
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'kinetic-kin',
    name: 'Kinetic Kin',
    anchorIds: ['gambit'],
    partnerIds: ['cyclops'],
    allHeroIds: ['gambit', 'cyclops'],
    effect:
      'Lets Cyclops release stored kinetic energy to enter an enhanced mobility and combat state.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'blast-slash',
    name: 'Blast Slash',
    anchorIds: ['cyclops'],
    partnerIds: ['wolverine'],
    allHeroIds: ['cyclops', 'wolverine'],
    effect:
      "Extends the reach of Wolverine's claw strikes during aggressive engagements.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'ragnarok-gorr',
    name: 'Ragnarök',
    anchorIds: ['hela'],
    partnerIds: ['gorr-the-god-butcher'],
    allHeroIds: ['hela', 'gorr-the-god-butcher'],
    effect:
      'Morphs All-Black into a sweeping execution scythe that deals heavy damage and briefly Grounds nearby targets.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'deep-wrath',
    name: 'Deep Wrath',
    anchorIds: ['hela'],
    partnerIds: ['namor'],
    allHeroIds: ['hela', 'namor'],
    effect:
      'Spawns Undead Monstro turrets on KOs (and on Goddess of Death impacts), firing Nightsword Thorns on Piercing Night casts.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'chilling-charisma',
    name: 'Chilling Charisma',
    anchorIds: ['luna-snow'],
    partnerIds: ['namor'],
    allHeroIds: ['luna-snow', 'namor'],
    effect:
      'Grants Namor a Frost Tide knockback/slow wave and upgrades his turrets into Frozen Spawns that slow enemies.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'senbonzakura-strike',
    name: 'Senbonzakura Strike',
    anchorIds: ['psylocke'],
    partnerIds: ['hawkeye'],
    allHeroIds: ['psylocke', 'hawkeye'],
    effect:
      "Upgrades Hawkeye's Blast Arrow to Psionic Arrow, banking extra arrows while drawn and firing them in rapid sequence.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'moonlit-slash',
    name: 'Moonlit Slash',
    anchorIds: ['cloak-and-dagger'],
    partnerIds: ['hawkeye'],
    allHeroIds: ['cloak-and-dagger', 'hawkeye'],
    effect:
      "Upgrades Hawkeye's Crescent Slash into a radiant wave that heals allies while damaging and applying Vulnerability to enemies.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'light-and-dark-darts',
    name: 'Light & Dark Darts',
    anchorIds: ['cloak-and-dagger'],
    partnerIds: ['psylocke'],
    allHeroIds: ['cloak-and-dagger', 'psylocke'],
    effect:
      'Releases light darts that damage enemies and heal Psylocke while leaving a Shadow Domain that grants stealth.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'fiery-sparks',
    name: 'Fiery Sparks',
    anchorIds: ['jubilee'],
    partnerIds: ['human-torch'],
    allHeroIds: ['jubilee', 'human-torch'],
    effect:
      'Passively detects nearby enemies and launches tracking fiery sparks from Human Torch.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'storming-ignition',
    name: 'Storming Ignition',
    anchorIds: ['storm'],
    partnerIds: ['human-torch'],
    allHeroIds: ['storm', 'human-torch'],
    effect:
      "Combines Human Torch's flame surge with Storm's wind to create a persistent burning fire vortex.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'united-siblings',
    name: 'United Siblings',
    anchorIds: ['human-torch'],
    partnerIds: ['invisible-woman'],
    allHeroIds: ['human-torch', 'invisible-woman'],
    effect:
      'Creates a Flame Shield on an ally that blocks damage, heals nearby teammates, slows enemies, and boosts allied projectiles.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'first-family',
    name: 'First Family',
    anchorIds: ['mister-fantastic'],
    partnerIds: ['invisible-woman'],
    allHeroIds: ['mister-fantastic', 'invisible-woman'],
    effect:
      'Envelops Invisible Woman and nearby allies in invisibility with a speed boost and healing that re-engages out of combat.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'kumiho-palm',
    name: 'Kumiho Palm',
    anchorIds: ['white-fox'],
    partnerIds: ['iron-fist'],
    allHeroIds: ['white-fox', 'iron-fist'],
    effect:
      "Hitting enemies with Iron Fist's Yat Jee Chung Kuen triggers bursts of healing for nearby allies.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'psionic-fox',
    name: 'Psionic Fox',
    anchorIds: ['psylocke'],
    partnerIds: ['white-fox'],
    allHeroIds: ['psylocke', 'white-fox'],
    effect:
      'Removes Spirit Tail energy cost when White Fox activates Fox Form Awakening.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'atlas-bond',
    name: 'Atlas Bond',
    anchorIds: ['luna-snow'],
    partnerIds: ['white-fox'],
    allHeroIds: ['luna-snow', 'white-fox'],
    effect:
      'Sends a spirit fox that heals allies and charms/damages enemies, automatically returning to double its path when paired with White Fox.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'stark-protocol',
    name: 'Stark Protocol',
    anchorIds: ['iron-man'],
    partnerIds: ['ultron'],
    allHeroIds: ['iron-man', 'ultron'],
    effect:
      "Enhances Ultron's Imperative: Firewall to launch homing AoE missiles at enemies within range.",
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'squirrel-missile',
    name: 'Squirrel Missile',
    anchorIds: ['iron-man'],
    partnerIds: ['squirrel-girl'],
    allHeroIds: ['iron-man', 'squirrel-girl'],
    effect:
      "Launches a squirrel riding Iron Man's nanotech gauntlet as a homing explosive missile.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'esu-alumnus',
    name: 'ESU Alumnus',
    anchorIds: ['spider-man'],
    partnerIds: ['squirrel-girl'],
    allHeroIds: ['spider-man', 'squirrel-girl'],
    effect:
      'Spider-Man provides Squirrel Girl with a web bomb that slows and damages enemies on impact.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'mammalian-bond',
    name: 'Mammalian Bond',
    anchorIds: ['squirrel-girl'],
    partnerIds: ['rocket-raccoon'],
    allHeroIds: ['squirrel-girl', 'rocket-raccoon'],
    effect:
      'Scatters augmented vitality acorns that teammates can pick up or strike for burst healing and global cooldown reduction.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'void-pentagram',
    name: 'Void Pentagram',
    anchorIds: ['the-hood'],
    partnerIds: ['magik'],
    allHeroIds: ['the-hood', 'magik'],
    effect:
      'Refunds energy when Magik casts Stepping Discs inside a Hellish Magic Circle while summoning Limbo Demons.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'demon-disciple',
    name: 'Demon Disciple',
    anchorIds: ['magik'],
    partnerIds: ['nightcrawler'],
    allHeroIds: ['magik', 'nightcrawler'],
    effect:
      'Empowers Nightcrawler with Limbo magic, adding healing-over-time and burst damage tied to his teleportation warps.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'protective-siblings',
    name: 'Protective Siblings',
    anchorIds: ['rogue'],
    partnerIds: ['nightcrawler'],
    allHeroIds: ['rogue', 'nightcrawler'],
    effect:
      'Infuses Nightcrawler with Chronovium power for rapid evasive repositioning and anti-dive maneuvers.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'fantastic-amplifier',
    name: 'Fantastic Amplifier',
    anchorIds: ['rocket-raccoon'],
    partnerIds: ['mister-fantastic'],
    allHeroIds: ['rocket-raccoon', 'mister-fantastic'],
    effect:
      'Increases Mister Fantastic’s maximum elasticity and enables active entry into an Inflation State.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'luminous-moon',
    name: 'Luminous Moon',
    anchorIds: ['cloak-and-dagger'],
    partnerIds: ['moon-knight'],
    allHeroIds: ['cloak-and-dagger', 'moon-knight'],
    effect:
      'Lets Moon Knight enter a phased state to dash forward while emitting a light wave.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'oblivion-shroud',
    name: 'Oblivion Shroud',
    anchorIds: ['the-hood'],
    partnerIds: ['cloak-and-dagger'],
    allHeroIds: ['the-hood', 'cloak-and-dagger'],
    effect:
      'Warps Veil of Lightforce and Terror Cape into Twilight Veil and Void Veil that halt in place.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'frozen-haven',
    name: 'Frozen Haven',
    anchorIds: ['luna-snow'],
    partnerIds: ['cloak-and-dagger'],
    allHeroIds: ['luna-snow', 'cloak-and-dagger'],
    effect:
      'Encases Cloak & Dagger in a protective ice stasis block emitting a healing aura (90 HP/s when Luna Snow is present).',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'circle-of-life',
    name: 'Circle of Life',
    anchorIds: ['hela'],
    partnerIds: ['phoenix'],
    allHeroIds: ['hela', 'phoenix'],
    effect:
      'Replaces Psionic Detonation with Phoenix Netherfire to apply Telekinetic Marks, stuns, and healing reduction.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'telekinetic-beatdown',
    name: 'Telekinetic Beatdown',
    anchorIds: ['rogue'],
    partnerIds: ['phoenix'],
    allHeroIds: ['rogue', 'phoenix'],
    effect:
      'Fires a telekinetic shockwave triggering a coordinated Phoenix Force punch and multi-target strike chain.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'primal-flame',
    name: 'Primal Flame',
    anchorIds: ['phoenix'],
    partnerIds: ['wolverine'],
    allHeroIds: ['phoenix', 'wolverine'],
    effect:
      'Grants Wolverine enhanced survivability and life-steal during his feral engage ability.',
    sourceUrl: 'https://mobalytics.gg'
  },
  {
    id: 'mental-projection',
    name: 'Mental Projection',
    anchorIds: ['emma-frost'],
    partnerIds: ['psylocke'],
    allHeroIds: ['emma-frost', 'psylocke'],
    effect:
      'Emma Frost shares a psychic decoy projection with Psylocke for flank deception and backline pressure.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'hex-fireworks',
    name: 'Hex Fireworks',
    anchorIds: ['jubilee'],
    partnerIds: ['scarlet-witch'],
    allHeroIds: ['jubilee', 'scarlet-witch'],
    effect:
      "Infuses Scarlet Witch's Dark Seal with firework energy for a Plasmoid Seal that detonates to inflict Vulnerability.",
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'flora-munitions',
    name: 'Flora Munitions',
    anchorIds: ['groot'],
    partnerIds: ['star-lord'],
    allHeroIds: ['groot', 'star-lord'],
    effect:
      'Grants Star-Lord Twisted Thorn Seeds that sprout Thorn Snares to root and damage enemies.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'star-soul',
    name: 'Star-Soul',
    anchorIds: ['adam-warlock'],
    partnerIds: ['star-lord'],
    allHeroIds: ['adam-warlock', 'star-lord'],
    effect:
      'Places a Telekinetic Beacon enabling global map teleports and a cocooned respawn upon defeat.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'flawless-design',
    name: 'Flawless Design',
    anchorIds: ['ultron'],
    partnerIds: ['adam-warlock'],
    allHeroIds: ['ultron', 'adam-warlock'],
    effect:
      "Adds ally-healing utility to Adam Warlock's Cosmic Cluster and creates an explosive impact when paired with Ultron.",
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'cosmic-cyclone',
    name: 'Cosmic Cyclone',
    anchorIds: ['storm'],
    partnerIds: ['adam-warlock'],
    allHeroIds: ['storm', 'adam-warlock'],
    effect:
      'Links Adam Warlock and Storm with cosmic wind utility for enhanced aerial and backline support.',
    sourceUrl: 'https://mobalytics.gg'
  },
  {
    id: 'duality-dance',
    name: 'Duality Dance',
    anchorIds: ['adam-warlock'],
    partnerIds: ['luna-snow'],
    allHeroIds: ['adam-warlock', 'luna-snow'],
    effect:
      'Links Luna Snow to enemies so damage dealt converts into Light Energy that heals her health.',
    sourceUrl: 'https://marvel.church'
  },
  {
    id: 'ammo-overload',
    name: 'Ammo Overload',
    anchorIds: ['rocket-raccoon'],
    partnerIds: ['the-punisher'],
    allHeroIds: ['rocket-raccoon', 'the-punisher'],
    effect:
      'Rocket deploys an ammo beacon granting The Punisher infinite ammo and faster fire rate within range.',
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Team-Ups'
  },
  {
    id: 'expert-instinct',
    name: 'Expert Instinct',
    anchorIds: ['elsa-bloodstone'],
    partnerIds: ['winter-soldier'],
    allHeroIds: ['elsa-bloodstone', 'winter-soldier'],
    effect:
      'Securing KOs grants Winter Soldier stacks of Culling Instinct that reduce his ability cooldowns.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'timeless-veterans',
    name: 'Timeless Veterans',
    anchorIds: ['the-punisher'],
    partnerIds: ['winter-soldier'],
    allHeroIds: ['the-punisher', 'winter-soldier'],
    effect:
      'Bolsters ranged firepower and tactical synergy between The Punisher and Winter Soldier.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'pair-of-threes',
    name: 'Pair of Threes',
    anchorIds: ['gambit'],
    partnerIds: ['wolverine'],
    allHeroIds: ['gambit', 'wolverine'],
    effect:
      'Grants Wolverine increased movement speed, jump boost, and delayed kinetic particle detonations on claw hits.',
    sourceUrl: 'https://rivalsteamups.com'
  },
  {
    id: 'sparkling-staff',
    name: 'Sparkling Staff',
    anchorIds: ['jubilee'],
    partnerIds: ['gambit'],
    allHeroIds: ['jubilee', 'gambit'],
    effect:
      'Gambit twirls a firework-infused staff creating a spherical damage/healing field and adding continuous healing to his bashes.',
    sourceUrl: 'https://marvelrivals.gg'
  },
  {
    id: 'star-blossom',
    name: 'Star Blossom',
    anchorIds: ['star-lord'],
    partnerIds: ['mantis'],
    allHeroIds: ['star-lord', 'mantis'],
    effect:
      "Spreads Mantis's Healing Flower aura automatically to nearby teammates when Star-Lord is on the team.",
    sourceUrl: 'https://rivalsmeta.com'
  },
  {
    id: 'vitality-pact',
    name: 'Vitality Pact',
    anchorIds: ['adam-warlock'],
    partnerIds: ['mantis'],
    allHeroIds: ['adam-warlock', 'mantis'],
    effect:
      'Lets Mantis move as a healing soul upon defeat and forge a Soul Bond distributing incoming damage when paired with Adam Warlock.',
    sourceUrl: 'https://rivalsmeta.com'
  },
  {
    id: 'villains-illusion',
    name: "Villain's Illusion",
    anchorIds: ['hela'],
    partnerIds: ['loki'],
    allHeroIds: ['hela', 'loki'],
    effect:
      'Lets Loki assume fallen hero forms and prevents KOs while transformed by reverting him to Loki at low health when paired with Hela.',
    sourceUrl: 'https://marvelrivals.gg'
  }
];

/**
 * Comp archetypes & verified ranked synergy / counter metadata for every hero in data/heroes.js.
 * Archetypes: 'Dive' | 'Brawl' | 'Poke' | 'Anti-Dive' | 'Bunker' | 'Sustain'
 */
export const HERO_SYNERGY = {
  // === VANGUARDS (15) ===
  'angela': {
    archetypes: ['Dive', 'Brawl'],
    bestPartners: ['loki', 'star-lord', 'thor'],
    counters: ['hawkeye', 'hela', 'moon-knight'],
    counteredBy: ['peni-parker', 'the-thing', 'invisible-woman'],
    summary: 'Aerial/dive Vanguard who thrives diving alongside Star-Lord or Thor and disrupting poke backlines with Loki illusion dives.'
  },
  'captain-america': {
    archetypes: ['Dive', 'Brawl'],
    bestPartners: ['thor', 'winter-soldier', 'blade'],
    counters: ['hela', 'hawkeye', 'iron-man'],
    counteredBy: ['peni-parker', 'the-thing', 'wolverine'],
    summary: 'Hyper-mobile Dive Vanguard who pressures backline poke; pairs with Thor for homing Lightning Shields or Winter Soldier for peel.'
  },
  'devil-dinosaur': {
    archetypes: ['Brawl', 'Bunker'],
    bestPartners: ['jeff-the-land-shark', 'the-punisher', 'elsa-bloodstone'],
    counters: ['spider-man', 'black-panther', 'magik'],
    counteredBy: ['squirrel-girl', 'wolverine', 'the-punisher'],
    summary: 'Massive frontline Brawl/area-denial Vanguard; Surf & Turf with Jeff adds sustain while huge hitbox is vulnerable to Squirrel Girl and tank-busters.'
  },
  'doctor-strange': {
    archetypes: ['Brawl', 'Poke', 'Sustain'],
    bestPartners: ['magik', 'invisible-woman', 'hulk-bruce-banner', 'scarlet-witch', 'dracula'],
    counters: ['hela', 'hawkeye', 'namor', 'the-punisher'],
    counteredBy: ['wolverine', 'iron-fist', 'magik'],
    summary: 'Premier shield Vanguard anchoring Brawl/Poke comps; unlocks top-winrate Chain of Cyttorak with Magik plus Psionic Vortex with Invisible Woman.'
  },
  'dracula': {
    archetypes: ['Brawl', 'Sustain'],
    bestPartners: ['doctor-strange', 'wolverine'],
    counters: ['groot', 'magneto', 'the-thing'],
    counteredBy: ['ultron', 'phoenix', 'iron-man'],
    summary: 'Close-quarters Sustain Vanguard powered by Blood Crystals; excels in heavy Brawl with Doctor Strange/Wolverine but gets zoned by flyers.'
  },
  'emma-frost': {
    archetypes: ['Brawl', 'Anti-Dive', 'Sustain'],
    bestPartners: ['magneto', 'luna-snow', 'psylocke'],
    counters: ['spider-man', 'black-panther', 'magik', 'venom'],
    counteredBy: ['wolverine', 'the-punisher', 'hela'],
    summary: 'Anti-Dive & Brawl Vanguard with Diamond Form lockdown; anchors Magnetic Resonance for Magneto and pairs cleanly with Luna Snow.'
  },
  'groot': {
    archetypes: ['Brawl', 'Bunker', 'Sustain'],
    bestPartners: ['mantis', 'jeff-the-land-shark', 'rocket-raccoon', 'star-lord'],
    counters: ['hela', 'the-punisher', 'captain-america'],
    counteredBy: ['wolverine', 'squirrel-girl', 'iron-man'],
    summary: 'Deathball Brawl/Bunker Vanguard controlling chokes with walls; bridges Sustain team-ups with Mantis, Jeff, and Rocket.'
  },
  'hulk-bruce-banner': {
    archetypes: ['Dive', 'Brawl'],
    bestPartners: ['wolverine', 'doctor-strange', 'iron-man', 'namor'],
    counters: ['hela', 'hawkeye', 'luna-snow'],
    counteredBy: ['peni-parker', 'the-thing', 'wolverine'],
    summary: 'Aggressive Dive/Brawl anchor enabling Gamma Fastball (Wolverine), Gamma Monstro (Namor), and Gamma Maelstrom (Strange).'
  },
  'magneto': {
    archetypes: ['Poke', 'Sustain', 'Anti-Dive'],
    bestPartners: ['emma-frost', 'gambit', 'scarlet-witch', 'rogue'],
    counters: ['the-punisher', 'iron-man', 'hela', 'namor'],
    counteredBy: ['wolverine', 'peni-parker', 'black-panther'],
    summary: 'Defensive Poke anchor shielding backlines from burst & ults; shines with Emma Frost clones or Gambit/Rogue kinetic synergies.'
  },
  'peni-parker': {
    archetypes: ['Anti-Dive', 'Bunker'],
    bestPartners: ['rocket-raccoon', 'ultron', 'spider-man', 'black-panther'],
    counters: ['black-panther', 'spider-man', 'magik', 'wolverine', 'venom'],
    counteredBy: ['iron-man', 'storm', 'human-torch', 'hela'],
    summary: 'S-Tier Anti-Dive Bunker Vanguard shutting down dive lanes with Spider-Nests and mines; struggles only against aerial flyers and long-range poke.'
  },
  'rogue': {
    archetypes: ['Brawl', 'Dive'],
    bestPartners: ['gambit', 'magneto', 'nightcrawler', 'phoenix'],
    counters: ['doctor-strange', 'magneto', 'cloak-and-dagger'],
    counteredBy: ['peni-parker', 'hela', 'namor'],
    summary: 'Frontline Brawl Vanguard who explodes teamfights alongside Gambit (Mr. & Mrs. X) and gains tankiness from Magneto.'
  },
  'the-hood': {
    archetypes: ['Brawl', 'Anti-Dive', 'Bunker'],
    bestPartners: ['jubilee', 'cloak-and-dagger', 'scarlet-witch', 'moon-knight', 'magik'],
    counters: ['the-punisher', 'hela', 'hawkeye'],
    counteredBy: ['wolverine', 'iron-man', 'storm'],
    summary: 'Versatile Barrier/Zone Vanguard bridging top Strategist picks (Jubilee, Cloak & Dagger) and Void/Chaos team-ups.'
  },
  'the-thing': {
    archetypes: ['Brawl', 'Anti-Dive'],
    bestPartners: ['human-torch', 'invisible-woman', 'iron-fist', 'mister-fantastic'],
    counters: ['black-panther', 'spider-man', 'magik', 'venom'],
    counteredBy: ['wolverine', 'iron-man', 'hela'],
    summary: 'Anti-Dive Brawl Vanguard with mobility-lock slams; pairs with Human Torch (Two-In-One) and Invisible Woman to punish divers.'
  },
  'thor': {
    archetypes: ['Brawl', 'Dive'],
    bestPartners: ['captain-america', 'storm', 'iron-man', 'angela'],
    counters: ['doctor-strange', 'magneto', 'groot'],
    counteredBy: ['wolverine', 'peni-parker', 'hela'],
    summary: 'High-damage Brawl/Dive Vanguard who pressures shield tanks and unlocks Voltaic Union for Cap or Gods of Thunder for Storm.'
  },
  'venom': {
    archetypes: ['Dive', 'Sustain'],
    bestPartners: ['spider-man', 'jeff-the-land-shark', 'hela', 'gorr-the-god-butcher'],
    counters: ['hela', 'hawkeye', 'moon-knight', 'adam-warlock'],
    counteredBy: ['peni-parker', 'the-thing', 'emma-frost', 'mantis'],
    summary: 'Premier Dive Vanguard anchoring Symbiote Bond (Spider-Man), Guardian of the Deep (Jeff), and Hive Mind (Gorr).'
  },

  // === DUELISTS (27) ===
  'black-cat': {
    archetypes: ['Dive', 'Brawl'],
    bestPartners: ['spider-man', 'white-fox', 'black-panther'],
    counters: ['jeff-the-land-shark', 'adam-warlock', 'hawkeye'],
    counteredBy: ['peni-parker', 'the-thing', 'namor'],
    summary: 'High-mobility Dive Duelist favored with Spider-Man (Binding Ties grapple) and White Fox (Lucky Loan burst).'
  },
  'black-panther': {
    archetypes: ['Dive'],
    bestPartners: ['storm', 'magik', 'black-cat', 'peni-parker'],
    counters: ['jeff-the-land-shark', 'hela', 'hawkeye', 'adam-warlock'],
    counteredBy: ['peni-parker', 'the-thing', 'namor', 'emma-frost'],
    summary: 'Explosive Dive assassin deleting low-mobility supports like Jeff; needs dive follow-up and struggles into Peni/Thing/Namor.'
  },
  'black-widow': {
    archetypes: ['Poke'],
    bestPartners: ['phoenix', 'hawkeye', 'daredevil'],
    counters: ['iron-man', 'storm', 'human-torch', 'ultron'],
    counteredBy: ['spider-man', 'black-panther', 'venom'],
    summary: 'Long-range Poke sniper who shreds flyers (especially with Phoenix Burning Bullets) but needs peel against hard dive.'
  },
  'blade': {
    archetypes: ['Brawl', 'Dive', 'Sustain'],
    bestPartners: ['moon-knight', 'jubilee', 'captain-america'],
    counters: ['groot', 'dracula', 'doctor-strange'],
    counteredBy: ['peni-parker', 'hela', 'iron-man'],
    summary: 'Lifesteal Brawl Duelist who anchors Vampiric Kin for Jubilee and chains bouncing Darkmoon strikes with Moon Knight.'
  },
  'cyclops': {
    archetypes: ['Poke', 'Brawl'],
    bestPartners: ['phoenix', 'gambit', 'wolverine'],
    counters: ['iron-man', 'storm', 'peni-parker'],
    counteredBy: ['spider-man', 'venom', 'magneto'],
    summary: 'Mid-to-long-range Poke/Brawl Duelist applying Phoenix burn with Ricochet Force and extending Wolverine reach.'
  },
  'daredevil': {
    archetypes: ['Brawl', 'Dive'],
    bestPartners: ['iron-fist', 'black-widow', 'the-punisher'],
    counters: ['hawkeye', 'hela', 'squirrel-girl'],
    counteredBy: ['the-thing', 'peni-parker', 'storm'],
    summary: 'Agile Brawl/Dive duelist with 360-degree projectile deflect (with Iron Fist) and wall-piercing synergy for The Punisher.'
  },
  'elsa-bloodstone': {
    archetypes: ['Poke', 'Anti-Dive', 'Bunker'],
    bestPartners: ['deadpool', 'winter-soldier', 'devil-dinosaur'],
    counters: ['black-panther', 'spider-man', 'magik'],
    counteredBy: ['hela', 'hawkeye', 'magneto'],
    summary: 'Trap & Poke Duelist anchoring Expert Instinct (Winter Soldier) while linking with Deadpool and Devil Dinosaur.'
  },
  'gorr-the-god-butcher': {
    archetypes: ['Dive', 'Brawl'],
    bestPartners: ['hela', 'venom'],
    counters: ['thor', 'angela', 'doctor-strange', 'adam-warlock'],
    counteredBy: ['peni-parker', 'the-thing', 'iron-man'],
    summary: 'S-Tier Brawl/Dive Duelist commanding shadow swarms with Venom or grounding scythe executions with Hela.'
  },
  'hawkeye': {
    archetypes: ['Poke', 'Anti-Dive'],
    bestPartners: ['psylocke', 'cloak-and-dagger', 'black-widow'],
    counters: ['iron-man', 'storm', 'human-torch', 'peni-parker'],
    counteredBy: ['spider-man', 'black-panther', 'venom', 'captain-america'],
    summary: 'High-burst Poke marksman punishing flyers and Peni nests; unlocks Psionic Arrows with Psylocke.'
  },
  'hela': {
    archetypes: ['Poke'],
    bestPartners: ['namor', 'deadpool', 'phoenix', 'loki', 'gorr-the-god-butcher', 'venom'],
    counters: ['iron-man', 'storm', 'human-torch', 'peni-parker', 'ultron'],
    counteredBy: ['black-panther', 'spider-man', 'magik', 'captain-america'],
    summary: 'Premier hitscan Poke Duelist and high-value Team-Up anchor (Namor Deep Wrath, Phoenix Circle of Life, Deadpool, Loki, Gorr).'
  },
  'human-torch': {
    archetypes: ['Poke', 'Brawl'],
    bestPartners: ['the-thing', 'storm', 'invisible-woman', 'jubilee'],
    counters: ['peni-parker', 'wolverine', 'groot', 'devil-dinosaur'],
    counteredBy: ['hela', 'the-punisher', 'hawkeye', 'black-widow'],
    summary: 'Aerial area-denial Duelist who enables Two-In-One slams for The Thing and fire tornadoes with Storm; countered by hitscan.'
  },
  'iron-fist': {
    archetypes: ['Dive', 'Brawl'],
    bestPartners: ['white-fox', 'the-thing', 'daredevil'],
    counters: ['doctor-strange', 'magneto', 'luna-snow', 'hawkeye'],
    counteredBy: ['peni-parker', 'namor', 'the-thing'],
    summary: 'Relentless Dive/Brawl martial artist who shreds shields and gains ally-heal bursts from White Fox.'
  },
  'iron-man': {
    archetypes: ['Poke'],
    bestPartners: ['ultron', 'hulk-bruce-banner', 'thor', 'squirrel-girl'],
    counters: ['peni-parker', 'wolverine', 'groot', 'dracula'],
    counteredBy: ['hela', 'the-punisher', 'hawkeye', 'spider-man'],
    summary: 'Aerial Poke Duelist dominating ground-locked tanks like Peni, Groot, and Wolverine while powering Ultron’s Stark Protocol.'
  },
  'magik': {
    archetypes: ['Dive', 'Brawl'],
    bestPartners: ['doctor-strange', 'black-panther', 'nightcrawler', 'the-hood'],
    counters: ['hela', 'hawkeye', 'luna-snow', 'doctor-strange'],
    counteredBy: ['peni-parker', 'the-thing', 'invisible-woman', 'namor'],
    summary: 'Top-winrate Dive/Brawl Duelist whose Chain of Cyttorak with Doctor Strange dominates high-Elo ranked play.'
  },
  'mister-fantastic': {
    archetypes: ['Brawl', 'Anti-Dive', 'Sustain'],
    bestPartners: ['invisible-woman', 'the-thing', 'rocket-raccoon'],
    counters: ['spider-man', 'black-panther', 'magik'],
    counteredBy: ['hela', 'hawkeye', 'the-punisher'],
    summary: 'Durable Brawl/Anti-Dive hybrid anchoring First Family for Invisible Woman and scaling with The Thing or Rocket.'
  },
  'moon-knight': {
    archetypes: ['Poke', 'Bunker'],
    bestPartners: ['blade', 'the-hood', 'cloak-and-dagger'],
    counters: ['groot', 'loki', 'peni-parker'],
    counteredBy: ['spider-man', 'black-panther', 'iron-man', 'angela'],
    summary: 'Bouncing AoE Poke Duelist who punishes grouped Deathball/Loki clones and empowers Blade and The Hood.'
  },
  'namor': {
    archetypes: ['Anti-Dive', 'Poke', 'Bunker'],
    bestPartners: ['hela', 'hulk-bruce-banner', 'luna-snow'],
    counters: ['spider-man', 'black-panther', 'magik', 'psylocke', 'black-cat'],
    counteredBy: ['magneto', 'doctor-strange', 'emma-frost', 'rocket-raccoon'],
    summary: 'Gold-standard Anti-Dive Poke Duelist shutting down flankers with Monstro turrets; spikes massively with Hela or Hulk.'
  },
  'phoenix': {
    archetypes: ['Poke', 'Dive'],
    bestPartners: ['hela', 'wolverine', 'black-widow', 'cyclops', 'rogue'],
    counters: ['dracula', 'groot', 'peni-parker'],
    counteredBy: ['venom', 'spider-man', 'captain-america'],
    summary: 'High-impact Telekinetic Poke Duelist anchoring Primal Flame (Wolverine), Burning Bullets (Widow), and Slim and Red (Cyclops).'
  },
  'psylocke': {
    archetypes: ['Dive', 'Poke'],
    bestPartners: ['cloak-and-dagger', 'hawkeye', 'white-fox', 'emma-frost'],
    counters: ['hela', 'hawkeye', 'adam-warlock', 'jeff-the-land-shark'],
    counteredBy: ['namor', 'peni-parker', 'the-thing'],
    summary: 'Stealth Dive/Poke Duelist who grants Hawkeye Psionic Arrows, removes White Fox Spirit cost, and sustains via Cloak & Dagger.'
  },
  'scarlet-witch': {
    archetypes: ['Brawl', 'Anti-Dive'],
    bestPartners: ['doctor-strange', 'jubilee', 'magneto', 'the-hood'],
    counters: ['spider-man', 'black-panther', 'iron-man'],
    counteredBy: ['hela', 'hawkeye', 'the-punisher'],
    summary: 'Close-to-mid Anti-Dive Brawl Duelist pairing with Jubilee (Hex Fireworks), Doctor Strange, Magneto, and The Hood.'
  },
  'spider-man': {
    archetypes: ['Dive'],
    bestPartners: ['venom', 'black-cat', 'peni-parker', 'squirrel-girl'],
    counters: ['hela', 'hawkeye', 'iron-man', 'moon-knight', 'jeff-the-land-shark'],
    counteredBy: ['namor', 'peni-parker', 'the-thing', 'scarlet-witch'],
    summary: 'Fastest Dive assassin targeting isolated poke and flyers; thrives with Venom Symbiote Bond and Black Cat Binding Ties.'
  },
  'squirrel-girl': {
    archetypes: ['Poke', 'Bunker'],
    bestPartners: ['rocket-raccoon', 'iron-man', 'spider-man'],
    counters: ['devil-dinosaur', 'groot', 'peni-parker', 'the-thing'],
    counteredBy: ['iron-man', 'storm', 'spider-man', 'black-panther'],
    summary: 'Area-bombardment Poke Duelist who shreds oversized tanks like Devil Dinosaur and Groot; shares Mammalian Bond with Rocket.'
  },
  'star-lord': {
    archetypes: ['Dive', 'Poke'],
    bestPartners: ['mantis', 'adam-warlock', 'groot', 'angela'],
    counters: ['iron-man', 'storm', 'moon-knight'],
    counteredBy: ['namor', 'hela', 'the-punisher'],
    summary: 'Mobile Dive/Poke Duelist anchoring Star Blossom for Mantis and Asgardians of the Galaxy for Angela.'
  },
  'storm': {
    archetypes: ['Poke', 'Brawl', 'Sustain'],
    bestPartners: ['jeff-the-land-shark', 'human-torch', 'thor', 'black-panther', 'adam-warlock'],
    counters: ['wolverine', 'peni-parker', 'groot', 'daredevil'],
    counteredBy: ['hela', 'the-punisher', 'hawkeye', 'black-widow'],
    summary: 'S-Tier team-buffing aerial Duelist bridging Jeff-nado, Storming Ignition (Human Torch), and Damisa-Yao (Black Panther).'
  },
  'the-punisher': {
    archetypes: ['Poke', 'Bunker'],
    bestPartners: ['rocket-raccoon', 'devil-dinosaur', 'daredevil', 'winter-soldier'],
    counters: ['iron-man', 'storm', 'human-torch', 'wolverine', 'groot', 'devil-dinosaur'],
    counteredBy: ['magneto', 'doctor-strange', 'black-panther', 'spider-man'],
    summary: 'Hitscan Poke & Tank-buster countering 15+ matchups including flyers and Wolverine; spikes with Rocket Ammo Overload.'
  },
  'winter-soldier': {
    archetypes: ['Brawl', 'Anti-Dive', 'Poke'],
    bestPartners: ['elsa-bloodstone', 'captain-america', 'the-punisher'],
    counters: ['spider-man', 'black-panther', 'magik', 'venom'],
    counteredBy: ['hela', 'hawkeye', 'magneto'],
    summary: 'Premier Anti-Dive Brawl Duelist hooking divers into focus fire; Expert Instinct with Elsa Bloodstone fuels rapid cooldown resets.'
  },
  'wolverine': {
    archetypes: ['Brawl', 'Dive'],
    bestPartners: ['hulk-bruce-banner', 'gambit', 'phoenix', 'dracula', 'cyclops'],
    counters: ['groot', 'magneto', 'doctor-strange', 'the-thing', 'devil-dinosaur'],
    counteredBy: ['iron-man', 'storm', 'human-torch', 'peni-parker', 'the-punisher'],
    summary: 'Percent-HP tank-shredder punishing Vanguard-heavy Brawl/Poke; needs Hulk/Gambit/Phoenix to gap-close and avoids flyer-heavy comps.'
  },

  // === STRATEGISTS (13) ===
  'adam-warlock': {
    archetypes: ['Poke', 'Sustain'],
    bestPartners: ['ultron', 'luna-snow', 'mantis', 'star-lord'],
    counters: ['black-panther', 'spider-man', 'iron-man'],
    counteredBy: ['venom', 'psylocke', 'black-cat'],
    summary: 'High-burst Poke Strategist with Soul Bond sustain; dominates alongside Ultron (Flawless Design) and anchors Duality Dance for Luna.'
  },
  'cloak-and-dagger': {
    archetypes: ['Anti-Dive', 'Sustain', 'Brawl'],
    bestPartners: ['the-hood', 'luna-snow', 'hawkeye', 'psylocke', 'moon-knight'],
    counters: ['black-panther', 'spider-man', 'magik'],
    counteredBy: ['hawkeye', 'hela', 'wolverine'],
    summary: 'Anti-Dive Sustain Strategist with Cloak phase peel; pairs strongly with The Hood (Oblivion Shroud) and empowers Hawkeye/Psylocke.'
  },
  'gambit': {
    archetypes: ['Brawl', 'Sustain', 'Dive'],
    bestPartners: ['deadpool', 'rogue', 'wolverine', 'magneto', 'cyclops', 'jubilee'],
    counters: ['groot', 'peni-parker', 'doctor-strange'],
    counteredBy: ['hela', 'hawkeye', 'spider-man'],
    summary: 'Playmaking Brawl Strategist anchoring Gumbo Chimichangas (Deadpool), Mr. & Mrs. X (Rogue), and Pair of Threes (Wolverine).'
  },
  'invisible-woman': {
    archetypes: ['Anti-Dive', 'Brawl', 'Sustain'],
    bestPartners: ['doctor-strange', 'human-torch', 'mister-fantastic', 'the-thing'],
    counters: ['spider-man', 'black-panther', 'magik', 'venom'],
    counteredBy: ['moon-knight', 'iron-man', 'storm'],
    summary: 'Premier Anti-Dive Strategist anchoring Psionic Vortex for Doctor Strange and United Siblings/Unbreakable Forces for Fantastic Four allies.'
  },
  'jeff-the-land-shark': {
    archetypes: ['Sustain', 'Brawl'],
    bestPartners: ['deadpool', 'venom', 'groot', 'storm', 'devil-dinosaur'],
    counters: ['groot', 'doctor-strange', 'the-thing'],
    counteredBy: ['black-panther', 'spider-man', 'psylocke', 'black-cat'],
    summary: 'Ultimate Team-Up bridge Strategist linking 5+ heroes (Deadpool Plushie, Venom Tendrils, Groot Bubbles, Storm Jeff-nado, Devil Dino Surf & Turf).'
  },
  'jubilee': {
    archetypes: ['Brawl', 'Sustain'],
    bestPartners: ['the-hood', 'blade', 'scarlet-witch', 'gambit', 'human-torch'],
    counters: ['black-panther', 'magik', 'captain-america'],
    counteredBy: ['hela', 'hawkeye', 'black-widow'],
    summary: 'Close-to-mid Brawl Strategist turning into a hitscan crit threat with The Hood (Hellfire Sparks) and boosting Blade/Scarlet Witch/Gambit.'
  },
  'loki': {
    archetypes: ['Brawl', 'Sustain', 'Anti-Dive'],
    bestPartners: ['mantis', 'hela', 'angela'],
    counters: ['spider-man', 'venom', 'psylocke'],
    counteredBy: ['moon-knight', 'storm', 'winter-soldier'],
    summary: 'S-Tier tricky Strategist whose Regeneration Domain expands massively with Mantis (Vibrant Vitality) and gains clone safety from Hela.'
  },
  'luna-snow': {
    archetypes: ['Dive', 'Poke', 'Sustain'],
    bestPartners: ['white-fox', 'adam-warlock', 'emma-frost', 'namor', 'cloak-and-dagger'],
    counters: ['iron-man', 'storm', 'spider-man'],
    counteredBy: ['black-panther', 'magik', 'iron-fist', 'venom'],
    summary: 'Premier healing/utility Strategist anchoring Atlas Bond (White Fox), Iced Out Diamond (Emma), Chilling Charisma (Namor), and Frozen Haven (C&D).'
  },
  'mantis': {
    archetypes: ['Dive', 'Brawl', 'Sustain'],
    bestPartners: ['star-lord', 'groot', 'loki', 'adam-warlock'],
    counters: ['venom', 'captain-america', 'deadpool', 'black-panther'],
    counteredBy: ['hela', 'hawkeye', 'spider-man'],
    summary: 'S-Tier damage-boost Strategist with Spore Slumber anti-dive peel; anchors Vibrant Vitality (Groot/Loki) and excels with Star-Lord.'
  },
  'nightcrawler': {
    archetypes: ['Dive', 'Anti-Dive', 'Sustain'],
    bestPartners: ['magik', 'rogue'],
    counters: ['venom', 'black-panther', 'captain-america'],
    counteredBy: ['the-thing', 'peni-parker', 'emma-frost'],
    summary: 'Hyper-elusive teleporting Strategist who dodges dive pressure and combos cleanly with Magik (Demon Disciple) or Rogue (Protective Siblings).'
  },
  'rocket-raccoon': {
    archetypes: ['Poke', 'Anti-Dive', 'Bunker', 'Sustain'],
    bestPartners: ['groot', 'peni-parker', 'the-punisher', 'squirrel-girl', 'mister-fantastic'],
    counters: ['namor', 'venom', 'wolverine'],
    counteredBy: ['hawkeye', 'hela', 'phoenix'],
    summary: 'High-sustain Poke/Bunker Strategist fueling Peni Parker (Rocket Network), Punisher (Ammo Overload), Groot, and Squirrel Girl.'
  },
  'ultron': {
    archetypes: ['Dive', 'Poke', 'Sustain'],
    bestPartners: ['peni-parker', 'iron-man', 'adam-warlock'],
    counters: ['dracula', 'wolverine', 'groot', 'devil-dinosaur'],
    counteredBy: ['hela', 'hawkeye', 'the-punisher', 'black-widow'],
    summary: 'S-Tier aerial Strategist dominating ground-bound tanks like Dracula; pairs with Peni (SP//DR Sync), Iron Man, and Adam Warlock.'
  },
  'white-fox': {
    archetypes: ['Dive', 'Brawl', 'Sustain'],
    bestPartners: ['luna-snow', 'black-cat', 'psylocke', 'iron-fist'],
    counters: ['captain-america', 'thor', 'doctor-strange'],
    counteredBy: ['spider-man', 'black-panther', 'hela'],
    summary: 'Agile Strategist whose Atlas Bond with Luna Snow is top-meta, while also enabling Black Cat, Psylocke, and Iron Fist.'
  },

  // === MULTI-ROLE (1) ===
  'deadpool': {
    archetypes: ['Brawl', 'Dive', 'Sustain'],
    bestPartners: ['jeff-the-land-shark', 'gambit', 'hela', 'elsa-bloodstone'],
    counters: ['hawkeye', 'moon-knight', 'squirrel-girl'],
    counteredBy: ['mantis', 'peni-parker', 'the-thing'],
    summary: 'Flex Multi-Role wild card (Vanguard/Duelist/Strategist) anchoring Toy Box for Jeff & Elsa while gaining stun leaps from Gambit and tier-up weapons from Hela.'
  }
};

/**
 * Returns every Team-Up ability involving the given heroId.
 */
export function getHeroTeamUps(heroId) {
  if (!heroId) return [];
  return TEAM_UPS.filter((tu) => tu.allHeroIds.includes(heroId));
}

function isTeamUpActive(tu, idSet) {
  if (tu.anchorIds.length > 0 && tu.partnerIds.length > 0) {
    return (
      tu.anchorIds.some((id) => idSet.has(id)) &&
      tu.partnerIds.some((id) => idSet.has(id))
    );
  }
  let count = 0;
  for (const id of tu.allHeroIds) {
    if (idSet.has(id)) count += 1;
  }
  return count >= 2;
}

function doesHeroUnlockOrBridge(tu, candidateId, pickedSet) {
  if (!tu.allHeroIds.includes(candidateId)) return false;
  if (tu.anchorIds.length > 0 && tu.partnerIds.length > 0) {
    const asAnchor = tu.anchorIds.includes(candidateId) && tu.partnerIds.some((id) => id !== candidateId && pickedSet.has(id));
    const asPartner = tu.partnerIds.includes(candidateId) && tu.anchorIds.some((id) => id !== candidateId && pickedSet.has(id));
    return asAnchor || asPartner;
  }
  return tu.allHeroIds.some((id) => id !== candidateId && pickedSet.has(id));
}

/**
 * Ranks available draft candidates by unlocked Team-Ups, multi-team-up chain overlap
 * (e.g. Jeff the Land Shark bridging multiple team-ups), archetype fit, role balance, and enemy counters.
 */
export function scoreSynergyCandidates({
  pickedIds = [],
  bannedIds = [],
  enemyIds = [],
  heroList = HEROES
} = {}) {
  const pickedSet = new Set(pickedIds);
  const bannedSet = new Set(bannedIds);
  const enemySet = new Set(enemyIds);

  const roleCounts = { Vanguard: 0, Duelist: 0, Strategist: 0 };
  const archCounts = new Map();
  for (const pid of pickedSet) {
    const hero = HERO_BY_ID[pid];
    if (hero) {
      const r = hero.role === 'Multi-Role' ? 'Duelist' : hero.role;
      if (roleCounts[r] !== undefined) roleCounts[r] += 1;
    }
    const syn = HERO_SYNERGY[pid];
    if (syn?.archetypes) {
      for (const a of syn.archetypes) {
        archCounts.set(a, (archCounts.get(a) || 0) + 1);
      }
    }
  }

  return heroList
    .filter((h) => !pickedSet.has(h.id) && !bannedSet.has(h.id) && !enemySet.has(h.id))
    .map((candidate) => {
      const candidateTeamUps = getHeroTeamUps(candidate.id);
      const syn = HERO_SYNERGY[candidate.id] || {
        archetypes: [],
        bestPartners: [],
        counters: [],
        counteredBy: [],
        summary: ''
      };

      let score = 0;
      const unlockedTeamUps = [];
      const bridgedTeamUps = [];

      for (const tu of candidateTeamUps) {
        const alreadyActive = isTeamUpActive(tu, pickedSet);
        const connects = doesHeroUnlockOrBridge(tu, candidate.id, pickedSet);
        if (connects && !alreadyActive) {
          unlockedTeamUps.push(tu);
          score += 36;
        } else if (connects && alreadyActive) {
          bridgedTeamUps.push(tu);
          score += 18;
        } else if (tu.allHeroIds.some((id) => id !== candidate.id && pickedSet.has(id))) {
          bridgedTeamUps.push(tu);
          score += 12;
        }
      }

      const chainLinks = unlockedTeamUps.length + bridgedTeamUps.length;
      if (unlockedTeamUps.length >= 2) score += 28;
      else if (chainLinks >= 2) score += 18;

      if (candidateTeamUps.length >= 2 && chainLinks >= 1) {
        const openFuture = candidateTeamUps.filter(
          (tu) => !unlockedTeamUps.includes(tu) && tu.allHeroIds.some((id) => id !== candidate.id && !bannedSet.has(id))
        );
        score += Math.min(10, openFuture.length * 4);
      }

      for (const pid of pickedSet) {
        const pSyn = HERO_SYNERGY[pid];
        if (syn.bestPartners.includes(pid) || pSyn?.bestPartners?.includes(candidate.id)) {
          score += 12;
        }
      }

      const sharedArchs = syn.archetypes.filter((a) => (archCounts.get(a) || 0) > 0);
      score += sharedArchs.length * 9;

      if (candidate.role === 'Multi-Role') {
        score += 12;
      } else if (pickedSet.size < 6) {
        const cur = roleCounts[candidate.role] || 0;
        if (cur === 0) score += candidate.role === 'Duelist' ? 14 : 22;
        else if (cur === 1) score += candidate.role === 'Duelist' ? 8 : 12;
        else if (cur >= 3) score -= 16;
      }

      for (const eid of enemySet) {
        const eSyn = HERO_SYNERGY[eid];
        if (syn.counters.includes(eid) || eSyn?.counteredBy?.includes(candidate.id)) score += 14;
        if (syn.counteredBy.includes(eid) || eSyn?.counters?.includes(candidate.id)) score -= 10;
      }

      return {
        hero: candidate,
        score: Math.round(score),
        unlockedTeamUps,
        bridgedTeamUps,
        sharedArchetypes: sharedArchs
      };
    })
    .sort((a, b) => b.score - a.score || a.hero.name.localeCompare(b.hero.name));
}
