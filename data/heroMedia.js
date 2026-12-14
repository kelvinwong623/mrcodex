/**
 * Verified official Marvel Rivals character media URLs and RivalsVision stats URLs
 * mapped by hero ID from data/heroes.js (56/56 heroes).
 *
 * Sources:
 * - Official Marvel Rivals YouTube channel: https://www.youtube.com/@MarvelRivals
 *   (38 Character Reveal trailers + 18 Launch Hero Countdown Showcase videos;
 *    all 56 verified via YouTube oEmbed for author "Marvel Rivals" and embeddability)
 * - Official Marvel Rivals Heroes database: https://www.marvelrivals.com/heroes/
 * - RivalsVision stats & meta analytics: https://rivalsvision.com
 *   (verified routes: /heroes, /meta, /leaderboards, /trainer)
 */

export const RIVALSVISION_BASE_URL = 'https://rivalsvision.com';
export const RIVALSVISION_HEROES_URL = 'https://rivalsvision.com/heroes';
export const RIVALSVISION_META_URL = 'https://rivalsvision.com/meta';

export const MARVEL_RIVALS_HEROES_URL = 'https://www.marvelrivals.com/heroes/';

export const HERO_VIDEOS = {
  // Vanguard (15)
  'angela': {
    title: 'Angela: The Hand of Heven Descends | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=WVc4uTJmKy4',
    embedUrl: 'https://www.youtube.com/embed/WVc4uTJmKy4'
  },
  'captain-america': {
    title: "16 days until it's time to suit up and fight for justice with Captain America! #CaptainAmerica",
    url: 'https://www.youtube.com/watch?v=eBhZJjhRz10',
    embedUrl: 'https://www.youtube.com/embed/eBhZJjhRz10'
  },
  'devil-dinosaur': {
    title: 'Devil Dinosaur: Prehistoric Powerhouse | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=1ymnCXU6iyA',
    embedUrl: 'https://www.youtube.com/embed/1ymnCXU6iyA'
  },
  'doctor-strange': {
    title: 'In 24 days, Doctor Strange will show his mastery of the mystic arts on the battlefield!',
    url: 'https://www.youtube.com/watch?v=9yKNoFsDZ9A',
    embedUrl: 'https://www.youtube.com/embed/9yKNoFsDZ9A'
  },
  'dracula': {
    title: 'Dracula: Lord of Darkness | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=qYObbMEqybE',
    embedUrl: 'https://www.youtube.com/embed/qYObbMEqybE'
  },
  'emma-frost': {
    title: 'Emma Frost: The White Queen | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=OpOhyN4zYQY',
    embedUrl: 'https://www.youtube.com/embed/OpOhyN4zYQY'
  },
  'groot': {
    title: 'Only 28 days until #Groot brings his powerful root walls to the Marvel Rivals battlefield! #Groot',
    url: 'https://www.youtube.com/watch?v=wnc-ZT1cvno',
    embedUrl: 'https://www.youtube.com/embed/wnc-ZT1cvno'
  },
  'hulk-bruce-banner': {
    title: 'Always first to the fight, the Incredible Hulk will leap into Marvel Rivals in 33 days! #Hulk',
    url: 'https://www.youtube.com/watch?v=YKYWT5ARr2A',
    embedUrl: 'https://www.youtube.com/embed/YKYWT5ARr2A'
  },
  'magneto': {
    title: 'Magneto is ready to bend time, space and steel in just 11 days! #Magneto',
    url: 'https://www.youtube.com/watch?v=L-OKnS1asDo',
    embedUrl: 'https://www.youtube.com/embed/L-OKnS1asDo'
  },
  'peni-parker': {
    title: "Peni Parker - 'SP//dr Pilot' | Character Reveal | Marvel Rivals",
    url: 'https://www.youtube.com/watch?v=DXZTdIuh8hk',
    embedUrl: 'https://www.youtube.com/embed/DXZTdIuh8hk'
  },
  'rogue': {
    title: 'Rogue: Tempted to Touch | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=-_CwYQQP21Q',
    embedUrl: 'https://www.youtube.com/embed/-_CwYQQP21Q'
  },
  'the-hood': {
    title: 'The Hood: The World is His | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=YMweqIzyB7s',
    embedUrl: 'https://www.youtube.com/embed/YMweqIzyB7s'
  },
  'the-thing': {
    title: 'The Thing: You Know What Time It Is | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=l44udAAD3Yc',
    embedUrl: 'https://www.youtube.com/embed/l44udAAD3Yc'
  },
  'thor': {
    title: '29 days until the Odinson swings into Marvel Rivals with a crack of thunder! #Thor',
    url: 'https://www.youtube.com/watch?v=29ZJpUZp298',
    embedUrl: 'https://www.youtube.com/embed/29ZJpUZp298'
  },
  'venom': {
    title: 'Venom: Lethal Protector | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=6l5jzJVP65Q',
    embedUrl: 'https://www.youtube.com/embed/6l5jzJVP65Q'
  },

  // Duelist (27)
  'black-cat': {
    title: 'Black Cat: The Master Thief| Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=qn7a5F9oJwo',
    embedUrl: 'https://www.youtube.com/embed/qn7a5F9oJwo'
  },
  'black-panther': {
    title: 'In 21 days, embrace the hunt for victory and pounce on your enemies as Black Panther! #BlackPanther',
    url: 'https://www.youtube.com/watch?v=eiBkiAhYWaY',
    embedUrl: 'https://www.youtube.com/embed/eiBkiAhYWaY'
  },
  'black-widow': {
    title: 'Black Widow: Super-Spy Sniper | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=_KZXFGCaAnw',
    embedUrl: 'https://www.youtube.com/embed/_KZXFGCaAnw'
  },
  'blade': {
    title: 'Blade: The One and Only | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=SJwI30KsqK8',
    embedUrl: 'https://www.youtube.com/embed/SJwI30KsqK8'
  },
  'cyclops': {
    title: 'Cyclops: The Fearless Leader | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=Kf3c53eX7Lg',
    embedUrl: 'https://www.youtube.com/embed/Kf3c53eX7Lg'
  },
  'daredevil': {
    title: 'Daredevil: The Man Without Fear | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=iV8lE08wGoE',
    embedUrl: 'https://www.youtube.com/embed/iV8lE08wGoE'
  },
  'elsa-bloodstone': {
    title: 'Elsa Bloodstone: The Hunter Heiress | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=-o307xgilSA',
    embedUrl: 'https://www.youtube.com/embed/-o307xgilSA'
  },
  'gorr-the-god-butcher': {
    title: 'Gorr: The God Butcher | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=_5jn4G_6rgg',
    embedUrl: 'https://www.youtube.com/embed/_5jn4G_6rgg'
  },
  'hawkeye': {
    title: 'Hawkeye: The Unmatched Sharpshooter | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=XMmZ8wuXNG0',
    embedUrl: 'https://www.youtube.com/embed/XMmZ8wuXNG0'
  },
  'hela': {
    title: "Hela - 'Queen of Hel' | Character Reveal | Marvel Rivals",
    url: 'https://www.youtube.com/watch?v=MbZidNaL5dA',
    embedUrl: 'https://www.youtube.com/embed/MbZidNaL5dA'
  },
  'human-torch': {
    title: 'Human Torch: Hottest Hero In Town | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=6ORBFXYlQ3U',
    embedUrl: 'https://www.youtube.com/embed/6ORBFXYlQ3U'
  },
  'iron-fist': {
    title: 'Iron Fist: The Immortal Weapon | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=tFBtZFAMc6M',
    embedUrl: 'https://www.youtube.com/embed/tFBtZFAMc6M'
  },
  'iron-man': {
    title: 'The Invincible Iron Man and his nanotech battlesuit fly into Marvel Rivals in just 32 days! #IronMan',
    url: 'https://www.youtube.com/watch?v=yG2TFN_S5NI',
    embedUrl: 'https://www.youtube.com/embed/yG2TFN_S5NI'
  },
  'magik': {
    title: 'In 31 days, Magik will unleash her demonic might upon the battlefield in Marvel Rivals! #Magik',
    url: 'https://www.youtube.com/watch?v=XmxqzWWqaAU',
    embedUrl: 'https://www.youtube.com/embed/XmxqzWWqaAU'
  },
  'mister-fantastic': {
    title: 'Mister Fantastic: Stretching Into Action | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=dQjjy1po-ik',
    embedUrl: 'https://www.youtube.com/embed/dQjjy1po-ik'
  },
  'moon-knight': {
    title: 'Moon Knight: Fist of Khonshu | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=IhzHbg_PrEg',
    embedUrl: 'https://www.youtube.com/embed/IhzHbg_PrEg'
  },
  'namor': {
    title: 'Flood the battlefield with waves of might as Namor in 15 days! #Namor',
    url: 'https://www.youtube.com/watch?v=ybJzUjtAg34',
    embedUrl: 'https://www.youtube.com/embed/ybJzUjtAg34'
  },
  'phoenix': {
    title: 'Phoenix: Fire and Life Incarnate | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=zsWg4h7Eiss',
    embedUrl: 'https://www.youtube.com/embed/zsWg4h7Eiss'
  },
  'psylocke': {
    title: 'Psylocke: Mutant Yokai Slayer | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=AzGcJm15XgI',
    embedUrl: 'https://www.youtube.com/embed/AzGcJm15XgI'
  },
  'scarlet-witch': {
    title: '12 days until Scarlet Witch harnesses chaotic magic to reshape reality as she pleases! #ScarletWitch',
    url: 'https://www.youtube.com/watch?v=QB2AWH7nm9M',
    embedUrl: 'https://www.youtube.com/embed/QB2AWH7nm9M'
  },
  'spider-man': {
    title: 'Spider-Man: Friendly Neighborhood | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=sP5IMuE_wCM',
    embedUrl: 'https://www.youtube.com/embed/sP5IMuE_wCM'
  },
  'squirrel-girl': {
    title: 'Squirrel Girl: The Unbeatable | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=wMxTRZhjCyU',
    embedUrl: 'https://www.youtube.com/embed/wMxTRZhjCyU'
  },
  'star-lord': {
    title: 'Equip Element Blasters to tackle threats while outsmarting enemies as Star-Lord in just 25 days!',
    url: 'https://www.youtube.com/watch?v=Ob0kltn0VIA',
    embedUrl: 'https://www.youtube.com/embed/Ob0kltn0VIA'
  },
  'storm': {
    title: 'Only 10 days until Marvel Rivals gets hit with the Goddess of the Storm! #Storm',
    url: 'https://www.youtube.com/watch?v=au742U8fCSc',
    embedUrl: 'https://www.youtube.com/embed/au742U8fCSc'
  },
  'the-punisher': {
    title: 'Take on the battlefield as a one man army as the Punisher in 18 days! #Punisher',
    url: 'https://www.youtube.com/watch?v=QLBhUZjUW_M',
    embedUrl: 'https://www.youtube.com/embed/QLBhUZjUW_M'
  },
  'winter-soldier': {
    title: '17 more days until justice prevails again with Winter Soldier! #WinterSoldier',
    url: 'https://www.youtube.com/watch?v=K3oyJ1PsE40',
    embedUrl: 'https://www.youtube.com/embed/K3oyJ1PsE40'
  },
  'wolverine': {
    title: 'Wolverine: The Best There Is | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=wUsWBsuNITg',
    embedUrl: 'https://www.youtube.com/embed/wUsWBsuNITg'
  },

  // Strategist (13)
  'adam-warlock': {
    title: 'Adam Warlock: Reborn From Light | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=Knd3PswqnpA',
    embedUrl: 'https://www.youtube.com/embed/Knd3PswqnpA'
  },
  'cloak-and-dagger': {
    title: 'Cloak & Dagger: Inseparable Bond | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=mWkajLU7fxQ',
    embedUrl: 'https://www.youtube.com/embed/mWkajLU7fxQ'
  },
  'gambit': {
    title: 'Gambit: Le Diable Blanc | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=d4yvBw1sfko',
    embedUrl: 'https://www.youtube.com/embed/d4yvBw1sfko'
  },
  'invisible-woman': {
    title: 'Invisible Woman: Unseen Force | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=MhgYIMEG1Zo',
    embedUrl: 'https://www.youtube.com/embed/MhgYIMEG1Zo'
  },
  'jeff-the-land-shark': {
    title: 'Jeff the Land Shark: Four-Legged Friend | Character Reveal Teaser | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=IUimth5L3Yc',
    embedUrl: 'https://www.youtube.com/embed/IUimth5L3Yc'
  },
  'jubilee': {
    title: 'Jubilee: The Explosive Firecracker | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=1VFYRhpIASM',
    embedUrl: 'https://www.youtube.com/embed/1VFYRhpIASM'
  },
  'loki': {
    title: 'Loki - King of Yggsgard | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=RakBPnXNGhc',
    embedUrl: 'https://www.youtube.com/embed/RakBPnXNGhc'
  },
  'luna-snow': {
    title: '6 days left until Luna Snow, the ultimate pop sensation, hits the battlefield! #LunaSnow',
    url: 'https://www.youtube.com/watch?v=JV6u9VWKrEE',
    embedUrl: 'https://www.youtube.com/embed/JV6u9VWKrEE'
  },
  'mantis': {
    title: 'Power up your team and sedate your foes as Mantis in 22 days! #Mantis',
    url: 'https://www.youtube.com/watch?v=k4A_zoeEyd0',
    embedUrl: 'https://www.youtube.com/embed/k4A_zoeEyd0'
  },
  'nightcrawler': {
    title: 'Nightcrawler: Hope and Brimstone | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=YJ9Ndcv-ZFE',
    embedUrl: 'https://www.youtube.com/embed/YJ9Ndcv-ZFE'
  },
  'rocket-raccoon': {
    title: 'Rocket Raccoon is ready to blast off in Marvel Rivals in just 30 days! #RocketRaccoon',
    url: 'https://www.youtube.com/watch?v=9BBgxJB7ciU',
    embedUrl: 'https://www.youtube.com/embed/9BBgxJB7ciU'
  },
  'ultron': {
    title: 'Ultron: A New Age Begins | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=YUSbKQO674w',
    embedUrl: 'https://www.youtube.com/embed/YUSbKQO674w'
  },
  'white-fox': {
    title: 'White Fox: The Kumiho Strikes Back | Character Reveal Trailer | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=esb1CBW2WK8',
    embedUrl: 'https://www.youtube.com/embed/esb1CBW2WK8'
  },

  // Multi-Role (1)
  'deadpool': {
    title: 'Deadpool: The Merc with a Mouth | Character Reveal | Marvel Rivals',
    url: 'https://www.youtube.com/watch?v=6Y1sQPyhz5s',
    embedUrl: 'https://www.youtube.com/embed/6Y1sQPyhz5s'
  }
};
