export const PATCH_NOTES = [
  {
    version: '20261211',
    date: '2026-12-11',
    title: 'Season 11.5 Balance Post',
    isCurrent: true,
    sourceUrl: 'https://www.marvelrivals.com/balancepost/',
    summary: [
      'Introduced new Vanguard hero Dracula alongside winter event updates.',
      'Targeted oppressive crowd control, negative status debuffs, and long-range poke across 27 heroes.',
      'Buffed Deadpool Upgrade! XP pacing across all roles and boosted Cloak & Dagger and White Fox output.'
    ],
    changes: [
      {
        heroId: 'captain-america',
        heroName: 'Captain America',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Super-Soldier Slam',
        summary: 'Removed the launch-up effect on enemies hit by Super-Soldier Slam.',
        previousValue: 'Launches enemies up on hit',
        newValue: 'Launch-up effect removed'
      },
      {
        heroId: 'captain-america',
        heroName: 'Captain America',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Sentinel Strike',
        summary: 'Increased shield throw damage.',
        previousValue: '45',
        newValue: '50'
      },
      {
        heroId: 'captain-america',
        heroName: 'Captain America',
        role: 'Vanguard',
        changeType: 'adjust',
        ability: 'Living Legend',
        summary: 'Reduced Shield Value, but halved the delay before Shield Value begins recovering after lowering the shield.',
        previousValue: '350 Shield Value; 4s recovery delay',
        newValue: '300 Shield Value; 2s recovery delay'
      },
      {
        heroId: 'captain-america',
        heroName: 'Captain America',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Thor Team-Up (Lightning Shield)',
        summary: 'Increased Lightning Shield throw damage and added homing matching standard shield throws.',
        previousValue: '45 damage; no homing',
        newValue: '50 damage; standard homing added'
      },
      {
        heroId: 'deadpool',
        heroName: 'Deadpool',
        role: 'Multi-Role',
        changeType: 'buff',
        ability: 'Upgrade!',
        summary: 'Reduced the experience required for every Upgrade! level across Vanguard, Duelist, and Strategist roles.',
        previousValue: '100% original XP requirement',
        newValue: '80% of original XP requirement'
      },
      {
        heroId: 'deadpool',
        heroName: 'Deadpool',
        role: 'Multi-Role',
        changeType: 'nerf',
        ability: 'Deadpool In Your Area',
        summary: 'Slightly reduced the visual obstruction intensity inflicted on enemies inside the area.',
        previousValue: null,
        newValue: 'Reduced enemy visual obstruction'
      },
      {
        heroId: 'deadpool',
        heroName: 'Deadpool',
        role: 'Multi-Role',
        changeType: 'buff',
        ability: 'Bunny Bounce',
        summary: 'Halved cooldown when stepping on another character\'s head (normal cast cooldown remains 6s).',
        previousValue: '6s',
        newValue: '3s (on head bounce)'
      },
      {
        heroId: 'deadpool',
        heroName: 'Deadpool',
        role: 'Multi-Role',
        changeType: 'buff',
        ability: 'Gambit Team-Up (Gumbo Chimichangas)',
        summary: 'Slightly increased the dash speed of Gumbo Chimichangas.',
        previousValue: null,
        newValue: 'Slightly increased dash speed'
      },
      {
        heroId: 'devil-dinosaur',
        heroName: 'Devil Dinosaur',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Impact Beam',
        summary: 'Removed the Slow effect applied to enemies hit by Impact Beam.',
        previousValue: 'Applies Slow on hit',
        newValue: 'Slow effect removed'
      },
      {
        heroId: 'devil-dinosaur',
        heroName: 'Devil Dinosaur',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Frenzied Feast',
        summary: 'Reduced Max Health percentage damage dealt by the first four strikes.',
        previousValue: '8% Max HP',
        newValue: '6% Max HP'
      },
      {
        heroId: 'doctor-strange',
        heroName: 'Doctor Strange',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Maelstrom of Madness',
        summary: 'Reduced damage conversion per point of Dark Magic, lowering damage at 100 Dark Magic.',
        previousValue: '1.3 per point (130 at 100)',
        newValue: '1.2 per point (120 at 100)'
      },
      {
        heroId: 'doctor-strange',
        heroName: 'Doctor Strange',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Invisible Woman / Hulk Team-Up',
        summary: 'Reduced Psionic Vortex and Gamma Maelstrom damage conversion per point of energy.',
        previousValue: '1.3 per point',
        newValue: '1.2 per point'
      },
      {
        heroId: 'peni-parker',
        heroName: 'Peni Parker',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Cyber-Webs',
        summary: 'Removed ally healing over time and movement speed boosts from Cyber-Webs.',
        previousValue: 'Grants ally HoT and speed boost',
        newValue: 'Ally healing and speed boost removed'
      },
      {
        heroId: 'peni-parker',
        heroName: 'Peni Parker',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Bionic Spider-Nest',
        summary: 'Reduced Bionic Spider-Nest health.',
        previousValue: '350',
        newValue: '300'
      },
      {
        heroId: 'peni-parker',
        heroName: 'Peni Parker',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Rocket Raccoon Team-Up (Armored Spider-Nest)',
        summary: 'Reduced Armored Spider-Nest health when paired with Rocket Raccoon.',
        previousValue: '250',
        newValue: '200'
      },
      {
        heroId: 'rogue',
        heroName: 'Rogue',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Ability Absorption',
        summary: 'Removed negative stat penalties applied to absorbed enemies (Vanguard -20 Max HP, Duelist -3% Damage Boost, Strategist -4% Healing Bonus).',
        previousValue: '-20 Max HP / -3% Dmg / -4% Heal',
        newValue: 'Absorption debuffs removed'
      },
      {
        heroId: 'rogue',
        heroName: 'Rogue',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Fatal Attraction',
        summary: 'Removed the launch-up effect on enemies hit by the first strike of Fatal Attraction.',
        previousValue: 'Launches enemies up on first strike',
        newValue: 'Launch-up effect removed'
      },
      {
        heroId: 'the-hood',
        heroName: 'The Hood',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Abyssal Veil',
        summary: 'Removed the Blind effect applied to enemies passing through Abyssal Veil.',
        previousValue: 'Applies Blind on pass-through',
        newValue: 'Blind effect removed'
      },
      {
        heroId: 'the-hood',
        heroName: 'The Hood',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Moon Knight Team-Up (Lunar Barrier)',
        summary: 'Removed damage output reduction and healing reduction debuffs applied on Lunar Barrier explosion.',
        previousValue: 'Applies damage and healing reduction',
        newValue: 'Debuffs removed'
      },
      {
        heroId: 'black-cat',
        heroName: 'Black Cat',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Faltine Flame Orb',
        summary: 'Deals 15/s continuous damage to locked-on enemies and reveals them for 3s after target lock is lost.',
        previousValue: null,
        newValue: '15/s DoT + 3s reveal after lock'
      },
      {
        heroId: 'black-cat',
        heroName: 'Black Cat',
        role: 'Duelist',
        changeType: 'adjust',
        ability: 'Mento-Fish',
        summary: 'Reduced Fortune cost, removed the area Slow effect, and added 20/s continuous damage in range.',
        previousValue: '300 Fortune; area Slow',
        newValue: '200 Fortune; 20/s DoT, Slow removed'
      },
      {
        heroId: 'black-cat',
        heroName: 'Black Cat',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Chernobog\'s Crystal',
        summary: 'Reduced Fortune cost.',
        previousValue: '300',
        newValue: '200'
      },
      {
        heroId: 'cyclops',
        heroName: 'Cyclops',
        role: 'Duelist',
        changeType: 'adjust',
        ability: 'Gambit & Phoenix Team-Ups',
        summary: 'Added passive attack speed to Kinetic Kin (+12% Optic Blast, +8% Concussive Beam) when inactive; reduced Phoenix Team-Up burn DoT.',
        previousValue: 'Phoenix Team-Up burn 14/s',
        newValue: 'Phoenix burn 10/s; +12%/+8% passive atk speed'
      },
      {
        heroId: 'daredevil',
        heroName: 'Daredevil',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Devil\'s Throw',
        summary: 'Removed the Slow effect on enemies hit and reduced single-hit damage.',
        previousValue: '30 damage + Slow',
        newValue: '25 damage; Slow removed'
      },
      {
        heroId: 'daredevil',
        heroName: 'Daredevil',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Black Widow Team-Up (Devilish Affair)',
        summary: 'Reduced Slow effect applied to enemies.',
        previousValue: '40%',
        newValue: '25%'
      },
      {
        heroId: 'gorr-the-god-butcher',
        heroName: 'Gorr the God Butcher',
        role: 'Duelist',
        changeType: 'adjust',
        ability: 'Living Abyss',
        summary: 'Reduced cast startup frames, but increased ability cooldown.',
        previousValue: '12 frames startup; 12s CD',
        newValue: '4 frames startup; 15s CD'
      },
      {
        heroId: 'hela',
        heroName: 'Hela',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Nightsword Thorn',
        summary: 'Adjusted max 75% damage falloff distance closer, reducing damage at 30m.',
        previousValue: '75% max falloff at 35m (66 at 30m)',
        newValue: '75% max falloff at 30m (60 at 30m)'
      },
      {
        heroId: 'hela',
        heroName: 'Hela',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Soul Drainer',
        summary: 'Increased ability cooldown.',
        previousValue: '10s',
        newValue: '12s'
      },
      {
        heroId: 'mister-fantastic',
        heroName: 'Mister Fantastic',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'The Thing Team-Up (Clobberin\' Research Dept.)',
        summary: 'Reduced max-charge damage, max Bonus Health, and attack range.',
        previousValue: '100 dmg; 75 Bonus HP; 20m range',
        newValue: '90 dmg; 50 Bonus HP; 15m range'
      },
      {
        heroId: 'phoenix',
        heroName: 'Phoenix',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Hela Team-Up (Circle of Life)',
        summary: 'Removed Healing Reduction, increased first-stage field size, and lowered Netherfire cooldown.',
        previousValue: '15 field size; 10s CD',
        newValue: '20 field size; 8s CD; no heal debuff'
      },
      {
        heroId: 'psylocke',
        heroName: 'Psylocke',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Psionic Crossbow',
        summary: 'Reduced single-hit base damage.',
        previousValue: '12',
        newValue: '11'
      },
      {
        heroId: 'psylocke',
        heroName: 'Psylocke',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Psi-Blade Dash',
        summary: 'Reduced dash damage.',
        previousValue: '50',
        newValue: '40'
      },
      {
        heroId: 'star-lord',
        heroName: 'Star-Lord',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Element Guns',
        summary: 'Tightened crosshair spread radius at 10m after 5 consecutive shots.',
        previousValue: '0.24m',
        newValue: '0.2m'
      },
      {
        heroId: 'star-lord',
        heroName: 'Star-Lord',
        role: 'Duelist',
        changeType: 'adjust',
        ability: 'Blaster Barrage',
        summary: 'Grants 40% Damage Reduction while casting, but increased cooldown.',
        previousValue: '8s CD; 0% DR',
        newValue: '12s CD; 40% DR while casting'
      },
      {
        heroId: 'the-punisher',
        heroName: 'The Punisher',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Adjudication & Final Judgement',
        summary: 'Increased Adjudication damage (and Daredevil Team-Up piercing round 20 to 21) and removed self-slow when not firing during Final Judgement.',
        previousValue: '19 dmg (Team-Up 20); self-slow',
        newValue: '20 dmg (Team-Up 21); no self-slow'
      },
      {
        heroId: 'winter-soldier',
        heroName: 'Winter Soldier',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Ceaseless Charge',
        summary: 'Reduced Bonus Health cap.',
        previousValue: '150',
        newValue: '100'
      },
      {
        heroId: 'cloak-and-dagger',
        heroName: 'Cloak & Dagger',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'Lightforce Dagger',
        summary: 'Increased hit damage and projectile speed.',
        previousValue: '18 dmg; 60m/s',
        newValue: '20 dmg; 80m/s'
      },
      {
        heroId: 'cloak-and-dagger',
        heroName: 'Cloak & Dagger',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'Eternal Bond',
        summary: 'Increased continuous damage dealt to enemies within range.',
        previousValue: '30/s',
        newValue: '45/s'
      },
      {
        heroId: 'gambit',
        heroName: 'Gambit',
        role: 'Strategist',
        changeType: 'adjust',
        ability: 'Ragin\' Royal Flush & Jubilee Team-Up',
        summary: 'Reduced Ult-charge acceleration and raised healing/s; Sparking Staff now refunds 1 card on a successful deflect.',
        previousValue: '20% Ult accel; 55/s heal',
        newValue: '10% Ult accel; 60/s heal; +1 card on deflect'
      },
      {
        heroId: 'invisible-woman',
        heroName: 'Invisible Woman',
        role: 'Strategist',
        changeType: 'adjust',
        ability: 'Guardian Shield',
        summary: 'Reduced shield health and recovery rate, while lowering shattered cooldown.',
        previousValue: '200 HP; 34/s recovery; 6s shattered CD',
        newValue: '150 HP; 30/s recovery; 5s shattered CD'
      },
      {
        heroId: 'invisible-woman',
        heroName: 'Invisible Woman',
        role: 'Strategist',
        changeType: 'nerf',
        ability: 'Human Torch Team-Up (Flame Shield)',
        summary: 'Reduced boost percentage, base Shield Value, and enhanced Shield Value (shattered cooldown 6s to 5s).',
        previousValue: '20% boost; 300/400 Shield',
        newValue: '12% boost; 225/300 Shield'
      },
      {
        heroId: 'invisible-woman',
        heroName: 'Invisible Woman',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'First Family',
        summary: 'Shortened stealth entry delay.',
        previousValue: '1s',
        newValue: '0.6s'
      },
      {
        heroId: 'mantis',
        heroName: 'Mantis',
        role: 'Strategist',
        changeType: 'nerf',
        ability: 'Life Energy Blast',
        summary: 'Added long-range damage falloff starting at 20m.',
        previousValue: 'No falloff',
        newValue: 'Up to 85% damage reduction at 40m'
      },
      {
        heroId: 'nightcrawler',
        heroName: 'Nightcrawler',
        role: 'Strategist',
        changeType: 'nerf',
        ability: 'Magik Team-Up (Hope & Soul)',
        summary: 'Reduced self-heal component.',
        previousValue: '40',
        newValue: '30'
      },
      {
        heroId: 'white-fox',
        heroName: 'White Fox',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'Yeowoo Guseul',
        summary: 'Increased maximum range and post-bounce projectile speed.',
        previousValue: '35m range; 80m/s bounce',
        newValue: '40m range; 100m/s bounce'
      },
      {
        heroId: 'white-fox',
        heroName: 'White Fox',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'Fox Form Awakening & Claw Strike',
        summary: 'Reduced Fox Form Awakening cooldown and expanded Claw Strike range.',
        previousValue: '15s CD; 4m Claw range',
        newValue: '12s CD; 5m Claw range'
      }
    ]
  },
  {
    version: '20261113',
    date: '2026-11-13',
    title: 'Season 11: Doomsday Balance Post',
    isCurrent: false,
    sourceUrl: 'https://www.marvelrivals.com/balancepost/',
    summary: [
      'Launched Season 11: Doomsday with new Strategist Nightcrawler.',
      'Reworked Squirrel Girl with a new rapid-fire, zero-gravity Mammal Bond mode and Acorn Rain on Squirrel Blockade.',
      'Buffed Angela\'s ground form and trimmed shield health/CC across Devil Dinosaur, Doctor Strange, Emma Frost, Luna Snow, and Ultron.'
    ],
    changes: [
      {
        heroId: 'angela',
        heroName: 'Angela',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Axes of Ichors',
        summary: 'Increased first three strikes damage and Bonus Health gained per hit in dual-axe form.',
        previousValue: '30 dmg; 50 Bonus HP',
        newValue: '35 dmg; 55 Bonus HP'
      },
      {
        heroId: 'angela',
        heroName: 'Angela',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Divine Judgement',
        summary: 'Retains Movement Speed and Bonus Health buffs for 6s after casting without remaining inside domain; increased continuous damage.',
        previousValue: '12.5/s; must stay in domain',
        newValue: '15/s; 6s buff outside domain'
      },
      {
        heroId: 'deadpool',
        heroName: 'Deadpool',
        role: 'Multi-Role',
        changeType: 'adjust',
        ability: 'The Big Test (Vanguard)',
        summary: 'Removed ally Bonus Health on cast and upgraded strikes; increased self Bonus Health and upgraded damage-to-Bonus Health ratio.',
        previousValue: '300 self / 50 ally Bonus HP; 1.0 ratio',
        newValue: '400 self Bonus HP; 1.5 ratio'
      },
      {
        heroId: 'devil-dinosaur',
        heroName: 'Devil Dinosaur',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Savage Predation',
        summary: 'Shortened control duration on hit and launch effect duration after control ends.',
        previousValue: '0.8s control; 1.5s launch',
        newValue: '0.6s control; 1.2s launch'
      },
      {
        heroId: 'devil-dinosaur',
        heroName: 'Devil Dinosaur',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Buddy Barrier & Apex Advantage',
        summary: 'Removed 15% Slow, reduced barrier duration and shield value, and lowered Bleed Bonus Health conversion.',
        previousValue: '6s; 450 HP; 15% Slow; 150% ratio',
        newValue: '4s; 400 HP; no Slow; 125% ratio'
      },
      {
        heroId: 'doctor-strange',
        heroName: 'Doctor Strange',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Shield of the Seraphim',
        summary: 'Reduced shield health pool and slowed recovery speed.',
        previousValue: '850 HP; 60/s recovery',
        newValue: '800 HP; 50/s recovery'
      },
      {
        heroId: 'emma-frost',
        heroName: 'Emma Frost',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Mind\'s Aegis',
        summary: 'Reduced shield value and recovery speed.',
        previousValue: '400 HP; 80/s recovery',
        newValue: '350 HP; 65/s recovery'
      },
      {
        heroId: 'phoenix',
        heroName: 'Phoenix',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Spark & Endsong Inferno',
        summary: 'Lowered Spark direct and AoE detonation damage; Ultimate shockwave applies fewer Spark stacks.',
        previousValue: '45 direct / 20 AoE; 2 Ult stacks',
        newValue: '40 direct / 15 AoE; 1 Ult stack'
      },
      {
        heroId: 'squirrel-girl',
        heroName: 'Squirrel Girl',
        role: 'Duelist',
        changeType: 'rework',
        ability: 'Mammal Bond & Burst Acorn',
        summary: 'Mammal Bond grants +100% Attack Speed for 5s, 150m/s zero-gravity shots at 65% Burst Acorn damage; Tail Bounce grants 25 Bonus HP; base Burst Acorn damage lowered.',
        previousValue: '110 Burst Acorn; 80m/s; 70% falloff at 3m',
        newValue: '95 Burst Acorn; 150m/s mode; 60% falloff at 3m'
      },
      {
        heroId: 'squirrel-girl',
        heroName: 'Squirrel Girl',
        role: 'Duelist',
        changeType: 'rework',
        ability: 'Squirrel Blockade',
        summary: 'Faster projectile, shorter imprison duration and lower direct damage, now spawns a 5m Acorn Rain on hit.',
        previousValue: '20-60m/s; 1.3s stun; 50 dmg',
        newValue: '60-90m/s; 0.8s stun; 25 dmg + 5m Acorn Rain'
      },
      {
        heroId: 'wolverine',
        heroName: 'Wolverine',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Feral Leap & Last Stand',
        summary: 'Increased Feral Leap cooldown and reduced high-Rage Last Stand damage scaling.',
        previousValue: '12s CD',
        newValue: '15s CD'
      },
      {
        heroId: 'adam-warlock',
        heroName: 'Adam Warlock',
        role: 'Strategist',
        changeType: 'adjust',
        ability: 'Avatar Life Stream & Storm Team-Up',
        summary: 'Lowered initial heal and doubled max bounces (total 285 to 275); Storm Team-Up Soaring Surge speed 67% to 100%, Soul Bond damage boost 12% to 8%.',
        previousValue: '95 initial heal; 2 bounces',
        newValue: '55 initial heal; 4 bounces'
      },
      {
        heroId: 'cloak-and-dagger',
        heroName: 'Cloak & Dagger',
        role: 'Strategist',
        changeType: 'adjust',
        ability: 'Dagger Storm, Darkforce Cloak & Veils',
        summary: 'Longer Dagger Storm CD and lower self-heal; higher Darkforce Cloak damage, shorter Terror Cape blind (1.5s to 1s), faster veils (20m/s to 35m/s) with 0.6s Dagger Storm CDR per hit.',
        previousValue: '12s CD; 50/s heal; 80/s Cloak',
        newValue: '15s CD; 35/s heal; 85/s Cloak; 35m/s veils'
      },
      {
        heroId: 'luna-snow',
        heroName: 'Luna Snow',
        role: 'Strategist',
        changeType: 'nerf',
        ability: 'Absolute Zero',
        summary: 'Shortened enemy freeze duration.',
        previousValue: '2.7s',
        newValue: '1.5s'
      },
      {
        heroId: 'luna-snow',
        heroName: 'Luna Snow',
        role: 'Strategist',
        changeType: 'adjust',
        ability: 'White Fox & Adam Warlock Team-Ups',
        summary: 'Removed Spirit Fox Charm, increased Spirit Fox heal/damage, and boosted Duality Dance self-heal conversion.',
        previousValue: '70 heal / 35 dmg; 25% self-convert',
        newValue: '80 heal / 45 dmg; 35% self-convert'
      },
      {
        heroId: 'ultron',
        heroName: 'Ultron',
        role: 'Strategist',
        changeType: 'nerf',
        ability: 'Imperative: Firewall',
        summary: 'Reduced ally bonus health and movement speed boost.',
        previousValue: '40 Bonus HP; 20% speed',
        newValue: '25 Bonus HP; 10% speed'
      }
    ]
  },
  {
    version: '20261009',
    date: '2026-10-09',
    title: 'Season 10.5 Balance Post',
    isCurrent: false,
    sourceUrl: 'https://www.marvelrivals.com/balancepost/',
    summary: [
      'Introduced Path to Doomsday - Avengers: Infinity War event mode alongside Season 10.5.',
      'Reworked Iron Man\'s Micro-Missile Barrage to auto-track enemies and buffed Hulk, Cyclops, Hawkeye, Phoenix, and Magneto.',
      'Toned down Gorr the God Butcher following his Season 10 debut and trimmed Devil Dinosaur\'s base health.'
    ],
    changes: [
      {
        heroId: 'devil-dinosaur',
        heroName: 'Devil Dinosaur',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Base Health',
        summary: 'Reduced Devil Dinosaur\'s base health.',
        previousValue: '850',
        newValue: '825'
      },
      {
        heroId: 'hulk-bruce-banner',
        heroName: 'Hulk (Bruce Banner)',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Gamma Ray Gun & Gamma Grenade',
        summary: 'Increased Banner Gamma Ray Gun projectile speed and self-hit Gamma Grenade energy gain.',
        previousValue: '80m/s; 50 gamma',
        newValue: '120m/s; 100 gamma'
      },
      {
        heroId: 'hulk-bruce-banner',
        heroName: 'Hulk (Bruce Banner)',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Unstoppable & Wolverine Team-Up',
        summary: 'Raised Unstoppable HP trigger threshold, reduced cooldown, and increased Furious attack and movement speed boosts.',
        previousValue: '300 HP; 60s CD; 20% boosts',
        newValue: '400 HP; 45s CD; 25% boosts'
      },
      {
        heroId: 'magneto',
        heroName: 'Magneto',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Emma Frost Team-Up (Magnetic Resonance)',
        summary: 'Increased magnetic projection damage and maximum duration.',
        previousValue: '45% dmg; 5s duration',
        newValue: '50% dmg; 6s duration'
      },
      {
        heroId: 'cyclops',
        heroName: 'Cyclops',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Optic Blast, Ruby Rage & Gambit Team-Up',
        summary: 'Increased Optic Blast hit damage and Ricochet Force CDR, lowered Ruby Rage Ult cost, and extended Kinetic Kin duration (6s to 8s).',
        previousValue: '22 dmg; 0.25s CDR; 3700 Ult',
        newValue: '23 dmg; 0.3s CDR; 3400 Ult'
      },
      {
        heroId: 'gorr-the-god-butcher',
        heroName: 'Gorr the God Butcher',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Shadow Scythe, Shockwave & Ult',
        summary: 'Reduced Shadow Scythe and Shockwave damage, shortened Twilight of the Gods duration, and slowed Living Abyss speed (CD 15s to 12s).',
        previousValue: '55+2% Scythe; 60 Shockwave; 12s Ult; 13m/s',
        newValue: '50+2% Scythe; 55 Shockwave; 10s Ult; 10m/s'
      },
      {
        heroId: 'hawkeye',
        heroName: 'Hawkeye',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Piercing & Hypersonic Arrow',
        summary: 'Increased Piercing Arrow speed, widened Hypersonic Arrow field, buffed Psionic Arrow (32 to 33), and added self-heal to Moonlit Slash Team-Up.',
        previousValue: '130-195m/s; 3m width',
        newValue: '140-210m/s; 5m width'
      },
      {
        heroId: 'iron-man',
        heroName: 'Iron Man',
        role: 'Duelist',
        changeType: 'rework',
        ability: 'Micro-Missile Barrage & Thor Team-Up',
        summary: 'Missiles auto-track enemies (max 5 per target) with 60m/s speed and lowered damage; Thor Team-Up Unibeam outer ring damage increased (70/s to 80/s; Overdrive 85/s to 90/s).',
        previousValue: '20 base / 15 overdrive dmg; 15m/s',
        newValue: '10 homing dmg; 60m/s; 80/s-90/s Unibeam'
      },
      {
        heroId: 'phoenix',
        heroName: 'Phoenix',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Cosmic Flames & Sparks',
        summary: 'Increased shot and Spark damage, replaced self-heal with 5 Bonus HP (25 cap), Ult applies 2 Sparks, and Hela Team-Up CD reduced (12s to 10s).',
        previousValue: '60 shot; 40/15 Spark; 1 Ult stack',
        newValue: '65 shot; 45/20 Spark; 2 Ult stacks'
      },
      {
        heroId: 'scarlet-witch',
        heroName: 'Scarlet Witch',
        role: 'Duelist',
        changeType: 'nerf',
        ability: 'Chthonian Burst',
        summary: 'Reduced single-shot spell field damage.',
        previousValue: '40',
        newValue: '35'
      },
      {
        heroId: 'jubilee',
        heroName: 'Jubilee',
        role: 'Strategist',
        changeType: 'adjust',
        ability: 'Sparking Sprint & Firework Finale',
        summary: 'Added 25/s self-heal during sprint, boosted Ult healing, and added Blade Team-Up 15/s ally heal (6s), while shortening Dazzling Detonation Blind.',
        previousValue: '150/s Ult; 1.5s Blind',
        newValue: '180/s Ult; 0.8s Blind; 25/s self-heal'
      }
    ]
  },
  {
    version: '20260911',
    date: '2026-09-11',
    title: 'Season 10: Butcher\'s Blasphemy Balance Post',
    isCurrent: false,
    sourceUrl: 'https://www.marvelrivals.com/balancepost/',
    summary: [
      'Launched Season 10 with new Duelist Gorr the God Butcher.',
      'Reworked Scarlet Witch around Chaos Mark interactions and the new Scarlet Hex shockwave ability.',
      'Lowered global Strategist Ultimate energy conversion rates and tuned The Hood, Black Cat, Doctor Strange, and Wolverine.'
    ],
    changes: [
      {
        heroId: null,
        heroName: 'General (Strategists)',
        role: 'System',
        changeType: 'nerf',
        ability: 'Ultimate Energy Conversion',
        summary: 'Reduced healing-to-energy and damage-to-energy conversion rates for Strategist Ultimates.',
        previousValue: '70% healing / 55% damage',
        newValue: '65% healing / 50% damage'
      },
      {
        heroId: 'doctor-strange',
        heroName: 'Doctor Strange',
        role: 'Vanguard',
        changeType: 'buff',
        ability: 'Daggers of Denak & Hulk Team-Up',
        summary: 'Increased Daggers of Denak projectile speed, shortened cast interval, and removed Hulk Team-Up Gamma Maelstrom damage falloff.',
        previousValue: '60m/s; 0.9s interval',
        newValue: '80m/s; 0.8s interval'
      },
      {
        heroId: 'the-hood',
        heroName: 'The Hood',
        role: 'Vanguard',
        changeType: 'nerf',
        ability: 'Base Health & Kit Survivability',
        summary: 'Lowered base health, increased Mantle of Oblivion cooldown, and reduced Abyssal Veil DR and Demon of the End Bonus HP conversion.',
        previousValue: '600 HP; 10s CD; 35% DR; 60% Ult',
        newValue: '550 HP; 12s CD; 20% DR; 50% Ult'
      },
      {
        heroId: 'black-cat',
        heroName: 'Black Cat',
        role: 'Duelist',
        changeType: 'adjust',
        ability: 'Phantom Pursuit & Helmet of Hades',
        summary: 'Replaced invincibility with 50% DR + Unstoppable and reduced Fortune cost/gain (300/150 to 250/125); Helmet duration increased (2s to 3s) with visible trail; Black Panther Team-Up grants 50 Fortune/hit (100 cap).',
        previousValue: 'Invincible; 300 cost; 2s Helmet',
        newValue: '50% DR; 250 cost; 3s Helmet + trail'
      },
      {
        heroId: 'scarlet-witch',
        heroName: 'Scarlet Witch',
        role: 'Duelist',
        changeType: 'rework',
        ability: 'Chaos Mark Rework (Scarlet Hex & Kit)',
        summary: 'Added Scarlet Hex (40 dmg, applies Chaos Mark), buffed Chthonian Burst (0.5s to 0.4s; 160 to 200 DPS), reworked Dark Seal (0.3s stun + 20/s + 30% slow), adjusted Reality Erasure wind-up (50-80 over 4s), and lowered Chaos Control (85/s to 75/s) & Mystic Projection speed (50% to 35%).',
        previousValue: '0.5s Burst; 85/s Chaos; 50% Projection',
        newValue: '0.4s Burst; 75/s Chaos; 35% Projection; Scarlet Hex'
      },
      {
        heroId: 'wolverine',
        heroName: 'Wolverine',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Savage Claw',
        summary: 'Increased base damage per hit and Rage percentage damage scaling; reduced Elsa Bloodstone Team-Up Ceaseless Charge Bonus Health (70 to 55).',
        previousValue: '15 base; 1.5% + 0.057% per Rage',
        newValue: '18 base; 1.5% + 0.062% per Rage'
      }
    ]
  },
  {
    version: '20260807',
    date: '2026-08-07',
    title: 'Season 9.5 Balance Post',
    isCurrent: false,
    sourceUrl: 'https://www.marvelrivals.com/balancepost/',
    summary: [
      'Launched Season 9.5 with new Vanguard hero The Hood.',
      'Reworked Peni Parker\'s Cyber-Web Snare into a 2-charge slow/stacking immobilize ability.',
      'Buffed Wolverine\'s Berserker Rage economy, Moon Knight\'s bounce damage, Jubilee, Loki, and White Fox.'
    ],
    changes: [
      {
        heroId: 'peni-parker',
        heroName: 'Peni Parker',
        role: 'Vanguard',
        changeType: 'rework',
        ability: 'Cyber-Web Snare & Cyber-Webs',
        summary: 'Converted Cyber-Web Snare to 2 charges applying a 30% Slow (1s) and immobilizing for 0.7s on a second Web-Tracer stack; lowered self Bonus Health cap.',
        previousValue: 'Single-cast stun; 200 Bonus HP cap',
        newValue: '2 charges (2-stack 0.7s stun); 150 cap'
      },
      {
        heroId: 'moon-knight',
        heroName: 'Moon Knight',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Crescent Dart, Moon Blade & Cloak & Dagger Team-Up',
        summary: 'Reduced bounce damage decay; lowered Luminous Moon CD (15s to 12s), increased dash (0.3s/12m to 0.35s/15m), and added 20/s 3s post-phase heal.',
        previousValue: '30% bounce decay; 15s Team-Up CD',
        newValue: '20% bounce decay; 12s CD + 20/s heal'
      },
      {
        heroId: 'wolverine',
        heroName: 'Wolverine',
        role: 'Duelist',
        changeType: 'buff',
        ability: 'Berserker Rage',
        summary: 'Increased Rage gained per hit taken, extended decay delay, and slowed max Rage decay rate.',
        previousValue: '5 Rage/hit; 4s delay; 15/s decay',
        newValue: '8 Rage/hit; 5s delay; 10/s decay'
      },
      {
        heroId: 'jubilee',
        heroName: 'Jubilee',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'Energy Plasmoids',
        summary: 'Increased single-hit damage and single-hit healing.',
        previousValue: '10 dmg / 14 heal',
        newValue: '11 dmg / 15 heal'
      },
      {
        heroId: 'loki',
        heroName: 'Loki',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'Mystical Missile',
        summary: 'Increased projectile speed.',
        previousValue: '100 m/s',
        newValue: '120 m/s'
      },
      {
        heroId: 'white-fox',
        heroName: 'White Fox',
        role: 'Strategist',
        changeType: 'buff',
        ability: 'Kumiho Unleashed',
        summary: 'Reduced Ultimate energy cost and automatically grants Blessed By The Nine to allies within 10m for 3s on activation.',
        previousValue: '4800',
        newValue: '4300 + 10m auto-bless'
      }
    ]
  }
];
