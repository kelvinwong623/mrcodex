export const HERO_DETAILS_DUELIST = {
  'black-cat': {
    id: 'black-cat',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'High-mobility melee Duelist (150 Base Health + 125 Regenerative Shield) who builds and spends Fortune to execute empowered claw strikes, grapples, and rapid dashes.',
    teamUps: [
      'Feline Alliance (with Black Panther)',
      'Binding Ties (with Spider-Man)',
      'Lucky Loan (with White Fox & Captain America)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Black_Cat',
    abilities: [
      {
        key: 'LMB',
        name: 'Feline Fury',
        type: 'Primary',
        cooldown: 'None',
        damage: '35 per hit',
        healing: null,
        description:
          'Swipes forward with razor-sharp claws in melee range (3.5m max distance), building Fortune on hits.'
      },
      {
        key: 'RMB',
        name: "Fortune's Favor (Claw Whip / Phantom Pursuit)",
        type: 'Secondary',
        cooldown: 'Fortune resource-based',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Spends accumulated Fortune to unleash either Claw Whip (devastating tethered claw arc) or Phantom Pursuit (dash flurry that flashes back to starting position).'
      },
      {
        key: 'Shift',
        name: "Cat's Cradle",
        type: 'Ability',
        cooldown: '8s',
        damage: '40',
        healing: null,
        description:
          'Lunges forward up to 15m with claws bared, slicing through enemies caught in her path.'
      },
      {
        key: 'E',
        name: 'Turn of Fortune',
        type: 'Ability',
        cooldown: '5s',
        damage: '30 base',
        healing: 'Slight self-heal on impact',
        description:
          'Launches a grappling hook up to 30m that damages an enemy on impact and steals 300 Fortune.'
      },
      {
        key: 'F',
        name: 'Gilded Deal / Shop Utility',
        type: 'Ability',
        cooldown: 'See wiki / unverified',
        damage: 'None',
        healing: null,
        description:
          'Resource interaction ability used to spend Fortune points on relics or special tactical mechanics.'
      },
      {
        key: 'Passive',
        name: 'Malkin Misfortune / Sticky Claws',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Damaging enemies applies Jinx (giving a chance to negate bonus Critical Hit damage against her); Sticky Claws governs Fortune gain per hit.'
      },
      {
        key: 'Q',
        name: 'Calling Card',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '30 (1st strike) + 70 (2nd strike)',
        healing: null,
        description:
          'Issues a calling card to enemies, allowing Black Cat to instantly dash up to 40m to targets in sight and tear into them.'
      }
    ]
  },

  'black-panther': {
    id: 'black-panther',
    baseHp: 275,
    movementSpeed: '7 m/s (10 m/s wall-crawling)',
    overview:
      'Agile dive Duelist (150 Base Health + 125 Regenerative Shield) who applies Vibranium Marks and chains Spirit Rend dashes for burst eliminations and bonus health.',
    teamUps: [
      'Damisa-Yao (with Storm)',
      'Dimensional Shortcut (with Magik)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Black_Panther',
    abilities: [
      {
        key: 'LMB',
        name: 'Vibranium Claws',
        type: 'Primary',
        cooldown: 'None',
        damage: '35 per hit',
        healing: null,
        description:
          'Slices forward with Vibranium claws in melee range (3m max distance, 0.44s attack interval).'
      },
      {
        key: 'RMB',
        name: 'Spear Toss',
        type: 'Secondary',
        cooldown: '6s (2 charges)',
        damage: '45–50',
        healing: null,
        description:
          'Tosses an arced Vibranium spear (60 m/s) creating a 5m spherical force field that attaches Vibranium Marks to enemies.'
      },
      {
        key: 'Shift',
        name: 'Spirit Rend',
        type: 'Ability',
        cooldown: '10s',
        damage: '80',
        healing: '+25 Bonus Health per marked hit (max 75)',
        description:
          'Lunges forward up to 15m (50 m/s). Hitting an enemy with a Vibranium Mark grants Bonus Health and refreshes the cooldown.'
      },
      {
        key: 'E',
        name: 'Spinning Kick',
        type: 'Ability',
        cooldown: '8s',
        damage: '75',
        healing: null,
        description:
          'Spirals forward up to 16m (15 m/s), dealing damage and applying a Vibranium Mark to enemies hit.'
      },
      {
        key: 'Space',
        name: 'Subtle Step',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Hold Space to run along walls at 10 m/s and perform an extra jump upon detaching.'
      },
      {
        key: 'Passive',
        name: "Panther's Cunning",
        type: 'Passive',
        cooldown: 'None',
        damage: '+20% damage boost below 100 HP',
        healing: null,
        description:
          'Grants a +20% damage boost whenever Black Panther drops below 100 health.'
      },
      {
        key: 'Q',
        name: "Bast's Descent",
        type: 'Ultimate',
        cooldown: '3300 Energy',
        damage: '150',
        healing: null,
        description:
          'Summons Bast to pounce forward, dealing heavy damage, applying Vibranium Marks, refreshing Spirit Rend, and granting 50% damage reduction during startup.'
      }
    ]
  },

  'black-widow': {
    id: 'black-widow',
    baseHp: 250,
    movementSpeed: '6 m/s (8 m/s sprinting)',
    overview:
      'Long-range hitscan sniper and close-quarters skirmisher who switches between Red Room Rifle modes, melee batons, and an electro-plasma slowing ultimate.',
    teamUps: [
      'Allied Agents (with Hawkeye)',
      'Devilish Affair (with Daredevil)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Black_Widow',
    abilities: [
      {
        key: 'LMB',
        name: 'Red Room Rifle',
        type: 'Primary',
        cooldown: 'None',
        damage: '40 per round (crit enabled)',
        healing: null,
        description:
          'Automatic hitscan sniper rifle (falloff 10m to 65% at 40m; 0.25s fire rate).'
      },
      {
        key: 'RMB',
        name: 'Straight Shooter',
        type: 'Secondary',
        cooldown: 'None (uses Rifle ammo)',
        damage: '120 per hit (crit enabled)',
        healing: null,
        description:
          'Aims down sights in sniper/destruction mode for high-damage precision shots.'
      },
      {
        key: 'V',
        name: "Widow's Bite Baton",
        type: 'Melee',
        cooldown: 'None',
        damage: '45 per strike',
        healing: null,
        description:
          'Dual shock batons for close-range combat (3m max distance, 2 strikes per second).'
      },
      {
        key: 'Shift',
        name: 'Fleet Foot',
        type: 'Ability',
        cooldown: 'Stamina-based (See wiki / unverified)',
        damage: 'None',
        healing: null,
        description:
          'Dashes/sprints forward at 8 m/s and enables a powerful jump to reposition or escape divers.'
      },
      {
        key: 'E',
        name: 'Edge Dancer',
        type: 'Ability',
        cooldown: '15s (12s in some updates)',
        damage: '35 (initial kick) + 35 (grapple follow-up)',
        healing: null,
        description:
          'Spins in a kick that knocks enemies airborne; hitting a target lets her zip in via grappling hook for a second kick.'
      },
      {
        key: 'Q',
        name: 'Electro-Plasma Explosion',
        type: 'Ultimate',
        cooldown: '2800 Energy',
        damage: '120–170 charged (50–70 AoE field)',
        healing: null,
        description:
          'Fires a charged electro-plasma round that detonates in an AoE and leaves a field slowing enemies by 40%–45%.'
      }
    ]
  },

  blade: {
    id: 'blade',
    baseHp: 350,
    movementSpeed: '6 m/s',
    overview:
      'Versatile Dhampir Duelist who swaps between his Ancestral Sword and Hunter’s Shotgun, parrying frontal damage with Scarlet Shroud and unleashing Bloodline Awakening.',
    teamUps: [
      'Blade of Khonshu (with Moon Knight)',
      'Bleed For Battle (with Captain America)',
      'Blood Leech (with Venom)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Blade',
    abilities: [
      {
        key: 'LMB',
        name: 'Ancestral Sword',
        type: 'Primary',
        cooldown: 'None',
        damage: '26 (Single Slash) / 13x2 (Double Strike)',
        healing: null,
        description:
          'Melee sword strikes (5m range, 0.5s attack interval) for sustained close-range pressure.'
      },
      {
        key: 'LMB (Alt)',
        name: "Hunter's Shotgun",
        type: 'Primary',
        cooldown: 'None',
        damage: '45 initial + 8 per pellet (11 pellets)',
        healing: null,
        description:
          'Fires a 180 m/s slug up to 8m that splits into 11 shrapnel pellets (2 rounds/s; falloff 15m to 60% at 20m).'
      },
      {
        key: 'RMB',
        name: 'Scarlet Shroud',
        type: 'Secondary',
        cooldown: '3s (Resource: 120 max, 60/s cost)',
        damage: 'None',
        healing: null,
        description:
          'Parries with the Ancestral Sword to gain Unstoppable (1s) and 80% frontal damage reduction; every 200 damage blocked restores 1 Daywalker Dash charge.'
      },
      {
        key: 'Shift',
        name: 'Daywalker Dash',
        type: 'Ability',
        cooldown: '10s per charge (2 charges)',
        damage: '30 collision + 40 (Sword) / 50 (Shotgun)',
        healing: null,
        description:
          'Dashes forward; with Sword cleaves 4x10 and inflicts 40% Slow (1.5s), or with Shotgun deals 50 and inflicts 40% Healing Reduction (4s).'
      },
      {
        key: 'E',
        name: 'Bloodline Awakening',
        type: 'Ability',
        cooldown: 'See wiki / unverified',
        damage: 'Whirlwind Slash (~60 total)',
        healing: 'Lifesteal & Bonus Health (up to 75 max)',
        description:
          'Awakens Dhampir bloodline to boost slash speed, trigger Whirlwind Slash, and grant lifesteal at the cost of reduced external healing.'
      },
      {
        key: 'Q',
        name: 'Thousand-Fold Slash',
        type: 'Ultimate',
        cooldown: '2800 Energy',
        damage: '100 dash + 225/s Iaido zone',
        healing: null,
        description:
          'Charges up to 3s for an Iaido dash (10m–24m) leaving a slashing zone that inflicts 40% Reduced Healing for 4s.'
      }
    ]
  },

  cyclops: {
    id: 'cyclops',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Mid-range kinetic beam Duelist who weaves Optic Blast bursts and ricocheting Concussive Beams to accelerate Ricochet Force charges and unleash Ruby Rage.',
    teamUps: [
      'Blast Slash (with Wolverine)',
      'Slim and Red (with Gambit)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Cyclops',
    abilities: [
      {
        key: 'LMB',
        name: 'Optic Blast',
        type: 'Primary',
        cooldown: 'None',
        damage: '23–25 per tick (3 ticks per burst)',
        healing: null,
        description:
          'Rapid hitscan burst of kinetic force in a straight line; landing ticks accelerates Ricochet Force recharge.'
      },
      {
        key: 'RMB',
        name: 'Concussive Beam',
        type: 'Secondary',
        cooldown: 'None',
        damage: '11.5 per tick',
        healing: null,
        description:
          'Continuous channeled beam that refracts off enemies (-50% per hit) and terrain (-30% per bounce), accelerating Ricochet Force.'
      },
      {
        key: 'Shift',
        name: 'Propulsion Burst',
        type: 'Ability',
        cooldown: '12–15s',
        damage: '5',
        healing: null,
        description:
          'Fires a propulsion beam backward to disengage while knocking back and slowing enemies by 35% for 2s.'
      },
      {
        key: 'E',
        name: 'Ricochet Force',
        type: 'Ability',
        cooldown: 'See wiki / unverified (reduced by LMB/RMB)',
        damage: '75 (falloff 8m to 40% at 12m)',
        healing: '+25 Bonus Health on cast',
        description:
          'Fires a beam that diffracts off terrain to track nearby enemies while granting Bonus Health.'
      },
      {
        key: 'F',
        name: 'Optic Ascent',
        type: 'Ability',
        cooldown: '12–15s',
        damage: '5',
        healing: null,
        description:
          'Fires a beam downward to launch Cyclops high into the air, knocking back and slowing enemies below.'
      },
      {
        key: 'Passive',
        name: 'Kinetic Hover',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Slow-falls and hovers in midair when channeling Concussive Beam while airborne.'
      },
      {
        key: 'Q',
        name: 'Ruby Rage',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '75 + 20% max HP (1st) / 75 + 40% max HP (2nd)',
        healing: null,
        description:
          'Removes visor to sweep a massive barrier-destroying beam followed by a trailing explosion 1.1s later.'
      }
    ]
  },

  daredevil: {
    id: 'daredevil',
    baseHp: 300,
    movementSpeed: '6 m/s',
    overview:
      'Brawler melee Duelist (150 Base Health + 150 Regenerative Shield) who builds Fury with billy club combos, deflects projectiles, and tracks enemies through walls.',
    teamUps: [
      'Blind Verdict / Bestial Hunt (with The Punisher)',
      'Comprehensive Defense (with Iron Fist)',
      'Devilish Affair (with Black Widow)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Daredevil',
    abilities: [
      {
        key: 'LMB',
        name: 'Justice Jab / Righteous Cross',
        type: 'Primary',
        cooldown: 'None',
        damage: '35 (Justice Jab) / 50 (Righteous Cross)',
        healing: null,
        description:
          'Melee billy club strikes generating Fury; mobility and Fury abilities unlock the lunging Righteous Cross follow-up.'
      },
      {
        key: 'RMB',
        name: 'Objection!',
        type: 'Secondary',
        cooldown: '12s',
        damage: 'Reflects incoming projectiles',
        healing: null,
        description:
          'Whirls billy clubs to block frontal damage, reflect projectiles, and generate Fury if an attack is deflected.'
      },
      {
        key: 'Shift',
        name: "Devil's Latch",
        type: 'Ability',
        cooldown: '12s',
        damage: '30',
        healing: null,
        description:
          'Fires a grappling line pulling Daredevil to terrain or reeling Daredevil and an enemy toward each other; grants Fury and enables Righteous Cross.'
      },
      {
        key: 'E',
        name: "Infernal Fury (Devil's Chain / Devil's Throw)",
        type: 'Ability',
        cooldown: 'Fury resource-based',
        damage: "~55 (Devil's Chain) / See wiki / unverified (Devil's Throw)",
        healing: "Converts portion of Devil's Chain damage to Bonus Health",
        description:
          "Spends Fury to execute Devil's Chain (cleaving sustain) or Devil's Throw (bouncing slowing club), enabling Righteous Cross."
      },
      {
        key: 'F',
        name: 'Sonic Pursuit',
        type: 'Ability',
        cooldown: '1.5s dash interval',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Marks an enemy to gain speed and damage reduction, allowing a dash toward the marked target to blind them and restore Fury.'
      },
      {
        key: 'Space',
        name: 'Blind Ascent',
        type: 'Movement',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Hold Space to scale, run along, and cling to walls for vertical repositioning.'
      },
      {
        key: 'Passive',
        name: 'Radar Sense',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Naturally detects and reveals nearby enemy movements through walls using echolocation.'
      },
      {
        key: 'Q',
        name: 'Let The Devil Out',
        type: 'Ultimate',
        cooldown: 'See wiki / unverified',
        damage: '50/s ramping up to 85/s (8s duration)',
        healing: null,
        description:
          'Tethers to nearby enemies in line of sight, ramping up continuous damage, inflicting escalating Blind, and generating Fury.'
      }
    ]
  },

  'elsa-bloodstone': {
    id: 'elsa-bloodstone',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Monster-hunting Duelist who alternates between her Double-Barrel Blaster and max-health-piercing Monster-Piercer rounds while laying invisible Diablo traps.',
    teamUps: [
      "Bloodstone's Boombox Bullets (with Deadpool)",
      'Prehistoric Trap (with Devil Dinosaur)',
      'Blood Moon (with Moon Knight)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Elsa_Bloodstone',
    abilities: [
      {
        key: 'LMB',
        name: 'Double-Barrel Blaster',
        type: 'Primary',
        cooldown: 'None',
        damage: '4.5 per bullet (10 bullets per shot, crit enabled)',
        healing: null,
        description:
          'Standard shotgun blast (falloff 10m–20m to 70% at 30m). Empowered casts fire Monster-Piercer (5 bullets, 12 + 0.8% target max HP each).'
      },
      {
        key: 'RMB',
        name: 'Living Bullet',
        type: 'Secondary',
        cooldown: '8s',
        damage: 'See wiki / unverified (bonus damage vs shields & Bonus Health)',
        healing: null,
        description:
          'Fires a round that splits on impact, seeking nearby enemies and marking them with a Spectral Sigil.'
      },
      {
        key: 'Shift',
        name: 'Helix Advance',
        type: 'Ability',
        cooldown: '8–11s (reduced to 3–4s by Inherited Instinct)',
        damage: 'None',
        healing: 'Bonus Health (shared 75 max cap)',
        description:
          'Dashes in movement direction, grants Bonus Health, and empowers next primary fire into Monster-Piercer.'
      },
      {
        key: 'E',
        name: 'Ruthless Pursuit',
        type: 'Ability',
        cooldown: '8s',
        damage: '30',
        healing: '+25 Bonus Health (shared 75 max cap)',
        description:
          'Dashes forward to launch enemies hit, gain Bonus Health, and empower next shot into Monster-Piercer; includes a slowing backward follow-up shot.'
      },
      {
        key: 'F',
        name: 'Smoky Snare',
        type: 'Ability',
        cooldown: '12s',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Deploys an invisible, invulnerable trap containing Diablo that immobilizes and damages enemies; reactivate to dash directly to trapped prey.'
      },
      {
        key: 'Passive',
        name: 'Inherited Instinct',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Dealing damage and defeating enemies builds Instinct (up to 3 levels), scaling combat output and reducing Helix Advance cooldown.'
      },
      {
        key: 'Q',
        name: 'Apex Predator',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Summons Glartrox to charge forward, grabbing and dragging enemies before biting fiercely on collision, expiration, or recall.'
      }
    ]
  },

  'gorr-the-god-butcher': {
    id: 'gorr-the-god-butcher',
    baseHp: 350,
    movementSpeed: '6 m/s',
    overview:
      'Brawl/Dive Duelist (175 Base Health + 175 Regenerative Shield) who commands Black Berserker summons with All-Black the Necrosword and sustains via Bonus Health.',
    teamUps: [
      'Ragnarök (with Hela)',
      'Hive Mind (with Venom)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Gorr_the_God_Butcher',
    abilities: [
      {
        key: 'LMB',
        name: 'All-Black',
        type: 'Primary',
        cooldown: 'None',
        damage: '40 (1st/3rd hits) / 60 (2nd/4th hits)',
        healing: null,
        description:
          '4-hit long-reach Necrosword melee combo (7m max distance; 0.4s and 0.6s intervals).'
      },
      {
        key: 'RMB',
        name: 'Necro-Power',
        type: 'Secondary',
        cooldown: '~6s',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Launches a symbiote projectile that slows enemies (15% for 2s) and teleports Black Berserkers to launch targets airborne.'
      },
      {
        key: 'Shift',
        name: 'Living Abyss',
        type: 'Ability',
        cooldown: '~12–15s',
        damage: '~30/s (Necroverse DoT)',
        healing: 'Converts Necroverse damage into Bonus Health (up to 50)',
        description:
          'Becomes damage-immune symbiote mass surging forward, leaving a Berserker, frenzying active Berserkers, and creating a 10m Necroverse.'
      },
      {
        key: 'E',
        name: 'Shadow Harvest',
        type: 'Ability',
        cooldown: 'See wiki / unverified',
        damage: '55 (Shockwave) / 50 + 2% target max HP (Shadow Scythe)',
        healing: 'Bonus Health equal to 50% of sacrificed Berserker HP',
        description:
          'Warps to a Black Berserker, sacrificing it for an explosion and Bonus Health while unlocking piercing Shadow Scythe.'
      },
      {
        key: 'F',
        name: 'Black Berserker',
        type: 'Ability',
        cooldown: '10s recharge (2 charges)',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Deploys Black Berserkers (6s duration, 30m attack range) that attack enemies and grant Bonus Health on hit via Passive.'
      },
      {
        key: 'Passive',
        name: 'Berserker Swarm / Symbiote Swarm',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: 'Bonus Health from Berserker hits (50 cap)',
        description:
          'Final blows automatically spawn a Black Berserker; Berserker damage grants cumulative Bonus Health.'
      },
      {
        key: 'Q',
        name: 'Twilight of the Gods',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '65 + 10% max HP (52 + 8% at 8–10m edge)',
        healing: null,
        description:
          'Transforms All-Black into the Annihilablade for 10–12s, creating a 30m Necroverse and locking Berserkers into permanent Frenzied state.'
      }
    ]
  },

  hawkeye: {
    id: 'hawkeye',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Precision projectile marksman who charges Piercing Arrows with Archer’s Focus for massive headshots while peeling divers with katana slashes and Blast Arrows.',
    teamUps: [
      'Moonlit Slash (with Cloak & Dagger)',
      'Senbonzakura Strike (with Psylocke)',
      'Allied Agents (with Black Widow)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Hawkeye',
    abilities: [
      {
        key: 'LMB',
        name: 'Piercing Arrow',
        type: 'Primary',
        cooldown: 'None',
        damage: '28–70 base (+ up to 90 Focus bonus, crit enabled)',
        healing: null,
        description:
          'Charged bow shot (0.9s max charge, 140–210 m/s); inflicts -20% self-slow while drawing.'
      },
      {
        key: 'LMB (Alt)',
        name: 'Blast Arrow',
        type: 'Primary',
        cooldown: '0.5s (3 charges)',
        damage: '16x3 (arrows) + 34 (spell field)',
        healing: null,
        description:
          'Fires 3 arced explosive arrows that detonate in a 3m spherical radius.'
      },
      {
        key: 'Shift',
        name: 'Crescent Slash',
        type: 'Ability',
        cooldown: '12s',
        damage: '40',
        healing: null,
        description:
          'Sweeps katana forward to launch hit enemies airborne and create space against divers.'
      },
      {
        key: 'E',
        name: 'Hypersonic Arrow',
        type: 'Ability',
        cooldown: '12s',
        damage: '1 (projectile) + 55 (area)',
        healing: null,
        description:
          'Fires a high-speed arrow that slows enemies and knocks down flying heroes.'
      },
      {
        key: 'V',
        name: 'Ronin Slash',
        type: 'Melee',
        cooldown: 'See wiki / unverified',
        damage: '30',
        healing: null,
        description:
          'Swings wakizashi in front of Hawkeye, damaging enemies and deflecting all incoming projectiles.'
      },
      {
        key: 'Space',
        name: 'Skyward Leap',
        type: 'Movement',
        cooldown: '6s',
        damage: 'None',
        healing: null,
        description: 'Omni-directional double jump in the direction of movement.'
      },
      {
        key: 'Passive',
        name: "Archer's Focus",
        type: 'Passive',
        cooldown: 'None',
        damage: 'Up to +90 bonus Piercing Arrow damage',
        healing: null,
        description:
          'Keeping aim focused on an enemy for ~0.9s builds bonus damage for Piercing Arrow.'
      },
      {
        key: 'Q',
        name: "Hunter's Sight",
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: 'Transfers damage dealt to Afterimages',
        healing: null,
        description:
          'Captures afterimages of visible enemies for 10s; damage dealt to afterimages transfers directly to the real heroes.'
      }
    ]
  },

  hela: {
    id: 'hela',
    baseHp: 250,
    movementSpeed: '6 m/s (3.5 m/s Hel’s Descent)',
    overview:
      'Deadly hitscan mid-to-long-range Duelist who pairs 80-damage Nightsword Thorn headshots with Soul Drainer stuns and a high-HP aerial ultimate.',
    teamUps: [
      "Villain's Illusion / Ragnarok Rebirth (with Loki)",
      'Hel Tendrils (with Venom)',
      'Deep Wrath (with Namor)',
      'Hel-Yeah, Honey (with Deadpool)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Hela',
    abilities: [
      {
        key: 'LMB',
        name: 'Nightsword Thorn',
        type: 'Primary',
        cooldown: 'None',
        damage: '80 per hit (crit enabled)',
        healing: null,
        description:
          'Throws Nightsword Thorns (10 ammo, 2 rounds/s; falloff 18m to 75% at 35m).'
      },
      {
        key: 'RMB',
        name: 'Piercing Night',
        type: 'Secondary',
        cooldown: '8s',
        damage: '10x4 (stick) + ~30 each (detonation)',
        healing: null,
        description:
          'Fires 4 Nightsword Thorns in a line that stick to targets and detonate after 3s.'
      },
      {
        key: 'Shift',
        name: 'Astral Flock',
        type: 'Ability',
        cooldown: '15s',
        damage: 'None',
        healing: '+25 Bonus Health on ending',
        description:
          'Transforms into a Nastrond Crow to fly up to 18m at 15 m/s; grants Bonus Health upon ending.'
      },
      {
        key: 'E',
        name: 'Soul Drainer',
        type: 'Ability',
        cooldown: '10s',
        damage: '1 (direct) + ~40 (spell field)',
        healing: null,
        description:
          'Lobs an explosive sphere that stuns enemies for 0.3s and pulls them toward the center.'
      },
      {
        key: 'Space',
        name: "Hel's Descent",
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description: 'Hold Space while airborne to fall slowly at 3.5 m/s.'
      },
      {
        key: 'Passive',
        name: 'Nastrond Crowstorm',
        type: 'Passive',
        cooldown: 'None',
        damage: '80',
        healing: null,
        description:
          'Defeating an enemy spawns a Nastrond Crow that explodes after 1.8s in a 5m spherical radius.'
      },
      {
        key: 'Q',
        name: 'Goddess of Death',
        type: 'Ultimate',
        cooldown: '4000 Energy',
        damage: '140 per explosion (6m radius, 1 round/s)',
        healing: '+1200 Ultimate Form Health',
        description:
          'Soars into the sky for 10–11s with 1200 bonus health, hurling massive Nastrond Crows (80 m/s).'
      }
    ]
  },

  'human-torch': {
    id: 'human-torch',
    baseHp: 250,
    movementSpeed: '6 m/s (Flight)',
    overview:
      'Permanent-flight pyrokinetic Duelist who blankets areas in Flame Fields, links them into Pyro-Prison walls, and dives with Flaming Meteor.',
    teamUps: [],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Human_Torch',
    abilities: [
      {
        key: 'LMB',
        name: 'Fire Cluster',
        type: 'Primary',
        cooldown: 'None (6 charges, refills after 1s pause)',
        damage: '5.5–7 per pellet (14 pellets, crit enabled)',
        healing: null,
        description:
          'Fires a splitting cluster of 14 fireballs (120–150 m/s, 0.5s–0.6s interval; falloff 15m to 60%).'
      },
      {
        key: 'RMB',
        name: 'Blazing Blast',
        type: 'Secondary',
        cooldown: '2.5s per charge (3 charges)',
        damage: '45 impact + 20/s Flame Field (6s)',
        healing: null,
        description:
          'Launches an 80 m/s fireball that leaves a persistent 3m Flame Field on impact.'
      },
      {
        key: 'Shift',
        name: 'Plasma Body',
        type: 'Ability',
        cooldown: '8s per charge (2 charges)',
        damage: 'None',
        healing: null,
        description:
          'Dashes forward 10m and enters an accelerated flight state (+2.5 m/s or +50% speed) for 4s.'
      },
      {
        key: 'E',
        name: 'Pyro-Prison',
        type: 'Ability',
        cooldown: '15s',
        damage: '65 (ignition) + 40/s (burn)',
        healing: null,
        description:
          'Links 2 or more Flame Fields (up to 40m apart) to create a 5s fiery wall that burns enemies inside.'
      },
      {
        key: 'F',
        name: 'Flaming Meteor',
        type: 'Ability',
        cooldown: '15s',
        damage: '40 (dive) + 55 (Flame Field detonation)',
        healing: '+50 Bonus Health',
        description:
          'Dives at 80 m/s to the ground, damaging enemies in a 5m radius, detonating Flame Fields, and granting Bonus Health.'
      },
      {
        key: 'Q',
        name: 'Supernova',
        type: 'Ultimate',
        cooldown: '3400–4000 Energy',
        damage: '75–80 (wave) + 110–120/s (Flame Tornadoes)',
        healing: '30% damage reduction',
        description:
          'Explodes in a 20m wave and enters Supernova for 8s, gaining unlimited Blazing Blast, refilling Plasma Body, and upgrading Flame Fields into Flame Tornadoes.'
      }
    ]
  },

  'iron-fist': {
    id: 'iron-fist',
    baseHp: 300,
    movementSpeed: '6 m/s (9 m/s Wall Runner)',
    overview:
      'Relentless melee tank-buster Duelist who parries incoming damage into Bonus Health with Dragon’s Defense and shreds targets with max-HP flurry punches.',
    teamUps: [
      'Iron & Stone (with The Thing)',
      'Kumiho Palm (with White Fox)',
      'Lunar Chi / Atlas Bond (with Luna Snow)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Iron_Fist',
    abilities: [
      {
        key: 'LMB',
        name: 'Jeet Kune Do / Yat Jee Chung Kuen',
        type: 'Primary',
        cooldown: 'None',
        damage: '38 (hits 1–4) / 60 (hit 5); Flurry: 8 + 3.1% max HP/hit',
        healing: null,
        description:
          '5-hit combo (reduces Dragon’s Defense cooldown on hit); Dragon’s Defense unlocks Yat Jee Chung Kuen (7 strikes/s).'
      },
      {
        key: 'RMB',
        name: "Dragon's Defense",
        type: 'Secondary',
        cooldown: '15s (reduced by LMB hits)',
        damage: 'None',
        healing: 'Converts blocked damage to Bonus Health (175–200 cap)',
        description:
          'Channels Chi for 1.2s to block incoming attacks with 30% damage reduction and convert absorbed damage into Bonus Health.'
      },
      {
        key: 'Shift',
        name: "K'un-Lun Kick",
        type: 'Ability',
        cooldown: '10–12s',
        damage: '40 (1st kick) + 35 (>50% HP) or 70 (<50% HP)',
        healing: null,
        description:
          'Dashing movement ability triggering a flying kick that deals bonus execute damage against targets below 50% HP.'
      },
      {
        key: 'E',
        name: 'Harmony Recovery',
        type: 'Ability',
        cooldown: '12s',
        damage: 'None',
        healing: '100 HP/s for 3s (excess converts to Bonus Health)',
        description:
          'Channels internal Chi over 3s to restore 300 total health, converting excess healing into Bonus Health.'
      },
      {
        key: 'Space',
        name: 'Crane Leap / Wall Runner',
        type: 'Passive',
        cooldown: '1s per charge (3 jumps)',
        damage: 'None',
        healing: null,
        description:
          'Performs up to 3 consecutive midair jumps and runs horizontally along walls at 9 m/s.'
      },
      {
        key: 'Passive',
        name: 'Chi Absorption',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: 'Bonus Health on KO / Assist',
        description:
          'Automatically grants Iron Fist Bonus Health upon securing a final blow or assist.'
      },
      {
        key: 'Q',
        name: 'Living Chi',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '~30% damage output boost',
        healing: null,
        description:
          'Transforms into Living Chi, granting ~20% movement speed, ~30% increased damage, expanded range, and faster Dragon’s Defense recharge.'
      }
    ]
  },

  'iron-man': {
    id: 'iron-man',
    baseHp: 250,
    movementSpeed: '6 m/s (12 m/s Hyper-Velocity)',
    overview:
      'Aerial artillery Duelist who alternates between AoE Repulsor Blasts and high-DPS Unibeams, supercharging his armor with Armor Overdrive and Micro-Missiles.',
    teamUps: [
      'Stark Protocol (with Ultron)',
      'Squirrel Missile (with Squirrel Girl)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Iron_Man',
    abilities: [
      {
        key: 'LMB',
        name: 'Repulsor Blast',
        type: 'Primary',
        cooldown: 'None (100 shared ammo, 10/shot)',
        damage: '35+45 (1H) / 50+50 (3rd 2H) / 45+60 (Overdrive)',
        healing: null,
        description:
          'Fires nano pulse shots (1.67 rounds/s); every third shot is a two-handed blast with a larger AoE spell field.'
      },
      {
        key: 'RMB',
        name: 'Unibeam',
        type: 'Secondary',
        cooldown: 'None (uses shared 100 ammo)',
        damage: '140/s (180–190/s during Armor Overdrive)',
        healing: null,
        description:
          'Channels a concentrated energy beam forward; pierces enemies when enhanced by Armor Overdrive.'
      },
      {
        key: 'Shift',
        name: 'Hyper-Velocity',
        type: 'Ability',
        cooldown: 'See wiki / unverified',
        damage: 'None',
        healing: null,
        description:
          'Enters high-speed flight state (up to 12 m/s) for rapid aerial repositioning.'
      },
      {
        key: 'E',
        name: 'Armor Overdrive',
        type: 'Ability',
        cooldown: '20s',
        damage: 'Buffs Repulsor Blast & Unibeam',
        healing: '+100 Bonus Health',
        description:
          'Overdrives nanotech armor to boost weapon damage and grant 100 decaying Bonus Health; KOs extend duration.'
      },
      {
        key: 'F',
        name: 'Micro-Missile Barrage',
        type: 'Ability',
        cooldown: '6–8s',
        damage: '10 per missile (16–18 missiles)',
        healing: null,
        description:
          'Launches a tracking barrage of micro-missiles; interacts with Hyper-Velocity and Armor Overdrive.'
      },
      {
        key: 'Q',
        name: 'Invincible Pulse Cannon',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '1000 impact (10m radius) + 300/s lingering field',
        healing: null,
        description:
          'Channels and fires a devastating wide-area pulse blast capable of eliminating non-Vanguards on impact.'
      }
    ]
  },

  magik: {
    id: 'magik',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Limbo swordfighter Duelist (150 Base Health + 125 Regenerative Shield) who portals with Stepping Discs to chain Eldritch Whirl or Demon’s Rage and converts damage into Bonus Health.',
    teamUps: [
      'Chain of Cyttorak (with Doctor Strange)',
      'Dimensional Shortcut (with Black Panther)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Magik',
    abilities: [
      {
        key: 'LMB',
        name: 'Soulsword',
        type: 'Primary',
        cooldown: 'None',
        damage: '75 per hit',
        healing: null,
        description:
          'Sweeping melee sword strike (6.5m max range, falloff at 4.5m to 50%; 0.83s interval).'
      },
      {
        key: 'RMB',
        name: 'Magik Slash',
        type: 'Secondary',
        cooldown: '6s',
        damage: '45–90 (charged)',
        healing: null,
        description:
          'Launches a piercing 80 m/s projectile; each enemy pierced reduces Stepping Discs cooldown by 1s.'
      },
      {
        key: 'Shift',
        name: 'Stepping Discs',
        type: 'Ability',
        cooldown: '6s per charge (2 charges)',
        damage: 'None',
        healing: null,
        description:
          'Invincibly teleports/dashes 10m (12 m/s), opening a 3s combo window for Eldritch Whirl (LMB, 45 AoE damage) or Demon’s Rage (RMB, 18/hit summon).'
      },
      {
        key: 'E',
        name: 'Umbral Incursion',
        type: 'Ability',
        cooldown: '8s',
        damage: '85',
        healing: null,
        description:
          'Dashes forward up to 16m (46 m/s), dealing damage and launching hit enemies airborne.'
      },
      {
        key: 'Shift -> LMB',
        name: 'Eldritch Whirl',
        type: 'Combo',
        cooldown: 'Triggered by Stepping Discs',
        damage: '45',
        healing: null,
        description:
          'Spins while swinging the Soulsword in a 6m radius cylindrical AoE upon exiting a Stepping Disc.'
      },
      {
        key: 'Shift -> RMB',
        name: "Demon's Rage",
        type: 'Combo',
        cooldown: 'Triggered by Stepping Discs',
        damage: '18 per hit (0.25s interval)',
        healing: null,
        description:
          'Summons a 100 HP Limbo demon (4s duration) that slashes enemies and destroys deployables.'
      },
      {
        key: 'Passive',
        name: "Limbo's Might",
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: 'Converts % of damage dealt into Bonus Health',
        description:
          'Converts a percentage of all damage Magik inflicts on enemies directly into Bonus Health.'
      },
      {
        key: 'Q',
        name: 'Darkchild',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: 'Magik Slash ~103 / Umbral Incursion 150 / Whirl 155 / Demon 92/s',
        healing: null,
        description:
          'Transforms into Darkchild for 12s, resetting cooldowns and heavily boosting all ability damage while cutting cooldowns (Discs 3s, Slash 2.5s, Incursion 6s).'
      }
    ]
  },

  'mister-fantastic': {
    id: 'mister-fantastic',
    baseHp: 350,
    movementSpeed: '6 m/s (+20% when Inflated)',
    overview:
      'Vanguard-hybrid brawler Duelist with 350 base HP who builds Elasticity stacks to enter an empowered Inflated state, blocks and reflects burst with Reflexive Rubber, and slams enemies with Brainiac Bounce.',
    teamUps: [
      "Clobberin' Research Dept. (with The Thing)",
      'Fantastic Amplifier (with Rocket Raccoon)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Mister_Fantastic',
    abilities: [
      {
        key: 'LMB',
        name: 'Stretch Punch',
        type: 'Primary',
        cooldown: 'None',
        damage: '60 per hit',
        healing: null,
        description:
          '15m sweeping melee/spell-field punch (1.1s interval, 0.92s empowered) that hits multiple targets and bypasses barriers.'
      },
      {
        key: 'RMB',
        name: 'Distended Grip',
        type: 'Secondary',
        cooldown: '6s',
        damage: '20 (initial) + 50 (single pull) or 30 (dual slam)',
        healing: null,
        description:
          'Extends arms 20m (60 m/s) to entangle an enemy, pulling them toward Reed or slamming two enemies together; grants +20–30 Elasticity.'
      },
      {
        key: 'Shift',
        name: 'Reflexive Rubber',
        type: 'Ability',
        cooldown: '12s',
        damage: 'Reflects 60% of absorbed damage (up to 180)',
        healing: null,
        description:
          'Absorbs up to 300–350 damage over 3s with CC immunity (-35% self-slow) and fires back 60% of absorbed damage.'
      },
      {
        key: 'E',
        name: 'Flexible Elongation',
        type: 'Ability',
        cooldown: '8s (2 charges)',
        damage: '30 (enemy target)',
        healing: '+75 Bonus Health Shield (ally target)',
        description:
          'Dashes 15m to an enemy to deal damage or to an ally to grant Shield; gains +30 Elasticity.'
      },
      {
        key: 'Passive',
        name: 'Elastic Strength',
        type: 'Passive',
        cooldown: 'None',
        damage: 'Boosts Stretch Punch damage when Inflated',
        healing: '+350–450 Bonus Health & matching heal at 100 Elasticity',
        description:
          'Reaching 100 Elasticity triggers Inflated form for 6s, granting massive Bonus Health, primary damage boost, and +20% speed.'
      },
      {
        key: 'Q',
        name: 'Brainiac Bounce',
        type: 'Ultimate',
        cooldown: 'See wiki / unverified',
        damage: '70 initial, scaling up to 140 max',
        healing: '+400 Bonus Health on cast',
        description:
          'Leaps high and slams a 10m–15m radius, slowing enemies and chaining follow-up leaps upon landing hits.'
      }
    ]
  },

  'moon-knight': {
    id: 'moon-knight',
    baseHp: 275,
    movementSpeed: '6 m/s (8.7 m/s Night Glider)',
    overview:
      'Ricochet-focused Duelist who deploys Ancient Ankhs to bounce Crescent Darts and Moon Blades around cover while diving from high ground with Night Glider.',
    teamUps: [
      'Luminous Moon (with Cloak & Dagger)',
      'Blood Moon (with Elsa Bloodstone)',
      'Blade of Khonshu (with Blade)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Moon_Knight',
    abilities: [
      {
        key: 'LMB',
        name: 'Crescent Dart',
        type: 'Primary',
        cooldown: 'None',
        damage: '25 per dart (3-round burst, crit enabled)',
        healing: null,
        description:
          'Fires triple darts (30 ammo, 150 m/s) that bounce up to 3 times within 7m between enemies and Ankhs (-20% per bounce).'
      },
      {
        key: 'RMB',
        name: 'Moon Blade',
        type: 'Secondary',
        cooldown: '6s',
        damage: '80 (crit enabled)',
        healing: null,
        description:
          'Launches a heavy projectile that bounces up to 3 times within 7m between enemies and Ankhs (-20% per bounce).'
      },
      {
        key: 'Shift',
        name: 'Night Glider',
        type: 'Ability',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Deploys his cape to glide horizontally at 8.7 m/s while descending at 1.5 m/s.'
      },
      {
        key: 'E',
        name: 'Ancient Ankh',
        type: 'Ability',
        cooldown: '12s',
        damage: 'See wiki / unverified',
        healing: null,
        description:
          'Fires a destructible Ankh that knocks up and pulls nearby enemies toward its center, serving as a ricochet node.'
      },
      {
        key: 'F',
        name: 'Moonlight Hook',
        type: 'Ability',
        cooldown: '12s',
        damage: 'None',
        healing: null,
        description:
          'Grappling hook pulling Moon Knight to a target point, or launching straight upward if aimed at the ground.'
      },
      {
        key: 'Space',
        name: 'Rising Leap',
        type: 'Movement',
        cooldown: '6s',
        damage: 'None',
        healing: null,
        description: 'Double jump allowing smooth transition into Night Glider.'
      },
      {
        key: 'Q',
        name: 'Hand of Khonshu',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '150 per hit (4 hits/s over 4.5s; 18 hits total)',
        healing: null,
        description:
          'Opens a portal bombarding a 5m–8m radius with Khonshu’s talons (falloff starts at 1.5m up to 70% reduction at 5m).'
      }
    ]
  },

  namor: {
    id: 'namor',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Area-control projectile Duelist who deploys autonomous Monstro Spawn turrets, empowers them with critical Trident hits, and slams teams with Giganto.',
    teamUps: [
      'Gamma Monstro (with Hulk)',
      'Chilling Charisma / Frozen Spawn (with Luna Snow)',
      'Deep Wrath (with Hela)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Namor',
    abilities: [
      {
        key: 'LMB',
        name: 'Trident of Neptune',
        type: 'Primary',
        cooldown: 'None',
        damage: '80 (crit enabled)',
        healing: null,
        description:
          'Throws arced tridents (150 m/s, 1.09 rounds/s); crits enrage Monstro Spawns and reduce Aquatic Dominion cooldown.'
      },
      {
        key: 'RMB',
        name: 'Wrath of the Seven Seas',
        type: 'Secondary',
        cooldown: '6s',
        damage: '40 projectile + 60 spell field + 60 enhanced spawn attack',
        healing: null,
        description:
          'Launches trident forward (50% falloff at 3m) and commands active Monstro Spawns to perform an enhanced strike.'
      },
      {
        key: 'Shift',
        name: 'Blessing of the Deep',
        type: 'Ability',
        cooldown: '20s',
        damage: 'None',
        healing: null,
        description:
          'Summons a protective barrier while rising 7m vertically for up to 3s, disabling own skill usage while protected.'
      },
      {
        key: 'E',
        name: 'Aquatic Dominion',
        type: 'Ability',
        cooldown: 'Charge-based (2 charges; reduced by LMB hits)',
        damage: '18 per hit (12 enhanced via RMB)',
        healing: null,
        description:
          'Summons an autonomous Monstro Spawn turret (falloff 20m to 50% at 40m).'
      },
      {
        key: 'Q',
        name: 'Horn of Proteus',
        type: 'Ultimate',
        cooldown: '3100–3200 Energy',
        damage: '500 (Inner Circle) / 180 (Outer Circle)',
        healing: null,
        description:
          'Summons Giganto to leap onto a targeted zone, disabling enemy mobility (Earthbound) and stunning center targets.'
      }
    ]
  },

  phoenix: {
    id: 'phoenix',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Cosmic pyrokinetic Duelist (250–275 HP across patches) who stacks Sparks with Cosmic Flames to trigger healing explosions and obliterates summons and shields with Endsong Inferno.',
    teamUps: [
      'Circle of Life (with Hela)',
      'Telekinetic Beatdown (with Rogue)',
      "Mind's Grace (with Wolverine)"
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Phoenix',
    abilities: [
      {
        key: 'LMB',
        name: 'Cosmic Flames',
        type: 'Primary',
        cooldown: 'None',
        damage: '65 base + 40 direct / 15 AoE (3-Spark detonation)',
        healing: '5 HP/s for 4s on Spark detonation',
        description:
          'Fires projectiles (0.435s interval; falloff 10m to 65% at 30m) applying 1 Spark (2 on crit); 3 Sparks detonate in a 4m radius.'
      },
      {
        key: 'RMB',
        name: 'Telekinesis Burst',
        type: 'Secondary',
        cooldown: '10s',
        damage: '20 per explosion (3 explosions)',
        healing: null,
        description:
          'Triggers 3 sequential psionic blasts; the 1st stuns for 0.3s and the next two slow by 30% for 2s, each applying 1 Spark.'
      },
      {
        key: 'Shift',
        name: 'Telepathic Illusion',
        type: 'Ability',
        cooldown: '12s',
        damage: '50 (illusion detonation)',
        healing: null,
        description:
          'Blinks in a chosen direction leaving an illusion that detonates and applies 1 Spark to nearby enemies.'
      },
      {
        key: 'E',
        name: 'Dark Ascent',
        type: 'Ability',
        cooldown: '1s',
        damage: 'None',
        healing: null,
        description:
          'Merges with the Phoenix Force to enter free flight with boosted movement speed and continuous ammo replenishment.'
      },
      {
        key: 'Q',
        name: 'Endsong Inferno',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '140–150 (central impact) + 50 (shockwave)',
        healing: null,
        description:
          'Crash-lands onto a target zone, applying Sparks and completely destroying enemy summons, shields, and bonus health.'
      }
    ]
  },

  psylocke: {
    id: 'psylocke',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'High-skill stealth assassin Duelist (150 Base Health + 100 Regenerative Shield) whose Psionic Crossbow hits reduce all cooldowns and whose Wing Shurikens snap back through dashes.',
    teamUps: [
      'Light & Dark Darts (with Cloak & Dagger)',
      'Mental Projection (with Emma Frost / Magneto)',
      'Senbonzakura Strike (with Hawkeye)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Psylocke',
    abilities: [
      {
        key: 'LMB',
        name: 'Psionic Crossbow',
        type: 'Primary',
        cooldown: 'None',
        damage: '12 per bolt (4 bolts per cast, 150% crit)',
        healing: null,
        description:
          'Fires a spread of 4 bolts (16 ammo; falloff 8m to 70% at 30m); each hit reduces all ability cooldowns by 0.25s–0.3s.'
      },
      {
        key: 'RMB',
        name: 'Wing Shurikens',
        type: 'Secondary',
        cooldown: '8s',
        damage: '9x5 (fire) + 12 per hit (recall)',
        healing: '+10 Bonus Health per shuriken landed (up to 75 cap)',
        description:
          'Launches 5 shurikens that stick to enemies and grant Bonus Health; reactivate (or dash) to recall them through enemies.'
      },
      {
        key: 'Shift',
        name: 'Psi-Blade Dash',
        type: 'Ability',
        cooldown: '12s (2 charges)',
        damage: '40',
        healing: null,
        description:
          'Dashes forward slicing enemies and automatically triggering the recall of any active Wing Shurikens.'
      },
      {
        key: 'E',
        name: 'Psychic Stealth',
        type: 'Ability',
        cooldown: '15s',
        damage: 'None',
        healing: null,
        description:
          'Becomes invisible for 3s and gains a +50% movement speed boost to flank or escape.'
      },
      {
        key: 'Q',
        name: 'Dance of the Butterfly',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '160 per hit (2 hits/s over 4s)',
        healing: null,
        description:
          'Slashes enemies in a 10m spherical radius with a psionic katana, prioritizing targets hit the least.'
      }
    ]
  },

  'scarlet-witch': {
    id: 'scarlet-witch',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Auto-tracking beam Duelist who drains enemies with Chaos Control to fuel Chthonian Burst missiles, phases invulnerably via Mystic Projection, and channels Reality Erasure.',
    teamUps: [
      'Sorcerers Supreme / Arcane Order (with Doctor Strange)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Scarlet_Witch',
    abilities: [
      {
        key: 'LMB',
        name: 'Chaos Control',
        type: 'Primary',
        cooldown: 'None',
        damage: '75/s',
        healing: null,
        description:
          'Channeled beam (3m radius, up to 20m) that auto-tracks the nearest enemy and recharges Chaos Energy for Chthonian Burst.'
      },
      {
        key: 'RMB',
        name: 'Chthonian Burst',
        type: 'Secondary',
        cooldown: 'Chaos Energy resource (4 charges)',
        damage: '40 (direct) + 35 (splash)',
        healing: null,
        description:
          'Fires a 120 m/s explosive chaos missile; recharged by dealing damage with Chaos Control.'
      },
      {
        key: 'Shift',
        name: 'Mystic Projection',
        type: 'Ability',
        cooldown: '2 charges (See wiki / unverified)',
        damage: 'None',
        healing: null,
        description:
          'Phases out of combat in free flight with a +35%–50% speed boost and invulnerability to direct incoming damage.'
      },
      {
        key: 'E',
        name: 'Dark Seal',
        type: 'Ability',
        cooldown: '12s',
        damage: '~20/s',
        healing: null,
        description:
          'Launches a chaotic force field that slows enemies by 30%, stuns for 0.3s, and applies a Chaos Mark.'
      },
      {
        key: 'Space',
        name: 'Telekinesis',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description: 'Hold Space while airborne to control descent and fall slowly.'
      },
      {
        key: 'Q',
        name: 'Reality Erasure',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '50/s–80/s while charging + lethal AoE detonation',
        healing: '+100 decaying Bonus Health Shield on cast',
        description:
          'Enters free flight and channels over 4s in a 15m radius (with self-slow) before unleashing a massive lethal explosion.'
      }
    ]
  },

  'spider-man': {
    id: 'spider-man',
    baseHp: 250,
    movementSpeed: '6 m/s',
    overview:
      'Hyper-mobile dive assassin Duelist who swings across maps, tags squishies with Web-Clusters to trigger Spider-Tracer bursts, and uppercuts with Amazing Combo.',
    teamUps: [
      'Symbiote Bond (with Venom)',
      'Parker Power-Up (with Peni Parker)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Spider-Man',
    abilities: [
      {
        key: 'LMB',
        name: 'Spider-Power',
        type: 'Primary',
        cooldown: 'None',
        damage: '25 (punch) / 40 (3rd-hit kick)',
        healing: null,
        description:
          '3m melee punches (0.37s interval); every 2 consecutive punches triggers a 4m flying kick (0.82s interval).'
      },
      {
        key: 'RMB',
        name: 'Web-Cluster',
        type: 'Secondary',
        cooldown: '2s per charge (5 charges)',
        damage: '30 (+ 45 Spider-Tracer detonation)',
        healing: null,
        description:
          'Fires a 120 m/s web shot (falloff 20m to 50% at 40m) tagging enemies with a 3s Spider-Tracer.'
      },
      {
        key: 'Shift',
        name: 'Web-Swing',
        type: 'Ability',
        cooldown: 'Charge-based (See wiki / unverified)',
        damage: 'None',
        healing: null,
        description:
          'Shoots a web strand to swing rapidly through terrain and chain high-speed aerial maneuvers.'
      },
      {
        key: 'E',
        name: 'Get Over Here!',
        type: 'Ability',
        cooldown: '8s',
        damage: '25 (hit) + 55 (tracer-marked kick)',
        healing: null,
        description:
          'Fires webbing up to 20m (80 m/s) to pull an enemy in, or pulls Spider-Man directly to a Spider-Tracer target for a flying kick.'
      },
      {
        key: 'F',
        name: 'Amazing Combo',
        type: 'Ability',
        cooldown: '6s per charge / 2s internal (2 charges)',
        damage: '~55 base',
        healing: null,
        description:
          '4m spherical uppercut launching nearby enemies airborne and detonating Spider-Tracers.'
      },
      {
        key: 'Space / Passive',
        name: 'Thwip and Flip / Wall Crawl / Spider-Sense',
        type: 'Passive',
        cooldown: 'None (Spider-Sense: 10s)',
        damage: 'None',
        healing: null,
        description:
          'Grants a double jump, vertical wall-crawling, and Spider-Sense warnings for nearby enemies.'
      },
      {
        key: 'Q',
        name: 'Spectacular Spin',
        type: 'Ultimate',
        cooldown: '2800 Energy',
        damage: '~15 per hit event in 8m radius',
        healing: 'Bonus Health equal to max HP on cast',
        description:
          'Fires a storm of web-clusters around Spider-Man, slowing, damaging, and eventually stunning enemies while granting Bonus Health.'
      }
    ]
  },

  'squirrel-girl': {
    id: 'squirrel-girl',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Explosive artillery Duelist who bounces Burst Acorns around corners, roots targets with Squirrel Blockade, resets cooldowns via Mammal Bond, and sends a Squirrel Tsunami.',
    teamUps: [
      'Squirrel Missile (with Iron Man)',
      'Mammalian Bond / Squirrel Support (with Rocket Raccoon)',
      'Webbed Acorn (with Spider-Man)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Squirrel_Girl',
    abilities: [
      {
        key: 'LMB',
        name: 'Burst Acorn',
        type: 'Primary',
        cooldown: 'None',
        damage: '95 per explosion (3m radius, falloff to 60%)',
        healing: null,
        description:
          'Fires bouncing 80 m/s arced acorns (12 ammo, 1.49/s) that detonate on impact or after 2 bounces (no crits).'
      },
      {
        key: 'RMB',
        name: 'Squirrel Blockade',
        type: 'Secondary',
        cooldown: '8s',
        damage: '35 initial + Acorn Rain DoT',
        healing: null,
        description:
          'Launches a giant acorn that roots the first enemy hit for ~1.33s and triggers a slowing Acorn Rain.'
      },
      {
        key: 'Shift',
        name: 'Tail Bounce',
        type: 'Ability',
        cooldown: '8s',
        damage: 'None',
        healing: '+25 Bonus Health on cast',
        description:
          'Rockets 9m straight upward with brief midair CC immunity and Bonus Health.'
      },
      {
        key: 'E',
        name: 'Mammal Bond',
        type: 'Ability',
        cooldown: '12s',
        damage: 'None',
        healing: null,
        description:
          'Instantly reloads Burst Acorns, boosts attack/projectile speed, and allows using another ability once without triggering its cooldown.'
      },
      {
        key: 'Q',
        name: 'Unbeatable Squirrel Tsunami',
        type: 'Ultimate',
        cooldown: '2800 Energy',
        damage: '150 per hit (10s duration)',
        healing: null,
        description:
          'Summons a 300 HP horde of squirrels charging at 9 m/s that bounce off walls and track nearby enemies.'
      }
    ]
  },

  'star-lord': {
    id: 'star-lord',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'High-tempo aerial skirmisher Duelist (150 Base Health + 125 Regenerative Shield) with rapid Element Guns, invincibility dodge-reloads, and auto-aim flight ultimate.',
    teamUps: [
      'Flora Munitions (with Groot)',
      'Star-Soul (with Adam Warlock)',
      'Rocket Network (with Rocket Raccoon / Peni Parker)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Star-Lord',
    abilities: [
      {
        key: 'LMB',
        name: 'Element Guns',
        type: 'Primary',
        cooldown: 'None',
        damage: '6.5 per round (crit enabled)',
        healing: null,
        description:
          'Dual rapid-fire pistols firing 40 rounds/s (40 ammo; falloff 10m to 60% at 25m).'
      },
      {
        key: 'RMB',
        name: 'Stellar Shift',
        type: 'Secondary',
        cooldown: '5s per charge (2 charges)',
        damage: 'None',
        healing: '+25 Bonus Health (3s)',
        description:
          'Acrobatic dodge granting 0.37s invulnerability frames, instant weapon reload, and Bonus Health.'
      },
      {
        key: 'Shift',
        name: 'Rocket Propulsion',
        type: 'Ability',
        cooldown: 'Energy resource (1800 max, 300/s drain, 100/s recovery)',
        damage: 'None',
        healing: null,
        description:
          'Ignites rocket boots for limited flight and a +100% movement speed boost.'
      },
      {
        key: 'E',
        name: 'Blaster Barrage',
        type: 'Ability',
        cooldown: '12s',
        damage: '7.5 per hit (0.1s interval for 3s)',
        healing: '40% Damage Reduction while active',
        description:
          'Fires rapidly in an 8m spherical radius (falloff 4m to 80% at 8m) while gaining 40% damage reduction.'
      },
      {
        key: 'Q',
        name: 'Galactic Legend',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '6.5 per round (40 rounds/s)',
        healing: null,
        description:
          'Enters free flight for 8s (+20% speed, 70% faster reloads) with auto-locking shots up to 40m (falloff 25m to 75%).'
      }
    ]
  },

  storm: {
    id: 'storm',
    baseHp: 250,
    movementSpeed: '6 m/s (Flight)',
    overview:
      'Permanent-flight aura Duelist who switches between Tornado speed and Thunder damage buffs for her team before unleashing a massive pull-in Omega Hurricane.',
    teamUps: [
      'Gods of Thunder (with Thor)',
      'Jaws of Fate (with Jeff the Land Shark)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Storm',
    abilities: [
      {
        key: 'LMB',
        name: 'Wind Blade',
        type: 'Primary',
        cooldown: 'None',
        damage: '55–60 per round (no crits)',
        healing: null,
        description:
          'Piercing 150 m/s wind projectiles (12 ammo, 2 rounds/s; falloff 15m to 60%–75% at 30m+).'
      },
      {
        key: 'RMB',
        name: 'Bolt Rush',
        type: 'Secondary',
        cooldown: '8s',
        damage: '80',
        healing: null,
        description:
          'Launches a straight-line lightning bolt path (~40m range); Thunder stance reduces cooldown and widens radius on Wind Blade hits.'
      },
      {
        key: 'Shift',
        name: 'Weather Control',
        type: 'Ability',
        cooldown: 'None (Toggle)',
        damage: 'None',
        healing: 'Tornado damage converts to Bonus Health (up to 75)',
        description:
          '15m aura toggling Tornado (+16% self / +8% ally speed) or Thunder (+12% self / +8% ally damage).'
      },
      {
        key: 'E',
        name: 'Goddess Boost',
        type: 'Ability',
        cooldown: '15s',
        damage: '~35 per lightning strike (Thunder stance)',
        healing: null,
        description:
          'Supercharges active aura for 8s: Tornado slows enemies and increases speed; Thunder boosts damage and periodically strikes enemies with lightning.'
      },
      {
        key: 'Q',
        name: 'Omega Hurricane',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '80 per tick (2 hits/s over 5s)',
        healing: '+450 Bonus Health',
        description:
          'Transforms into a hurricane for 5s, pulling enemies into an 8m radius and dealing heavy continuous AoE damage.'
      }
    ]
  },

  'the-punisher': {
    id: 'the-punisher',
    baseHp: 300,
    movementSpeed: '6 m/s',
    overview:
      'Heavy-arsenal Duelist who swaps between his Adjudication rifle and Deliverance shotgun, anchors Culling Turret nests, and suppresses teams with Final Judgement.',
    teamUps: [
      'Infinite Punishment / Ammo Overload (with Rocket Raccoon)',
      'Blind Verdict / Bestial Hunt (with Daredevil)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/The_Punisher',
    abilities: [
      {
        key: 'LMB (1)',
        name: 'Adjudication',
        type: 'Primary',
        cooldown: 'None',
        damage: '19–20 per shot',
        healing: null,
        description:
          'Hitscan automatic rifle (40-round magazine; 100% damage up to 20m, dropping to ~85% at 40m).'
      },
      {
        key: 'LMB (2)',
        name: 'Deliverance',
        type: 'Primary',
        cooldown: 'None',
        damage: '9.5–10 per pellet (16 pellets)',
        healing: null,
        description:
          'Close-range shotgun (8 shells, 0.7s interval; 100% up to 8m, dropping to 40% at 15m).'
      },
      {
        key: 'RMB',
        name: 'Scourge Grenade',
        type: 'Secondary',
        cooldown: '8s',
        damage: '45',
        healing: null,
        description:
          'Throws a 40 m/s smoke grenade (5m radius) obscuring enemy vision while leaping 9m backward.'
      },
      {
        key: 'Shift',
        name: 'Vantage Connection',
        type: 'Ability',
        cooldown: '20s',
        damage: 'None',
        healing: null,
        description:
          'Fires a zipline hook (5m–35m, 120 m/s; up to 3 lines) allowing rapid 25 m/s movement by pressing F.'
      },
      {
        key: 'E',
        name: 'Culling Turret',
        type: 'Ability',
        cooldown: '20s',
        damage: '10–12 round + 10–12 AoE (12.5 rounds/s)',
        healing: null,
        description:
          'Deploys a 600 HP turret (200 rounds, frontal shield) firing explosive rounds in a 3m radius.'
      },
      {
        key: 'Passive',
        name: "Warrior's Gaze",
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: null,
        description:
          'Retains vision outlines of enemies who briefly slip out of direct line-of-sight.'
      },
      {
        key: 'Q',
        name: 'Final Judgement',
        type: 'Ultimate',
        cooldown: '3400 Energy',
        damage: '8/round (33.33/s Gatlings) + 50/missile (up to 8)',
        healing: null,
        description:
          'Deploys dual gatling guns and locking missiles with CC immunity and self-slow.'
      }
    ]
  },

  'winter-soldier': {
    id: 'winter-soldier',
    baseHp: 275,
    movementSpeed: '6 m/s',
    overview:
      'Aggressive bionic-arm Duelist whose abilities automatically reload his Roterstern blaster and grant Bonus Health, culminating in resettable Kraken Impact executes.',
    teamUps: [
      'Timeless Veterans (with The Punisher)',
      'Expert Instinct (with Elsa Bloodstone)'
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Winter_Soldier',
    abilities: [
      {
        key: 'LMB',
        name: 'Roterstern',
        type: 'Primary',
        cooldown: 'None',
        damage: '~80 projectile (crit) + ~40 cone splash',
        healing: null,
        description:
          '3-round blaster (180 m/s, 2.5 rounds/s; falloff 20m to 65% at 30m) dealing cone splash behind hit targets.'
      },
      {
        key: 'RMB',
        name: 'Bionic Hook',
        type: 'Secondary',
        cooldown: '15s (8s in some updates)',
        damage: '15 (projectile) + 20 (spell field)',
        healing: null,
        description:
          'Charges 0.5s–4s to launch an 80 m/s hook (10m–20m range), reeling in the first target and enemies behind them.'
      },
      {
        key: 'Shift',
        name: "Trooper's Fist",
        type: 'Ability',
        cooldown: '10–12s',
        damage: '25 (seize) + 65 (slam)',
        healing: null,
        description:
          'Dashes 9m (30 m/s), seizing enemies along the path and launching them up at the destination.'
      },
      {
        key: 'E',
        name: 'Tainted Voltage',
        type: 'Ability',
        cooldown: '6s (2 charges)',
        damage: '55',
        healing: null,
        description:
          'Fires a piercing 100 m/s electrical blast that slows by 25%–35% for 2s and knocks down flying heroes.'
      },
      {
        key: 'Passive',
        name: 'Ceaseless Charge',
        type: 'Passive',
        cooldown: 'None',
        damage: 'None',
        healing: 'Bonus Health on bionic ability use',
        description:
          'Using bionic arm abilities automatically reloads Roterstern and grants temporary Bonus Health.'
      },
      {
        key: 'Q',
        name: 'Kraken Impact',
        type: 'Ultimate',
        cooldown: '3100 Energy',
        damage: '80 + instant Cull below 15%–20% max HP',
        healing: null,
        description:
          'Leaps and slams the ground, marking enemies for Culling; culling a target resets Kraken Impact for chained slams.'
      }
    ]
  },

  wolverine: {
    id: 'wolverine',
    baseHp: 350,
    movementSpeed: '7 m/s',
    overview:
      'Relentless Vanguard-shredding melee Duelist whose Savage Claw and Last Stand scale with target max health and Berserker Rage, backed by a 90s death-defying Healing Factor.',
    teamUps: [
      'Gamma / Cosmic Fastball (with Hulk / The Thing)',
      'Blast Slash (with Cyclops)',
      "Mind's Grace (with Phoenix)"
    ],
    sourceUrl: 'https://marvelrivals.fandom.com/wiki/Wolverine',
    abilities: [
      {
        key: 'LMB',
        name: 'Savage Claw',
        type: 'Primary',
        cooldown: 'None',
        damage: '18 + 1.5% target max HP (+0.062%/Rage)',
        healing: null,
        description:
          '3.5m melee slashes (0.27s hits 1–3, 0.84s hit 4) dealing % max health damage scaled by Berserker Rage.'
      },
      {
        key: 'RMB',
        name: 'Vicious Rampage',
        type: 'Secondary',
        cooldown: '3s',
        damage: 'Dash + Claw Strike',
        healing: null,
        description:
          'Dashes forward quickly and immediately unleashes a Claw Strike to close gaps.'
      },
      {
        key: 'Shift',
        name: 'Feral Leap',
        type: 'Ability',
        cooldown: '12s',
        damage: '35 snatch + 35 smash; Berserk Strikes: 8 + 1% max HP',
        healing: null,
        description:
          'Leaps to snatch and slam an enemy (0.75s knockdown) and empowers primary into Berserk Claw Strikes (5.88/s for 5s).'
      },
      {
        key: 'E',
        name: 'Undying Animal',
        type: 'Ability',
        cooldown: '16s',
        damage: 'None',
        healing: '40% Damage Reduction for 5s',
        description:
          'Unleashes a fierce howl granting 40% damage reduction against incoming attacks for 5s.'
      },
      {
        key: 'Passive',
        name: 'Regenerative Healing Factor / Berserker Rage',
        type: 'Passive',
        cooldown: '90s (reduced by KOs/Assists)',
        damage: 'Scales Claw & Ultimate damage',
        healing: '150–300 Bonus Health on fatal blow, converting to heal',
        description:
          'Taking/dealing damage builds Rage; fatal blows trigger a cheat-death Bonus Health shield that converts remaining Bonus Health into healing.'
      },
      {
        key: 'Q',
        name: 'Last Stand',
        type: 'Ultimate',
        cooldown: '2800 Energy',
        damage: '50 knockback + 20/s snatch + 50 + 10% max HP (+0.2–0.3%/Rage)',
        healing: null,
        description:
          'Sweeps enemies airborne and crashes down (0.75s knockdown), dealing heavy % max HP Rage-scaled impact damage.'
      }
    ]
  }
};
