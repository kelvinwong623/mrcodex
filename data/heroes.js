export const ROLES = ['Vanguard', 'Duelist', 'Strategist'];

export const ROLE_META = {
  Vanguard: {
    label: 'Vanguard',
    short: 'Tank / Frontline',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.14)',
    border: 'rgba(56, 189, 248, 0.45)'
  },
  Duelist: {
    label: 'Duelist',
    short: 'Damage / DPS',
    color: '#fb7185',
    bg: 'rgba(251, 113, 133, 0.14)',
    border: 'rgba(251, 113, 133, 0.45)'
  },
  Strategist: {
    label: 'Strategist',
    short: 'Support / Healer',
    color: '#34d399',
    bg: 'rgba(52, 211, 153, 0.14)',
    border: 'rgba(52, 211, 153, 0.45)'
  },
  'Multi-Role': {
    label: 'Multi-Role',
    short: 'Flex / All Roles',
    color: '#facc15',
    bg: 'rgba(250, 204, 21, 0.14)',
    border: 'rgba(250, 204, 21, 0.45)'
  }
};

function makeHero(name, role, roles = [role]) {
  const id = name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  const words = name.replace(/[()&]/g, ' ').trim().split(/\s+/);
  const initials =
    words.length >= 2
      ? (words[0][0] + words[1][0]).toUpperCase()
      : name.slice(0, 2).toUpperCase();
  return { id, name, role, roles, initials };
}

export const HEROES = [
  // Vanguard (15)
  makeHero('Angela', 'Vanguard'),
  makeHero('Captain America', 'Vanguard'),
  makeHero('Devil Dinosaur', 'Vanguard'),
  makeHero('Doctor Strange', 'Vanguard'),
  makeHero('Dracula', 'Vanguard'),
  makeHero('Emma Frost', 'Vanguard'),
  makeHero('Groot', 'Vanguard'),
  makeHero('Hulk (Bruce Banner)', 'Vanguard'),
  makeHero('Magneto', 'Vanguard'),
  makeHero('Peni Parker', 'Vanguard'),
  makeHero('Rogue', 'Vanguard'),
  makeHero('The Hood', 'Vanguard'),
  makeHero('The Thing', 'Vanguard'),
  makeHero('Thor', 'Vanguard'),
  makeHero('Venom', 'Vanguard'),

  // Duelist (27)
  makeHero('Black Cat', 'Duelist'),
  makeHero('Black Panther', 'Duelist'),
  makeHero('Black Widow', 'Duelist'),
  makeHero('Blade', 'Duelist'),
  makeHero('Cyclops', 'Duelist'),
  makeHero('Daredevil', 'Duelist'),
  makeHero('Elsa Bloodstone', 'Duelist'),
  makeHero('Gorr the God Butcher', 'Duelist'),
  makeHero('Hawkeye', 'Duelist'),
  makeHero('Hela', 'Duelist'),
  makeHero('Human Torch', 'Duelist'),
  makeHero('Iron Fist', 'Duelist'),
  makeHero('Iron Man', 'Duelist'),
  makeHero('Magik', 'Duelist'),
  makeHero('Mister Fantastic', 'Duelist'),
  makeHero('Moon Knight', 'Duelist'),
  makeHero('Namor', 'Duelist'),
  makeHero('Phoenix', 'Duelist'),
  makeHero('Psylocke', 'Duelist'),
  makeHero('Scarlet Witch', 'Duelist'),
  makeHero('Spider-Man', 'Duelist'),
  makeHero('Squirrel Girl', 'Duelist'),
  makeHero('Star-Lord', 'Duelist'),
  makeHero('Storm', 'Duelist'),
  makeHero('The Punisher', 'Duelist'),
  makeHero('Winter Soldier', 'Duelist'),
  makeHero('Wolverine', 'Duelist'),

  // Strategist (13)
  makeHero('Adam Warlock', 'Strategist'),
  makeHero('Cloak & Dagger', 'Strategist'),
  makeHero('Gambit', 'Strategist'),
  makeHero('Invisible Woman', 'Strategist'),
  makeHero('Jeff the Land Shark', 'Strategist'),
  makeHero('Jubilee', 'Strategist'),
  makeHero('Loki', 'Strategist'),
  makeHero('Luna Snow', 'Strategist'),
  makeHero('Mantis', 'Strategist'),
  makeHero('Nightcrawler', 'Strategist'),
  makeHero('Rocket Raccoon', 'Strategist'),
  makeHero('Ultron', 'Strategist'),
  makeHero('White Fox', 'Strategist'),

  // Multi-Role (1)
  makeHero('Deadpool', 'Multi-Role', ['Vanguard', 'Duelist', 'Strategist'])
];

export const HERO_BY_ID = Object.fromEntries(HEROES.map((h) => [h.id, h]));
