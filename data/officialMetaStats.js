import { HERO_BY_ID } from './heroes.js';

/**
 * Official NetEase Marvel Rivals Hero Hot List & Team Composition statistics.
 * Extracted from https://www.marvelrivals.com/heroes_data/ (https://www.marvelrivals.com/pc/gw/20261012144108/js/index_f87d0c3b.js).
 * Snapshot updatedAt: 2026-12-08T10:23:30+00:00 | gameVersion: S11-1-2026.11.13
 * Note: Heroes released after this snapshot (dracula) are omitted from stats maps.
 */

export const OFFICIAL_META_INFO = {
  "updatedAt": "2026-12-08T10:23:30+00:00",
  "gameVersion": "S11-1-2026.11.13",
  "dataPeriod": "2026-11-13 ~ 2026-12-08 UTC",
  "periodStart": "2026-11-13T00:00:00Z",
  "periodEnd": "2026-12-07T00:00:00Z",
  "sourceUrl": "https://www.marvelrivals.com/heroes_data/",
  "sourceLabel": "Official Marvel Rivals Hero Hot List",
  "lineupsUrl": "https://www.marvelrivals.com/lineups/index.html",
  "heroCount": 55,
  "rosterCount": 56,
  "missingHeroes": [
    "dracula"
  ]
};

export const OFFICIAL_RANK_TIERS = [
  {
    "key": "all",
    "label": "All Ranks"
  },
  {
    "key": "bronze",
    "label": "Bronze"
  },
  {
    "key": "silver",
    "label": "Silver"
  },
  {
    "key": "gold",
    "label": "Gold"
  },
  {
    "key": "platinum",
    "label": "Platinum"
  },
  {
    "key": "diamond",
    "label": "Diamond"
  },
  {
    "key": "grandmaster",
    "label": "Grandmaster"
  },
  {
    "key": "celestial-plus",
    "label": "Celestial & Above"
  }
];

export const OFFICIAL_HERO_STATS = {
  "pc": {
    "all": {
      "adam-warlock": {
        "pickRate": 1.24,
        "winRate": 51.85,
        "banRate": 0.21,
        "tier": "B"
      },
      "angela": {
        "pickRate": 3.48,
        "winRate": 53.94,
        "banRate": 5.85,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.1,
        "winRate": 51.85,
        "banRate": 2.27,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 2.03,
        "winRate": 52.05,
        "banRate": 14.05,
        "tier": "A"
      },
      "black-widow": {
        "pickRate": 2.13,
        "winRate": 47.31,
        "banRate": 0.82,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.05,
        "winRate": 49.92,
        "banRate": 1.04,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 1.9,
        "winRate": 52.91,
        "banRate": 0.24,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 12.68,
        "winRate": 47.06,
        "banRate": 4.35,
        "tier": "B"
      },
      "cyclops": {
        "pickRate": 5.87,
        "winRate": 46.18,
        "banRate": 2.48,
        "tier": "C"
      },
      "daredevil": {
        "pickRate": 2.28,
        "winRate": 54.49,
        "banRate": 11.46,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 2.44,
        "winRate": 47.8,
        "banRate": 0.7,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.47,
            "winRate": 46.88
          },
          "Duelist": {
            "pickRate": 1.36,
            "winRate": 48.71
          },
          "Strategist": {
            "pickRate": 3.48,
            "winRate": 48.11
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 5.51,
        "winRate": 52.08,
        "banRate": 59.84,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 16.9,
        "winRate": 50.14,
        "banRate": 1.62,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 2.52,
        "winRate": 47.13,
        "banRate": 20.03,
        "tier": "B"
      },
      "emma-frost": {
        "pickRate": 13.54,
        "winRate": 49.14,
        "banRate": 21.79,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 8.96,
        "winRate": 49.13,
        "banRate": 27.57,
        "tier": "S"
      },
      "gorr-the-god-butcher": {
        "pickRate": 3.48,
        "winRate": 55.14,
        "banRate": 11.06,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.78,
        "winRate": 51.61,
        "banRate": 5.11,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 1.85,
        "winRate": 49.91,
        "banRate": 0.77,
        "tier": "B"
      },
      "hela": {
        "pickRate": 6.2,
        "winRate": 51.92,
        "banRate": 18.54,
        "tier": "S"
      },
      "hulk-bruce-banner": {
        "pickRate": 4.15,
        "winRate": 54.89,
        "banRate": 1.22,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.25,
        "winRate": 52.96,
        "banRate": 0.84,
        "tier": "A"
      },
      "invisible-woman": {
        "pickRate": 12.49,
        "winRate": 50.22,
        "banRate": 3.12,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 2.49,
        "winRate": 51.68,
        "banRate": 1.98,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 2.8,
        "winRate": 51.2,
        "banRate": 1.27,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 6.04,
        "winRate": 48.1,
        "banRate": 0.58,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 14.34,
        "winRate": 50.65,
        "banRate": 2.66,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.86,
        "winRate": 50.32,
        "banRate": 0.44,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 8.99,
        "winRate": 47.72,
        "banRate": 0.73,
        "tier": "B"
      },
      "magik": {
        "pickRate": 3.61,
        "winRate": 56.96,
        "banRate": 3.54,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 12.35,
        "winRate": 48.44,
        "banRate": 2.62,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.44,
        "winRate": 55.55,
        "banRate": 0.27,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 2.48,
        "winRate": 53.21,
        "banRate": 0.58,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 4.75,
        "winRate": 47.71,
        "banRate": 2.08,
        "tier": "C"
      },
      "namor": {
        "pickRate": 6.86,
        "winRate": 46.19,
        "banRate": 10.93,
        "tier": "B"
      },
      "nightcrawler": {
        "pickRate": 12.09,
        "winRate": 50.26,
        "banRate": 4.96,
        "tier": "A"
      },
      "peni-parker": {
        "pickRate": 4.02,
        "winRate": 56.85,
        "banRate": 43.94,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 4.25,
        "winRate": 47.98,
        "banRate": 39.19,
        "tier": "A"
      },
      "psylocke": {
        "pickRate": 3.78,
        "winRate": 52.99,
        "banRate": 16.84,
        "tier": "S"
      },
      "rocket-raccoon": {
        "pickRate": 6.42,
        "winRate": 54.91,
        "banRate": 0.4,
        "tier": "S+"
      },
      "rogue": {
        "pickRate": 5.58,
        "winRate": 52.44,
        "banRate": 2.59,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 9.22,
        "winRate": 51.23,
        "banRate": 8.11,
        "tier": "A"
      },
      "spider-man": {
        "pickRate": 5.44,
        "winRate": 52.4,
        "banRate": 30.51,
        "tier": "S+"
      },
      "squirrel-girl": {
        "pickRate": 3.66,
        "winRate": 44.43,
        "banRate": 1.95,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.69,
        "winRate": 50.35,
        "banRate": 0.8,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.34,
        "winRate": 55.62,
        "banRate": 0.25,
        "tier": "A"
      },
      "the-hood": {
        "pickRate": 11.14,
        "winRate": 50.41,
        "banRate": 2.61,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.79,
        "winRate": 45.32,
        "banRate": 2.47,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 4.23,
        "winRate": 45.93,
        "banRate": 3.09,
        "tier": "C"
      },
      "thor": {
        "pickRate": 4.98,
        "winRate": 53.07,
        "banRate": 1.07,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 1.85,
        "winRate": 55.84,
        "banRate": 0.23,
        "tier": "S"
      },
      "venom": {
        "pickRate": 5.96,
        "winRate": 51.43,
        "banRate": 2.15,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 7.13,
        "winRate": 47.88,
        "banRate": 0.45,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 8.36,
        "winRate": 48.82,
        "banRate": 22.12,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 1.37,
        "winRate": 45.94,
        "banRate": 1.15,
        "tier": "C"
      }
    },
    "bronze": {
      "adam-warlock": {
        "pickRate": 0.98,
        "winRate": 51.78,
        "banRate": 0.0,
        "tier": "A"
      },
      "angela": {
        "pickRate": 2.4,
        "winRate": 52.36,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 0.81,
        "winRate": 51.92,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-panther": {
        "pickRate": 1.13,
        "winRate": 53.4,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-widow": {
        "pickRate": 2.11,
        "winRate": 46.45,
        "banRate": 0.0,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.03,
        "winRate": 53.09,
        "banRate": 0.0,
        "tier": "A"
      },
      "captain-america": {
        "pickRate": 2.4,
        "winRate": 50.0,
        "banRate": 0.0,
        "tier": "B"
      },
      "cloak-and-dagger": {
        "pickRate": 12.39,
        "winRate": 48.78,
        "banRate": 0.0,
        "tier": "A"
      },
      "cyclops": {
        "pickRate": 6.47,
        "winRate": 48.14,
        "banRate": 0.0,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 1.31,
        "winRate": 50.98,
        "banRate": 0.0,
        "tier": "B"
      },
      "deadpool": {
        "pickRate": 2.78,
        "winRate": 47.11,
        "banRate": 0.0,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 3.98,
            "winRate": 44.89
          },
          "Duelist": {
            "pickRate": 1.31,
            "winRate": 45.87
          },
          "Strategist": {
            "pickRate": 3.05,
            "winRate": 50.55
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 12.37,
        "winRate": 50.92,
        "banRate": 0.0,
        "tier": "S"
      },
      "doctor-strange": {
        "pickRate": 10.58,
        "winRate": 50.58,
        "banRate": 0.0,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 2.14,
        "winRate": 46.34,
        "banRate": 0.0,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 12.32,
        "winRate": 49.96,
        "banRate": 0.0,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 9.8,
        "winRate": 48.02,
        "banRate": 0.0,
        "tier": "B"
      },
      "gorr-the-god-butcher": {
        "pickRate": 5.2,
        "winRate": 57.35,
        "banRate": 0.0,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.1,
        "winRate": 48.04,
        "banRate": 0.0,
        "tier": "B"
      },
      "hawkeye": {
        "pickRate": 1.87,
        "winRate": 47.39,
        "banRate": 0.0,
        "tier": "C"
      },
      "hela": {
        "pickRate": 4.27,
        "winRate": 52.02,
        "banRate": 0.0,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 2.51,
        "winRate": 51.19,
        "banRate": 0.0,
        "tier": "A"
      },
      "human-torch": {
        "pickRate": 0.96,
        "winRate": 46.0,
        "banRate": 0.0,
        "tier": "C"
      },
      "invisible-woman": {
        "pickRate": 7.8,
        "winRate": 49.2,
        "banRate": 0.0,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 1.48,
        "winRate": 51.48,
        "banRate": 0.0,
        "tier": "B"
      },
      "iron-man": {
        "pickRate": 4.09,
        "winRate": 50.67,
        "banRate": 0.0,
        "tier": "A"
      },
      "jeff-the-land-shark": {
        "pickRate": 8.95,
        "winRate": 45.61,
        "banRate": 0.0,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 16.05,
        "winRate": 51.25,
        "banRate": 0.0,
        "tier": "S+"
      },
      "loki": {
        "pickRate": 1.89,
        "winRate": 47.31,
        "banRate": 0.0,
        "tier": "C"
      },
      "luna-snow": {
        "pickRate": 6.29,
        "winRate": 49.7,
        "banRate": 0.0,
        "tier": "A"
      },
      "magik": {
        "pickRate": 2.8,
        "winRate": 55.81,
        "banRate": 0.0,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 8.64,
        "winRate": 49.56,
        "banRate": 0.0,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.39,
        "winRate": 53.75,
        "banRate": 0.0,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 1.62,
        "winRate": 54.07,
        "banRate": 0.0,
        "tier": "S"
      },
      "moon-knight": {
        "pickRate": 5.98,
        "winRate": 49.09,
        "banRate": 0.0,
        "tier": "B"
      },
      "namor": {
        "pickRate": 5.6,
        "winRate": 49.81,
        "banRate": 0.0,
        "tier": "A"
      },
      "nightcrawler": {
        "pickRate": 15.81,
        "winRate": 49.93,
        "banRate": 0.0,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 8.26,
        "winRate": 55.81,
        "banRate": 0.0,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 4.58,
        "winRate": 47.33,
        "banRate": 0.0,
        "tier": "B"
      },
      "psylocke": {
        "pickRate": 3.42,
        "winRate": 49.83,
        "banRate": 0.0,
        "tier": "B"
      },
      "rocket-raccoon": {
        "pickRate": 4.25,
        "winRate": 54.32,
        "banRate": 0.0,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 6.47,
        "winRate": 51.51,
        "banRate": 0.0,
        "tier": "S"
      },
      "scarlet-witch": {
        "pickRate": 13.21,
        "winRate": 52.68,
        "banRate": 0.0,
        "tier": "S+"
      },
      "spider-man": {
        "pickRate": 5.41,
        "winRate": 52.33,
        "banRate": 0.0,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 6.87,
        "winRate": 46.07,
        "banRate": 0.0,
        "tier": "B"
      },
      "star-lord": {
        "pickRate": 3.17,
        "winRate": 46.8,
        "banRate": 0.0,
        "tier": "C"
      },
      "storm": {
        "pickRate": 1.26,
        "winRate": 52.54,
        "banRate": 0.0,
        "tier": "A"
      },
      "the-hood": {
        "pickRate": 12.63,
        "winRate": 48.8,
        "banRate": 0.0,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 5.38,
        "winRate": 46.13,
        "banRate": 0.0,
        "tier": "B"
      },
      "the-thing": {
        "pickRate": 3.14,
        "winRate": 48.52,
        "banRate": 0.0,
        "tier": "B"
      },
      "thor": {
        "pickRate": 4.44,
        "winRate": 52.95,
        "banRate": 0.0,
        "tier": "S"
      },
      "ultron": {
        "pickRate": 2.13,
        "winRate": 58.94,
        "banRate": 0.0,
        "tier": "S+"
      },
      "venom": {
        "pickRate": 6.76,
        "winRate": 49.74,
        "banRate": 0.0,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 8.22,
        "winRate": 50.66,
        "banRate": 0.0,
        "tier": "A"
      },
      "winter-soldier": {
        "pickRate": 4.73,
        "winRate": 51.44,
        "banRate": 0.0,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 0.77,
        "winRate": 43.26,
        "banRate": 0.0,
        "tier": "C"
      }
    },
    "silver": {
      "adam-warlock": {
        "pickRate": 1.03,
        "winRate": 52.61,
        "banRate": 0.0,
        "tier": "A"
      },
      "angela": {
        "pickRate": 2.52,
        "winRate": 53.53,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 0.9,
        "winRate": 52.7,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-panther": {
        "pickRate": 1.5,
        "winRate": 56.15,
        "banRate": 0.0,
        "tier": "S"
      },
      "black-widow": {
        "pickRate": 1.92,
        "winRate": 48.37,
        "banRate": 0.0,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.09,
        "winRate": 51.26,
        "banRate": 0.0,
        "tier": "A"
      },
      "captain-america": {
        "pickRate": 1.96,
        "winRate": 50.38,
        "banRate": 0.0,
        "tier": "B"
      },
      "cloak-and-dagger": {
        "pickRate": 13.27,
        "winRate": 47.98,
        "banRate": 0.0,
        "tier": "A"
      },
      "cyclops": {
        "pickRate": 6.3,
        "winRate": 47.46,
        "banRate": 0.0,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 1.45,
        "winRate": 54.57,
        "banRate": 0.0,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 2.49,
        "winRate": 47.96,
        "banRate": 0.0,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 3.03,
            "winRate": 46.01
          },
          "Duelist": {
            "pickRate": 1.12,
            "winRate": 47.85
          },
          "Strategist": {
            "pickRate": 3.33,
            "winRate": 49.76
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 12.83,
        "winRate": 50.17,
        "banRate": 0.0,
        "tier": "S"
      },
      "doctor-strange": {
        "pickRate": 12.38,
        "winRate": 50.49,
        "banRate": 0.0,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 2.0,
        "winRate": 47.25,
        "banRate": 0.0,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 13.31,
        "winRate": 49.5,
        "banRate": 0.0,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 8.97,
        "winRate": 47.69,
        "banRate": 0.0,
        "tier": "B"
      },
      "gorr-the-god-butcher": {
        "pickRate": 4.92,
        "winRate": 55.26,
        "banRate": 0.0,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.27,
        "winRate": 49.47,
        "banRate": 0.0,
        "tier": "B"
      },
      "hawkeye": {
        "pickRate": 1.66,
        "winRate": 49.87,
        "banRate": 0.0,
        "tier": "B"
      },
      "hela": {
        "pickRate": 5.02,
        "winRate": 52.95,
        "banRate": 0.0,
        "tier": "S"
      },
      "hulk-bruce-banner": {
        "pickRate": 2.49,
        "winRate": 52.84,
        "banRate": 0.0,
        "tier": "A"
      },
      "human-torch": {
        "pickRate": 0.9,
        "winRate": 50.35,
        "banRate": 0.0,
        "tier": "B"
      },
      "invisible-woman": {
        "pickRate": 8.4,
        "winRate": 49.58,
        "banRate": 0.0,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 1.52,
        "winRate": 51.73,
        "banRate": 0.0,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 3.54,
        "winRate": 50.51,
        "banRate": 0.0,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 7.83,
        "winRate": 45.82,
        "banRate": 0.0,
        "tier": "C"
      },
      "jubilee": {
        "pickRate": 16.61,
        "winRate": 50.44,
        "banRate": 0.0,
        "tier": "S+"
      },
      "loki": {
        "pickRate": 1.67,
        "winRate": 49.09,
        "banRate": 0.0,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 7.18,
        "winRate": 49.16,
        "banRate": 0.0,
        "tier": "B"
      },
      "magik": {
        "pickRate": 3.0,
        "winRate": 56.7,
        "banRate": 0.0,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 9.35,
        "winRate": 48.97,
        "banRate": 0.0,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.33,
        "winRate": 53.86,
        "banRate": 0.0,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 1.88,
        "winRate": 53.82,
        "banRate": 0.0,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 5.76,
        "winRate": 47.8,
        "banRate": 0.0,
        "tier": "B"
      },
      "namor": {
        "pickRate": 6.83,
        "winRate": 47.8,
        "banRate": 0.0,
        "tier": "B"
      },
      "nightcrawler": {
        "pickRate": 13.81,
        "winRate": 50.46,
        "banRate": 0.0,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 8.33,
        "winRate": 55.57,
        "banRate": 0.0,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 4.86,
        "winRate": 47.62,
        "banRate": 0.0,
        "tier": "B"
      },
      "psylocke": {
        "pickRate": 3.38,
        "winRate": 51.94,
        "banRate": 0.0,
        "tier": "A"
      },
      "rocket-raccoon": {
        "pickRate": 5.21,
        "winRate": 54.71,
        "banRate": 0.0,
        "tier": "S+"
      },
      "rogue": {
        "pickRate": 5.33,
        "winRate": 51.32,
        "banRate": 0.0,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 12.51,
        "winRate": 51.13,
        "banRate": 0.0,
        "tier": "S"
      },
      "spider-man": {
        "pickRate": 5.64,
        "winRate": 53.66,
        "banRate": 0.0,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 5.86,
        "winRate": 44.36,
        "banRate": 0.0,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.73,
        "winRate": 48.48,
        "banRate": 0.0,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.16,
        "winRate": 54.23,
        "banRate": 0.0,
        "tier": "A"
      },
      "the-hood": {
        "pickRate": 11.75,
        "winRate": 49.65,
        "banRate": 0.0,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 5.04,
        "winRate": 45.86,
        "banRate": 0.0,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 3.17,
        "winRate": 47.31,
        "banRate": 0.0,
        "tier": "C"
      },
      "thor": {
        "pickRate": 4.23,
        "winRate": 52.88,
        "banRate": 0.0,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 2.12,
        "winRate": 58.19,
        "banRate": 0.0,
        "tier": "S+"
      },
      "venom": {
        "pickRate": 6.06,
        "winRate": 49.75,
        "banRate": 0.0,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 8.25,
        "winRate": 49.82,
        "banRate": 0.0,
        "tier": "A"
      },
      "winter-soldier": {
        "pickRate": 5.75,
        "winRate": 51.49,
        "banRate": 0.0,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 0.75,
        "winRate": 46.39,
        "banRate": 0.0,
        "tier": "C"
      }
    },
    "gold": {
      "adam-warlock": {
        "pickRate": 1.03,
        "winRate": 52.65,
        "banRate": 0.15,
        "tier": "A"
      },
      "angela": {
        "pickRate": 2.97,
        "winRate": 54.53,
        "banRate": 3.3,
        "tier": "S"
      },
      "black-cat": {
        "pickRate": 0.95,
        "winRate": 53.22,
        "banRate": 2.38,
        "tier": "A"
      },
      "black-panther": {
        "pickRate": 1.75,
        "winRate": 55.28,
        "banRate": 18.96,
        "tier": "S+"
      },
      "black-widow": {
        "pickRate": 1.79,
        "winRate": 47.64,
        "banRate": 0.54,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.27,
        "winRate": 50.77,
        "banRate": 1.82,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 1.79,
        "winRate": 52.57,
        "banRate": 0.23,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 14.14,
        "winRate": 47.91,
        "banRate": 5.46,
        "tier": "A"
      },
      "cyclops": {
        "pickRate": 6.43,
        "winRate": 46.63,
        "banRate": 3.85,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 1.61,
        "winRate": 55.54,
        "banRate": 6.48,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 2.46,
        "winRate": 47.91,
        "banRate": 0.7,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.6,
            "winRate": 46.74
          },
          "Duelist": {
            "pickRate": 1.23,
            "winRate": 48.57
          },
          "Strategist": {
            "pickRate": 3.55,
            "winRate": 48.54
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 7.4,
        "winRate": 51.59,
        "banRate": 47.48,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 15.53,
        "winRate": 49.99,
        "banRate": 2.31,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 2.06,
        "winRate": 46.75,
        "banRate": 4.38,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 14.95,
        "winRate": 49.4,
        "banRate": 11.54,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 8.31,
        "winRate": 48.23,
        "banRate": 14.34,
        "tier": "A"
      },
      "gorr-the-god-butcher": {
        "pickRate": 3.69,
        "winRate": 55.39,
        "banRate": 21.67,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.84,
        "winRate": 50.25,
        "banRate": 6.74,
        "tier": "B"
      },
      "hawkeye": {
        "pickRate": 1.77,
        "winRate": 50.93,
        "banRate": 0.77,
        "tier": "B"
      },
      "hela": {
        "pickRate": 5.4,
        "winRate": 51.96,
        "banRate": 10.03,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 2.67,
        "winRate": 55.02,
        "banRate": 0.44,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.0,
        "winRate": 52.58,
        "banRate": 0.43,
        "tier": "B"
      },
      "invisible-woman": {
        "pickRate": 10.22,
        "winRate": 49.84,
        "banRate": 1.8,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 1.83,
        "winRate": 51.96,
        "banRate": 1.6,
        "tier": "B"
      },
      "iron-man": {
        "pickRate": 3.27,
        "winRate": 51.81,
        "banRate": 2.14,
        "tier": "A"
      },
      "jeff-the-land-shark": {
        "pickRate": 6.46,
        "winRate": 46.82,
        "banRate": 0.65,
        "tier": "C"
      },
      "jubilee": {
        "pickRate": 16.33,
        "winRate": 50.36,
        "banRate": 4.14,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.54,
        "winRate": 49.18,
        "banRate": 0.3,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 7.95,
        "winRate": 48.35,
        "banRate": 1.22,
        "tier": "B"
      },
      "magik": {
        "pickRate": 3.44,
        "winRate": 57.44,
        "banRate": 3.37,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 11.25,
        "winRate": 48.36,
        "banRate": 2.48,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.07,
        "winRate": 54.38,
        "banRate": 0.23,
        "tier": "A"
      },
      "mister-fantastic": {
        "pickRate": 2.38,
        "winRate": 53.94,
        "banRate": 0.6,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 5.95,
        "winRate": 47.91,
        "banRate": 3.77,
        "tier": "B"
      },
      "namor": {
        "pickRate": 7.33,
        "winRate": 46.9,
        "banRate": 14.81,
        "tier": "B"
      },
      "nightcrawler": {
        "pickRate": 12.34,
        "winRate": 50.04,
        "banRate": 5.46,
        "tier": "A"
      },
      "peni-parker": {
        "pickRate": 5.56,
        "winRate": 56.14,
        "banRate": 37.88,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 4.69,
        "winRate": 47.22,
        "banRate": 19.89,
        "tier": "B"
      },
      "psylocke": {
        "pickRate": 3.3,
        "winRate": 52.48,
        "banRate": 4.54,
        "tier": "A"
      },
      "rocket-raccoon": {
        "pickRate": 6.16,
        "winRate": 55.1,
        "banRate": 0.44,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 5.14,
        "winRate": 52.15,
        "banRate": 1.96,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 11.54,
        "winRate": 51.4,
        "banRate": 12.25,
        "tier": "S"
      },
      "spider-man": {
        "pickRate": 4.34,
        "winRate": 53.22,
        "banRate": 37.2,
        "tier": "S+"
      },
      "squirrel-girl": {
        "pickRate": 5.2,
        "winRate": 43.04,
        "banRate": 4.2,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.55,
        "winRate": 50.17,
        "banRate": 0.75,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.31,
        "winRate": 55.68,
        "banRate": 0.25,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 11.83,
        "winRate": 50.17,
        "banRate": 3.32,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.88,
        "winRate": 46.05,
        "banRate": 2.12,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 4.01,
        "winRate": 47.2,
        "banRate": 3.35,
        "tier": "C"
      },
      "thor": {
        "pickRate": 4.68,
        "winRate": 53.14,
        "banRate": 0.8,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 1.91,
        "winRate": 57.05,
        "banRate": 0.26,
        "tier": "S"
      },
      "venom": {
        "pickRate": 5.77,
        "winRate": 50.53,
        "banRate": 1.94,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 7.99,
        "winRate": 48.53,
        "banRate": 0.77,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 7.1,
        "winRate": 50.25,
        "banRate": 12.43,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 0.92,
        "winRate": 46.5,
        "banRate": 0.6,
        "tier": "C"
      }
    },
    "platinum": {
      "adam-warlock": {
        "pickRate": 1.11,
        "winRate": 51.88,
        "banRate": 0.24,
        "tier": "B"
      },
      "angela": {
        "pickRate": 3.57,
        "winRate": 54.3,
        "banRate": 6.55,
        "tier": "S"
      },
      "black-cat": {
        "pickRate": 1.14,
        "winRate": 51.42,
        "banRate": 3.39,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 2.13,
        "winRate": 52.89,
        "banRate": 25.87,
        "tier": "S"
      },
      "black-widow": {
        "pickRate": 1.99,
        "winRate": 46.89,
        "banRate": 0.97,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.32,
        "winRate": 49.71,
        "banRate": 1.75,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 1.84,
        "winRate": 53.85,
        "banRate": 0.34,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 13.88,
        "winRate": 47.46,
        "banRate": 7.54,
        "tier": "A"
      },
      "cyclops": {
        "pickRate": 6.08,
        "winRate": 45.71,
        "banRate": 4.24,
        "tier": "C"
      },
      "daredevil": {
        "pickRate": 2.05,
        "winRate": 54.62,
        "banRate": 10.28,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 2.46,
        "winRate": 47.61,
        "banRate": 0.9,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.37,
            "winRate": 47.02
          },
          "Duelist": {
            "pickRate": 1.4,
            "winRate": 48.6
          },
          "Strategist": {
            "pickRate": 3.6,
            "winRate": 47.61
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 3.28,
        "winRate": 53.93,
        "banRate": 80.45,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 18.43,
        "winRate": 50.09,
        "banRate": 2.56,
        "tier": "S+"
      },
      "elsa-bloodstone": {
        "pickRate": 2.35,
        "winRate": 46.4,
        "banRate": 15.25,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 14.51,
        "winRate": 49.18,
        "banRate": 26.21,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 8.57,
        "winRate": 48.97,
        "banRate": 27.05,
        "tier": "A"
      },
      "gorr-the-god-butcher": {
        "pickRate": 3.14,
        "winRate": 55.55,
        "banRate": 19.34,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.91,
        "winRate": 51.57,
        "banRate": 8.88,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 1.98,
        "winRate": 50.29,
        "banRate": 1.17,
        "tier": "B"
      },
      "hela": {
        "pickRate": 5.89,
        "winRate": 51.51,
        "banRate": 20.69,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 3.69,
        "winRate": 56.12,
        "banRate": 1.12,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.26,
        "winRate": 54.0,
        "banRate": 0.94,
        "tier": "A"
      },
      "invisible-woman": {
        "pickRate": 12.19,
        "winRate": 50.06,
        "banRate": 3.03,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 2.44,
        "winRate": 51.73,
        "banRate": 2.5,
        "tier": "B"
      },
      "iron-man": {
        "pickRate": 2.96,
        "winRate": 51.91,
        "banRate": 2.09,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 5.57,
        "winRate": 48.82,
        "banRate": 0.76,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 15.49,
        "winRate": 50.71,
        "banRate": 4.49,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.6,
        "winRate": 49.88,
        "banRate": 0.34,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 8.91,
        "winRate": 47.58,
        "banRate": 1.06,
        "tier": "B"
      },
      "magik": {
        "pickRate": 3.79,
        "winRate": 57.49,
        "banRate": 5.61,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 12.82,
        "winRate": 48.11,
        "banRate": 4.07,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.09,
        "winRate": 55.33,
        "banRate": 0.28,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 2.92,
        "winRate": 53.57,
        "banRate": 0.94,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 5.14,
        "winRate": 47.62,
        "banRate": 3.61,
        "tier": "B"
      },
      "namor": {
        "pickRate": 7.34,
        "winRate": 46.37,
        "banRate": 19.04,
        "tier": "B"
      },
      "nightcrawler": {
        "pickRate": 11.26,
        "winRate": 50.0,
        "banRate": 7.2,
        "tier": "A"
      },
      "peni-parker": {
        "pickRate": 2.76,
        "winRate": 57.49,
        "banRate": 67.94,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.91,
        "winRate": 47.76,
        "banRate": 47.37,
        "tier": "A"
      },
      "psylocke": {
        "pickRate": 3.59,
        "winRate": 52.82,
        "banRate": 11.71,
        "tier": "A"
      },
      "rocket-raccoon": {
        "pickRate": 6.71,
        "winRate": 54.92,
        "banRate": 0.59,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 5.41,
        "winRate": 52.53,
        "banRate": 3.16,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 9.62,
        "winRate": 51.37,
        "banRate": 15.27,
        "tier": "S"
      },
      "spider-man": {
        "pickRate": 4.54,
        "winRate": 52.38,
        "banRate": 47.43,
        "tier": "S+"
      },
      "squirrel-girl": {
        "pickRate": 3.6,
        "winRate": 43.62,
        "banRate": 3.15,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.64,
        "winRate": 50.73,
        "banRate": 1.2,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.45,
        "winRate": 56.51,
        "banRate": 0.38,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 11.78,
        "winRate": 50.79,
        "banRate": 4.51,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.82,
        "winRate": 45.16,
        "banRate": 4.0,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 4.76,
        "winRate": 46.73,
        "banRate": 5.19,
        "tier": "C"
      },
      "thor": {
        "pickRate": 5.11,
        "winRate": 53.35,
        "banRate": 1.32,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 1.78,
        "winRate": 55.32,
        "banRate": 0.29,
        "tier": "A"
      },
      "venom": {
        "pickRate": 5.77,
        "winRate": 51.73,
        "banRate": 2.88,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 7.23,
        "winRate": 47.46,
        "banRate": 0.69,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 8.22,
        "winRate": 49.18,
        "banRate": 30.96,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 1.28,
        "winRate": 45.73,
        "banRate": 1.01,
        "tier": "C"
      }
    },
    "diamond": {
      "adam-warlock": {
        "pickRate": 1.35,
        "winRate": 51.24,
        "banRate": 0.23,
        "tier": "B"
      },
      "angela": {
        "pickRate": 3.9,
        "winRate": 53.84,
        "banRate": 8.42,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.2,
        "winRate": 51.78,
        "banRate": 2.83,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 2.47,
        "winRate": 50.34,
        "banRate": 12.19,
        "tier": "B"
      },
      "black-widow": {
        "pickRate": 2.28,
        "winRate": 46.55,
        "banRate": 1.25,
        "tier": "C"
      },
      "blade": {
        "pickRate": 1.89,
        "winRate": 48.82,
        "banRate": 0.7,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 1.88,
        "winRate": 53.78,
        "banRate": 0.27,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 12.1,
        "winRate": 46.12,
        "banRate": 4.44,
        "tier": "B"
      },
      "cyclops": {
        "pickRate": 5.35,
        "winRate": 45.25,
        "banRate": 2.0,
        "tier": "C"
      },
      "daredevil": {
        "pickRate": 2.82,
        "winRate": 54.15,
        "banRate": 15.0,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 2.37,
        "winRate": 47.71,
        "banRate": 0.83,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.14,
            "winRate": 47.02
          },
          "Duelist": {
            "pickRate": 1.54,
            "winRate": 49.67
          },
          "Strategist": {
            "pickRate": 3.42,
            "winRate": 47.25
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 2.86,
        "winRate": 54.57,
        "banRate": 80.34,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 19.39,
        "winRate": 50.26,
        "banRate": 1.54,
        "tier": "S+"
      },
      "elsa-bloodstone": {
        "pickRate": 2.8,
        "winRate": 47.03,
        "banRate": 35.98,
        "tier": "B"
      },
      "emma-frost": {
        "pickRate": 12.58,
        "winRate": 48.7,
        "banRate": 33.98,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 9.56,
        "winRate": 49.95,
        "banRate": 40.63,
        "tier": "S+"
      },
      "gorr-the-god-butcher": {
        "pickRate": 3.02,
        "winRate": 54.52,
        "banRate": 5.35,
        "tier": "A"
      },
      "groot": {
        "pickRate": 3.78,
        "winRate": 52.84,
        "banRate": 4.61,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 2.06,
        "winRate": 50.04,
        "banRate": 0.98,
        "tier": "B"
      },
      "hela": {
        "pickRate": 6.79,
        "winRate": 51.65,
        "banRate": 28.54,
        "tier": "S"
      },
      "hulk-bruce-banner": {
        "pickRate": 5.35,
        "winRate": 55.43,
        "banRate": 2.18,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.6,
        "winRate": 53.96,
        "banRate": 1.46,
        "tier": "A"
      },
      "invisible-woman": {
        "pickRate": 14.74,
        "winRate": 50.42,
        "banRate": 4.06,
        "tier": "S"
      },
      "iron-fist": {
        "pickRate": 3.16,
        "winRate": 51.82,
        "banRate": 2.85,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 2.33,
        "winRate": 51.26,
        "banRate": 1.02,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 5.05,
        "winRate": 50.13,
        "banRate": 0.63,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 13.16,
        "winRate": 50.98,
        "banRate": 2.24,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.87,
        "winRate": 50.74,
        "banRate": 0.41,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 10.09,
        "winRate": 47.12,
        "banRate": 0.63,
        "tier": "B"
      },
      "magik": {
        "pickRate": 4.16,
        "winRate": 56.91,
        "banRate": 4.71,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 13.53,
        "winRate": 48.14,
        "banRate": 3.45,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.54,
        "winRate": 56.39,
        "banRate": 0.28,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 2.75,
        "winRate": 52.72,
        "banRate": 0.65,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 3.86,
        "winRate": 47.63,
        "banRate": 1.3,
        "tier": "B"
      },
      "namor": {
        "pickRate": 7.07,
        "winRate": 44.93,
        "banRate": 10.32,
        "tier": "C"
      },
      "nightcrawler": {
        "pickRate": 11.4,
        "winRate": 50.45,
        "banRate": 5.65,
        "tier": "A"
      },
      "peni-parker": {
        "pickRate": 2.18,
        "winRate": 59.08,
        "banRate": 60.04,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.62,
        "winRate": 48.27,
        "banRate": 61.41,
        "tier": "A"
      },
      "psylocke": {
        "pickRate": 3.91,
        "winRate": 53.57,
        "banRate": 27.34,
        "tier": "S"
      },
      "rocket-raccoon": {
        "pickRate": 6.83,
        "winRate": 55.15,
        "banRate": 0.46,
        "tier": "S+"
      },
      "rogue": {
        "pickRate": 5.58,
        "winRate": 52.84,
        "banRate": 3.46,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 6.96,
        "winRate": 50.85,
        "banRate": 5.82,
        "tier": "A"
      },
      "spider-man": {
        "pickRate": 6.02,
        "winRate": 51.68,
        "banRate": 32.66,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 1.86,
        "winRate": 40.69,
        "banRate": 0.89,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.79,
        "winRate": 51.35,
        "banRate": 1.09,
        "tier": "A"
      },
      "storm": {
        "pickRate": 1.42,
        "winRate": 55.94,
        "banRate": 0.32,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 10.93,
        "winRate": 51.23,
        "banRate": 2.61,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.75,
        "winRate": 44.68,
        "banRate": 3.44,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 4.75,
        "winRate": 44.81,
        "banRate": 3.64,
        "tier": "C"
      },
      "thor": {
        "pickRate": 5.28,
        "winRate": 52.8,
        "banRate": 1.19,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 1.71,
        "winRate": 54.41,
        "banRate": 0.27,
        "tier": "A"
      },
      "venom": {
        "pickRate": 5.87,
        "winRate": 52.46,
        "banRate": 3.02,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 6.18,
        "winRate": 46.42,
        "banRate": 0.35,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 9.71,
        "winRate": 48.0,
        "banRate": 36.31,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 1.8,
        "winRate": 45.97,
        "banRate": 1.77,
        "tier": "C"
      }
    },
    "grandmaster": {
      "adam-warlock": {
        "pickRate": 1.9,
        "winRate": 51.34,
        "banRate": 0.34,
        "tier": "B"
      },
      "angela": {
        "pickRate": 4.38,
        "winRate": 53.36,
        "banRate": 10.95,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.43,
        "winRate": 50.99,
        "banRate": 1.77,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 2.41,
        "winRate": 46.79,
        "banRate": 2.58,
        "tier": "B"
      },
      "black-widow": {
        "pickRate": 2.92,
        "winRate": 48.33,
        "banRate": 1.33,
        "tier": "B"
      },
      "blade": {
        "pickRate": 1.4,
        "winRate": 47.36,
        "banRate": 0.27,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 2.07,
        "winRate": 53.69,
        "banRate": 0.27,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 8.46,
        "winRate": 43.06,
        "banRate": 1.43,
        "tier": "C"
      },
      "cyclops": {
        "pickRate": 4.6,
        "winRate": 45.43,
        "banRate": 0.7,
        "tier": "C"
      },
      "daredevil": {
        "pickRate": 4.11,
        "winRate": 54.64,
        "banRate": 30.35,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 2.35,
        "winRate": 48.36,
        "banRate": 0.86,
        "tier": "B",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.11,
            "winRate": 48.9
          },
          "Duelist": {
            "pickRate": 1.44,
            "winRate": 49.08
          },
          "Strategist": {
            "pickRate": 3.5,
            "winRate": 47.74
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 3.06,
        "winRate": 54.34,
        "banRate": 79.56,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 17.94,
        "winRate": 49.96,
        "banRate": 0.79,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 3.7,
        "winRate": 48.86,
        "banRate": 56.42,
        "tier": "A"
      },
      "emma-frost": {
        "pickRate": 11.41,
        "winRate": 48.55,
        "banRate": 37.24,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 9.6,
        "winRate": 51.17,
        "banRate": 63.6,
        "tier": "S+"
      },
      "gorr-the-god-butcher": {
        "pickRate": 2.63,
        "winRate": 53.19,
        "banRate": 1.1,
        "tier": "A"
      },
      "groot": {
        "pickRate": 4.04,
        "winRate": 54.06,
        "banRate": 1.95,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 1.58,
        "winRate": 47.95,
        "banRate": 0.55,
        "tier": "B"
      },
      "hela": {
        "pickRate": 8.74,
        "winRate": 52.26,
        "banRate": 35.55,
        "tier": "S+"
      },
      "hulk-bruce-banner": {
        "pickRate": 7.32,
        "winRate": 54.16,
        "banRate": 2.39,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.57,
        "winRate": 52.99,
        "banRate": 1.27,
        "tier": "A"
      },
      "invisible-woman": {
        "pickRate": 18.64,
        "winRate": 50.99,
        "banRate": 7.45,
        "tier": "S+"
      },
      "iron-fist": {
        "pickRate": 3.99,
        "winRate": 51.2,
        "banRate": 2.45,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 1.34,
        "winRate": 47.4,
        "banRate": 0.29,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 5.18,
        "winRate": 50.68,
        "banRate": 0.51,
        "tier": "A"
      },
      "jubilee": {
        "pickRate": 7.89,
        "winRate": 50.38,
        "banRate": 0.6,
        "tier": "A"
      },
      "loki": {
        "pickRate": 2.9,
        "winRate": 52.39,
        "banRate": 1.21,
        "tier": "A"
      },
      "luna-snow": {
        "pickRate": 11.68,
        "winRate": 46.93,
        "banRate": 0.38,
        "tier": "B"
      },
      "magik": {
        "pickRate": 3.62,
        "winRate": 55.55,
        "banRate": 1.97,
        "tier": "S"
      },
      "magneto": {
        "pickRate": 14.53,
        "winRate": 48.94,
        "banRate": 1.76,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 3.61,
        "winRate": 57.27,
        "banRate": 0.52,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 2.27,
        "winRate": 51.22,
        "banRate": 0.39,
        "tier": "B"
      },
      "moon-knight": {
        "pickRate": 2.01,
        "winRate": 45.43,
        "banRate": 0.23,
        "tier": "C"
      },
      "namor": {
        "pickRate": 5.31,
        "winRate": 43.32,
        "banRate": 3.01,
        "tier": "C"
      },
      "nightcrawler": {
        "pickRate": 11.6,
        "winRate": 50.69,
        "banRate": 4.36,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 2.3,
        "winRate": 59.38,
        "banRate": 33.64,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 4.29,
        "winRate": 49.94,
        "banRate": 67.12,
        "tier": "S"
      },
      "psylocke": {
        "pickRate": 4.97,
        "winRate": 54.68,
        "banRate": 52.27,
        "tier": "S+"
      },
      "rocket-raccoon": {
        "pickRate": 7.45,
        "winRate": 54.77,
        "banRate": 0.34,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 6.39,
        "winRate": 53.28,
        "banRate": 3.98,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 3.69,
        "winRate": 49.33,
        "banRate": 0.86,
        "tier": "B"
      },
      "spider-man": {
        "pickRate": 7.93,
        "winRate": 51.56,
        "banRate": 19.62,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 1.0,
        "winRate": 36.82,
        "banRate": 0.27,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.71,
        "winRate": 51.68,
        "banRate": 0.6,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.29,
        "winRate": 55.31,
        "banRate": 0.24,
        "tier": "A"
      },
      "the-hood": {
        "pickRate": 8.44,
        "winRate": 49.64,
        "banRate": 0.87,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.29,
        "winRate": 44.52,
        "banRate": 1.29,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 4.04,
        "winRate": 44.76,
        "banRate": 1.39,
        "tier": "C"
      },
      "thor": {
        "pickRate": 5.52,
        "winRate": 52.9,
        "banRate": 1.57,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 1.78,
        "winRate": 53.12,
        "banRate": 0.25,
        "tier": "A"
      },
      "venom": {
        "pickRate": 6.45,
        "winRate": 52.48,
        "banRate": 2.22,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 5.8,
        "winRate": 46.17,
        "banRate": 0.23,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 12.38,
        "winRate": 46.52,
        "banRate": 24.69,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 2.4,
        "winRate": 45.73,
        "banRate": 2.57,
        "tier": "C"
      }
    },
    "celestial-plus": {
      "adam-warlock": {
        "pickRate": 2.96,
        "winRate": 52.28,
        "banRate": 1.99,
        "tier": "A"
      },
      "angela": {
        "pickRate": 5.58,
        "winRate": 53.28,
        "banRate": 19.51,
        "tier": "S"
      },
      "black-cat": {
        "pickRate": 1.29,
        "winRate": 46.43,
        "banRate": 1.15,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 1.98,
        "winRate": 44.6,
        "banRate": 1.8,
        "tier": "B"
      },
      "black-widow": {
        "pickRate": 3.65,
        "winRate": 47.36,
        "banRate": 0.96,
        "tier": "B"
      },
      "blade": {
        "pickRate": 0.72,
        "winRate": 44.17,
        "banRate": 0.2,
        "tier": "C"
      },
      "captain-america": {
        "pickRate": 1.83,
        "winRate": 51.06,
        "banRate": 0.51,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 3.36,
        "winRate": 41.14,
        "banRate": 0.15,
        "tier": "C"
      },
      "cyclops": {
        "pickRate": 5.33,
        "winRate": 46.49,
        "banRate": 0.48,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 4.79,
        "winRate": 53.32,
        "banRate": 44.93,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 2.22,
        "winRate": 47.48,
        "banRate": 1.84,
        "tier": "B",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.24,
            "winRate": 48.42
          },
          "Duelist": {
            "pickRate": 1.07,
            "winRate": 46.82
          },
          "Strategist": {
            "pickRate": 3.36,
            "winRate": 47.06
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 4.48,
        "winRate": 54.19,
        "banRate": 79.96,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 13.32,
        "winRate": 49.19,
        "banRate": 0.81,
        "tier": "A"
      },
      "elsa-bloodstone": {
        "pickRate": 5.25,
        "winRate": 48.21,
        "banRate": 44.56,
        "tier": "A"
      },
      "emma-frost": {
        "pickRate": 13.32,
        "winRate": 49.88,
        "banRate": 31.19,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 9.18,
        "winRate": 51.32,
        "banRate": 77.36,
        "tier": "S+"
      },
      "gorr-the-god-butcher": {
        "pickRate": 1.67,
        "winRate": 49.09,
        "banRate": 0.69,
        "tier": "B"
      },
      "groot": {
        "pickRate": 4.71,
        "winRate": 53.43,
        "banRate": 2.68,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 0.77,
        "winRate": 43.18,
        "banRate": 0.17,
        "tier": "C"
      },
      "hela": {
        "pickRate": 12.81,
        "winRate": 51.95,
        "banRate": 32.23,
        "tier": "S+"
      },
      "hulk-bruce-banner": {
        "pickRate": 7.45,
        "winRate": 51.26,
        "banRate": 4.42,
        "tier": "A"
      },
      "human-torch": {
        "pickRate": 0.96,
        "winRate": 49.23,
        "banRate": 1.45,
        "tier": "B"
      },
      "invisible-woman": {
        "pickRate": 21.39,
        "winRate": 50.73,
        "banRate": 14.13,
        "tier": "S+"
      },
      "iron-fist": {
        "pickRate": 3.22,
        "winRate": 50.62,
        "banRate": 3.37,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 0.36,
        "winRate": 40.54,
        "banRate": 0.1,
        "tier": "C"
      },
      "jeff-the-land-shark": {
        "pickRate": 6.27,
        "winRate": 49.63,
        "banRate": 2.64,
        "tier": "A"
      },
      "jubilee": {
        "pickRate": 3.35,
        "winRate": 51.06,
        "banRate": 0.61,
        "tier": "A"
      },
      "loki": {
        "pickRate": 5.37,
        "winRate": 53.9,
        "banRate": 4.51,
        "tier": "A"
      },
      "luna-snow": {
        "pickRate": 12.57,
        "winRate": 46.28,
        "banRate": 0.16,
        "tier": "A"
      },
      "magik": {
        "pickRate": 1.71,
        "winRate": 53.78,
        "banRate": 1.75,
        "tier": "A"
      },
      "magneto": {
        "pickRate": 17.23,
        "winRate": 50.31,
        "banRate": 1.48,
        "tier": "S"
      },
      "mantis": {
        "pickRate": 5.38,
        "winRate": 58.17,
        "banRate": 2.28,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 1.34,
        "winRate": 48.98,
        "banRate": 0.65,
        "tier": "B"
      },
      "moon-knight": {
        "pickRate": 0.69,
        "winRate": 44.8,
        "banRate": 0.09,
        "tier": "C"
      },
      "namor": {
        "pickRate": 2.69,
        "winRate": 44.49,
        "banRate": 0.4,
        "tier": "B"
      },
      "nightcrawler": {
        "pickRate": 12.5,
        "winRate": 51.23,
        "banRate": 7.36,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 2.53,
        "winRate": 60.31,
        "banRate": 12.42,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 7.51,
        "winRate": 50.02,
        "banRate": 58.84,
        "tier": "S"
      },
      "psylocke": {
        "pickRate": 8.78,
        "winRate": 53.5,
        "banRate": 58.2,
        "tier": "S+"
      },
      "rocket-raccoon": {
        "pickRate": 7.98,
        "winRate": 52.61,
        "banRate": 0.72,
        "tier": "A"
      },
      "rogue": {
        "pickRate": 8.27,
        "winRate": 52.35,
        "banRate": 7.0,
        "tier": "S"
      },
      "scarlet-witch": {
        "pickRate": 1.44,
        "winRate": 45.71,
        "banRate": 0.38,
        "tier": "B"
      },
      "spider-man": {
        "pickRate": 9.25,
        "winRate": 52.54,
        "banRate": 23.16,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 0.56,
        "winRate": 36.52,
        "banRate": 0.17,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 1.81,
        "winRate": 50.21,
        "banRate": 0.27,
        "tier": "A"
      },
      "storm": {
        "pickRate": 0.6,
        "winRate": 49.9,
        "banRate": 0.09,
        "tier": "B"
      },
      "the-hood": {
        "pickRate": 5.25,
        "winRate": 47.8,
        "banRate": 0.34,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 2.74,
        "winRate": 44.16,
        "banRate": 0.58,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 1.9,
        "winRate": 41.59,
        "banRate": 0.17,
        "tier": "C"
      },
      "thor": {
        "pickRate": 5.19,
        "winRate": 54.33,
        "banRate": 7.28,
        "tier": "S"
      },
      "ultron": {
        "pickRate": 1.76,
        "winRate": 52.83,
        "banRate": 0.71,
        "tier": "A"
      },
      "venom": {
        "pickRate": 6.68,
        "winRate": 51.89,
        "banRate": 2.06,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 4.55,
        "winRate": 45.39,
        "banRate": 0.28,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 14.01,
        "winRate": 45.19,
        "banRate": 6.2,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 2.99,
        "winRate": 47.27,
        "banRate": 4.63,
        "tier": "B"
      }
    }
  },
  "console": {
    "all": {
      "adam-warlock": {
        "pickRate": 1.27,
        "winRate": 51.68,
        "banRate": 0.21,
        "tier": "B"
      },
      "angela": {
        "pickRate": 3.06,
        "winRate": 53.17,
        "banRate": 2.17,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.1,
        "winRate": 51.07,
        "banRate": 2.19,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 1.9,
        "winRate": 50.81,
        "banRate": 15.36,
        "tier": "A"
      },
      "black-widow": {
        "pickRate": 1.67,
        "winRate": 44.23,
        "banRate": 0.53,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.9,
        "winRate": 50.15,
        "banRate": 2.55,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 2.46,
        "winRate": 52.63,
        "banRate": 0.38,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 12.41,
        "winRate": 47.78,
        "banRate": 10.31,
        "tier": "A"
      },
      "cyclops": {
        "pickRate": 6.98,
        "winRate": 46.59,
        "banRate": 5.79,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 2.34,
        "winRate": 53.98,
        "banRate": 10.94,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 3.2,
        "winRate": 47.43,
        "banRate": 1.09,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.7,
            "winRate": 45.77
          },
          "Duelist": {
            "pickRate": 1.63,
            "winRate": 47.76
          },
          "Strategist": {
            "pickRate": 5.27,
            "winRate": 48.17
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 5.54,
        "winRate": 52.83,
        "banRate": 60.2,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 16.06,
        "winRate": 50.9,
        "banRate": 2.27,
        "tier": "S+"
      },
      "elsa-bloodstone": {
        "pickRate": 2.29,
        "winRate": 47.0,
        "banRate": 13.92,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 11.68,
        "winRate": 49.02,
        "banRate": 23.6,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 8.01,
        "winRate": 48.29,
        "banRate": 17.98,
        "tier": "A"
      },
      "gorr-the-god-butcher": {
        "pickRate": 4.32,
        "winRate": 57.5,
        "banRate": 34.68,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.8,
        "winRate": 51.35,
        "banRate": 3.3,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 1.49,
        "winRate": 47.82,
        "banRate": 0.39,
        "tier": "C"
      },
      "hela": {
        "pickRate": 4.3,
        "winRate": 50.92,
        "banRate": 6.94,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 5.15,
        "winRate": 54.65,
        "banRate": 1.56,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.27,
        "winRate": 51.59,
        "banRate": 0.64,
        "tier": "B"
      },
      "invisible-woman": {
        "pickRate": 11.4,
        "winRate": 50.23,
        "banRate": 2.76,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 3.06,
        "winRate": 51.48,
        "banRate": 2.96,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 3.29,
        "winRate": 51.01,
        "banRate": 1.87,
        "tier": "A"
      },
      "jeff-the-land-shark": {
        "pickRate": 5.85,
        "winRate": 46.91,
        "banRate": 0.56,
        "tier": "C"
      },
      "jubilee": {
        "pickRate": 14.14,
        "winRate": 50.52,
        "banRate": 5.1,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.92,
        "winRate": 50.43,
        "banRate": 0.61,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 6.32,
        "winRate": 47.98,
        "banRate": 0.83,
        "tier": "B"
      },
      "magik": {
        "pickRate": 4.75,
        "winRate": 56.96,
        "banRate": 10.28,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 11.4,
        "winRate": 48.83,
        "banRate": 2.67,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.33,
        "winRate": 56.08,
        "banRate": 0.21,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 3.2,
        "winRate": 52.61,
        "banRate": 0.79,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 4.38,
        "winRate": 47.71,
        "banRate": 2.29,
        "tier": "B"
      },
      "namor": {
        "pickRate": 6.56,
        "winRate": 47.85,
        "banRate": 26.12,
        "tier": "A"
      },
      "nightcrawler": {
        "pickRate": 15.31,
        "winRate": 49.62,
        "banRate": 5.99,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 3.94,
        "winRate": 57.55,
        "banRate": 60.22,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.65,
        "winRate": 46.52,
        "banRate": 23.19,
        "tier": "B"
      },
      "psylocke": {
        "pickRate": 3.03,
        "winRate": 50.81,
        "banRate": 4.42,
        "tier": "B"
      },
      "rocket-raccoon": {
        "pickRate": 6.19,
        "winRate": 54.75,
        "banRate": 0.68,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 5.85,
        "winRate": 51.5,
        "banRate": 1.89,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 10.08,
        "winRate": 51.42,
        "banRate": 13.32,
        "tier": "S"
      },
      "spider-man": {
        "pickRate": 4.73,
        "winRate": 51.06,
        "banRate": 40.02,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 3.94,
        "winRate": 43.41,
        "banRate": 3.97,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.93,
        "winRate": 49.56,
        "banRate": 0.79,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.62,
        "winRate": 55.35,
        "banRate": 0.34,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 10.72,
        "winRate": 49.9,
        "banRate": 2.6,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.19,
        "winRate": 44.83,
        "banRate": 1.35,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 5.02,
        "winRate": 48.15,
        "banRate": 5.42,
        "tier": "B"
      },
      "thor": {
        "pickRate": 5.78,
        "winRate": 52.26,
        "banRate": 1.05,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 2.22,
        "winRate": 57.45,
        "banRate": 0.29,
        "tier": "S+"
      },
      "venom": {
        "pickRate": 6.83,
        "winRate": 51.02,
        "banRate": 2.79,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 7.36,
        "winRate": 48.35,
        "banRate": 0.8,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 7.07,
        "winRate": 48.85,
        "banRate": 19.45,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 1.35,
        "winRate": 45.4,
        "banRate": 2.61,
        "tier": "C"
      }
    },
    "bronze": {
      "adam-warlock": {
        "pickRate": 1.24,
        "winRate": 50.92,
        "banRate": 0.0,
        "tier": "A"
      },
      "angela": {
        "pickRate": 2.16,
        "winRate": 52.27,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 0.66,
        "winRate": 47.24,
        "banRate": 0.0,
        "tier": "C"
      },
      "black-panther": {
        "pickRate": 1.3,
        "winRate": 50.71,
        "banRate": 0.0,
        "tier": "B"
      },
      "black-widow": {
        "pickRate": 1.56,
        "winRate": 45.19,
        "banRate": 0.0,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.52,
        "winRate": 52.88,
        "banRate": 0.0,
        "tier": "A"
      },
      "captain-america": {
        "pickRate": 3.18,
        "winRate": 50.02,
        "banRate": 0.0,
        "tier": "B"
      },
      "cloak-and-dagger": {
        "pickRate": 11.2,
        "winRate": 50.62,
        "banRate": 0.0,
        "tier": "S"
      },
      "cyclops": {
        "pickRate": 7.69,
        "winRate": 48.4,
        "banRate": 0.0,
        "tier": "A"
      },
      "daredevil": {
        "pickRate": 1.73,
        "winRate": 50.2,
        "banRate": 0.0,
        "tier": "B"
      },
      "deadpool": {
        "pickRate": 3.61,
        "winRate": 46.48,
        "banRate": 0.0,
        "tier": "B",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 5.1,
            "winRate": 44.43
          },
          "Duelist": {
            "pickRate": 1.58,
            "winRate": 43.37
          },
          "Strategist": {
            "pickRate": 4.14,
            "winRate": 50.2
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 10.88,
        "winRate": 51.22,
        "banRate": 0.0,
        "tier": "S"
      },
      "doctor-strange": {
        "pickRate": 8.87,
        "winRate": 51.33,
        "banRate": 0.0,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 1.52,
        "winRate": 45.51,
        "banRate": 0.0,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 9.1,
        "winRate": 50.16,
        "banRate": 0.0,
        "tier": "A"
      },
      "gambit": {
        "pickRate": 8.64,
        "winRate": 47.72,
        "banRate": 0.0,
        "tier": "A"
      },
      "gorr-the-god-butcher": {
        "pickRate": 6.16,
        "winRate": 59.48,
        "banRate": 0.0,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 2.85,
        "winRate": 48.39,
        "banRate": 0.0,
        "tier": "B"
      },
      "hawkeye": {
        "pickRate": 2.1,
        "winRate": 45.73,
        "banRate": 0.0,
        "tier": "C"
      },
      "hela": {
        "pickRate": 2.55,
        "winRate": 51.62,
        "banRate": 0.0,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 4.08,
        "winRate": 49.9,
        "banRate": 0.0,
        "tier": "A"
      },
      "human-torch": {
        "pickRate": 1.06,
        "winRate": 45.01,
        "banRate": 0.0,
        "tier": "C"
      },
      "invisible-woman": {
        "pickRate": 7.65,
        "winRate": 50.32,
        "banRate": 0.0,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 2.3,
        "winRate": 49.09,
        "banRate": 0.0,
        "tier": "B"
      },
      "iron-man": {
        "pickRate": 4.96,
        "winRate": 50.22,
        "banRate": 0.0,
        "tier": "A"
      },
      "jeff-the-land-shark": {
        "pickRate": 9.79,
        "winRate": 45.58,
        "banRate": 0.0,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 14.57,
        "winRate": 50.84,
        "banRate": 0.0,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.93,
        "winRate": 48.88,
        "banRate": 0.0,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 4.45,
        "winRate": 50.07,
        "banRate": 0.0,
        "tier": "A"
      },
      "magik": {
        "pickRate": 2.78,
        "winRate": 55.96,
        "banRate": 0.0,
        "tier": "S"
      },
      "magneto": {
        "pickRate": 8.1,
        "winRate": 50.53,
        "banRate": 0.0,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.21,
        "winRate": 53.63,
        "banRate": 0.0,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 1.95,
        "winRate": 56.84,
        "banRate": 0.0,
        "tier": "S+"
      },
      "moon-knight": {
        "pickRate": 5.49,
        "winRate": 49.03,
        "banRate": 0.0,
        "tier": "B"
      },
      "namor": {
        "pickRate": 5.52,
        "winRate": 51.25,
        "banRate": 0.0,
        "tier": "A"
      },
      "nightcrawler": {
        "pickRate": 21.27,
        "winRate": 50.02,
        "banRate": 0.0,
        "tier": "S+"
      },
      "peni-parker": {
        "pickRate": 9.44,
        "winRate": 57.36,
        "banRate": 0.0,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.21,
        "winRate": 46.53,
        "banRate": 0.0,
        "tier": "C"
      },
      "psylocke": {
        "pickRate": 2.36,
        "winRate": 48.22,
        "banRate": 0.0,
        "tier": "B"
      },
      "rocket-raccoon": {
        "pickRate": 3.89,
        "winRate": 53.53,
        "banRate": 0.0,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 7.08,
        "winRate": 51.47,
        "banRate": 0.0,
        "tier": "S"
      },
      "scarlet-witch": {
        "pickRate": 12.02,
        "winRate": 53.05,
        "banRate": 0.0,
        "tier": "S+"
      },
      "spider-man": {
        "pickRate": 7.12,
        "winRate": 49.52,
        "banRate": 0.0,
        "tier": "A"
      },
      "squirrel-girl": {
        "pickRate": 5.7,
        "winRate": 46.94,
        "banRate": 0.0,
        "tier": "B"
      },
      "star-lord": {
        "pickRate": 3.59,
        "winRate": 46.97,
        "banRate": 0.0,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.44,
        "winRate": 51.84,
        "banRate": 0.0,
        "tier": "A"
      },
      "the-hood": {
        "pickRate": 12.59,
        "winRate": 48.09,
        "banRate": 0.0,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 5.73,
        "winRate": 44.96,
        "banRate": 0.0,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 3.42,
        "winRate": 49.6,
        "banRate": 0.0,
        "tier": "B"
      },
      "thor": {
        "pickRate": 5.35,
        "winRate": 51.91,
        "banRate": 0.0,
        "tier": "S"
      },
      "ultron": {
        "pickRate": 2.24,
        "winRate": 58.35,
        "banRate": 0.0,
        "tier": "S+"
      },
      "venom": {
        "pickRate": 7.79,
        "winRate": 50.34,
        "banRate": 0.0,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 6.79,
        "winRate": 52.95,
        "banRate": 0.0,
        "tier": "S"
      },
      "winter-soldier": {
        "pickRate": 4.41,
        "winRate": 50.93,
        "banRate": 0.0,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 0.99,
        "winRate": 46.16,
        "banRate": 0.0,
        "tier": "C"
      }
    },
    "silver": {
      "adam-warlock": {
        "pickRate": 1.17,
        "winRate": 52.49,
        "banRate": 0.0,
        "tier": "A"
      },
      "angela": {
        "pickRate": 2.23,
        "winRate": 52.52,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 0.71,
        "winRate": 51.79,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-panther": {
        "pickRate": 1.4,
        "winRate": 52.43,
        "banRate": 0.0,
        "tier": "A"
      },
      "black-widow": {
        "pickRate": 1.52,
        "winRate": 45.14,
        "banRate": 0.0,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.81,
        "winRate": 51.91,
        "banRate": 0.0,
        "tier": "A"
      },
      "captain-america": {
        "pickRate": 2.52,
        "winRate": 50.44,
        "banRate": 0.0,
        "tier": "B"
      },
      "cloak-and-dagger": {
        "pickRate": 12.32,
        "winRate": 49.16,
        "banRate": 0.0,
        "tier": "S"
      },
      "cyclops": {
        "pickRate": 7.47,
        "winRate": 47.99,
        "banRate": 0.0,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 1.64,
        "winRate": 52.6,
        "banRate": 0.0,
        "tier": "A"
      },
      "deadpool": {
        "pickRate": 3.24,
        "winRate": 47.39,
        "banRate": 0.0,
        "tier": "B",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 3.68,
            "winRate": 44.81
          },
          "Duelist": {
            "pickRate": 1.38,
            "winRate": 46.12
          },
          "Strategist": {
            "pickRate": 4.65,
            "winRate": 49.82
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 11.96,
        "winRate": 51.0,
        "banRate": 0.0,
        "tier": "S"
      },
      "doctor-strange": {
        "pickRate": 10.71,
        "winRate": 51.06,
        "banRate": 0.0,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 1.53,
        "winRate": 46.72,
        "banRate": 0.0,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 10.23,
        "winRate": 49.77,
        "banRate": 0.0,
        "tier": "A"
      },
      "gambit": {
        "pickRate": 7.92,
        "winRate": 47.51,
        "banRate": 0.0,
        "tier": "B"
      },
      "gorr-the-god-butcher": {
        "pickRate": 6.59,
        "winRate": 57.91,
        "banRate": 0.0,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 2.97,
        "winRate": 48.7,
        "banRate": 0.0,
        "tier": "B"
      },
      "hawkeye": {
        "pickRate": 1.65,
        "winRate": 46.67,
        "banRate": 0.0,
        "tier": "C"
      },
      "hela": {
        "pickRate": 3.08,
        "winRate": 52.62,
        "banRate": 0.0,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 3.62,
        "winRate": 52.13,
        "banRate": 0.0,
        "tier": "A"
      },
      "human-torch": {
        "pickRate": 0.88,
        "winRate": 47.49,
        "banRate": 0.0,
        "tier": "C"
      },
      "invisible-woman": {
        "pickRate": 8.28,
        "winRate": 50.06,
        "banRate": 0.0,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 1.99,
        "winRate": 50.75,
        "banRate": 0.0,
        "tier": "B"
      },
      "iron-man": {
        "pickRate": 4.19,
        "winRate": 49.83,
        "banRate": 0.0,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 8.76,
        "winRate": 45.04,
        "banRate": 0.0,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 15.34,
        "winRate": 50.45,
        "banRate": 0.0,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.72,
        "winRate": 48.57,
        "banRate": 0.0,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 5.01,
        "winRate": 49.7,
        "banRate": 0.0,
        "tier": "A"
      },
      "magik": {
        "pickRate": 3.25,
        "winRate": 56.21,
        "banRate": 0.0,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 8.82,
        "winRate": 49.68,
        "banRate": 0.0,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.11,
        "winRate": 53.61,
        "banRate": 0.0,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 2.2,
        "winRate": 54.13,
        "banRate": 0.0,
        "tier": "S"
      },
      "moon-knight": {
        "pickRate": 5.28,
        "winRate": 47.76,
        "banRate": 0.0,
        "tier": "B"
      },
      "namor": {
        "pickRate": 6.99,
        "winRate": 49.84,
        "banRate": 0.0,
        "tier": "A"
      },
      "nightcrawler": {
        "pickRate": 18.35,
        "winRate": 49.7,
        "banRate": 0.0,
        "tier": "S+"
      },
      "peni-parker": {
        "pickRate": 10.61,
        "winRate": 56.46,
        "banRate": 0.0,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.44,
        "winRate": 46.96,
        "banRate": 0.0,
        "tier": "B"
      },
      "psylocke": {
        "pickRate": 2.4,
        "winRate": 49.91,
        "banRate": 0.0,
        "tier": "B"
      },
      "rocket-raccoon": {
        "pickRate": 4.58,
        "winRate": 54.49,
        "banRate": 0.0,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 6.07,
        "winRate": 50.89,
        "banRate": 0.0,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 12.84,
        "winRate": 51.79,
        "banRate": 0.0,
        "tier": "S+"
      },
      "spider-man": {
        "pickRate": 6.2,
        "winRate": 50.71,
        "banRate": 0.0,
        "tier": "A"
      },
      "squirrel-girl": {
        "pickRate": 5.71,
        "winRate": 45.14,
        "banRate": 0.0,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.94,
        "winRate": 47.15,
        "banRate": 0.0,
        "tier": "C"
      },
      "storm": {
        "pickRate": 1.42,
        "winRate": 53.46,
        "banRate": 0.0,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 11.32,
        "winRate": 48.88,
        "banRate": 0.0,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.9,
        "winRate": 45.39,
        "banRate": 0.0,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 3.3,
        "winRate": 48.8,
        "banRate": 0.0,
        "tier": "B"
      },
      "thor": {
        "pickRate": 4.8,
        "winRate": 52.29,
        "banRate": 0.0,
        "tier": "S"
      },
      "ultron": {
        "pickRate": 2.28,
        "winRate": 59.04,
        "banRate": 0.0,
        "tier": "S+"
      },
      "venom": {
        "pickRate": 7.16,
        "winRate": 49.59,
        "banRate": 0.0,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 7.51,
        "winRate": 51.06,
        "banRate": 0.0,
        "tier": "S"
      },
      "winter-soldier": {
        "pickRate": 4.76,
        "winRate": 50.54,
        "banRate": 0.0,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 0.81,
        "winRate": 45.47,
        "banRate": 0.0,
        "tier": "C"
      }
    },
    "gold": {
      "adam-warlock": {
        "pickRate": 1.16,
        "winRate": 52.35,
        "banRate": 0.19,
        "tier": "B"
      },
      "angela": {
        "pickRate": 2.65,
        "winRate": 53.01,
        "banRate": 1.62,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 0.84,
        "winRate": 51.28,
        "banRate": 1.3,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 1.65,
        "winRate": 53.08,
        "banRate": 15.35,
        "tier": "S"
      },
      "black-widow": {
        "pickRate": 1.5,
        "winRate": 43.43,
        "banRate": 0.38,
        "tier": "C"
      },
      "blade": {
        "pickRate": 3.28,
        "winRate": 51.46,
        "banRate": 4.59,
        "tier": "A"
      },
      "captain-america": {
        "pickRate": 2.45,
        "winRate": 51.96,
        "banRate": 0.33,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 13.01,
        "winRate": 48.57,
        "banRate": 10.49,
        "tier": "S"
      },
      "cyclops": {
        "pickRate": 7.42,
        "winRate": 47.11,
        "banRate": 6.43,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 1.71,
        "winRate": 53.84,
        "banRate": 5.18,
        "tier": "A"
      },
      "deadpool": {
        "pickRate": 3.26,
        "winRate": 47.26,
        "banRate": 0.99,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 3.1,
            "winRate": 45.38
          },
          "Duelist": {
            "pickRate": 1.4,
            "winRate": 46.62
          },
          "Strategist": {
            "pickRate": 5.29,
            "winRate": 48.53
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 7.86,
        "winRate": 52.0,
        "banRate": 44.19,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 13.33,
        "winRate": 50.94,
        "banRate": 3.26,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 1.72,
        "winRate": 45.86,
        "banRate": 1.49,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 12.49,
        "winRate": 49.36,
        "banRate": 8.67,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 7.28,
        "winRate": 47.61,
        "banRate": 8.4,
        "tier": "B"
      },
      "gorr-the-god-butcher": {
        "pickRate": 4.78,
        "winRate": 57.78,
        "banRate": 40.0,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.89,
        "winRate": 50.12,
        "banRate": 3.77,
        "tier": "B"
      },
      "hawkeye": {
        "pickRate": 1.47,
        "winRate": 48.19,
        "banRate": 0.39,
        "tier": "B"
      },
      "hela": {
        "pickRate": 3.57,
        "winRate": 50.92,
        "banRate": 3.23,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 3.64,
        "winRate": 53.46,
        "banRate": 0.51,
        "tier": "A"
      },
      "human-torch": {
        "pickRate": 1.03,
        "winRate": 49.29,
        "banRate": 0.31,
        "tier": "B"
      },
      "invisible-woman": {
        "pickRate": 9.69,
        "winRate": 50.04,
        "banRate": 2.31,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 2.2,
        "winRate": 52.15,
        "banRate": 1.83,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 4.01,
        "winRate": 50.86,
        "banRate": 3.39,
        "tier": "A"
      },
      "jeff-the-land-shark": {
        "pickRate": 7.17,
        "winRate": 45.52,
        "banRate": 0.86,
        "tier": "C"
      },
      "jubilee": {
        "pickRate": 15.02,
        "winRate": 50.24,
        "banRate": 6.87,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.66,
        "winRate": 49.11,
        "banRate": 0.39,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 5.43,
        "winRate": 48.65,
        "banRate": 1.31,
        "tier": "B"
      },
      "magik": {
        "pickRate": 4.02,
        "winRate": 57.41,
        "banRate": 6.2,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 10.34,
        "winRate": 49.44,
        "banRate": 2.49,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.04,
        "winRate": 54.44,
        "banRate": 0.22,
        "tier": "A"
      },
      "mister-fantastic": {
        "pickRate": 2.95,
        "winRate": 53.94,
        "banRate": 0.89,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 5.51,
        "winRate": 48.03,
        "banRate": 3.97,
        "tier": "B"
      },
      "namor": {
        "pickRate": 7.04,
        "winRate": 49.41,
        "banRate": 29.1,
        "tier": "S"
      },
      "nightcrawler": {
        "pickRate": 16.21,
        "winRate": 49.45,
        "banRate": 6.62,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 6.59,
        "winRate": 56.74,
        "banRate": 47.95,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.9,
        "winRate": 46.02,
        "banRate": 6.17,
        "tier": "C"
      },
      "psylocke": {
        "pickRate": 2.57,
        "winRate": 49.75,
        "banRate": 1.29,
        "tier": "B"
      },
      "rocket-raccoon": {
        "pickRate": 5.71,
        "winRate": 54.58,
        "banRate": 0.62,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 5.71,
        "winRate": 51.14,
        "banRate": 1.56,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 11.96,
        "winRate": 51.86,
        "banRate": 18.17,
        "tier": "S+"
      },
      "spider-man": {
        "pickRate": 3.98,
        "winRate": 51.66,
        "banRate": 42.78,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 5.94,
        "winRate": 44.52,
        "banRate": 8.2,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.82,
        "winRate": 48.97,
        "banRate": 0.69,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.64,
        "winRate": 55.01,
        "banRate": 0.33,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 11.37,
        "winRate": 49.34,
        "banRate": 3.46,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 4.67,
        "winRate": 45.06,
        "banRate": 1.24,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 4.12,
        "winRate": 49.61,
        "banRate": 4.55,
        "tier": "B"
      },
      "thor": {
        "pickRate": 5.4,
        "winRate": 52.53,
        "banRate": 0.87,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 2.22,
        "winRate": 58.94,
        "banRate": 0.3,
        "tier": "S+"
      },
      "venom": {
        "pickRate": 7.06,
        "winRate": 50.1,
        "banRate": 2.54,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 8.11,
        "winRate": 49.4,
        "banRate": 1.33,
        "tier": "A"
      },
      "winter-soldier": {
        "pickRate": 5.54,
        "winRate": 50.27,
        "banRate": 5.31,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 0.89,
        "winRate": 45.6,
        "banRate": 0.43,
        "tier": "C"
      }
    },
    "platinum": {
      "adam-warlock": {
        "pickRate": 1.2,
        "winRate": 52.02,
        "banRate": 0.25,
        "tier": "B"
      },
      "angela": {
        "pickRate": 3.16,
        "winRate": 53.83,
        "banRate": 2.36,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.02,
        "winRate": 51.31,
        "banRate": 2.25,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 1.92,
        "winRate": 52.06,
        "banRate": 25.65,
        "tier": "A"
      },
      "black-widow": {
        "pickRate": 1.6,
        "winRate": 43.47,
        "banRate": 0.53,
        "tier": "C"
      },
      "blade": {
        "pickRate": 3.38,
        "winRate": 50.45,
        "banRate": 4.58,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 2.5,
        "winRate": 53.08,
        "banRate": 0.42,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 13.01,
        "winRate": 48.23,
        "banRate": 15.64,
        "tier": "A"
      },
      "cyclops": {
        "pickRate": 7.21,
        "winRate": 46.35,
        "banRate": 8.8,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 2.0,
        "winRate": 53.93,
        "banRate": 7.51,
        "tier": "A"
      },
      "deadpool": {
        "pickRate": 3.31,
        "winRate": 47.36,
        "banRate": 1.11,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.73,
            "winRate": 45.86
          },
          "Duelist": {
            "pickRate": 1.57,
            "winRate": 47.79
          },
          "Strategist": {
            "pickRate": 5.64,
            "winRate": 47.96
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 4.64,
        "winRate": 53.83,
        "banRate": 72.72,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 16.04,
        "winRate": 50.87,
        "banRate": 3.53,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 2.0,
        "winRate": 45.9,
        "banRate": 4.39,
        "tier": "C"
      },
      "emma-frost": {
        "pickRate": 13.09,
        "winRate": 48.92,
        "banRate": 20.81,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 7.39,
        "winRate": 47.81,
        "banRate": 13.61,
        "tier": "B"
      },
      "gorr-the-god-butcher": {
        "pickRate": 3.52,
        "winRate": 58.22,
        "banRate": 56.67,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 4.18,
        "winRate": 51.11,
        "banRate": 5.3,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 1.47,
        "winRate": 48.23,
        "banRate": 0.48,
        "tier": "C"
      },
      "hela": {
        "pickRate": 3.99,
        "winRate": 50.44,
        "banRate": 5.97,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 4.3,
        "winRate": 54.99,
        "banRate": 1.11,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.19,
        "winRate": 51.94,
        "banRate": 0.5,
        "tier": "B"
      },
      "invisible-woman": {
        "pickRate": 10.78,
        "winRate": 49.98,
        "banRate": 3.17,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 2.83,
        "winRate": 52.25,
        "banRate": 2.87,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 3.63,
        "winRate": 51.81,
        "banRate": 3.04,
        "tier": "A"
      },
      "jeff-the-land-shark": {
        "pickRate": 5.68,
        "winRate": 46.65,
        "banRate": 0.72,
        "tier": "C"
      },
      "jubilee": {
        "pickRate": 14.98,
        "winRate": 50.42,
        "banRate": 8.3,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.7,
        "winRate": 49.85,
        "banRate": 0.42,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 6.16,
        "winRate": 47.86,
        "banRate": 1.25,
        "tier": "B"
      },
      "magik": {
        "pickRate": 4.8,
        "winRate": 57.64,
        "banRate": 13.87,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 11.38,
        "winRate": 48.97,
        "banRate": 3.64,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.09,
        "winRate": 55.36,
        "banRate": 0.25,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 3.71,
        "winRate": 52.96,
        "banRate": 1.22,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 4.98,
        "winRate": 47.88,
        "banRate": 4.03,
        "tier": "B"
      },
      "namor": {
        "pickRate": 6.4,
        "winRate": 48.38,
        "banRate": 41.65,
        "tier": "A"
      },
      "nightcrawler": {
        "pickRate": 14.77,
        "winRate": 49.39,
        "banRate": 8.84,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 2.81,
        "winRate": 58.1,
        "banRate": 79.82,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.9,
        "winRate": 45.97,
        "banRate": 17.58,
        "tier": "B"
      },
      "psylocke": {
        "pickRate": 2.82,
        "winRate": 50.08,
        "banRate": 2.39,
        "tier": "B"
      },
      "rocket-raccoon": {
        "pickRate": 6.41,
        "winRate": 54.57,
        "banRate": 0.93,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 5.58,
        "winRate": 51.33,
        "banRate": 1.98,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 10.94,
        "winRate": 51.78,
        "banRate": 23.16,
        "tier": "S"
      },
      "spider-man": {
        "pickRate": 3.68,
        "winRate": 51.73,
        "banRate": 58.0,
        "tier": "S+"
      },
      "squirrel-girl": {
        "pickRate": 4.6,
        "winRate": 43.1,
        "banRate": 7.08,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.92,
        "winRate": 49.61,
        "banRate": 0.98,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.73,
        "winRate": 55.52,
        "banRate": 0.44,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 11.42,
        "winRate": 50.07,
        "banRate": 4.38,
        "tier": "S"
      },
      "the-punisher": {
        "pickRate": 4.23,
        "winRate": 44.51,
        "banRate": 1.77,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 5.16,
        "winRate": 49.47,
        "banRate": 7.78,
        "tier": "A"
      },
      "thor": {
        "pickRate": 5.98,
        "winRate": 52.53,
        "banRate": 1.16,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 2.27,
        "winRate": 58.04,
        "banRate": 0.34,
        "tier": "S+"
      },
      "venom": {
        "pickRate": 7.05,
        "winRate": 51.03,
        "banRate": 3.7,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 7.92,
        "winRate": 48.16,
        "banRate": 1.31,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 6.87,
        "winRate": 49.28,
        "banRate": 15.78,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 1.12,
        "winRate": 45.22,
        "banRate": 0.7,
        "tier": "C"
      }
    },
    "diamond": {
      "adam-warlock": {
        "pickRate": 1.3,
        "winRate": 51.16,
        "banRate": 0.21,
        "tier": "B"
      },
      "angela": {
        "pickRate": 3.32,
        "winRate": 53.04,
        "banRate": 2.7,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.28,
        "winRate": 51.22,
        "banRate": 3.25,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 2.23,
        "winRate": 50.43,
        "banRate": 18.96,
        "tier": "A"
      },
      "black-widow": {
        "pickRate": 1.66,
        "winRate": 43.29,
        "banRate": 0.61,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.84,
        "winRate": 48.78,
        "banRate": 1.71,
        "tier": "B"
      },
      "captain-america": {
        "pickRate": 2.43,
        "winRate": 53.22,
        "banRate": 0.39,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 12.63,
        "winRate": 47.3,
        "banRate": 12.74,
        "tier": "A"
      },
      "cyclops": {
        "pickRate": 6.51,
        "winRate": 45.79,
        "banRate": 6.47,
        "tier": "C"
      },
      "daredevil": {
        "pickRate": 2.57,
        "winRate": 54.05,
        "banRate": 11.66,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 3.12,
        "winRate": 47.48,
        "banRate": 1.14,
        "tier": "C",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.23,
            "winRate": 45.96
          },
          "Duelist": {
            "pickRate": 1.77,
            "winRate": 48.39
          },
          "Strategist": {
            "pickRate": 5.37,
            "winRate": 47.8
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 3.73,
        "winRate": 54.3,
        "banRate": 76.39,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 18.16,
        "winRate": 50.88,
        "banRate": 2.23,
        "tier": "S+"
      },
      "elsa-bloodstone": {
        "pickRate": 2.55,
        "winRate": 46.63,
        "banRate": 16.16,
        "tier": "B"
      },
      "emma-frost": {
        "pickRate": 11.61,
        "winRate": 48.54,
        "banRate": 33.26,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 8.22,
        "winRate": 48.3,
        "banRate": 20.53,
        "tier": "A"
      },
      "gorr-the-god-butcher": {
        "pickRate": 3.82,
        "winRate": 57.21,
        "banRate": 39.35,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.93,
        "winRate": 52.11,
        "banRate": 3.55,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 1.5,
        "winRate": 48.48,
        "banRate": 0.49,
        "tier": "C"
      },
      "hela": {
        "pickRate": 4.58,
        "winRate": 50.51,
        "banRate": 9.13,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 5.66,
        "winRate": 55.65,
        "banRate": 2.2,
        "tier": "S+"
      },
      "human-torch": {
        "pickRate": 1.47,
        "winRate": 53.39,
        "banRate": 0.88,
        "tier": "A"
      },
      "invisible-woman": {
        "pickRate": 12.08,
        "winRate": 50.16,
        "banRate": 3.17,
        "tier": "A"
      },
      "iron-fist": {
        "pickRate": 3.59,
        "winRate": 51.79,
        "banRate": 4.1,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 2.86,
        "winRate": 51.48,
        "banRate": 1.52,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 4.65,
        "winRate": 48.7,
        "banRate": 0.51,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 14.26,
        "winRate": 50.83,
        "banRate": 5.36,
        "tier": "S"
      },
      "loki": {
        "pickRate": 1.82,
        "winRate": 50.57,
        "banRate": 0.41,
        "tier": "B"
      },
      "luna-snow": {
        "pickRate": 6.91,
        "winRate": 47.45,
        "banRate": 0.78,
        "tier": "B"
      },
      "magik": {
        "pickRate": 5.52,
        "winRate": 57.17,
        "banRate": 15.72,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 12.11,
        "winRate": 48.46,
        "banRate": 3.32,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 2.25,
        "winRate": 56.6,
        "banRate": 0.23,
        "tier": "S"
      },
      "mister-fantastic": {
        "pickRate": 3.7,
        "winRate": 51.91,
        "banRate": 0.9,
        "tier": "A"
      },
      "moon-knight": {
        "pickRate": 3.83,
        "winRate": 47.38,
        "banRate": 1.72,
        "tier": "C"
      },
      "namor": {
        "pickRate": 6.67,
        "winRate": 46.81,
        "banRate": 29.9,
        "tier": "B"
      },
      "nightcrawler": {
        "pickRate": 14.43,
        "winRate": 49.64,
        "banRate": 6.87,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 2.04,
        "winRate": 59.21,
        "banRate": 79.22,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.43,
        "winRate": 46.35,
        "banRate": 34.3,
        "tier": "B"
      },
      "psylocke": {
        "pickRate": 3.13,
        "winRate": 51.08,
        "banRate": 4.93,
        "tier": "A"
      },
      "rocket-raccoon": {
        "pickRate": 6.67,
        "winRate": 54.96,
        "banRate": 0.84,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 5.67,
        "winRate": 51.56,
        "banRate": 2.16,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 9.41,
        "winRate": 51.04,
        "banRate": 13.49,
        "tier": "S"
      },
      "spider-man": {
        "pickRate": 4.59,
        "winRate": 51.14,
        "banRate": 47.14,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 2.68,
        "winRate": 43.31,
        "banRate": 2.28,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.9,
        "winRate": 50.29,
        "banRate": 0.95,
        "tier": "B"
      },
      "storm": {
        "pickRate": 1.7,
        "winRate": 56.35,
        "banRate": 0.41,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 10.62,
        "winRate": 50.55,
        "banRate": 2.58,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 3.73,
        "winRate": 44.34,
        "banRate": 1.64,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 5.83,
        "winRate": 48.01,
        "banRate": 7.24,
        "tier": "B"
      },
      "thor": {
        "pickRate": 6.09,
        "winRate": 52.09,
        "banRate": 1.17,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 2.23,
        "winRate": 56.51,
        "banRate": 0.31,
        "tier": "S"
      },
      "venom": {
        "pickRate": 6.57,
        "winRate": 51.57,
        "banRate": 3.4,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 7.18,
        "winRate": 47.34,
        "banRate": 0.66,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 7.95,
        "winRate": 48.55,
        "banRate": 31.51,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 1.53,
        "winRate": 44.82,
        "banRate": 1.99,
        "tier": "C"
      }
    },
    "grandmaster": {
      "adam-warlock": {
        "pickRate": 1.45,
        "winRate": 50.91,
        "banRate": 0.23,
        "tier": "B"
      },
      "angela": {
        "pickRate": 3.45,
        "winRate": 52.83,
        "banRate": 2.97,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.56,
        "winRate": 50.95,
        "banRate": 3.27,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 2.14,
        "winRate": 47.48,
        "banRate": 5.9,
        "tier": "B"
      },
      "black-widow": {
        "pickRate": 2.0,
        "winRate": 46.28,
        "banRate": 0.89,
        "tier": "C"
      },
      "blade": {
        "pickRate": 2.02,
        "winRate": 47.9,
        "banRate": 0.52,
        "tier": "C"
      },
      "captain-america": {
        "pickRate": 2.35,
        "winRate": 53.51,
        "banRate": 0.51,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 11.2,
        "winRate": 45.53,
        "banRate": 6.61,
        "tier": "B"
      },
      "cyclops": {
        "pickRate": 6.12,
        "winRate": 45.81,
        "banRate": 3.71,
        "tier": "B"
      },
      "daredevil": {
        "pickRate": 3.68,
        "winRate": 54.76,
        "banRate": 27.02,
        "tier": "S"
      },
      "deadpool": {
        "pickRate": 3.04,
        "winRate": 47.84,
        "banRate": 1.67,
        "tier": "B",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.03,
            "winRate": 46.89
          },
          "Duelist": {
            "pickRate": 2.01,
            "winRate": 49.21
          },
          "Strategist": {
            "pickRate": 5.08,
            "winRate": 47.68
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 3.25,
        "winRate": 54.27,
        "banRate": 78.8,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 19.57,
        "winRate": 50.85,
        "banRate": 1.2,
        "tier": "S+"
      },
      "elsa-bloodstone": {
        "pickRate": 3.34,
        "winRate": 49.07,
        "banRate": 47.42,
        "tier": "A"
      },
      "emma-frost": {
        "pickRate": 9.71,
        "winRate": 48.74,
        "banRate": 46.51,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 9.27,
        "winRate": 49.76,
        "banRate": 41.59,
        "tier": "S"
      },
      "gorr-the-god-butcher": {
        "pickRate": 4.2,
        "winRate": 55.81,
        "banRate": 15.77,
        "tier": "S+"
      },
      "groot": {
        "pickRate": 3.5,
        "winRate": 53.14,
        "banRate": 1.75,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 1.37,
        "winRate": 47.54,
        "banRate": 0.41,
        "tier": "C"
      },
      "hela": {
        "pickRate": 6.01,
        "winRate": 51.36,
        "banRate": 14.44,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 8.01,
        "winRate": 54.99,
        "banRate": 3.59,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.72,
        "winRate": 52.87,
        "banRate": 1.34,
        "tier": "A"
      },
      "invisible-woman": {
        "pickRate": 14.85,
        "winRate": 50.77,
        "banRate": 4.0,
        "tier": "S"
      },
      "iron-fist": {
        "pickRate": 4.42,
        "winRate": 50.58,
        "banRate": 4.78,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 1.85,
        "winRate": 50.11,
        "banRate": 0.5,
        "tier": "B"
      },
      "jeff-the-land-shark": {
        "pickRate": 4.03,
        "winRate": 50.1,
        "banRate": 0.46,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 11.6,
        "winRate": 50.63,
        "banRate": 1.96,
        "tier": "S"
      },
      "loki": {
        "pickRate": 2.47,
        "winRate": 52.0,
        "banRate": 1.0,
        "tier": "A"
      },
      "luna-snow": {
        "pickRate": 7.89,
        "winRate": 47.65,
        "banRate": 0.45,
        "tier": "B"
      },
      "magik": {
        "pickRate": 5.9,
        "winRate": 55.89,
        "banRate": 9.24,
        "tier": "S+"
      },
      "magneto": {
        "pickRate": 12.98,
        "winRate": 48.26,
        "banRate": 2.55,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 3.0,
        "winRate": 58.28,
        "banRate": 0.25,
        "tier": "S+"
      },
      "mister-fantastic": {
        "pickRate": 2.99,
        "winRate": 50.49,
        "banRate": 0.47,
        "tier": "B"
      },
      "moon-knight": {
        "pickRate": 2.4,
        "winRate": 46.44,
        "banRate": 0.52,
        "tier": "C"
      },
      "namor": {
        "pickRate": 6.35,
        "winRate": 44.74,
        "banRate": 14.47,
        "tier": "B"
      },
      "nightcrawler": {
        "pickRate": 13.92,
        "winRate": 50.0,
        "banRate": 4.35,
        "tier": "S"
      },
      "peni-parker": {
        "pickRate": 1.76,
        "winRate": 59.53,
        "banRate": 64.96,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 3.3,
        "winRate": 47.57,
        "banRate": 49.59,
        "tier": "A"
      },
      "psylocke": {
        "pickRate": 4.02,
        "winRate": 52.53,
        "banRate": 12.15,
        "tier": "A"
      },
      "rocket-raccoon": {
        "pickRate": 6.83,
        "winRate": 55.05,
        "banRate": 0.59,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 6.21,
        "winRate": 52.1,
        "banRate": 2.71,
        "tier": "A"
      },
      "scarlet-witch": {
        "pickRate": 6.0,
        "winRate": 49.0,
        "banRate": 3.14,
        "tier": "B"
      },
      "spider-man": {
        "pickRate": 5.85,
        "winRate": 50.57,
        "banRate": 30.18,
        "tier": "S"
      },
      "squirrel-girl": {
        "pickRate": 1.22,
        "winRate": 40.05,
        "banRate": 0.45,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.99,
        "winRate": 50.95,
        "banRate": 0.94,
        "tier": "A"
      },
      "storm": {
        "pickRate": 1.54,
        "winRate": 55.84,
        "banRate": 0.34,
        "tier": "S"
      },
      "the-hood": {
        "pickRate": 8.92,
        "winRate": 50.42,
        "banRate": 1.03,
        "tier": "A"
      },
      "the-punisher": {
        "pickRate": 3.51,
        "winRate": 45.21,
        "banRate": 1.39,
        "tier": "C"
      },
      "the-thing": {
        "pickRate": 5.79,
        "winRate": 45.38,
        "banRate": 4.38,
        "tier": "C"
      },
      "thor": {
        "pickRate": 6.07,
        "winRate": 51.8,
        "banRate": 1.36,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 2.13,
        "winRate": 54.99,
        "banRate": 0.29,
        "tier": "A"
      },
      "venom": {
        "pickRate": 6.42,
        "winRate": 51.98,
        "banRate": 2.78,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 6.27,
        "winRate": 46.3,
        "banRate": 0.35,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 9.3,
        "winRate": 47.49,
        "banRate": 39.08,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 2.18,
        "winRate": 45.43,
        "banRate": 8.78,
        "tier": "C"
      }
    },
    "celestial-plus": {
      "adam-warlock": {
        "pickRate": 1.91,
        "winRate": 52.04,
        "banRate": 1.0,
        "tier": "A"
      },
      "angela": {
        "pickRate": 3.75,
        "winRate": 53.03,
        "banRate": 5.53,
        "tier": "A"
      },
      "black-cat": {
        "pickRate": 1.51,
        "winRate": 48.84,
        "banRate": 1.98,
        "tier": "B"
      },
      "black-panther": {
        "pickRate": 1.58,
        "winRate": 43.94,
        "banRate": 1.33,
        "tier": "C"
      },
      "black-widow": {
        "pickRate": 2.62,
        "winRate": 47.11,
        "banRate": 1.4,
        "tier": "B"
      },
      "blade": {
        "pickRate": 1.26,
        "winRate": 44.46,
        "banRate": 0.36,
        "tier": "C"
      },
      "captain-america": {
        "pickRate": 2.2,
        "winRate": 52.97,
        "banRate": 1.35,
        "tier": "A"
      },
      "cloak-and-dagger": {
        "pickRate": 7.77,
        "winRate": 44.21,
        "banRate": 1.69,
        "tier": "B"
      },
      "cyclops": {
        "pickRate": 8.07,
        "winRate": 47.5,
        "banRate": 4.02,
        "tier": "A"
      },
      "daredevil": {
        "pickRate": 4.58,
        "winRate": 54.93,
        "banRate": 47.33,
        "tier": "S+"
      },
      "deadpool": {
        "pickRate": 3.09,
        "winRate": 47.71,
        "banRate": 3.42,
        "tier": "B",
        "roleBreakdown": {
          "Vanguard": {
            "pickRate": 2.39,
            "winRate": 48.66
          },
          "Duelist": {
            "pickRate": 1.67,
            "winRate": 49.5
          },
          "Strategist": {
            "pickRate": 5.21,
            "winRate": 46.7
          }
        }
      },
      "devil-dinosaur": {
        "pickRate": 3.83,
        "winRate": 54.2,
        "banRate": 80.12,
        "tier": "S+"
      },
      "doctor-strange": {
        "pickRate": 18.25,
        "winRate": 50.84,
        "banRate": 0.43,
        "tier": "S"
      },
      "elsa-bloodstone": {
        "pickRate": 5.38,
        "winRate": 49.76,
        "banRate": 64.27,
        "tier": "S"
      },
      "emma-frost": {
        "pickRate": 11.6,
        "winRate": 50.66,
        "banRate": 51.33,
        "tier": "S"
      },
      "gambit": {
        "pickRate": 10.3,
        "winRate": 51.15,
        "banRate": 66.69,
        "tier": "S+"
      },
      "gorr-the-god-butcher": {
        "pickRate": 3.25,
        "winRate": 53.02,
        "banRate": 2.97,
        "tier": "A"
      },
      "groot": {
        "pickRate": 3.56,
        "winRate": 54.17,
        "banRate": 1.94,
        "tier": "A"
      },
      "hawkeye": {
        "pickRate": 0.81,
        "winRate": 44.4,
        "banRate": 0.18,
        "tier": "C"
      },
      "hela": {
        "pickRate": 8.24,
        "winRate": 51.02,
        "banRate": 14.68,
        "tier": "A"
      },
      "hulk-bruce-banner": {
        "pickRate": 8.5,
        "winRate": 53.66,
        "banRate": 3.97,
        "tier": "S"
      },
      "human-torch": {
        "pickRate": 1.2,
        "winRate": 49.84,
        "banRate": 1.28,
        "tier": "B"
      },
      "invisible-woman": {
        "pickRate": 21.64,
        "winRate": 50.85,
        "banRate": 4.72,
        "tier": "S+"
      },
      "iron-fist": {
        "pickRate": 4.09,
        "winRate": 49.33,
        "banRate": 5.02,
        "tier": "A"
      },
      "iron-man": {
        "pickRate": 0.74,
        "winRate": 43.54,
        "banRate": 0.14,
        "tier": "C"
      },
      "jeff-the-land-shark": {
        "pickRate": 4.04,
        "winRate": 49.36,
        "banRate": 0.77,
        "tier": "B"
      },
      "jubilee": {
        "pickRate": 5.94,
        "winRate": 48.89,
        "banRate": 0.35,
        "tier": "B"
      },
      "loki": {
        "pickRate": 5.17,
        "winRate": 54.15,
        "banRate": 7.22,
        "tier": "S"
      },
      "luna-snow": {
        "pickRate": 7.14,
        "winRate": 46.16,
        "banRate": 0.14,
        "tier": "B"
      },
      "magik": {
        "pickRate": 4.4,
        "winRate": 54.58,
        "banRate": 2.98,
        "tier": "S"
      },
      "magneto": {
        "pickRate": 14.54,
        "winRate": 48.32,
        "banRate": 1.47,
        "tier": "A"
      },
      "mantis": {
        "pickRate": 5.2,
        "winRate": 59.91,
        "banRate": 0.61,
        "tier": "S+"
      },
      "mister-fantastic": {
        "pickRate": 1.61,
        "winRate": 49.04,
        "banRate": 0.34,
        "tier": "B"
      },
      "moon-knight": {
        "pickRate": 1.11,
        "winRate": 44.1,
        "banRate": 0.11,
        "tier": "C"
      },
      "namor": {
        "pickRate": 4.33,
        "winRate": 43.07,
        "banRate": 3.2,
        "tier": "C"
      },
      "nightcrawler": {
        "pickRate": 11.58,
        "winRate": 50.54,
        "banRate": 3.02,
        "tier": "A"
      },
      "peni-parker": {
        "pickRate": 1.85,
        "winRate": 60.52,
        "banRate": 27.79,
        "tier": "S+"
      },
      "phoenix": {
        "pickRate": 4.83,
        "winRate": 49.96,
        "banRate": 58.09,
        "tier": "S"
      },
      "psylocke": {
        "pickRate": 5.88,
        "winRate": 53.05,
        "banRate": 22.35,
        "tier": "S"
      },
      "rocket-raccoon": {
        "pickRate": 8.03,
        "winRate": 55.27,
        "banRate": 0.66,
        "tier": "S"
      },
      "rogue": {
        "pickRate": 7.21,
        "winRate": 53.05,
        "banRate": 5.79,
        "tier": "S"
      },
      "scarlet-witch": {
        "pickRate": 2.04,
        "winRate": 45.64,
        "banRate": 0.34,
        "tier": "B"
      },
      "spider-man": {
        "pickRate": 6.91,
        "winRate": 50.12,
        "banRate": 20.29,
        "tier": "A"
      },
      "squirrel-girl": {
        "pickRate": 0.58,
        "winRate": 36.95,
        "banRate": 0.13,
        "tier": "C"
      },
      "star-lord": {
        "pickRate": 2.8,
        "winRate": 52.86,
        "banRate": 0.95,
        "tier": "A"
      },
      "storm": {
        "pickRate": 1.05,
        "winRate": 53.12,
        "banRate": 0.26,
        "tier": "A"
      },
      "the-hood": {
        "pickRate": 6.58,
        "winRate": 48.47,
        "banRate": 0.34,
        "tier": "B"
      },
      "the-punisher": {
        "pickRate": 3.62,
        "winRate": 46.4,
        "banRate": 1.43,
        "tier": "B"
      },
      "the-thing": {
        "pickRate": 4.39,
        "winRate": 43.37,
        "banRate": 1.53,
        "tier": "C"
      },
      "thor": {
        "pickRate": 5.43,
        "winRate": 52.62,
        "banRate": 3.54,
        "tier": "A"
      },
      "ultron": {
        "pickRate": 1.94,
        "winRate": 55.14,
        "banRate": 0.83,
        "tier": "A"
      },
      "venom": {
        "pickRate": 5.92,
        "winRate": 52.47,
        "banRate": 3.06,
        "tier": "A"
      },
      "white-fox": {
        "pickRate": 4.11,
        "winRate": 43.73,
        "banRate": 0.07,
        "tier": "B"
      },
      "winter-soldier": {
        "pickRate": 12.55,
        "winRate": 45.59,
        "banRate": 22.5,
        "tier": "A"
      },
      "wolverine": {
        "pickRate": 3.32,
        "winRate": 47.9,
        "banRate": 23.33,
        "tier": "A"
      }
    }
  }
};

export const OFFICIAL_LINEUP_STATS = {
  "pc": {
    "all": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 68.3,
        "winRate": 52.94
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 15.96,
        "winRate": 47.58
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 6.45,
        "winRate": 44.01
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 5.39,
        "winRate": 44.38
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.95,
        "winRate": 44.87
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.56,
        "winRate": 31.11
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.41,
        "winRate": 30.19
      }
    ],
    "bronze": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 56.72,
        "winRate": 53.29
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 23.9,
        "winRate": 51.7
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 9.42,
        "winRate": 47.96
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 4.87,
        "winRate": 42.85
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.25,
        "winRate": 37.36
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 1.16,
        "winRate": 33.76
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.94,
        "winRate": 40.45
      },
      {
        "comp": "0-3-3",
        "vanguard": 0,
        "duelist": 3,
        "strategist": 3,
        "pickRate": 0.56,
        "winRate": 38.47
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 0.53,
        "winRate": 33.22
      }
    ],
    "silver": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 61.45,
        "winRate": 52.83
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 21.39,
        "winRate": 51.15
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 8.43,
        "winRate": 45.89
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 4.96,
        "winRate": 42.2
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.17,
        "winRate": 38.94
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.77,
        "winRate": 32.95
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.66,
        "winRate": 37.92
      },
      {
        "comp": "0-3-3",
        "vanguard": 0,
        "duelist": 3,
        "strategist": 3,
        "pickRate": 0.35,
        "winRate": 35.48
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 0.33,
        "winRate": 32.2
      }
    ],
    "gold": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 65.92,
        "winRate": 52.93
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 17.23,
        "winRate": 49.2
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 8.02,
        "winRate": 44.64
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 5.77,
        "winRate": 42.94
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.29,
        "winRate": 40.75
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.46,
        "winRate": 29.92
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.42,
        "winRate": 33.45
      }
    ],
    "platinum": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 69.29,
        "winRate": 53.05
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 14.83,
        "winRate": 46.78
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 6.81,
        "winRate": 43.46
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 5.86,
        "winRate": 44.18
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.65,
        "winRate": 43.0
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.39,
        "winRate": 27.36
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.35,
        "winRate": 27.34
      }
    ],
    "diamond": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 72.44,
        "winRate": 53.0
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 13.65,
        "winRate": 44.59
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 5.08,
        "winRate": 45.36
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 4.86,
        "winRate": 42.13
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 2.32,
        "winRate": 45.51
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.47,
        "winRate": 28.93
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.32,
        "winRate": 22.36
      }
    ],
    "grandmaster": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 73.49,
        "winRate": 52.69
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 12.61,
        "winRate": 43.32
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 4.87,
        "winRate": 48.27
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 3.69,
        "winRate": 49.46
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 3.1,
        "winRate": 40.1
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.8,
        "winRate": 34.32
      },
      {
        "comp": "3-2-1",
        "vanguard": 3,
        "duelist": 2,
        "strategist": 1,
        "pickRate": 0.34,
        "winRate": 38.41
      }
    ],
    "celestial-plus": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 71.63,
        "winRate": 52.12
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 10.29,
        "winRate": 40.69
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 7.65,
        "winRate": 54.5
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 5.2,
        "winRate": 51.87
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 1.72,
        "winRate": 37.93
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 1.44,
        "winRate": 37.68
      },
      {
        "comp": "3-2-1",
        "vanguard": 3,
        "duelist": 2,
        "strategist": 1,
        "pickRate": 0.68,
        "winRate": 38.04
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 0.5,
        "winRate": 23.98
      }
    ]
  },
  "console": {
    "all": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 67.72,
        "winRate": 53.63
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 16.45,
        "winRate": 47.78
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 6.07,
        "winRate": 43.04
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 5.29,
        "winRate": 43.36
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.83,
        "winRate": 43.72
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.78,
        "winRate": 31.53
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.61,
        "winRate": 34.16
      },
      {
        "comp": "0-3-3",
        "vanguard": 0,
        "duelist": 3,
        "strategist": 3,
        "pickRate": 0.32,
        "winRate": 31.32
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 0.32,
        "winRate": 27.05
      }
    ],
    "bronze": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 45.98,
        "winRate": 54.95
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 29.62,
        "winRate": 53.8
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 9.88,
        "winRate": 49.88
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 4.46,
        "winRate": 47.3
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 2.34,
        "winRate": 38.47
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 2.2,
        "winRate": 45.34
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.64,
        "winRate": 42.17
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 1.39,
        "winRate": 38.19
      },
      {
        "comp": "0-3-3",
        "vanguard": 0,
        "duelist": 3,
        "strategist": 3,
        "pickRate": 1.21,
        "winRate": 42.33
      },
      {
        "comp": "3-2-1",
        "vanguard": 3,
        "duelist": 2,
        "strategist": 1,
        "pickRate": 0.41,
        "winRate": 33.68
      }
    ],
    "silver": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 54.21,
        "winRate": 54.35
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 25.65,
        "winRate": 52.03
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 8.67,
        "winRate": 46.56
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 4.96,
        "winRate": 43.79
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.51,
        "winRate": 40.58
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 1.39,
        "winRate": 35.68
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 1.35,
        "winRate": 41.31
      },
      {
        "comp": "0-3-3",
        "vanguard": 0,
        "duelist": 3,
        "strategist": 3,
        "pickRate": 0.72,
        "winRate": 36.47
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 0.71,
        "winRate": 34.52
      }
    ],
    "gold": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 61.96,
        "winRate": 53.94
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 19.7,
        "winRate": 49.86
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 7.95,
        "winRate": 43.93
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 6.04,
        "winRate": 43.22
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.44,
        "winRate": 41.14
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.77,
        "winRate": 32.12
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.75,
        "winRate": 36.52
      },
      {
        "comp": "0-3-3",
        "vanguard": 0,
        "duelist": 3,
        "strategist": 3,
        "pickRate": 0.44,
        "winRate": 31.98
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 0.31,
        "winRate": 28.59
      }
    ],
    "platinum": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 67.86,
        "winRate": 53.75
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 15.67,
        "winRate": 47.34
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 6.74,
        "winRate": 42.25
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 6.11,
        "winRate": 42.94
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.49,
        "winRate": 41.71
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.57,
        "winRate": 29.08
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.51,
        "winRate": 30.71
      }
    ],
    "diamond": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 73.1,
        "winRate": 53.44
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 13.5,
        "winRate": 44.92
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 4.99,
        "winRate": 42.57
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 4.81,
        "winRate": 40.65
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 1.76,
        "winRate": 42.93
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.58,
        "winRate": 28.35
      },
      {
        "comp": "0-4-2",
        "vanguard": 0,
        "duelist": 4,
        "strategist": 2,
        "pickRate": 0.38,
        "winRate": 25.76
      }
    ],
    "grandmaster": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 76.82,
        "winRate": 53.11
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 11.6,
        "winRate": 42.32
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 4.02,
        "winRate": 44.21
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 3.05,
        "winRate": 39.27
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 2.58,
        "winRate": 46.12
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 0.74,
        "winRate": 29.45
      }
    ],
    "celestial-plus": [
      {
        "comp": "2-2-2",
        "vanguard": 2,
        "duelist": 2,
        "strategist": 2,
        "pickRate": 77.19,
        "winRate": 52.67
      },
      {
        "comp": "1-3-2",
        "vanguard": 1,
        "duelist": 3,
        "strategist": 2,
        "pickRate": 8.67,
        "winRate": 37.8
      },
      {
        "comp": "3-1-2",
        "vanguard": 3,
        "duelist": 1,
        "strategist": 2,
        "pickRate": 5.94,
        "winRate": 53.28
      },
      {
        "comp": "2-1-3",
        "vanguard": 2,
        "duelist": 1,
        "strategist": 3,
        "pickRate": 3.85,
        "winRate": 49.89
      },
      {
        "comp": "1-2-3",
        "vanguard": 1,
        "duelist": 2,
        "strategist": 3,
        "pickRate": 1.45,
        "winRate": 36.02
      },
      {
        "comp": "2-3-1",
        "vanguard": 2,
        "duelist": 3,
        "strategist": 1,
        "pickRate": 1.25,
        "winRate": 29.35
      },
      {
        "comp": "3-2-1",
        "vanguard": 3,
        "duelist": 2,
        "strategist": 1,
        "pickRate": 0.44,
        "winRate": 35.2
      },
      {
        "comp": "1-4-1",
        "vanguard": 1,
        "duelist": 4,
        "strategist": 1,
        "pickRate": 0.4,
        "winRate": 11.77
      }
    ]
  }
};

const TIER_ORDER = { 'S+': 0, S: 1, A: 2, B: 3, C: 4 };

const RANK_ALIASES = {
  all: 'all',
  'all ranks': 'all',
  bronze: 'bronze',
  silver: 'silver',
  gold: 'gold',
  platinum: 'platinum',
  diamond: 'diamond',
  grandmaster: 'grandmaster',
  'celestial-plus': 'celestial-plus',
  'celestial+': 'celestial-plus',
  'celestial and above': 'celestial-plus',
  'celestial & above': 'celestial-plus',
  celestial: 'celestial-plus',
  eternity: 'celestial-plus',
  'eternity+': 'celestial-plus',
  'one above all': 'celestial-plus'
};

function normalizePlatform(platform = 'pc') {
  const key = String(platform || 'pc').trim().toLowerCase();
  return key === 'console' ? 'console' : 'pc';
}

function normalizeRankKey(rank = 'all') {
  const raw = String(rank || 'all').trim().toLowerCase();
  const mapped = RANK_ALIASES[raw] || raw;
  return OFFICIAL_HERO_STATS.pc[mapped] ? mapped : 'all';
}

function normalizeRoleFilter(role = 'ALL') {
  const raw = String(role || 'ALL').trim().toLowerCase();
  if (!raw || raw === 'all') return 'ALL';
  if (raw === 'vanguard') return 'Vanguard';
  if (raw === 'duelist') return 'Duelist';
  if (raw === 'strategist') return 'Strategist';
  if (raw === 'multi-role' || raw === 'flex') return 'Multi-Role';
  return 'ALL';
}

/**
 * Returns official competitive hero statistics for the given heroId, platform, and rank,
 * or null if the hero is not present in the snapshot (e.g. Dracula).
 */
export function getOfficialHeroStat(heroId, { platform = 'pc', rank = 'all' } = {}) {
  if (!heroId) return null;
  const p = normalizePlatform(platform);
  const r = normalizeRankKey(rank);
  return OFFICIAL_HERO_STATS[p]?.[r]?.[heroId] || null;
}

/**
 * Returns a sorted array of official competitive hero rankings for the given filters.
 * When filtering by a specific single role (Vanguard/Duelist/Strategist), multi-role heroes
 * like Deadpool use their exact role-specific pickRate and winRate from the official dataset.
 */
export function getOfficialRankings({
  platform = 'pc',
  rank = 'all',
  role = 'ALL',
  sortBy = 'winRate'
} = {}) {
  const p = normalizePlatform(platform);
  const r = normalizeRankKey(rank);
  const roleFilter = normalizeRoleFilter(role);
  const rankMap = OFFICIAL_HERO_STATS[p]?.[r] || {};

  const items = [];
  for (const [heroId, stat] of Object.entries(rankMap)) {
    const hero = HERO_BY_ID[heroId] || null;
    if (roleFilter === 'Multi-Role') {
      if (hero?.role !== 'Multi-Role') continue;
    } else if (roleFilter !== 'ALL') {
      if (!hero?.roles?.includes(roleFilter)) continue;
    }

    const roleSpecific =
      roleFilter !== 'ALL' && roleFilter !== 'Multi-Role'
        ? stat.roleBreakdown?.[roleFilter]
        : null;

    items.push({
      heroId,
      hero,
      name: hero?.name || heroId,
      role: hero?.role || null,
      roles: hero?.roles || [],
      pickRate: roleSpecific ? roleSpecific.pickRate : stat.pickRate,
      winRate: roleSpecific ? roleSpecific.winRate : stat.winRate,
      banRate: stat.banRate,
      tier: stat.tier,
      ...(stat.roleBreakdown ? { roleBreakdown: stat.roleBreakdown } : {})
    });
  }

  const sortKey = String(sortBy || 'winRate').trim();
  items.sort((a, b) => {
    if (sortKey === 'pickRate') {
      return b.pickRate - a.pickRate || b.winRate - a.winRate || a.name.localeCompare(b.name);
    }
    if (sortKey === 'banRate') {
      return b.banRate - a.banRate || b.winRate - a.winRate || a.name.localeCompare(b.name);
    }
    if (sortKey === 'tier') {
      const ta = TIER_ORDER[a.tier] ?? 99;
      const tb = TIER_ORDER[b.tier] ?? 99;
      return ta - tb || b.winRate - a.winRate || b.pickRate - a.pickRate || a.name.localeCompare(b.name);
    }
    if (sortKey === 'name') {
      return a.name.localeCompare(b.name);
    }
    return b.winRate - a.winRate || b.pickRate - a.pickRate || a.name.localeCompare(b.name);
  });

  return items;
}

/**
 * Returns official competitive team composition (role count) statistics for the given platform and rank.
 */
export function getOfficialLineups({ platform = 'pc', rank = 'all' } = {}) {
  const p = normalizePlatform(platform);
  const r = normalizeRankKey(rank);
  return (OFFICIAL_LINEUP_STATS[p]?.[r] || []).slice();
}
