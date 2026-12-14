export const HERO_DETAILS_VS = {
  // ==========================================
  // VANGUARD (15)
  // ==========================================

  angela: {
    id: 'angela',
    baseHp: 550,
    movementSpeed: '6 m/s',
    overview:
      'Stance-switching aerial Vanguard (350 Base Health + 200 Regenerative Shield) who alternates between Spear of Ichors flight pressure and Axes of Ichors grounded brawling using her Attack Charge gauge.',
    teamUps: [
      "Odin's Unacknowledged (with Loki)",
      'Asgardians of the Galaxy (with Star-Lord)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Angela',
    abilities: [
      {
        key: 'LMB',
        name: 'Spear of Ichors (Flight Stance)',
        type: 'Primary',
        cooldown: 'None (0.96s interval)',
        damage: '45 base (+20 extra at full Attack Charge)',
        healing: null,
        description:
          'Melee/lunge strike up to 7m while flying; at full Attack Charge deals +20 extra damage and launches enemies upward.'
      },
      {
        key: 'LMB (Ground)',
        name: 'Axes of Ichors (Grounded Stance)',
        type: 'Primary',
        cooldown: 'None (0.4s / 0.6s interval)',
        damage: '35 (strikes 1–3) / 50 (4th strike)',
        healing: null,
        description:
          '4m close-range axe combo accessed after descending; the 4th strike propels Angela forward in a swift dash.'
      },
      {
        key: 'RMB',
        name: 'Shielded Stance',
        type: 'Secondary',
        cooldown: '2s (2.70s if destroyed)',
        damage: null,
        healing: '350 Max Shield Health (recovers 60/s when stowed)',
        description:
          'Transforms Ichors into a directional shield; absorbing enemy damage builds Attack Charge.'
      },
      {
        key: 'Shift',
        name: "Assassin's Charge",
        type: 'Ability',
        cooldown: '6s',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Enters an accelerated dash state immune to knockbacks and launch-ups, allowing Angela to snatch and reposition enemies.'
      },
      {
        key: 'E',
        name: 'Wingblade Ascent / Divine Judgement',
        type: 'Ability',
        cooldown: 'Stance toggle / 12s (Divine Judgement)',
        damage: 'Continuous DoT in zone (See wiki / unverified)',
        healing: 'Bonus Health to self & allies on landing (See wiki / unverified)',
        description:
          'Wingblade Ascent soars skyward into Spear stance; Divine Judgement dives down into Axes stance, creating a 7m–8m zone that damages enemies and grants speed and Bonus Health.'
      },
      {
        key: 'Passive',
        name: 'Seraphic Soar',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Unfurls wings to glide and fly forward, building up her Attack Charge meter.'
      },
      {
        key: 'Q',
        name: "Heven's Retribution",
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '100 (ground hit) / 40 (projectile) / 40 (spell field)',
        healing: null,
        description:
          'Hurls a ribbon-wrapped spear (60 m/s, 650 summons HP) creating an 8m spherical field that binds, slows, and disables mobility; Angela can leap to it to trigger a Divine Judgement zone.'
      }
    ]
  },

  'captain-america': {
    id: 'captain-america',
    baseHp: 650,
    movementSpeed: '6 m/s (8 m/s while sprinting)',
    overview:
      'High-mobility frontline Vanguard (650–675 total HP across patches; 350 Base Health + 300 Regenerative Shield) who weaves melee punches, ricocheting shield throws, projectile deflection, and team-wide speed/shielding.',
    teamUps: [
      'Voltaic Union / Charged Aegis (with Thor)',
      'Savage Slam (with Hulk)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Captain_America',
    abilities: [
      {
        key: 'LMB',
        name: 'Sentinel Strike',
        type: 'Primary',
        cooldown: 'None (~0.4s interval)',
        damage: '40 (hits 1–3 melee) / 45 (hits 4–6 shield throws)',
        healing: null,
        description:
          '6-hit combo chaining melee strikes into shield throws that can ricochet up to 4 times between nearby enemies.'
      },
      {
        key: 'RMB',
        name: 'Living Legend',
        type: 'Secondary',
        cooldown: '1s',
        damage: null,
        healing: null,
        description:
          'Raises his Vibranium shield to block and deflect incoming projectiles back in random directions.'
      },
      {
        key: 'Shift',
        name: 'Leading Dash',
        type: 'Ability',
        cooldown: 'None (5s max dash duration)',
        damage: null,
        healing: null,
        description:
          'Toggles a boosted sprint speed and enables Fearless Leap to clear ground horizontally.'
      },
      {
        key: 'E',
        name: 'Vibranium Energy Saw',
        type: 'Ability',
        cooldown: '6s–8s (patch-dependent)',
        damage: '70 (-20% per subsequent ricochet, up to 3 bounces)',
        healing: null,
        description:
          'Hurls an energy-charged shield forward up to 25m at 80 m/s, slicing and bouncing between enemies.'
      },
      {
        key: 'F',
        name: 'Liberty Rush',
        type: 'Ability',
        cooldown: '10s',
        damage: '30',
        healing: null,
        description:
          'Raises his shield directly forward and charges 12m into enemy territory.'
      },
      {
        key: 'Air + LMB',
        name: 'Super-Soldier Slam',
        type: 'Ability',
        cooldown: '12s',
        damage: '30 base per event',
        healing: null,
        description:
          'Slams down from the air onto a 2.5m radius target area, dealing impact damage and launching enemies up.'
      },
      {
        key: 'Q',
        name: 'Freedom Charge',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: null,
        healing: 'Continuous Bonus Health to self & allies (See wiki / unverified)',
        description:
          'Carves a 4m-radius path forward granting continuous Bonus Health, movement speed boosts, and Ultimate charge acceleration to allies; Living Legend or Leading Dash can launch enemies up.'
      }
    ]
  },

  'devil-dinosaur': {
    id: 'devil-dinosaur',
    baseHp: 850,
    movementSpeed: '6 m/s',
    overview:
      'Massive brawler Vanguard (850 Base HP) with displacement immunity, crit reduction, and Bleed-to-Bonus-Health sustain that stretches his effective health past 1,000 HP.',
    teamUps: [
      'Surf & Turf (with Jeff the Land Shark)',
      'Primal Punishment (with The Punisher)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Devil_Dinosaur',
    abilities: [
      {
        key: 'LMB',
        name: 'Primal Bite',
        type: 'Primary',
        cooldown: 'None (1s / 0.9s interval)',
        damage: '75 per strike + 1.2% max HP bleed every 0.5s for 4s',
        healing: null,
        description:
          'Slow, heavy melee bite that inflicts a Bleed effect over time on struck targets.'
      },
      {
        key: 'RMB',
        name: 'Impact Beam',
        type: 'Secondary',
        cooldown: 'Resource meter-based',
        damage: '40/s',
        healing: null,
        description:
          'Fires a mouth energy beam that inflicts Bleed and applies a 15% movement slow.'
      },
      {
        key: 'Shift',
        name: 'Savage Predation',
        type: 'Ability',
        cooldown: '10s',
        damage: '50',
        healing: null,
        description:
          'Leaps forward at 15 m/s to pounce on enemies; if the target is already bleeding, clamps down and hurls them.'
      },
      {
        key: 'F',
        name: 'Frenzied Feast',
        type: 'Ability',
        cooldown: '8s',
        damage: '15 x4 (+8% max HP vs bleeding) + 30 (+12% max HP vs bleeding)',
        healing: 'Converts damage vs bleeding targets into Bonus Health',
        description:
          'Performs a flurry of quick bites ending in a heavy chomp, generating massive Bonus Health against bleeding enemies.'
      },
      {
        key: 'E',
        name: 'Buddy Barrier',
        type: 'Ability',
        cooldown: '12s',
        damage: null,
        healing: '400 HP Barrier (4s duration)',
        description:
          'Summons a localized spherical force-field barrier around himself to block incoming enemy fire.'
      },
      {
        key: 'Passive',
        name: 'Prehistoric Plating',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Reduces critical hit damage taken by 60%, grants immunity to knockback/displacement, and reduces Ultimate charge gained from damaging or healing him by 40%–45%.'
      },
      {
        key: 'Passive',
        name: 'Apex Advantage',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: 'Converts ~125%–150% of damage to bleeding enemies into Bonus HP',
        description:
          'Converts damage dealt to bleeding targets directly into Bonus Health.'
      },
      {
        key: 'Q',
        name: 'Behemoth (Devil-Beast Rampage)',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '10 per stomp tick (8m radius)',
        healing: null,
        description:
          'Grants +70% movement speed for 10s with continuous ground stomps that launch nearby enemies and apply Bleed.'
      }
    ]
  },

  'doctor-strange': {
    id: 'doctor-strange',
    baseHp: 600,
    movementSpeed: '6 m/s',
    overview:
      'Anchor shield Vanguard (600–650 HP across patches) who defends teammates with an 800 HP barrier, opens cross-map portals, and builds Dark Magic for explosive AoE bursts.',
    teamUps: [
      'Gamma Maelstrom (with Hulk)',
      'Vampiric Verses (with Dracula)',
      'Psionic Vortex (with Invisible Woman)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Doctor_Strange',
    abilities: [
      {
        key: 'LMB',
        name: 'Daggers of Denak',
        type: 'Primary',
        cooldown: 'None (12 ammo)',
        damage: '18 per dagger (5 daggers per burst)',
        healing: null,
        description:
          'Casts delayed-hit magical daggers (80 m/s, falloff 10m–20m to 80%, no crits) that build 3.5 Dark Magic per hit.'
      },
      {
        key: 'RMB',
        name: 'Shield of the Seraphim',
        type: 'Secondary',
        cooldown: '3s if destroyed (1s recovery delay)',
        damage: null,
        healing: '800 HP Shield (recovers ~50–60 HP/s)',
        description:
          'Projects a massive front-facing protective barrier for himself and allies.'
      },
      {
        key: 'E',
        name: 'Maelstrom of Madness',
        type: 'Ability',
        cooldown: '6s',
        damage: 'Scales with Dark Magic (up to 120 at 100 stacks)',
        healing: null,
        description:
          'Releases accumulated Dark Magic in an 8m-radius burst field.'
      },
      {
        key: 'Shift',
        name: 'Cloak of Levitation',
        type: 'Ability',
        cooldown: '12s',
        damage: null,
        healing: null,
        description:
          'Ascends and enters sustained free-flight or hovering for up to 6s to reposition or escape.'
      },
      {
        key: 'F',
        name: 'Pentagram of Farallah',
        type: 'Ability',
        cooldown: '180s (team-shared)',
        damage: null,
        healing: null,
        description:
          'Opens linked spatial portals between two locations, allowing allies to teleport through.'
      },
      {
        key: 'Passive',
        name: 'Price of Magic',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Dark Magic builds on hits (3.5 primary / 10 quick melee); staying at 100 Dark Magic too long inflicts a 2s Anti-Heal curse.'
      },
      {
        key: 'Q',
        name: 'Eye of Agamotto',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '60 base per event to trapped souls',
        healing: null,
        description:
          'Separates enemy souls within a 10m spherical radius for 3s; damage dealt to separated souls transfers directly to their bodies.'
      }
    ]
  },

  dracula: {
    id: 'dracula',
    baseHp: 600,
    movementSpeed: '6 m/s',
    overview:
      'Lifesteal brawl Vanguard who generates and spends Blood Crystals to extend his melee reach, bat-swarm evasion, blade arrays, and protective barriers.',
    teamUps: [
      'Feast of Fangs (with Wolverine)',
      'Vampiric Verses (with Doctor Strange)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Dracula',
    abilities: [
      {
        key: 'LMB',
        name: 'Alchemical Cleave',
        type: 'Primary',
        cooldown: 'None (0.3s / 0.6s / 0.7s intervals)',
        damage: '20/42 (0–3 Blood Crystals) or 24/52 (4+ Blood Crystals)',
        healing: null,
        description:
          '4-hit wide melee slash (8m range, 10m with at least 1 Blood Crystal) whose damage scales with stored Blood Crystals.'
      },
      {
        key: 'RMB',
        name: 'Crimson Surge',
        type: 'Secondary',
        cooldown: 'See wiki / unverified',
        damage: 'Corrosion: 20/s for 2s (initial hit: See wiki / unverified)',
        healing: null,
        description:
          'Launches piercing blood swords that apply Corrosion and spin in place at max range or terrain.'
      },
      {
        key: 'Shift',
        name: 'Phantom Cloud',
        type: 'Ability',
        cooldown: '15s',
        damage: '45/s (5m radius)',
        healing: null,
        description:
          'Transforms into a swarm of bats for 2s base duration with 40% damage reduction; consumes Blood Crystals upon expiring to extend flight and speed.'
      },
      {
        key: 'E',
        name: 'Scarlet Sacrament',
        type: 'Ability',
        cooldown: '15s',
        damage: '20/s AoE + Corrosion 20/s (2s); Crimson Vortex 40–50/s',
        healing: null,
        description:
          'Conjures a blade array (3s base, 200 barrier HP, 25% slow for 1s) that consumes Blood Crystals on expiration to fire homing Crimson Vortices.'
      },
      {
        key: 'F',
        name: 'Blood Shield',
        type: 'Ability',
        cooldown: '2s',
        damage: null,
        healing: '125 HP Barrier (2s duration)',
        description:
          'Consumes Blood Crystals to instantly form a protective blood barrier.'
      },
      {
        key: 'Passive',
        name: 'Vampiric Thirst',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: 'Lifesteal on damage dealt (See wiki / unverified)',
        description:
          'Converts a portion of the damage Dracula deals into health while fueling his Blood Crystal economy.'
      },
      {
        key: 'Q',
        name: 'Eternal Night',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: null,
        healing: '+15% Lifesteal + healing from Thralls; revives defeated Thralls',
        description:
          'Turns nearby allies into Thralls while granting +40% speed and +15% Lifesteal for 10s; surviving the full duration revives defeated Thralls beside him.'
      }
    ]
  },

  'emma-frost': {
    id: 'emma-frost',
    baseHp: 675,
    movementSpeed: '6 m/s',
    overview:
      'Dual-stance Vanguard who beams enemies and projects a levitating barrier in Normal Form, then transforms into an Unstoppable Diamond Form melee brawler.',
    teamUps: [
      'Iced Out Diamond (with Luna Snow)',
      'Spirit Breaker (with Mantis)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Emma_Frost',
    abilities: [
      {
        key: 'LMB',
        name: 'Telepathic Pulse',
        type: 'Primary',
        cooldown: 'None (70 ammo, 10/s)',
        damage: '0–70/s (start), 99–110/s (mid), 140/s (full energy)',
        healing: null,
        description:
          '20m psionic beam whose damage ramps up on continuous hits and decays 30/s after 4s without hitting a target.'
      },
      {
        key: 'RMB',
        name: "Mind's Aegis",
        type: 'Secondary',
        cooldown: '1s reposition / 4s if destroyed (2s release delay)',
        damage: null,
        healing: '350 HP Shield (recovers 65 HP/s)',
        description:
          'Creates a levitating barrier that blocks enemy fire and healing while letting allies shoot through.'
      },
      {
        key: 'E',
        name: 'Psychic Spear',
        type: 'Ability',
        cooldown: 'See wiki / unverified',
        damage: '5 direct hit; shatter burst 60 + 10% target max HP',
        healing: null,
        description:
          '80 m/s projectile (24m max) that seizes an enemy sentience (60 + 10% max HP) transferring damage to their body.'
      },
      {
        key: 'Shift',
        name: 'Diamond Form',
        type: 'Ability',
        cooldown: '15s',
        damage: null,
        healing: null,
        description:
          'Transforms into Diamond Form for 8s, granting Unstoppable (CC immunity), 25% damage reduction, and melee abilities.'
      },
      {
        key: 'LMB (Diamond)',
        name: 'Faceted Fury',
        type: 'Primary',
        cooldown: 'None',
        damage: '50 (hits 1–2) / 70 (hit 3) / 80 (hit 4)',
        healing: null,
        description:
          '4-hit double-fisted close-range melee combo available in Diamond Form.'
      },
      {
        key: 'RMB (Diamond)',
        name: 'Crystal Kick',
        type: 'Secondary',
        cooldown: '2s',
        damage: '40 base / 90 total on wall slam',
        healing: null,
        description:
          'Flying spin-kick in Diamond Form that knocks enemies back up to 10m, dealing bonus damage on wall collision.'
      },
      {
        key: 'E (Diamond)',
        name: 'Carbon Crush',
        type: 'Ability',
        cooldown: '6s',
        damage: '30',
        healing: null,
        description:
          'Lunges up to 8.5m in Diamond Form to grab and back-slam an enemy, stunning them for 1.6s.'
      },
      {
        key: 'Q',
        name: 'Psionic Seduction',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '80/s (falloff starts at 10m)',
        healing: null,
        description:
          'Projects a forward psychic assault that stuns foes, blocks enemy ultimates, forces enemies to walk toward Emma, and grants 25% damage reduction.'
      }
    ]
  },

  groot: {
    id: 'groot',
    baseHp: 850,
    movementSpeed: '6 m/s',
    overview:
      'Area-control Vanguard (825–850 HP across patches) who constructs Awakened wooden walls to lash nearby enemies, generate Bonus Health, and lock down teams.',
    teamUps: [
      'Planet X Pals (with Rocket Raccoon)',
      'Wild Wall (with Mantis)',
      'Bubble Buddies (with Jeff the Land Shark)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Groot',
    abilities: [
      {
        key: 'LMB',
        name: 'Vine Strike',
        type: 'Primary',
        cooldown: 'None (0.7s interval)',
        damage: '65–70 (no crits)',
        healing: null,
        description:
          'Whips long-range vine projectiles (120 m/s, 20m–22m max distance) at enemies.'
      },
      {
        key: 'RMB',
        name: 'Spore Bomb',
        type: 'Secondary',
        cooldown: '6s',
        damage: '55 main bomb (5m) + 10 per splinter (1.5m)',
        healing: null,
        description:
          'Throws an explosive spore grenade that detonates and splits into smaller explosive shards.'
      },
      {
        key: 'Shift',
        name: 'Thornlash Wall',
        type: 'Ability',
        cooldown: '6s per charge (2 charges)',
        damage: '60–65 every 0.5s when Awakened',
        healing: null,
        description:
          'Grows a 250 HP wooden barrier up to 15m–18m away that lashes nearby enemies when Awakened.'
      },
      {
        key: 'E',
        name: 'Ironwood Wall',
        type: 'Ability',
        cooldown: '8s–12s (patch-dependent)',
        damage: null,
        healing: '~40–50 Bonus HP/s (up to 250 Bonus HP cap) when Awakened',
        description:
          'Grows a 550–700 HP defensive wall (10m range) that grants Groot Unstoppable nearby and converts ally/self damage into Bonus Health.'
      },
      {
        key: 'Passive',
        name: 'Flora Colossus',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Wooden walls placed near Groot automatically Awaken, unlocking their offensive or defensive effects.'
      },
      {
        key: 'V',
        name: 'Furious Flora',
        type: 'Melee',
        cooldown: 'None',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Close-range arm sweep combo that periodically knocks back or launches enemies slightly airborne.'
      },
      {
        key: 'Q',
        name: 'Strangling Prison',
        type: 'Ultimate',
        cooldown: '2800 Energy',
        damage: '10 (projectile) + 70 (impact) + 20 every 0.5s',
        healing: null,
        description:
          'Fires a vine cluster (60 m/s) creating an 8m spherical field that pulls enemies inward and imprisons them for 3.5s.'
      }
    ]
  },

  'hulk-bruce-banner': {
    id: 'hulk-bruce-banner',
    baseHp: 700,
    movementSpeed: '6 m/s',
    overview:
      'Three-form Vanguard transitioning between Bruce Banner (200 HP), Hero Hulk (400 Base + 300 Shield = 700 HP), and Monster Hulk (1,400 HP) with mobility leaps, team shields, and exile CC.',
    teamUps: [
      'Gamma Boost / Gamma Charge (with Iron Man & Namor)',
      'Fastball Special (with Wolverine)',
      'Gamma Maelstrom (with Doctor Strange)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Hulk',
    abilities: [
      {
        key: 'LMB (Banner)',
        name: 'Gamma Ray Gun',
        type: 'Primary',
        cooldown: 'None (5 rounds/s, 25 ammo)',
        damage: '16 body / 32 headshot',
        healing: null,
        description:
          'Fires gamma energy projectiles capable of scoring critical headshots while in Bruce Banner form.'
      },
      {
        key: 'Shift (Banner)',
        name: 'Gamma Grenade',
        type: 'Ability',
        cooldown: '8s',
        damage: '40 (3m radius)',
        healing: null,
        description:
          'Throws a grenade that launches enemies and Banner upward while restoring gamma energy.'
      },
      {
        key: 'Q (Banner)',
        name: 'Puny Banner',
        type: 'Ultimate',
        cooldown: '600 Energy',
        damage: null,
        healing: null,
        description:
          'Transforms Bruce Banner into Hero Hulk with invincibility during the transformation animation.'
      },
      {
        key: 'LMB (Hulk)',
        name: 'Heavy Blow',
        type: 'Primary',
        cooldown: 'None (0.467s Hero / 0.52s Monster)',
        damage: '40 (Hero Hulk) / 70 with launch-up (Monster Hulk)',
        healing: null,
        description:
          'Close-range melee punch; in Monster Hulk form, swings deal 70 damage and launch enemies up.'
      },
      {
        key: 'RMB (Hulk)',
        name: 'Gamma Burst',
        type: 'Secondary',
        cooldown: '6s (faster in Monster Hulk)',
        damage: '65 (Hero Hulk)',
        healing: null,
        description:
          'Emits a piercing gamma-ray projectile; direct hits reduce Indestructible Guard cooldown by 2s and can break Radioactive Lockdown early.'
      },
      {
        key: 'Shift (Hulk)',
        name: 'Indestructible Guard',
        type: 'Ability',
        cooldown: '12s',
        damage: null,
        healing: '250 HP Shield (self) / 100 HP Shield (allies) for 2.5s',
        description:
          'Generates gamma shields for Hulk and nearby allies, converting absorbed damage into Hulk Smash! energy.'
      },
      {
        key: 'E (Hulk)',
        name: 'Radioactive Lockdown',
        type: 'Ability',
        cooldown: '15s',
        damage: '5',
        healing: null,
        description:
          'Exiles an enemy in a quantum void for up to 2s, immobilizing them and rendering them immune until Heavy Blow or Gamma Burst breaks it.'
      },
      {
        key: 'Space (Hulk)',
        name: 'Incredible Leap',
        type: 'Movement',
        cooldown: 'None (charge)',
        damage: null,
        healing: null,
        description:
          'Charges a massive leap capable of traversing terrain and knocking flying enemies out of the air.'
      },
      {
        key: 'Q (Hulk)',
        name: 'Hulk Smash!',
        type: 'Ultimate',
        cooldown: '3700 Energy',
        damage: null,
        healing: 'Transforms into 1400 HP Monster Hulk for 12s',
        description:
          'Unleashes gamma energy to become Monster Hulk with knockback/launch immunity and faster ability cooldowns.'
      },
      {
        key: 'Q (Monster)',
        name: 'World Breaker',
        type: 'Ultimate',
        cooldown: 'Consumes Monster Hulk form',
        damage: '40 x5 hits (200 total)',
        healing: null,
        description:
          'Grabs and smashes an enemy within 5m over up to 5s with 30% damage reduction before reverting to Hero Hulk.'
      }
    ]
  },

  magneto: {
    id: 'magneto',
    baseHp: 600,
    movementSpeed: '6 m/s',
    overview:
      'Protective frontline Vanguard (600 Base HP) who shields allies with Metal/Iron Bulwarks, converts blocked damage into Iron Rings for Mag-Cannon, and absorbs enemy projectiles with Meteor M.',
    teamUps: [
      'Metallic Chaos / Royal Blade (with Scarlet Witch)',
      'Magnetic Resonance (with Emma Frost)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Magneto',
    abilities: [
      {
        key: 'LMB',
        name: 'Iron Volley',
        type: 'Primary',
        cooldown: 'None (0.8s interval, 10 ammo)',
        damage: '40 center (50% within 3m)',
        healing: null,
        description:
          'Fires magnetic orbs (80 m/s, 25m max) whose explosion radius scales up with distance traveled.'
      },
      {
        key: 'RMB',
        name: 'Mag-Cannon',
        type: 'Secondary',
        cooldown: 'Iron Ring resource-based',
        damage: '40 (1 ring) / 65 (2 rings) / 90 + 6m knockback (3 rings)',
        healing: null,
        description:
          'Consumes stored Iron Rings to fire a metallic mass that knocks back enemies at full 3-ring stacks.'
      },
      {
        key: 'Shift',
        name: 'Metallic Curtain',
        type: 'Ability',
        cooldown: '3s (100 energy, drains 65/s, 1s recovery delay)',
        damage: null,
        healing: null,
        description:
          'Projects a curved magnetic field barrier in front of Magneto that blocks incoming projectiles.'
      },
      {
        key: 'E',
        name: 'Metal Bulwark',
        type: 'Ability',
        cooldown: '15s',
        damage: null,
        healing: '200 HP Shield on ally (2.5s max)',
        description:
          'Conjures a protective metal shield around a target ally, converting every 100 damage absorbed into 1 Iron Ring.'
      },
      {
        key: 'F',
        name: 'Iron Bulwark',
        type: 'Ability',
        cooldown: '10s',
        damage: null,
        healing: '200 HP Self Shield (2.5s max)',
        description:
          'Conjures a protective iron shield around himself, converting absorbed damage into Iron Rings (1 per 100 damage).'
      },
      {
        key: 'Space',
        name: 'Magnetic Descent',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Hold Space while airborne to descend slowly via magnetic levitation.'
      },
      {
        key: 'Q',
        name: 'Meteor M',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: 'Up to 350 base at max passive charge',
        healing: null,
        description:
          'Draws in enemy projectiles for up to 5s to empower a crashing iron meteor; absorbing too much excess damage causes it to overload.'
      }
    ]
  },

  'peni-parker': {
    id: 'peni-parker',
    baseHp: 650,
    movementSpeed: '6 m/s (7.2 m/s wall crawl)',
    overview:
      'Trap-and-zone-control Vanguard (650 Base HP) piloting SP//dr with concealed Arachno-Mines, Spider-Drones, Cyber-Web self-sustain, and a 0.7s stun snare.',
    teamUps: [
      'Vibranium Mech (with Black Panther)',
      'Rocket Network (with Rocket Raccoon)',
      'SP//dr Sync (with Ultron)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Peni_Parker',
    abilities: [
      {
        key: 'LMB',
        name: 'Cyber-Web Cluster',
        type: 'Primary',
        cooldown: 'None (~0.25s interval, infinite ammo)',
        damage: '12–15 (1.2m–1.5m AoE)',
        healing: null,
        description:
          'Rapid-fire cyber-web clusters with full damage up to 15m, dropping to 50% at 30m.'
      },
      {
        key: 'RMB',
        name: 'Cyber-Web Snare',
        type: 'Secondary',
        cooldown: '3s per charge (2 charges)',
        damage: '5',
        healing: 'Cyber-Webs heal Peni 25/s (excess to Bonus HP up to 150)',
        description:
          'Fires webbing (60 m/s) applying 30% slow for 1s or a 0.7s immobilize/stun on marked targets or surfaces; spawns Cyber-Web pools.'
      },
      {
        key: 'Shift',
        name: 'Cyber-Bond',
        type: 'Ability',
        cooldown: '3s',
        damage: null,
        healing: null,
        description:
          'Fires a 100 m/s web strand latching onto surfaces or Cyber-Webs (10m–30m dash, 19m max link) to pull Peni rapidly.'
      },
      {
        key: 'E',
        name: 'Bionic Spider-Nest',
        type: 'Ability',
        cooldown: '15s (shorter if recalled early)',
        damage: '40 per Spider-Drone',
        healing: 'Cyber-Webs grant 25/s heal (excess to 150 Bonus HP)',
        description:
          'Deploys a 300–350 HP nest that generates Cyber-Web zones and periodically spawns exploding/slowing Spider-Drones.'
      },
      {
        key: 'F',
        name: 'Arachno-Mine',
        type: 'Ability',
        cooldown: '4s per charge (4 charges)',
        damage: '100',
        healing: null,
        description:
          'Places sticky mines (0.7s detonation delay) that become concealed inside Cyber-Webs.'
      },
      {
        key: 'Space',
        name: 'Wall Crawl',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Hold Space against vertical surfaces to crawl up walls and ceilings at 7.2 m/s.'
      },
      {
        key: 'Q',
        name: 'Spider-Sweeper',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '60 per sweep hit',
        healing: '+450 Bonus Health',
        description:
          'Overclocks SP//dr for 12s (+70% movement speed), knocking enemies airborne with sweeps while dropping Cyber-Webs and Arachno-Mines.'
      }
    ]
  },

  rogue: {
    id: 'rogue',
    baseHp: 625,
    movementSpeed: '6 m/s',
    overview:
      'Brawling Vanguard (350 Base Health + 275 Regenerative Shield) who absorbs frontal damage into Southern Brawl and steals enemy abilities and role-based buffs.',
    teamUps: [
      'Mr. & Mrs. X (with Gambit)',
      'Protective Siblings (with Nightcrawler)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Rogue',
    abilities: [
      {
        key: 'LMB',
        name: 'Power Surge Punch',
        type: 'Primary',
        cooldown: 'None',
        damage: '40 (hits 1–2) / 45 (hit 3)',
        healing: null,
        description: 'Three-hit close-range melee punch combo.'
      },
      {
        key: 'RMB',
        name: 'Defensive Stance',
        type: 'Secondary',
        cooldown: 'Resource-based (100 energy, 60/s drain, 25/s recovery)',
        damage: null,
        healing: null,
        description:
          'Blocks with 60% frontal damage reduction, converting absorbed damage into Backlash Energy for Southern Brawl.'
      },
      {
        key: 'E (Stance)',
        name: 'Southern Brawl',
        type: 'Ability',
        cooldown: '6s',
        damage: 'Scales with absorbed energy (up to ~100+ at full charge)',
        healing: null,
        description:
          'Dashes forward out of Defensive Stance to slam enemies with AoE damage empowered by absorbed energy.'
      },
      {
        key: 'E',
        name: 'Chrono Kick Combo',
        type: 'Ability',
        cooldown: '10s',
        damage: '30 (uppercut) + 60 x2 (empowered punches) + 30 (dive)',
        healing: 'Empowered ranged punches grant Bonus Health on hit',
        description:
          'Dashes and uppercuts into brief flight, empowering her next 2 primary attacks as piercing projectiles before an optional dive slam.'
      },
      {
        key: 'Shift',
        name: 'Fatal Attraction',
        type: 'Ability',
        cooldown: '12s–15s',
        damage: '30 (dash) + 40/s (field) + 30 (retraction)',
        healing: null,
        description:
          'Dashes forward to deploy a Chronovium zone that deals continuous damage before pulling enemies inward.'
      },
      {
        key: 'F',
        name: 'Ability Absorption',
        type: 'Ability',
        cooldown: '25s',
        damage: '30/s DoT during drain',
        healing: '20 HP/s vs Strategists / +150 Max HP vs Vanguards',
        description:
          'Dashes and pins an enemy to copy one of their abilities and steal role buffs (+150 Max HP vs Vanguard, +20% dmg vs Duelist, 20 HP/s vs Strategist).'
      },
      {
        key: 'Q',
        name: 'Heartbreaker',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '15/s (8m radius)',
        healing: 'Ramps role-based self-healing vs Strategists inside',
        description:
          'Creates an 8m spherical field for 8s that drains enemy Ultimate charge and ramps role-based stat buffs for Rogue.'
      }
    ]
  },

  'the-hood': {
    id: 'the-hood',
    baseHp: 550,
    movementSpeed: '6 m/s',
    overview:
      'Off-tank Vanguard (550 HP) who builds Demonic Energy via dual Accursed Pistols and damage-absorbing barriers to unleash his lifestealing Half-Demon state.',
    teamUps: [
      'Chaos Collision (with Scarlet Witch)',
      "New Moon's Shadow (with Moon Knight)",
      'Oblivion Shroud (with Cloak & Dagger)',
      'Hellfire Sparks (with Jubilee)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/The_Hood',
    abilities: [
      {
        key: 'LMB',
        name: 'Accursed Pistols',
        type: 'Primary',
        cooldown: 'None (0.2s / 0.15s interval, 40 ammo)',
        damage: '26 (21 above 50% Demonic Energy, faster fire rate)',
        healing: null,
        description:
          'Rapid-fire dual hitscan pistols (falloff 8m–20m to 55%) that build Demonic Energy.'
      },
      {
        key: 'LMB (Half-Demon)',
        name: 'Leaded Transformation',
        type: 'Primary',
        cooldown: 'None (0.05s interval, infinite ammo)',
        damage: '3.5 per round',
        healing: '10% Lifesteal + 40% damage converted to Bonus HP (max 100)',
        description:
          'At 100 Demonic Energy, transforms his arms into rapid-fire demonic rifles (falloff 8m–20m to 80%).'
      },
      {
        key: 'RMB',
        name: 'Mantle of Oblivion',
        type: 'Secondary',
        cooldown: '12s',
        damage: null,
        healing: null,
        description:
          'Expands his cloak into a 2m (3m above 50% energy) spherical barrier for 1s, converting blocked attacks into Demonic Energy.'
      },
      {
        key: 'E',
        name: 'Abyssal Veil',
        type: 'Ability',
        cooldown: '10s',
        damage: '60 on enemy walk-through (+1s Blind)',
        healing: null,
        description:
          'Deploys an 8m x 3.5m dark magic veil for 6s; buffs ally shots passing through and reduces enemy projectile damage/healing by 20%.'
      },
      {
        key: 'Shift',
        name: 'Void Walk',
        type: 'Ability',
        cooldown: '15s',
        damage: '40 on reappear (4.5m radius)',
        healing: null,
        description:
          'Phases into free-flight invisibility, damaging nearby enemies on reappearance and gaining +40% decaying speed for 2s.'
      },
      {
        key: 'Passive',
        name: 'Ruinous Pact',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Builds up to 100 Demonic Energy from pistol hits, Mantle of Oblivion, and Void Walk to trigger Half-Demon State.'
      },
      {
        key: 'Q',
        name: 'Demon of the End',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: 'See wiki / unverified',
        healing: 'Grants Bonus Health to self & nearby allies on hits (See wiki / unverified)',
        description:
          'Transforms into a Full Demon State firing barrier-piercing dark magic shots that grant Bonus Health on hit.'
      }
    ]
  },

  'the-thing': {
    id: 'the-thing',
    baseHp: 725,
    movementSpeed: '6 m/s',
    overview:
      'Unmovable brawler Vanguard (725 Base HP) immune to knockbacks and launch-ups, excelling at shield-piercing punches, max-HP haymakers, and seismic disruption.',
    teamUps: [
      'Two-In-One (with Human Torch)',
      'Unbreakable Forces (with Invisible Woman)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/The_Thing',
    abilities: [
      {
        key: 'LMB',
        name: 'Rocky Jab',
        type: 'Primary',
        cooldown: 'None (0.33s / 1s intervals)',
        damage: '40 x2 (double strike)',
        healing: null,
        description:
          '4m rapid double-strike punch combo that penetrates enemy shields.'
      },
      {
        key: 'RMB',
        name: 'Stone Haymaker',
        type: 'Secondary',
        cooldown: 'None',
        damage: '55 + 8% target max HP',
        healing: 'Bonus Health equal to damage dealt (cap 150)',
        description:
          'Charges forward 3m for an 8m piercing blow that knocks flying targets out of the air.'
      },
      {
        key: 'Shift',
        name: 'Yancy Street Charge',
        type: 'Ability',
        cooldown: '12s',
        damage: '30 (charge) + 20 (slam) + 15/s (zone)',
        healing: null,
        description:
          'Charges forward launching enemies, ending in a ground slam that creates a seismic zone blocking enemy mobility.'
      },
      {
        key: 'E',
        name: 'Embattled Leap',
        type: 'Ability',
        cooldown: '3s (2 shared charges with Battle Blitz)',
        damage: null,
        healing: null,
        description:
          'Leaps toward an ally, granting 20% damage reduction to himself and teammates within 5m for 3s.'
      },
      {
        key: 'F',
        name: 'Battle Blitz',
        type: 'Ability',
        cooldown: '3s (2 shared charges with Embattled Leap)',
        damage: null,
        healing: null,
        description:
          'Leaps toward an enemy location, applying a Vulnerability debuff on landing.'
      },
      {
        key: 'Passive',
        name: 'Unyielding Will',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Grants complete immunity to launch-ups, knockbacks, and displacement crowd control.'
      },
      {
        key: 'Q',
        name: "Clobberin' Time",
        type: 'Ultimate',
        cooldown: '2800–3100 Energy',
        damage: '100',
        healing: null,
        description:
          'Violently slams the ground to launch all enemies in front high into the air and stun them for 2.5s.'
      }
    ]
  },

  thor: {
    id: 'thor',
    baseHp: 525,
    movementSpeed: '6 m/s (6.0–6.5 m/s)',
    overview:
      'Aggressive Vanguard (525–600 HP across patches) powered by Thorforce charges that convert ability casts into Bonus Health and unlock ranged Awakening Rune lightning.',
    teamUps: [
      'Ragnarök Rebirth (with Hela)',
      'Voltaic Union / Charged Aegis (with Captain America & Storm)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Thor',
    abilities: [
      {
        key: 'LMB',
        name: 'Mjolnir Bash',
        type: 'Primary',
        cooldown: 'None (0.6s interval)',
        damage: '45 melee (70 + 15–30 AoE when Awakened)',
        healing: null,
        description:
          '4m melee strike that restores Thorforce on hit; fires ranged lightning projectiles while Awakened.'
      },
      {
        key: 'RMB',
        name: 'Hammer Throw',
        type: 'Secondary',
        cooldown: '1.5s shared Thorforce cooldown (1 Thorforce)',
        damage: '70 (outward) + 30 (return)',
        healing: '100 Bonus Health (Thorforce passive)',
        description:
          'Throws Mjolnir forward and recalls it, striking enemies on both paths.'
      },
      {
        key: 'Shift',
        name: 'Storm Surge',
        type: 'Ability',
        cooldown: '1.5s shared Thorforce cooldown (1 Thorforce)',
        damage: '40 (uncharged) to 60 (full charge)',
        healing: '100 Bonus Health (Thorforce passive)',
        description:
          'Charges up to 2s to dash 10m–20m forward with Mjolnir.'
      },
      {
        key: 'E',
        name: 'Lightning Realm',
        type: 'Ability',
        cooldown: '12s',
        damage: '40 on boundary cross',
        healing: null,
        description:
          'Creates a 5m spherical lightning field that applies a 30% slow on exit and restores Thorforce per enemy inside.'
      },
      {
        key: 'F',
        name: 'Awakening Rune',
        type: 'Ability',
        cooldown: 'Consumes 3 Thorforce',
        damage: '70 per lightning projectile + 15–30 AoE',
        healing: 'Grants Bonus Health on cast',
        description:
          'Enters an Awakened state for 5s, empowering Mjolnir Bash into ranged lightning arcs.'
      },
      {
        key: 'Passive',
        name: 'Thorforce',
        type: 'Passive',
        cooldown: '~1.5s shared consumption cooldown',
        damage: null,
        healing: '100 Bonus Health per charge consumed',
        description:
          'Holds up to 3 Thorforce charges restored via Mjolnir Bash and Lightning Realm.'
      },
      {
        key: 'Q',
        name: 'God of Thunder',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '40 (0.5s field) + 220 (slam)',
        healing: null,
        description:
          'Ascends and slams down within an 8m radius, dealing heavy AoE damage and stunning enemies for 1s.'
      }
    ]
  },

  venom: {
    id: 'venom',
    baseHp: 750,
    movementSpeed: '6 m/s',
    overview:
      'Hyper-mobile dive Vanguard (500 Base Health + 250 Regenerative Shield) who swings into backlines, tethers targets with Cellular Corrosion, and scales massive Bonus Health.',
    teamUps: [
      'Blood Leech (with Blade)',
      'Symbiote Shenanigans / Hive Mind (with Hela & Jeff the Land Shark)',
      'Guardian of the Deep (with Jeff the Land Shark)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Venom',
    abilities: [
      {
        key: 'LMB',
        name: 'Dark Predation',
        type: 'Primary',
        cooldown: 'None (0.9s cycle, 0.1s per tendril)',
        damage: '20 per tendril (4 tendrils, can crit)',
        healing: null,
        description:
          'Unleashes four symbiote tendrils forward up to 15m with critical hit capability.'
      },
      {
        key: 'RMB',
        name: 'Cellular Corrosion',
        type: 'Secondary',
        cooldown: '8s',
        damage: '5 initial scaling up to 80',
        healing: null,
        description:
          'Tethers nearby enemies in an 8m sphere, slowing them and dealing up to 80 damage if they stay in range.'
      },
      {
        key: 'Shift',
        name: 'Venom Swing',
        type: 'Ability',
        cooldown: '10s',
        damage: null,
        healing: null,
        description:
          'Fires a web-swing anchor forward for high-momentum aerial traversal and dives.'
      },
      {
        key: 'E',
        name: 'Symbiotic Resilience',
        type: 'Ability',
        cooldown: '15s',
        damage: null,
        healing: 'Dynamic Bonus Health scaling inversely with current HP (See wiki / unverified)',
        description:
          'Generates massive temporary Bonus Health that scales higher the lower Venom is on health.'
      },
      {
        key: 'F',
        name: 'Frenzied Arrival',
        type: 'Ability',
        cooldown: '8s',
        damage: '65 (falloff from 2m to 60% at 6m)',
        healing: null,
        description:
          'Dives from height onto a targeted spot (3m–40m range, 6m radius), knocking enemies inward and upward.'
      },
      {
        key: 'Space',
        name: 'Alien Biology',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Allows Venom to wall-crawl and sprint rapidly along vertical surfaces.'
      },
      {
        key: 'Q',
        name: 'Feast of the Abyss',
        type: 'Ultimate',
        cooldown: '2500 Energy',
        damage: '50% of target current HP + 50 flat',
        healing: '130% of damage dealt converted to Bonus Health',
        description:
          'Burrows underground (+80% speed, 4s max) and erupts in a 7m sphere, dealing %HP damage and inflicting Reduced Healing.'
      }
    ]
  },

  // ==========================================
  // STRATEGIST (13)
  // ==========================================

  'adam-warlock': {
    id: 'adam-warlock',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Precision burst-heal Strategist (275 HP) with hitscan poke, damage-sharing Soul Bond, self-revive cocoon, and team-wide resurrection.',
    teamUps: [
      'Cosmic Cyclone (with Storm)',
      'Flawless Design (with Ultron)',
      "Nature's Soul / Vitality Pact (with Mantis, Luna Snow & Star-Lord)"
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Adam_Warlock',
    abilities: [
      {
        key: 'LMB',
        name: 'Quantum Magic',
        type: 'Primary',
        cooldown: 'None (2 rounds/s, 15 ammo)',
        damage: '60 (120 headshot)',
        healing: null,
        description:
          'Hitscan energy bolt (falloff 20m–40m to 60%); landing critical hits reduces Avatar Life Stream cooldown by 1s.'
      },
      {
        key: 'RMB',
        name: 'Cosmic Cluster',
        type: 'Secondary',
        cooldown: 'None',
        damage: '38 per projectile (up to 5 projectiles)',
        healing: null,
        description:
          'Charged 100 m/s projectile burst; each hit against enemy heroes reduces Avatar Life Stream cooldown by 0.3s–0.4s.'
      },
      {
        key: 'E',
        name: 'Avatar Life Stream',
        type: 'Ability',
        cooldown: '6s per charge (2 charges, reduced by weapon hits)',
        damage: null,
        healing: '95 HP per ally bounce (up to 2 bounces) + 35 HP self-heal',
        description:
          'Casts a bouncing healing beam within 20m; heals Adam for 35 HP on ally cast or full healing if no ally is targeted.'
      },
      {
        key: 'Shift',
        name: 'Soul Bond',
        type: 'Ability',
        cooldown: '40s',
        damage: null,
        healing: '15 HP/s for 6s',
        description:
          'Links allies within 15m to share damage (250 cap per target), grant hover utility, and prevent one fatal KO by leaving the target at 1 HP.'
      },
      {
        key: 'Passive',
        name: 'Regenerative Cocoon',
        type: 'Passive',
        cooldown: '105s',
        damage: null,
        healing: 'Self-respawn in cocoon state',
        description:
          'Upon fatal damage, enters a slow free-flight soul cocoon to reposition and respawn himself.'
      },
      {
        key: 'Q',
        name: 'Karmic Revival',
        type: 'Ultimate',
        cooldown: '4500 Energy',
        damage: null,
        healing: 'Revives allies with 30% max HP + 70% decaying Bonus HP (5s)',
        description:
          'Creates a 35m spherical waypoint for 10s that revives defeated allies within range.'
      }
    ]
  },

  'cloak-and-dagger': {
    id: 'cloak-and-dagger',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Dual-form Strategist (275 HP) swapping seamlessly between Dagger (homing heals, Healing Boost, Dagger Storm) and Cloak (auto-aim beam, Blind/Vulnerability, team invincibility).',
    teamUps: [
      'Oblivion Shroud (with The Hood)',
      'Frozen Haven (with Luna Snow)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Cloak_%26_Dagger',
    abilities: [
      {
        key: 'LMB (Dagger)',
        name: 'Lightforce Dagger',
        type: 'Primary',
        cooldown: 'None (12 ammo)',
        damage: '20',
        healing: '10 single-target + 20 AoE (8m radius)',
        description:
          'Fires 80 m/s homing daggers that damage enemies or heal allies in an 8m AoE.'
      },
      {
        key: 'LMB (Cloak)',
        name: 'Darkforce Cloak',
        type: 'Primary',
        cooldown: 'None (infinite ammo)',
        damage: '85/s',
        healing: null,
        description:
          '20m continuous beam that auto-targets the nearest enemy to the crosshair.'
      },
      {
        key: 'RMB (Dagger)',
        name: 'Dagger Storm',
        type: 'Secondary',
        cooldown: '15s',
        damage: null,
        healing: '55 HP/s to allies (35 HP/s self) for 6s',
        description:
          'Deploys a 5m-radius healing dome that continuously heals allies inside.'
      },
      {
        key: 'RMB (Cloak)',
        name: 'Dark Teleportation',
        type: 'Secondary',
        cooldown: '12s',
        damage: null,
        healing: null,
        description:
          'Phases Cloak and allies within 10m into invisibility/invincibility with CC immunity and speed boost for 2s (broken by attacking).'
      },
      {
        key: 'E (Dagger)',
        name: 'Veil of Lightforce',
        type: 'Ability',
        cooldown: '10s per charge (2 shared charges with Terror Cape)',
        damage: null,
        healing: 'Heals on touch + 15% Healing Boost (exact heal: See wiki / unverified)',
        description:
          'Launches a 35 m/s light veil granting Healing Boost and reducing Dagger Storm cooldown by 0.6s per target hit.'
      },
      {
        key: 'E (Cloak)',
        name: 'Terror Cape',
        type: 'Ability',
        cooldown: '10s per charge (2 shared charges with Veil of Lightforce)',
        damage: '55 on touch',
        healing: null,
        description:
          'Sends a shadow wave forward that inflicts Blind and Vulnerability on enemies.'
      },
      {
        key: 'Shift',
        name: "Light's Embrace / Shadow's Embrace",
        type: 'Ability',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Instantly swaps active form between Cloak and Dagger.'
      },
      {
        key: 'Q',
        name: 'Eternal Bond',
        type: 'Ultimate',
        cooldown: '4500 Energy',
        damage: '45/s',
        healing: '250 HP/s',
        description:
          'Performs 4 dashes creating 4m x 15m paths lasting 11s that damage enemies and heavily heal allies.'
      }
    ]
  },

  gambit: {
    id: 'gambit',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'High-skill hybrid Strategist (250 HP) managing Sleight of Hand card stacks to swap between Healing Hearts (cleansing/healing) and Breaking Spades (damage/anti-heal) decks.',
    teamUps: [
      'Pair of Threes / Ace of Aces (with Wolverine & Rogue)',
      'Gumbo Chimichangas (with Deadpool)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Gambit',
    abilities: [
      {
        key: 'LMB',
        name: 'Kinetic Cards',
        type: 'Primary',
        cooldown: 'None (0.45s/round, 21 ammo)',
        damage: '20 per card (no crits)',
        healing: '28–30 per card',
        description:
          'Launches 3 kinetic cards (150 m/s, 60m max) in an arc that damage enemies or heal allies.'
      },
      {
        key: 'RMB',
        name: 'Bayou Bash',
        type: 'Secondary',
        cooldown: '8s per charge (2 charges)',
        damage: '25–60',
        healing: '15–60 (self/ally)',
        description:
          'Sweeps and slams his bo staff to create a 5m spherical shockwave damaging enemies and healing allies.'
      },
      {
        key: 'Shift',
        name: 'Cajun Charge',
        type: 'Ability',
        cooldown: '12.5s per charge (2 charges)',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Dashes 8m–12m forward and can chain into Big Easy Impact to sprint while spinning the staff and leaving kinetic explosions.'
      },
      {
        key: 'E',
        name: 'Healing Hearts',
        type: 'Ability',
        cooldown: '6s–7s per charge (4 Sleight of Hand charges)',
        damage: null,
        healing: '~20 HP/s passive self-heal; Bridge Boost (+15% healing, 6 bounces) / Purifying Pick-Up (heal + cleanse)',
        description:
          'Consumes a card stack to enter the Healing Hearts deck and empower Raise/Flush support abilities.'
      },
      {
        key: 'F',
        name: 'Breaking Spades',
        type: 'Ability',
        cooldown: '6s–7s per charge (4 Sleight of Hand charges)',
        damage: '+15%–25% dmg buff; Bidding Barrage (~70 dmg + knockback) / Explosive Trick (25% anti-heal)',
        healing: null,
        description:
          'Consumes a card stack to enter the Breaking Spades deck, boosting damage and unlocking anti-heal/peel cards.'
      },
      {
        key: 'Q',
        name: "Ragin' Royal Flush",
        type: 'Ultimate',
        cooldown: '4500 Energy',
        damage: '20%–25% bonus explosive attack damage (0.5s interval)',
        healing: '100 burst + 60–75 HP/s HoT',
        description:
          'Locks onto an ally in a 30m–40m 110° cone to purify, heal, and grant +30%–50% speed, ultimate charge acceleration, and explosive damage.'
      }
    ]
  },

  'invisible-woman': {
    id: 'invisible-woman',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Stealth-and-barrier Strategist (275 HP) firing piercing boomerang orbs, shielding allies with Guardian Shield, displacing foes with Force Physics, and concealing her team.',
    teamUps: [
      'United Siblings (with Human Torch)',
      'First Family (with Mister Fantastic)',
      'Unbreakable Forces (with The Thing)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Invisible_Woman',
    abilities: [
      {
        key: 'LMB',
        name: 'Orb Projection',
        type: 'Primary',
        cooldown: 'None (10 ammo)',
        damage: '30 per passthrough (no falloff)',
        healing: '46 per passthrough',
        description:
          'Shoots piercing energy spheres that travel out and return, hitting enemies and healing allies on both trips.'
      },
      {
        key: 'RMB',
        name: 'Guardian Shield',
        type: 'Secondary',
        cooldown: 'See wiki / unverified',
        damage: null,
        healing: '250 HP Shield + 60 HP/s HoT to nearby allies',
        description:
          'Generates a moveable force field in front of an ally or self that blocks fire, slows enemies passing through, and pulses healing.'
      },
      {
        key: 'Shift',
        name: 'Psionic Vortex',
        type: 'Ability',
        cooldown: '12s',
        damage: '35/s for 4s',
        healing: null,
        description:
          'Casts a projectile that erupts into a vortex pulling enemies inward and applying a scaling slow.'
      },
      {
        key: 'E',
        name: 'Force Physics',
        type: 'Ability',
        cooldown: '8s',
        damage: '55',
        healing: null,
        description:
          'Violently pushes enemies up to 12m or pulls them up to 7m in front of her.'
      },
      {
        key: 'Space',
        name: 'Veiled Step',
        type: 'Movement',
        cooldown: '8s',
        damage: null,
        healing: null,
        description:
          'Double-jumps off a small force field and immediately enters invisibility.'
      },
      {
        key: 'Passive',
        name: 'Covert Advance',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: '25 HP/s while invisible',
        description:
          'Turns invisible after ~5–5.5s out of combat, gaining auto-target immunity and passive self-healing.'
      },
      {
        key: 'Q',
        name: 'Invisible Boundary',
        type: 'Ultimate',
        cooldown: '4300 Energy',
        damage: null,
        healing: '180 HP/s',
        description:
          'Creates a large stealth field that conceals allies inside, heals them continuously, and slows enemies crossing by ~55%.'
      }
    ]
  },

  'jeff-the-land-shark': {
    id: 'jeff-the-land-shark',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Slippery sustain Strategist (250 HP) with a piercing water beam, speed-boosting Healing Bubbles, underground Hide and Seek evasion, and team/enemy-swallowing Ultimate.',
    teamUps: [
      'Guardian of the Deep (with Venom)',
      "Mr. Pool's Interdimensional Toy Box (with Deadpool)",
      'Surf & Turf (with Devil Dinosaur)',
      'Bubble Buddies (with Groot)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Jeff_the_Land_Shark',
    abilities: [
      {
        key: 'LMB',
        name: 'Joyful Splash',
        type: 'Primary',
        cooldown: 'None (20 rounds/s, 100 ammo)',
        damage: '70/s (falloff 15m–30m to 60%)',
        healing: '130–140 HP/s',
        description:
          'Continuous long-range water stream that passes through and heals allies while damaging enemies.'
      },
      {
        key: 'RMB',
        name: 'Aqua Burst',
        type: 'Secondary',
        cooldown: '3s per charge (3 charges)',
        damage: '30 projectile + 45 splash',
        healing: null,
        description:
          'Launches a water sphere that explodes in a splash radius and launches enemies upward on direct hits.'
      },
      {
        key: 'Shift',
        name: 'Hide and Seek',
        type: 'Ability',
        cooldown: 'Resource meter (120 max, 20/s drain, 15/s regen)',
        damage: null,
        healing: '35 HP/s self-heal while submerged',
        description:
          'Burrows underground leaving only his fin exposed, gaining +60% movement speed, Unstoppable, and wall-climbing.'
      },
      {
        key: 'E',
        name: 'Healing Bubble',
        type: 'Ability',
        cooldown: '6s per charge (3 charges)',
        damage: 'Knocks back/launches up nearby enemies on pop',
        healing: '30 HP/s for 4s + 15% Healing Boost',
        description:
          'Spits up to 3 persistent bubbles (180s max) granting allies healing over time, +15% Healing Boost, and +60% movement speed for 4s.'
      },
      {
        key: 'Passive',
        name: 'Oblivious Cuteness',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Reduces damage taken from critical hits (headshots) by 50%.'
      },
      {
        key: 'Q',
        name: "It's Jeff!",
        type: 'Ultimate',
        cooldown: '4500 Energy',
        damage: 'Continuous DoT to swallowed enemies (See wiki / unverified)',
        healing: 'Continuous HoT (whirlpool zone up to 130 HP/s)',
        description:
          'Dives and resurfaces in a 10m sphere to swallow allies and enemies for up to 6s before spitting them out.'
      }
    ]
  },

  jubilee: {
    id: 'jubilee',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'High-tempo pyrotechnic Strategist (275 HP) who fires rapid lumikinetic plasmoids, detonates Sparkle Marks, and orbits teams with Firework Finale.',
    teamUps: [
      'Hellfire Sparks (with The Hood)',
      'Vampiric Kin (with Blade)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Jubilee',
    abilities: [
      {
        key: 'LMB',
        name: 'Energy Plasmoids',
        type: 'Primary',
        cooldown: 'None (8/s normal; 32/s enhanced)',
        damage: '11/hit normal (5/hit enhanced)',
        healing: '15/hit normal (6.5/hit enhanced)',
        description:
          '200 m/s light blasts (falloff 10m–30m to 70%) that heal allies and damage foes; Sparking Sprint boosts fire rate to 32/s.'
      },
      {
        key: 'RMB',
        name: 'Blooming Ball',
        type: 'Secondary',
        cooldown: '12s per charge (2 charges, up to 2 active)',
        damage: 'Continuous zone damage (See wiki / unverified)',
        healing: 'Continuous zone healing (See wiki / unverified)',
        description:
          'Launches a tracking energy orb (up to 6s) creating a lingering damage/heal zone that charges up when fighting near it.'
      },
      {
        key: 'E',
        name: 'Dazzling Detonation',
        type: 'Ability',
        cooldown: '12s',
        damage: '50 (+0.8s Blind, +10% Vulnerability for 3s)',
        healing: 'Ally heal + speed boost (See wiki / unverified)',
        description:
          'Detonates a firework orb to blind and weaken enemies or heal and speed up an ally; applies Sparkle Mark.'
      },
      {
        key: 'Shift',
        name: 'Sparking Sprint',
        type: 'Ability',
        cooldown: '4s',
        damage: null,
        healing: 'End pulse heals nearby allies (See wiki / unverified)',
        description:
          'Grants speed, jump boost, and free rapid-fire Energy Plasmoids, ending in a pulse that knocks enemies back and heals allies.'
      },
      {
        key: 'Passive',
        name: 'Sparkle Mark',
        type: 'Passive',
        cooldown: 'None',
        damage: '25 detonation damage on marked enemy',
        healing: '50 Bonus Health on marked ally',
        description:
          'Targets branded by Dazzling Detonation or Firework Finale trigger bonus damage or Bonus Health when hit by Energy Plasmoids.'
      },
      {
        key: 'Q',
        name: 'Firework Finale',
        type: 'Ultimate',
        cooldown: '4300 Energy',
        damage: 'Continuous orbiting field damage (See wiki / unverified)',
        healing: 'Continuous orbiting field healing (See wiki / unverified)',
        description:
          'Unleashes outward firework clusters that launch and knock back enemies before orbiting Jubilee for 10s to damage foes and heal allies.'
      }
    ]
  },

  loki: {
    id: 'loki',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Trickster Strategist (275 HP) who multiplies his healing and damage through Doppelganger clones, turns incoming damage into healing inside Regeneration Domain, and shapeshifts into any hero.',
    teamUps: [
      "Villain's Illusion (with Hela)",
      'Vibrant Vitality / Deific Blessing (with Mantis)',
      "Odin's Unacknowledged (with Angela)"
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Loki',
    abilities: [
      {
        key: 'LMB',
        name: 'Mystical Missile',
        type: 'Primary',
        cooldown: 'None (1.75 rounds/s, 10 ammo)',
        damage: '25 spell field (falloff 0.5m–2.5m to 80%)',
        healing: '15 direct + 40 spell field',
        description:
          'Fires delayed-impact projectiles that damage enemies and heal allies in an area, echoed by active Illusions.'
      },
      {
        key: 'RMB',
        name: 'Deception',
        type: 'Secondary',
        cooldown: '15s–18s',
        damage: null,
        healing: '20–30 HP/s while invisible',
        description:
          'Leaves an Illusion behind and enters indefinite stealth with passive health regeneration.'
      },
      {
        key: 'Shift',
        name: 'Regeneration Domain',
        type: 'Ability',
        cooldown: '25s–30s',
        damage: null,
        healing: '100 HP/s + 30% of incoming damage converted to healing (5s)',
        description:
          'Deploys 100 HP Rune Stones creating 5m x 2m healing fields that convert damage taken inside into healing.'
      },
      {
        key: 'E',
        name: 'Doppelganger',
        type: 'Ability',
        cooldown: '12s per charge (2 charges)',
        damage: null,
        healing: null,
        description:
          'Projects a 250 HP Illusion up to 30m away that mimics Loki’s attacks and Regeneration Domain.'
      },
      {
        key: 'F',
        name: 'Devious Exchange',
        type: 'Ability',
        cooldown: '15s',
        damage: null,
        healing: null,
        description:
          'Instantly swaps positions with a targeted active Illusion up to 30m away.'
      },
      {
        key: 'V',
        name: 'Backstab',
        type: 'Melee',
        cooldown: 'None',
        damage: '30 (45 from behind)',
        healing: null,
        description:
          '3m dagger stab dealing +15 bonus damage when striking enemies from behind.'
      },
      {
        key: 'Q',
        name: 'God of Mischief',
        type: 'Ultimate',
        cooldown: '4500 Energy',
        damage: null,
        healing: null,
        description:
          'Shapeshifts into a targeted enemy or ally hero for 15s, gaining their standard abilities and a fully charged Ultimate.'
      }
    ]
  },

  'luna-snow': {
    id: 'luna-snow',
    baseHp: 275,
    movementSpeed: '6 m/s (9.6 m/s ice skating)',
    overview:
      'High-output hitscan Strategist (275 HP) who heals allies across the map via Share the Stage, freezes divers with Absolute Zero, and anchors teamfights with Fate of Both Worlds.',
    teamUps: [
      'Atlas Bond (with White Fox)',
      'Duality Dance (with Adam Warlock)',
      'Iced Out Diamond (with Emma Frost)',
      'Frozen Haven (with Cloak & Dagger)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Luna_Snow',
    abilities: [
      {
        key: 'LMB',
        name: 'Light & Dark Ice',
        type: 'Primary',
        cooldown: 'None (0.5s per 3-shot burst, 30 ammo)',
        damage: '20–24 per shard (60–72 burst, can crit)',
        healing: '20–24 per shard (60–72 burst)',
        description:
          'Fires triple-shot ice bursts (falloff 20m–40m to 60%–70%) that heal allies or damage enemies.'
      },
      {
        key: 'RMB',
        name: 'Absolute Zero',
        type: 'Secondary',
        cooldown: '12s',
        damage: '50–75',
        healing: 'Triggers Cryo Heart (30 HP/s for 3s)',
        description:
          'Fires an ice clump that freezes an enemy for 2.7s and triggers self-healing.'
      },
      {
        key: 'Shift',
        name: 'Ice Arts',
        type: 'Ability',
        cooldown: '15s (reduced on KO participation)',
        damage: '50 per round',
        healing: '75 per round + Cryo Heart (30 HP/s for 3s)',
        description:
          'Fires a piercing cylindrical field of ice shards for 6s, damaging enemies and healing allies simultaneously.'
      },
      {
        key: 'E',
        name: 'Share the Stage',
        type: 'Ability',
        cooldown: 'None (active until retargeted or death)',
        damage: null,
        healing: '+35% healing boost on marked ally + trickle healing when healing others',
        description:
          'Attaches an Idol Aura to an ally so they receive bonus healing and trickle healing whenever Luna heals teammates.'
      },
      {
        key: 'Passive',
        name: 'Smooth Skate / Cryo Heart / Number One Idol',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: 'Cryo Heart: 30 HP/s for 3s on Ice Arts / Absolute Zero',
        description:
          'Moving forward 0.5s activates 9.6 m/s ice skating and higher jumps; casting abilities triggers Cryo Heart.'
      },
      {
        key: 'Q',
        name: 'Fate of Both Worlds',
        type: 'Ultimate',
        cooldown: '4000–4800 Energy',
        damage: '+40% team damage boost mode',
        healing: '250 HP/s team heal mode + 250 Shield',
        description:
          'Dances for 12s creating a toggleable performance aura providing massive team healing or a 40% damage boost.'
      }
    ]
  },

  mantis: {
    id: 'mantis',
    baseHp: 250,
    movementSpeed: '6 m/s (up to 7.5 m/s passive)',
    overview:
      'Orb-management Strategist (250 HP) who converts headshots into Life Orbs for simultaneous Healing Flowers, team damage buffs, sleep CC, and Bonus-Health overhealing.',
    teamUps: [
      "Nature's Soul (with Adam Warlock & Star-Lord)",
      'Vibrant Vitality (with Loki)',
      'Wild Wall (with Groot)',
      'Spirit Breaker (with Emma Frost)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Mantis',
    abilities: [
      {
        key: 'LMB',
        name: 'Life Energy Blast',
        type: 'Primary',
        cooldown: 'None (2.5 rounds/s, 15 ammo)',
        damage: '55 (double on headshot)',
        healing: null,
        description:
          '150 m/s energy thorns (falloff 20m–40m to 85%) restoring 1 Life Orb on crit or 0.3 on non-crit hit.'
      },
      {
        key: 'RMB',
        name: 'Healing Flower',
        type: 'Secondary',
        cooldown: '1 Life Orb (3s passive orb regen)',
        damage: null,
        healing: '~60 burst + ~12.5 + 2.5% max HP/s for 8s (stacks to 16s)',
        description:
          'Places a targeted heal-over-time on an ally and triggers an 8s self-heal via Nature’s Favor.'
      },
      {
        key: 'E',
        name: 'Allied Inspiration',
        type: 'Ability',
        cooldown: '1 Life Orb',
        damage: '+8% ally damage boost for 8s',
        healing: 'Triggers 8s self-HoT',
        description:
          'Consumes 1 Life Orb to grant a targeted ally an 8% damage boost for 8s.'
      },
      {
        key: 'F',
        name: 'Natural Anger',
        type: 'Ability',
        cooldown: '1 Life Orb',
        damage: '+12% self damage boost for 8s',
        healing: 'Triggers 8s self-HoT',
        description:
          'Consumes 1 Life Orb to grant Mantis herself a 12% damage boost for 8s.'
      },
      {
        key: 'Shift',
        name: 'Spore Slumber',
        type: 'Ability',
        cooldown: '15s',
        damage: '10',
        healing: null,
        description:
          'Lobs a spore that puts the closest enemy to sleep for up to 3.5s (immune to waking during first 0.5s) and spawns an attackable illusion.'
      },
      {
        key: 'Passive',
        name: "Nature's Favor",
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: 'Self-HoT for 8s on Life Orb use',
        description:
          'Grants +40% movement speed (up to 7.5 m/s) after 3s undamaged and heals Mantis whenever she spends Life Orbs.'
      },
      {
        key: 'Q',
        name: 'Soul Resurgence',
        type: 'Ultimate',
        cooldown: '4300 Energy',
        damage: null,
        healing: '200 burst + 150/s HoT (100% excess converted to Bonus HP)',
        description:
          '15m aura for 8s granting +3 m/s speed, burst healing, continuous HoT, and Bonus Health conversion.'
      }
    ]
  },

  nightcrawler: {
    id: 'nightcrawler',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'High-mobility teleporting Strategist (275 HP) who rescues teammates with Swift Intervention and Tandem Teleport, weaves sword thrusts with grenades, and repositions allies via Phasing Finale.',
    teamUps: [
      'Protective Siblings (with Rogue)',
      'Demon Disciple (with Magik)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Nightcrawler',
    abilities: [
      {
        key: 'LMB',
        name: 'Forged Brimstone',
        type: 'Primary',
        cooldown: 'None (0.9s per 3 shots, 21 ammo)',
        damage: '10 direct + 15 explosion field (60% at range)',
        healing: '10 direct + 30 explosion field',
        description:
          'Tosses 3 consecutive grenades that explode on impact, damaging enemies and healing allies.'
      },
      {
        key: 'RMB',
        name: 'Three-Sword Style',
        type: 'Secondary',
        cooldown: 'Resource meter (60 energy, 20/s drain)',
        damage: '11 per thrust (1.5x crit multiplier)',
        healing: null,
        description:
          'Continuous forward thrusts using two cutlasses and the Hopesword.'
      },
      {
        key: 'Shift',
        name: 'Swift Intervention',
        type: 'Ability',
        cooldown: '12s per charge (2 charges)',
        damage: null,
        healing: 'One-time heal + Healing Boost + HoT (See wiki / unverified)',
        description:
          'Targets an ally and instantly teleports to their side, healing and buffing them.'
      },
      {
        key: 'E',
        name: 'Smoke Shift',
        type: 'Ability',
        cooldown: '15s',
        damage: 'Smoke blast damage + launch (See wiki / unverified)',
        healing: 'Heals allies in smoke blast (See wiki / unverified)',
        description:
          'Multi-stage dash slash marking a smoke origin point and teleporting safely back on final recast.'
      },
      {
        key: 'F',
        name: 'Tandem Teleport',
        type: 'Ability',
        cooldown: '15s',
        damage: null,
        healing: 'Instant heal + HoT + Speed Boost (See wiki / unverified)',
        description:
          'Teleports to a consenting ally and pulls them back to Nightcrawler’s original location.'
      },
      {
        key: 'Space',
        name: 'Crawler Cling',
        type: 'Passive',
        cooldown: 'None',
        damage: null,
        healing: null,
        description:
          'Hold Jump to crawl up vertical surfaces.'
      },
      {
        key: 'Q',
        name: 'Phasing Finale',
        type: 'Ultimate',
        cooldown: '4500 Energy',
        damage: '60 (2nd-stage slash)',
        healing: '50/s HoT (10s) + +200 Bonus HP (+200 on landing)',
        description:
          'Teleports nearby allies up to 30m into a Smoke Domain granting +20% damage for 10s, HoT, and Bonus HP; recast teleports and pulls enemies.'
      }
    ]
  },

  'rocket-raccoon': {
    id: 'rocket-raccoon',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Elusive utility Strategist (250 HP) providing bouncing Repair spheres, Jetpack mobility, automatic teammate revival via B.R.B., and a 40% team damage boost.',
    teamUps: [
      'Mammalian Bond (with Squirrel Girl)',
      'Planet X Pals (with Groot)',
      'Rocket Network (with Peni Parker)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Rocket_Raccoon',
    abilities: [
      {
        key: 'LMB',
        name: 'Bombard Mode',
        type: 'Primary',
        cooldown: 'None (~12–12.33 rounds/s, 45 ammo)',
        damage: '16–17 per round (double on crit)',
        healing: null,
        description:
          'Rapid energy minigun (150–180 m/s, falloff 10m–15m to 40%–55%, 1.1s reload).'
      },
      {
        key: 'RMB',
        name: 'Repair Mode',
        type: 'Secondary',
        cooldown: 'None (1.8–2 rounds/s, 8–10 ammo)',
        damage: null,
        healing: '50–55 burst + 50–70/s (allies) / 20–30/s (self)',
        description:
          'Shoots 5m spheres that bounce up to 10 times (5s duration) and slow down near injured allies.'
      },
      {
        key: 'Shift',
        name: 'Jetpack Dash',
        type: 'Ability',
        cooldown: '6s–10s per charge (2 charges)',
        damage: null,
        healing: null,
        description:
          'Omnidirectional dash in the direction of his crosshair.'
      },
      {
        key: 'E',
        name: 'B.R.B. (Battle Rebirth Beacon)',
        type: 'Ability',
        cooldown: '40s–45s (5s minimum if reclaimed at full HP)',
        damage: null,
        healing: 'Auto-revives 1 ally within 50m; drops 25 Bonus HP Armor Packs every 3s',
        description:
          'Deploys a 150 HP beacon (300s duration) that resurrects the first fallen ally in range and spawns Armor Packs and Rocket Boots.'
      },
      {
        key: 'Q',
        name: 'C.Y.A. (Cosmic Yarn Amplifier)',
        type: 'Ultimate',
        cooldown: '4300 Energy',
        damage: '+40% damage boost to linked allies',
        healing: '100 Bonus HP/s (150 max cap)',
        description:
          'Deploys an 800 HP amplifier for 12s buffering allies within a 20m sphere.'
      }
    ]
  },

  ultron: {
    id: 'ultron',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Aerial drone-commanding Strategist (250 HP) providing zero-cooldown area healing via Imperative: Patch, team Bonus Health, and multi-ray Ultimate barrages.',
    teamUps: [
      'Stark Protocol (with Iron Man)',
      'SP//dr Sync (with Peni Parker)',
      'Flawless Design (with Adam Warlock)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Ultron',
    abilities: [
      {
        key: 'LMB',
        name: 'Encephalo-Ray',
        type: 'Primary',
        cooldown: 'None (~1.58s cycle, 6 ammo)',
        damage: '12 x6 rounds (0.5s) + 75 final burst field',
        healing: null,
        description:
          'Hitscan beam ending in a burst spell field (falloff 20m–30m to 75%).'
      },
      {
        key: 'RMB',
        name: 'Imperative: Firewall',
        type: 'Secondary',
        cooldown: '12s',
        damage: '+10% damage boost to primary target',
        healing: '25–40 Bonus HP (allies) / 40–75 Bonus HP (self) + 20 HP/s self-heal (3s)',
        description:
          'Grants Bonus Health, +10% movement speed, +10% damage to the Patch target, and self-healing.'
      },
      {
        key: 'E',
        name: 'Imperative: Patch',
        type: 'Ability',
        cooldown: 'None',
        damage: null,
        healing: '45 HP/s (primary target) / 30–35 HP/s (other allies in 8m sphere)',
        description:
          'Assigns an indestructible healing drone to an ally up to 25m away with no cooldown to swap targets.'
      },
      {
        key: 'Shift',
        name: 'Dynamic Flight',
        type: 'Ability',
        cooldown: '8s (starts after buff ends)',
        damage: null,
        healing: '50 Bonus Health',
        description:
          'Dashes 12m (up to 25 m/s), gaining 50 Bonus Health and free-flight with +40% speed for 6s.'
      },
      {
        key: 'Q',
        name: 'Rage of Ultron',
        type: 'Ultimate',
        cooldown: '4300 Energy',
        damage: '18/ray (Ultron) + 12/ray (Drones); +125% vs Bonus Health',
        healing: '25–40/ray (~625/wave) + 50 HP/s self-heal',
        description:
          'Summons drones for ~9s while gaining Unstoppable and Dynamic Flight, raining rays that damage enemies and heal allies.'
      }
    ]
  },

  'white-fox': {
    id: 'white-fox',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Dual-form Kumiho Strategist (275 HP) who bounces Spirit Marbles to charge Spirit Tails, charms foes, warps to allies behind barriers, and transforms into a Nine-Tailed Fox.',
    teamUps: [
      'Kumiho Palm (with Iron Fist)',
      'Lucky Loan (with Black Cat)',
      'Atlas Bond (with Luna Snow)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/White_Fox',
    abilities: [
      {
        key: 'LMB',
        name: 'Yeowoo Guseul',
        type: 'Primary',
        cooldown: 'None (0.45s/round, 15 ammo)',
        damage: '40 direct / 25 bounce',
        healing: '55 direct / 40 bounce',
        description:
          'Fires a homing Fox Marble (120 m/s, 35m range, 6m bounce) that heals allies, damages enemies, and charges Spirit Tails.'
      },
      {
        key: 'RMB',
        name: 'Spectral Surge',
        type: 'Secondary',
        cooldown: '6s (1 Spirit Tail)',
        damage: '65 (+0.4s Charm)',
        healing: '65 ally heal + 50 self-heal',
        description:
          'Sends a spectral fox up to 35m, healing allies and charming enemies to walk toward her.'
      },
      {
        key: 'Shift',
        name: 'Spirit Sanctuary / Guard',
        type: 'Ability',
        cooldown: '12s–15s',
        damage: null,
        healing: '100–200 HP Barrier + targeted healing (See wiki / unverified)',
        description:
          'Teleports to a targeted ally (even through walls) and spawns a cylindrical protective barrier.'
      },
      {
        key: 'E',
        name: 'Fox Form Awakening',
        type: 'Ability',
        cooldown: '15s',
        damage: 'Claw Strike 40/hit; Tail Swipe (3s CD, heavy dmg + launch)',
        healing: '~25–40/s passive field/hit healing',
        description:
          'Consumes Spirit Tails (7s–12s duration) to enter melee brawler stance with Claw Strike, Predatory Pounce (4s CD), and Tail Swipe (3s CD).'
      },
      {
        key: 'Q',
        name: 'Kumiho Unleashed',
        type: 'Ultimate',
        cooldown: '4300 Energy',
        damage: 'Claw Slam AoE damage (See wiki / unverified)',
        healing: '1000 HP form + Claw Slam AoE heal + Energy Infusion HoT/Lifesteal',
        description:
          'Transforms into a 1,000 HP Nine-Tailed Fox for 10s (cannot be healed by others) with AoE Claw Slams and ally Energy Infusion.'
      }
    ]
  },

  // ==========================================
  // MULTI-ROLE (1)
  // ==========================================

  deadpool: {
    id: 'deadpool',
    baseHp: 500,
    movementSpeed: '6 m/s',
    overview:
      'First Multi-Role hero (500 HP in Vanguard/base configuration; scales down to 275 HP in lighter role builds) who adapts mid-match via the Scrapbook Upgrade system into Tankpool (Vanguard), Damagepool (Duelist), or Healpool (Strategist).',
    teamUps: [
      'Gumbo Chimichangas (with Gambit)',
      '"Hel-Yeah, Honey" (with Hela)',
      "Mr. Pool's Interdimensional Toy Box (with Jeff the Land Shark)"
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Deadpool',
    abilities: [
      {
        key: 'LMB',
        name: 'Dual Desert Eagles / Kick@$$ Katanas',
        type: 'Primary',
        cooldown: 'None (2.5 rounds/s pistols, 30 ammo)',
        damage: '36 per Eagle round (Katanas slash: See wiki / unverified)',
        healing: 'Heals allies in Healpool/Strategist mode (See wiki / unverified)',
        description:
          'Swaps between rapid Dual Desert Eagles (falloff 15m–30m to 75%) and close-quarters Katanas; bullets/slashes heal allies in Strategist mode.'
      },
      {
        key: 'RMB',
        name: 'Magical Unicorn Shield! / Hazardous Hijinks',
        type: 'Secondary',
        cooldown: '12s (Shield) / 10s per charge x2 (Hijinks)',
        damage: '~30 per Hijinks dash hit (chains up to 3)',
        healing: '45 HP heal in Strategist mode (Hijinks); Spherical Plushie Barrier (Shield)',
        description:
          'Throws a spherical plushie shield blocking enemy fire/ultimates (Eagles) or dashes/knocks down enemies up to 3 chains (Katanas).'
      },
      {
        key: 'E / Shift',
        name: 'Deadpool in Your Area',
        type: 'Ability',
        cooldown: '12s',
        damage: '10/s',
        healing: null,
        description:
          'Taunts nearby enemies, disrupts their vision, and grants +40% Eagle / +60% Katana attack speed.'
      },
      {
        key: 'Space',
        name: 'Bunny Hop / Healing Hop',
        type: 'Movement',
        cooldown: '6s (resets on enemy/wall bounce)',
        damage: '25 stomp',
        healing: '25 Bonus HP (cap 50) / 35 heal in Strategist mode',
        description:
          'Double-jump stomp that refreshes instantly when bouncing off enemy heads or vertical walls.'
      },
      {
        key: 'F',
        name: 'Upgrade! (Scrapbook & Close-up Pic)',
        type: 'Ability',
        cooldown: 'XP meter-based',
        damage: null,
        healing: null,
        description:
          'Builds XP from combat and invincible Close-up Pic selfies to permanently unlock Tankpool, Damagepool, or Healpool upgrades.'
      },
      {
        key: 'Passive',
        name: 'Healing Factor',
        type: 'Passive',
        cooldown: '45s (heavy damage invulnerability)',
        damage: null,
        healing: '25 HP/s after 5s out of combat; 50 HP/s on 200+ dmg in 2s',
        description:
          'Regenerates out of combat and triggers brief invulnerability plus accelerated 50 HP/s healing upon taking 200+ burst damage in 2s.'
      },
      {
        key: 'Q',
        name: 'The Ban Hammer / Skill Issue / Pop Quiz!',
        type: 'Ultimate',
        cooldown: '60s / S-Style Rating (Maximum Flair)',
        damage: '35–80 per missed enemy ability (Skill Issue)',
        healing: '300 Bonus HP (+60 on miss) + 35–120 HP/s HoT',
        description:
          'Charged by building an S-Style Rating; taunts and punishes missed abilities (Pistols/Tank) or triggers timed combat challenges (Katanas).'
      }
    ]
  }
};
