/**
 * Verified hero portrait image URLs mapped by hero ID from data/heroes.js.
 * Source: https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/
 * Each URL was verified to return HTTP 200 (image/png, 136x136 square avatars)
 * including with a localhost Referer header.
 */
export const HERO_PORTRAITS = {
  // Vanguard (15)
  'angela': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/angela_avatar.png',
  'captain-america': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/captain-america_avatar.png',
  'devil-dinosaur': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/devil-dinosaur_avatar.png',
  'doctor-strange': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/doctor-strange_avatar.png',
  'dracula': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/dracula_avatar.png',
  'emma-frost': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/emma-frost_avatar.png',
  'groot': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/groot_avatar.png',
  'hulk-bruce-banner': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hulk_avatar.png',
  'magneto': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magneto_avatar.png',
  'peni-parker': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/peni-parker_avatar.png',
  'rogue': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rogue_avatar.png',
  'the-hood': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-hood_avatar.png',
  'the-thing': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-thing_avatar.png',
  'thor': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/thor_avatar.png',
  'venom': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/venom_avatar.png',

  // Duelist (27)
  'black-cat': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-cat_avatar.png',
  'black-panther': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-panther_avatar.png',
  'black-widow': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/black-widow_avatar.png',
  'blade': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/blade_avatar.png',
  'cyclops': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/cyclops_avatar.png',
  'daredevil': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/daredevil_avatar.png',
  'elsa-bloodstone': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/elsa-bloodstone_avatar.png',
  'gorr-the-god-butcher': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/gorr-the-god-butcher_avatar.png',
  'hawkeye': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hawkeye_avatar.png',
  'hela': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/hela_avatar.png',
  'human-torch': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/human-torch_avatar.png',
  'iron-fist': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-fist_avatar.png',
  'iron-man': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/iron-man_avatar.png',
  'magik': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/magik_avatar.png',
  'mister-fantastic': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mister-fantastic_avatar.png',
  'moon-knight': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/moon-knight_avatar.png',
  'namor': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/namor_avatar.png',
  'phoenix': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/phoenix_avatar.png',
  'psylocke': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/psylocke_avatar.png',
  'scarlet-witch': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/scarlet-witch_avatar.png',
  'spider-man': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/spider-man_avatar.png',
  'squirrel-girl': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/squirrel-girl_avatar.png',
  'star-lord': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/star-lord_avatar.png',
  'storm': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/storm_avatar.png',
  'the-punisher': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/the-punisher_avatar.png',
  'winter-soldier': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/winter-soldier_avatar.png',
  'wolverine': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/wolverine_avatar.png',

  // Strategist (13)
  'adam-warlock': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/adam-warlock_avatar.png',
  'cloak-and-dagger': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/cloak-and-dagger_avatar.png',
  'gambit': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/gambit_avatar.png',
  'invisible-woman': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/invisible-woman_avatar.png',
  'jeff-the-land-shark': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/jeff-the-land-shark_avatar.png',
  'jubilee': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/jubilee_avatar.png',
  'loki': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/loki_avatar.png',
  'luna-snow': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/luna-snow_avatar.png',
  'mantis': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/mantis_avatar.png',
  'nightcrawler': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/nightcrawler_avatar.png',
  'rocket-raccoon': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/rocket-raccoon_avatar.png',
  'ultron': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/ultron_avatar.png',
  'white-fox': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/white-fox_avatar.png',

  // Multi-Role (1)
  'deadpool': 'https://rivalskins.com/wp-content/uploads/marvel-assets/ui/heroes/avatar/deadpool_avatar.png'
};
