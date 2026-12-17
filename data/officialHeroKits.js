// Auto-generated from official https://www.marvelrivals.com/heroes/ hero pages.
export const OFFICIAL_KITS_META = {
  "sourceUrl": "https://www.marvelrivals.com/heroes/",
  "fetchedAt": "2026-12-17T05:16:53Z",
  "heroCount": 56,
  "totalSkills": 490,
  "totalTeamUpEntries": 112
};

export const OFFICIAL_HERO_KITS = {
  "adam-warlock": {
    "id": "adam-warlock",
    "pageId": "366w78k4i4gap",
    "pageUrl": "https://www.marvelrivals.com/heroes/366w78k4i4gap/",
    "variants": [
      {
        "index": 0,
        "label": "Adam Warlock",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Quantum Magic",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/366w78k4i4gap/skills/strategist-01_93b63639.png",
        "description": "Launch quantum energy to deal damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast direct hit",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "60 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 60% at 40m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Karmic Revival",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/366w78k4i4gap/skills/strategist-02_fe458efb.png",
        "description": "Take to the skies, entering a flying state and swiftly surge forward",
        "stats": [
          {
            "label": "Movement Boost",
            "value": "4m/s",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "120",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "30/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "8/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Karmic Revival",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/366w78k4i4gap/skills/strategist-03_b4507da7.png",
        "description": "Awaken the karma of allies to revive them. Allies revived have lower health but enjoy a brief period of Invincibility",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Revive allies within range, centered on Adam. Continuously monitor for fallen allies within this range; if they enter the area, they can be revived at the casting location",
            "unit": ""
          },
          {
            "label": "Health Upon Revival",
            "value": "30% of the Max Health",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "35m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4500",
            "unit": ""
          },
          {
            "label": "Health Upon Revival",
            "value": "Allies revived will be blessed with Bonus Health equal to 70% of their Maximum Health with a 5s duration. Bonus Health falloff begins at 5s, decreasing to 0 in 2s.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Soul Bond",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/366w78k4i4gap/skills/strategist-04_da063bfd.png",
        "description": "Forge a soul bond with allies, granting Healing Over Time and distributing damage taken across the bond",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Adam Warlock will share a portion of the damage sustained by linked allies. If Adam Warlock sustains damage that would KO him due to the link, then the link will be broken, and he will retain 1 Health. The link will also break once enough damage is sustained, if Adam Warlock or the linked ally leave the link's range, or after a certain length of time has passed",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Adam can hover and attack during the ability's duration",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Maximum Damage Shared Per Target",
            "value": "250",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "40s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Avatar Life Stream",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/366w78k4i4gap/skills/strategist-05_97cc78ae.png",
        "description": "Target an ally for a bouncing stream of healing energy, which also heals himself upon casting; self-targets if no ally is selected",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Bouncing target does not include Adam Warlock",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "55",
            "unit": ""
          },
          {
            "label": "Healing Amount (self)",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Number of Bounces",
            "value": "4",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "20m spherical radius",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 6s to recharge; when a critical hit lands on an enemy, reduce the cooldown time of Avatar Life Stream by 1s.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cosmic Cluster",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/366w78k4i4gap/skills/strategist-06_239d6e18.png",
        "description": "Gather quantum energy into a cluster and then swiftly launch it at the enemy",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged release, with multiple delayed projectiles",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Maximum Projectile Count",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "The firing interval for a single charged shot is 0.3s, while the interval for multiple shots is 0.07s",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100 m/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Cosmic Cluster shares ammo with Quantum Magic, each hit reduces the cooldown of Avatar Life Stream by 0.6s.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Regenerative Cocoon",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/366w78k4i4gap/skills/strategist-07_03be18ba.png",
        "description": "Once his body perishes, Adam Warlock can freely move as a soul and reforge his body at a chosen spot",
        "stats": [
          {
            "label": "Cooldown",
            "value": "105s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Cosmic Cyclone",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0y3irl675pm6t/avatar_01050541.png",
        "anchorIds": [
          "storm"
        ],
        "memberIds": [
          "storm",
          "adam-warlock",
          "human-torch"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Shift",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-366w78k4i4gap/base_c8253b7f.png",
            "description": "Base Effect: Teammates linked by Soul Bond receive a Speed Boost.\nEnhanced Effect: When teaming up with Storm, linked teammates additionally gain a Damage Boost.",
            "stats": [
              {
                "label": "Movement Boost",
                "value": "20%",
                "unit": ""
              },
              {
                "label": "Soul Bond Range Increase",
                "value": "5m",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Shift",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-366w78k4i4gap/base_c8253b7f.png",
            "description": "Base Effect: Teammates linked by Soul Bond receive a Speed Boost.\nEnhanced Effect: When teaming up with Storm, linked teammates additionally gain a Damage Boost.",
            "stats": [
              {
                "label": "Damage Boost",
                "value": "8%",
                "unit": ""
              },
              {
                "label": "Movement Boost",
                "value": "30%",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Flawless Design",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-366w78k4i4gap/avatar_fe7225d9.png",
        "anchorIds": [
          "ultron"
        ],
        "memberIds": [
          "ultron",
          "adam-warlock"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-366w78k4i4gap/base_6d012c1f.png",
            "description": "Base Effect: Cosmic Cluster now provides healing to allies.\nEnhanced Effect: When teaming up with Ultron, Cosmic Cluster creates an explosion upon impact.",
            "stats": [
              {
                "label": "Healing to Allies Hit by Cosmic Cluster",
                "value": "18 per round",
                "unit": ""
              },
              {
                "label": "Quantum Magic Ammo Increase",
                "value": "10",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-366w78k4i4gap/base_6d012c1f.png",
            "description": "Base Effect: Cosmic Cluster now provides healing to allies.\nEnhanced Effect: When teaming up with Ultron, Cosmic Cluster creates an explosion upon impact.",
            "stats": [
              {
                "label": "Spell Field Range",
                "value": "3m spherical radius",
                "unit": ""
              },
              {
                "label": "Spell Field Damage",
                "value": "5/shot",
                "unit": ""
              },
              {
                "label": "Spell Field Healing",
                "value": "7/shot",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "angela": {
    "id": "angela",
    "pageId": "2g4bea0bj96lx",
    "pageUrl": "https://www.marvelrivals.com/heroes/2g4bea0bj96lx/",
    "variants": [
      {
        "index": 0,
        "label": "Angela",
        "role": "Vanguard",
        "health": "350+200 Regenerative Shield",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Spear of Ichors",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-01_f04790d6.png",
        "description": "Lunge forward with your spear, dealing damage that increases with Attack Charge. At full charge, Spear of Ichor can launch up enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Charge-Damage Conversion Ratio",
            "value": "35%",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "7m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.96s per hit",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "At full charge, Spear of Ichor can launch up enemies and cause 20 extra damage.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Axes of Ichors",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-02_89906952.png",
        "description": "Alternate powerful strikes forward with twin axes, dealing increased damage as Attack Charge grows. The fourth strike propels you forward in a swift dash",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "First three strikes: 35; the forth strike: 50.",
            "unit": ""
          },
          {
            "label": "Charge-Damage Conversion Ratio",
            "value": "50%",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "First three strikes: 0.4s per hit; the forth strike: 0.6s per hit.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The fourth strike propels you forward in a swift dash.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Shielded Stance",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-03_480c03ed.png",
        "description": "Transform Ichors into a shield, gaining Attack Charge when absorbing damage",
        "stats": [
          {
            "label": "Maximum Shield Value",
            "value": "350",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Cooldown After Destroyed",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Delayed Recovery After Release",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Recovery Speed",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Damage Resisted-Charge Conversion Ratio",
            "value": "35%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Seraphic Soar",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-04_acc4ce0d.png",
        "description": "Glide freely through the air. Continuous flight builds Attack Charge",
        "stats": [
          {
            "label": "Time Required to Enter Glide",
            "value": "0.1s",
            "unit": ""
          },
          {
            "label": "Glide Activation Condition",
            "value": "Maintain a forward speed of at least 1m/s for 0.5s",
            "unit": ""
          },
          {
            "label": "Glide Speed",
            "value": "11m/s",
            "unit": ""
          },
          {
            "label": "Passive Energy Gained During Glide",
            "value": "22.2/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Divine Judgement",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-05_f715d44b.png",
        "description": "Dive downward, switch to twin axes and infuse the ground with Ichors to create a Divine Judgement Zone upon impact. Upon activation, gain enhanced Speed and attacks grant Bonus Health to self and nearby allies for 6s, without needing to remain within the zone. Using Wingblade Ascent during this time removes these buffs",
        "stats": [
          {
            "label": "Damage",
            "value": "Hit damage: 30; damage over time: 15/s",
            "unit": ""
          },
          {
            "label": "Damage Over Time Spell Field Range",
            "value": "A cylindrical spell field with a radius of 8m and a height of 2m.",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Movement Boost (self)",
            "value": "35%",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "During the 6s buff after activating Divine Judgement, Angela’s each Axes of Ichors hit grants 55 Bonus Health to herself and 25 Bonus Health to allies within the area. She does not need to remain within the zone; using Wingblade Ascent removes the buff.",
            "unit": ""
          },
          {
            "label": "Bonus Max Health",
            "value": "200",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Wingblade Ascent",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-06_bf32103b.png",
        "description": "Take to the skies, switching back to Spear of Ichors",
        "stats": [
          {
            "label": "Ascent Height",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Ascent Duration",
            "value": "0.35s",
            "unit": ""
          },
          {
            "label": "Ascent Elevation Angle",
            "value": "60°",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Assassin's Charge",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-07_89fb60dc.png",
        "description": "Enter an accelerated dash state, enemies struck head-on are carried through the air for a short distance",
        "stats": [
          {
            "label": "Cooldown",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "12.5/s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "25/s; 75/s when piercing an enemy",
            "unit": ""
          },
          {
            "label": "One-Time Energy Cost",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Energy Required to Activate the Ability",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Recover Delay",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Dash State Speed",
            "value": "18 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Enemies Could Be Carried",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Passive Energy Gained During the Dash",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Every enemy pierced grants Angela with a 50/s passive energy recovery.",
            "unit": ""
          },
          {
            "label": "Piercing Damage",
            "value": "30",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Heven's Retribution",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2g4bea0bj96lx/skills/vanguard-08_a336bd75.png",
        "description": "Wrap your spear in ribbons and hurl it with force. Upon impact, the ribbons bind nearby enemies. Angela can leap to the spear's location, damaging surrounding enemies and creating a Divine Judgement Zone",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Hit Ground Damage",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Hit Ground Spell Field Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Mobility abilities of enemies bound by the ribbons will be disabled. Enemies within a certain distance around the spear will be slowed.",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "80%",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Summons' Health",
            "value": "650",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Asgardians of the Galaxy",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-2g4bea0bj96lx/avatar_a118d105.png",
        "anchorIds": [
          "star-lord"
        ],
        "memberIds": [
          "star-lord",
          "angela"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-2g4bea0bj96lx/base_59300741.png",
            "description": "Base Effect: Activation grants Reveal within a targeted area. Activating the ability again performs a slam attack; enemies hit by the slam are Grounded.\nEnhanced Effect: When teaming up with Star-Lord, Angela gains Bonus Health scaling with the number of enemies struck by the slam.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "25s",
                "unit": ""
              },
              {
                "label": "Reveal Spell Field Range",
                "value": "50m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Ground Slam Spell Field Range",
                "value": "10m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Ground Slam Damage",
                "value": "65",
                "unit": ""
              },
              {
                "label": "Ground Bind Duration",
                "value": "2s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-2g4bea0bj96lx/base_59300741.png",
            "description": "Base Effect: Activation grants Reveal within a targeted area. Activating the ability again performs a slam attack; enemies hit by the slam are Grounded.\nEnhanced Effect: When teaming up with Star-Lord, Angela gains Bonus Health scaling with the number of enemies struck by the slam.",
            "stats": [
              {
                "label": "Bonus Health",
                "value": "Gain 75 Bonus Health per target hit, up to 200",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Odin's Unacknowledged",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1d6lxkihe5j49-2g4bea0bj96lx/avatar_1c47bcd2.png",
        "anchorIds": [
          "loki"
        ],
        "memberIds": [
          "loki",
          "angela"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1d6lxkihe5j49-2g4bea0bj96lx/base_af5fb2bb.png",
            "description": "Base Effect: Project an Illusion forward. The illusion utilizes Assassin's Charge to thrust at enemies. Enemies struck head-on will be carried through the air for a short while.\nEnhanced Effect: When teaming up with Loki, the ability gains two charges.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Illusion Max Damage Absorbed",
                "value": "150",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1d6lxkihe5j49-2g4bea0bj96lx/base_af5fb2bb.png",
            "description": "Base Effect: Project an Illusion forward. The illusion utilizes Assassin's Charge to thrust at enemies. Enemies struck head-on will be carried through the air for a short while.\nEnhanced Effect: When teaming up with Loki, the ability gains two charges.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "The ability gains 2 charges",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "black-cat": {
    "id": "black-cat",
    "pageId": "03kacngf2fr99",
    "pageUrl": "https://www.marvelrivals.com/heroes/03kacngf2fr99/",
    "variants": [
      {
        "index": 0,
        "label": "Duelist · Form 1",
        "role": "Duelist",
        "health": "150+125 Regenerative Shield",
        "moveSpeed": "600"
      },
      {
        "index": 1,
        "label": "Duelist · Form 2",
        "role": "Duelist",
        "health": "150+125 Regenerative Shield",
        "moveSpeed": "600"
      },
      {
        "index": 2,
        "label": "Duelist · Form 3",
        "role": "Duelist",
        "health": "150+125 Regenerative Shield",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Feline Fury",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-01_f2d80801.png",
        "description": "Swipe forward with razor-sharp claws",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3.5m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Calling Card",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-02_fb20bda1.png",
        "description": "Issue a Calling Card to all enemies. Instantly dash to any enemy in sight and range, tearing into them with your claws to deal Damage",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Maximum Dash Distance",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Fore-Swing Damage Reduction",
            "value": "50%",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Maximum Targeting Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "1st Claw Strike Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "2nd Claw Strike Damage",
            "value": "70",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cat's Cradle",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-03_75ca74dd.png",
        "description": "Lunge forward with claws bared, slicing through any enemies caught in your path",
        "stats": [
          {
            "label": "Maximum Dash Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "1 charges, with each charge taking 8s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Turn of Fortune",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-04_cf3fbe26.png",
        "description": "Launch a grappling hook forward that damages an enemy on impact and steals Fortunebefore pulling it back to Black Cat",
        "stats": [
          {
            "label": "Hook Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Hook Maximum Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Hook Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Bonus Health from Hook Hit",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Thieving Grace",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-05_1280e8b7.png",
        "description": "Perform a double jump",
        "stats": []
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Fortune's Favor",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-06_4db990b5.png",
        "description": "Spend Fortuneto unleash either Grapple Swipeor Phantom Pursuit",
        "stats": [
          {
            "label": "Grapple Swipe Fortune Consumption",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Phantom Pursuit Fortune Consumption",
            "value": "250",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Stealthy Catwalk",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-07_b303a28c.png",
        "description": "Hold {Jump} to crawl up vertical surfaces",
        "stats": []
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Malkin Misfortune",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-08_12fbb091.png",
        "description": "Apply Jinxto enemies on hit. Jinxedfoes have a chance to lose their bonus damage when striking Black Cat with a Critical Hit",
        "stats": []
      },
      {
        "variantIndex": 1,
        "type": "normal",
        "name": "Claw Whip",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-10_31ee964d.png",
        "description": "Fire out tethered claws and whip them forward in a devastating arc, dealing damage to all enemies caught in range",
        "stats": [
          {
            "label": "Spell Field Range",
            "value": "150° cone spell field with a radius of 7.5m and a height of 2.5m",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.6s per hit",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 30°, drop to 30% of maximum damage at 75°",
            "unit": ""
          },
          {
            "label": "Bonus Health Per Hit",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Max Bonus Health",
            "value": "50",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Calling Card",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-11_468983ab.png",
        "description": "Issue a Calling Card to all enemies. Instantly dash to any enemy in sight and range, tearing into them with your claws to deal Damage",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Maximum Dash Distance",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Fore-Swing Damage Reduction",
            "value": "50%",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Maximum Targeting Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "1st Claw Strike Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "2nd Claw Strike Damage",
            "value": "70",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Cat's Cradle",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-12_563ddb8d.png",
        "description": "Lunge forward with claws bared, slicing through any enemies caught in your path",
        "stats": [
          {
            "label": "Maximum Dash Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "1 charges, with each charge taking 8s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Phantom Pursuit",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-13_4b290a88.png",
        "description": "Swiftly dash to an enemy, unleash a rapid flurry of claw attacks, and flash back to your starting position.",
        "stats": [
          {
            "label": "Dash Duration",
            "value": "0.25s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Maximum Dash Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "grants 50% Damage Reduction and Unstoppable while casting Phantom Pursuit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Thieving Grace",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-14_35c73017.png",
        "description": "Perform a double jump",
        "stats": []
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Fortune's Favor",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-15_59871b8a.png",
        "description": "Spend Fortuneto unleash either Grapple Swipeor Phantom Pursuit",
        "stats": [
          {
            "label": "Grapple Swipe Fortune Consumption",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Phantom Pursuit Fortune Consumption",
            "value": "250",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Stealthy Catwalk",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-16_bbabf2f9.png",
        "description": "Hold {Jump} to crawl up vertical surfaces",
        "stats": []
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Malkin Misfortune",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-17_420893ba.png",
        "description": "Apply Jinxto enemies on hit. Jinxedfoes have a chance to lose their bonus damage when striking Black Cat with a Critical Hit",
        "stats": []
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Gilded Deal",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-19_c5db559b.png",
        "description": "Use the Spatial Resonator to open a portal to the Elder Gods' dimension, consuming Fortune to trade with the Golden Elder and acquire items from the New York Thieves Guild vault.",
        "stats": []
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Tablet of Destinies",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-20_29a84571.png",
        "description": "Gain a random amount of Fortune",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Gain 0/50/200/500 Fortune randomly",
            "unit": ""
          },
          {
            "label": "Fortune Consumption",
            "value": "100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Helm of Hades",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-21_7cb54873.png",
        "description": "Enter Invisiblestate for a set duration",
        "stats": [
          {
            "label": "Fortune Consumption",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Invisibility Duration",
            "value": "2.5s",
            "unit": ""
          },
          {
            "label": "Movement Speed Boost Duration",
            "value": "2.5s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "60%, drop to 0 in 2.5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Faltine Flame Orb",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-22_4d94c668.png",
        "description": "Conjure an orb of mystical Faltine Flame to Revealand mark all nearby enemies",
        "stats": [
          {
            "label": "Fortune Consumption",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Summon Health",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Maximum Summon Quantity",
            "value": "1",
            "unit": ""
          },
          {
            "label": "Lock-On Damage Over Time",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Locked-on enemies are Revealed, remaining Revealed for 3s after losing sight",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Chernobog's Crystal",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-23_3011cd35.png",
        "description": "Purify yourself, instantly removing any active control effects",
        "stats": [
          {
            "label": "Fortune Consumption",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Remove any active control effects",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Ring of Zona",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-24_a40e2e19.png",
        "description": "Open a portal on a surface, allowing instant traversal to the opposite side",
        "stats": [
          {
            "label": "Fortune Consumption",
            "value": "300",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Hypno-Fish",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-25_6d787622.png",
        "description": "Create a hypnosis field. Disables movement abilities and Grounds all enemies caught within",
        "stats": [
          {
            "label": "Fortune Consumption",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Casting",
            "value": "Projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "30m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a radius of 5m and a height of 40m.",
            "unit": ""
          },
          {
            "label": "Spell Field Damage Over Time",
            "value": "20/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Sticky Paws",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/03kacngf2fr99/skills/duelist-26_01bed059.png",
        "description": "Steal a set amount of Fortunewhenever your attacks hit an enemy",
        "stats": [
          {
            "label": "Fortune Gained Per Target Hit (feline Fury)",
            "value": "50, up to 75",
            "unit": ""
          },
          {
            "label": "Fortune Gained Per Target Hit (claw Whip)",
            "value": "50, up to 100",
            "unit": ""
          },
          {
            "label": "Fortune Gained Per Target Hit (phantom Pursuit)",
            "value": "125, up to 125",
            "unit": ""
          },
          {
            "label": "Fortune Gained Per Hit (turn of Fortune)",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Fortune Gained Per Hit (calling Card)",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Fortune Lost Upon Death",
            "value": "Lose 50% of Fortune when defeated, with a minimum deduction of 200",
            "unit": ""
          },
          {
            "label": "Fortune Gained Per Hit (feline Alliance)",
            "value": "100, up to 200",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Feline Alliance",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-03kacngf2fr99/avatar_d4dd754d.png",
        "anchorIds": [
          "black-panther"
        ],
        "memberIds": [
          "black-panther",
          "black-cat"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-03kacngf2fr99/base_a0a0b7c5.png",
            "description": "Base Effect: Taking damage accumulates Vibranium Energy. Upon reaching a specific threshold, Black Cat can unleash a violent explosion, damaging and Knocking back surrounding enemies while gaining a brief Speed Boost and Bonus Health.\nEnhanced Effect: When teaming up with Black Panther, this explosion is no longer restricted by the energy threshold and can be triggered at any time.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Damage Taken Threshold",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "8m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Spell Field Damage",
                "value": "45",
                "unit": ""
              },
              {
                "label": "Movement Boost",
                "value": "3 m/s, decaying to 0 over 3s",
                "unit": ""
              },
              {
                "label": "Bonus Health",
                "value": "50",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-03kacngf2fr99/base_a0a0b7c5.png",
            "description": "Base Effect: Taking damage accumulates Vibranium Energy. Upon reaching a specific threshold, Black Cat can unleash a violent explosion, damaging and Knocking back surrounding enemies while gaining a brief Speed Boost and Bonus Health.\nEnhanced Effect: When teaming up with Black Panther, this explosion is no longer restricted by the energy threshold and can be triggered at any time.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "No longer limited by energy accumulation ratio; can be cast anytime",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Binding Ties",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0lnmr1uivtdwz-03kacngf2fr99/avatar_f107f074.png",
        "anchorIds": [
          "spider-man"
        ],
        "memberIds": [
          "spider-man",
          "black-cat"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0lnmr1uivtdwz-03kacngf2fr99/base_45233191.png",
            "description": "Base Effect: Turn of Fortune is replaced by Spider-Web Grapple, which has 2 charges. Landing the grapple on an enemy steals Fortune and applies a Spider-Tracer. If Black Cat hits an enemy carrying a Spider-Tracer with any other ability, she triggers the mark to deal bonus damage.\nEnhanced Effect: When teaming up with Spider-Man, using Spider-Web Grapple to hit an enemy already marked with a Spider-Tracer temporarily Immobilizes them in place.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "2 charges, 5s each",
                "unit": ""
              },
              {
                "label": "Bonus Damage on Mark Trigge",
                "value": "45",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0lnmr1uivtdwz-03kacngf2fr99/base_45233191.png",
            "description": "Base Effect: Turn of Fortune is replaced by Spider-Web Grapple, which has 2 charges. Landing the grapple on an enemy steals Fortune and applies a Spider-Tracer. If Black Cat hits an enemy carrying a Spider-Tracer with any other ability, she triggers the mark to deal bonus damage.\nEnhanced Effect: When teaming up with Spider-Man, using Spider-Web Grapple to hit an enemy already marked with a Spider-Tracer temporarily Immobilizes them in place.",
            "stats": [
              {
                "label": "Imprison Duration",
                "value": "0.5s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "black-panther": {
    "id": "black-panther",
    "pageId": "2se8196a55ypo",
    "pageUrl": "https://www.marvelrivals.com/heroes/2se8196a55ypo/",
    "variants": [
      {
        "index": 0,
        "label": "Black Panther",
        "role": "Duelist",
        "health": "150+125 Regenerative Shield",
        "moveSpeed": "7m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Vibranium Claws",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2se8196a55ypo/skills/duelist-01_cd609e41.png",
        "description": "Slice Vibranium Claws forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.44s per hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Bast's Descent",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2se8196a55ypo/skills/duelist-02_66f77f64.png",
        "description": "Summon Bast, pouncing forward, dealing damage, and attaching a Vibranium Mark to enemies hit while refreshing Spirit Rend",
        "stats": [
          {
            "label": "Casting",
            "value": "Cuboid Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Length: 22m, Width: 20m, Height: 7m",
            "unit": ""
          },
          {
            "label": "Casting Angle",
            "value": "150°",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3300",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Gain 50% Damage Reduction during Bast's Descent startup animation",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spirit Rend",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2se8196a55ypo/skills/duelist-03_a4c3a593.png",
        "description": "Lunge forward and deal damage to enemies. Vibranium Mark produces Bonus Health and refreshes the ability",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "50m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "80",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Bonus Max Health",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spinning Kick",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2se8196a55ypo/skills/duelist-04_dc397880.png",
        "description": "Spiral forward and attach a Vibranium Mark to enemies hit",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "15m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "16m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Subtle Step",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2se8196a55ypo/skills/duelist-05_227df275.png",
        "description": "Hold Space to run on a wall; perform a jump after detaching from the wall",
        "stats": [
          {
            "label": "Wall-Crawling Speed",
            "value": "10m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spear Toss",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2se8196a55ypo/skills/duelist-06_b95b4ccf.png",
        "description": "Toss a Vibranium energy spear forward, creating a Vibranium Force Field and attaching a Vibranium Mark to enemies in its radius",
        "stats": [
          {
            "label": "Casting",
            "value": "Arced projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Panther's Cunning",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2se8196a55ypo/skills/duelist-07_264f1643.png",
        "description": "Deal higher damage when at low Health",
        "stats": [
          {
            "label": "Trigger Condition",
            "value": "Health drops below 100",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "20%",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Damisa-Yao",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0y3irl675pm6t/avatar_01050541.png",
        "anchorIds": [
          "storm"
        ],
        "memberIds": [
          "storm",
          "black-panther",
          "human-torch"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-2se8196a55ypo/base_950c4377.png",
            "description": "Base Effect: Triggers the elemental power within his armor, dealing damage and applying Slow to surrounding enemies while attaching Vibranium Marks.\nEnhanced Effect: When teaming up with Storm, enemies within range are launched toward Black Panther.",
            "stats": [
              {
                "label": "Spell Field Range",
                "value": "8m spherical radius",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "35% for 2s",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-2se8196a55ypo/base_950c4377.png",
            "description": "Base Effect: Triggers the elemental power within his armor, dealing damage and applying Slow to surrounding enemies while attaching Vibranium Marks.\nEnhanced Effect: When teaming up with Storm, enemies within range are launched toward Black Panther.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "When Black Panther teams up with Storm, pulls enemies within range toward himself",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "45% for 2s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Dimensional Shortcut",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-28nlw6cpjo8pz/avatar_02e17111.png",
        "anchorIds": [
          "black-panther",
          "magik"
        ],
        "memberIds": [
          "black-panther",
          "magik"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-28nlw6cpjo8pz/base_cb0b2d3b.png",
            "description": "Base Effect: Activate a Limbo stepping disc to instantly return to your position from a few seconds ago, gaining Bonus Health in the process. When the teleport ends, the disc collapses in an explosion, damaging nearby enemies and applying Vibranium Marks.\nEnhanced Effect: When teaming up with Magik, the teleportation sequence can be manually canceled mid-transit.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "35s",
                "unit": ""
              },
              {
                "label": "Bonus Health",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Explosion Range",
                "value": "8m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "40",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-28nlw6cpjo8pz/base_cb0b2d3b.png",
            "description": "Base Effect: Activate a Limbo stepping disc to instantly return to your position from a few seconds ago, gaining Bonus Health in the process. When the teleport ends, the disc collapses in an explosion, damaging nearby enemies and applying Vibranium Marks.\nEnhanced Effect: When teaming up with Magik, the teleportation sequence can be manually canceled mid-transit.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Can be manually stopped during teleport",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "black-widow": {
    "id": "black-widow",
    "pageId": "023s6ao1s3qto",
    "pageUrl": "https://www.marvelrivals.com/heroes/023s6ao1s3qto/",
    "variants": [
      {
        "index": 0,
        "label": "Black Widow",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Electric Batons",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/023s6ao1s3qto/skills/duelist-01_fba16860.png",
        "description": "Strike with the enhanced electric batons",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2 strikes per second",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Red Room Rifle",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/023s6ao1s3qto/skills/duelist-02_26c524a1.png",
        "description": "Attack with the Red Room Rifle",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast direct hit",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 65% at 40m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.25s per hit",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Assassin's Focus",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/023s6ao1s3qto/skills/duelist-03_1c0ea87e.png",
        "description": "Switch the Red Room Rifle to sniper mode. Shots fired in this state pierce through targets and deal increased damage",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Bullet Damage",
            "value": "160",
            "unit": ""
          },
          {
            "label": "Rounds",
            "value": "6",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          },
          {
            "label": "Critical Hit Multiplier",
            "value": "1.5x",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.8s/Round",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Electro-Plasma Blast",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/023s6ao1s3qto/skills/duelist-04_d92077e6.png",
        "description": "Fire an electro-plasma round forward. Upon hitting the environment or an enemy, it explodes and applies a Slow effect",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged release, with delayed projectiles.",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100 m/s",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "3.5m to 5m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Explosion Damage",
            "value": "55~75",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "-0.40",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "1s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Edge Dancer",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/023s6ao1s3qto/skills/duelist-05_08ce0cd9.png",
        "description": "Unleash a spinning kick to Launch Up enemies. Landing the hit will allow her to zip to the target with a grappling hook for a second kick",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Spinning Kick Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Flying Kick Distance",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Second Flying Kick Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Flying Kick Stun Duration",
            "value": "0.2s",
            "unit": ""
          },
          {
            "label": "Flying Kick Casting Window",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Widow's Bite Slam",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/023s6ao1s3qto/skills/duelist-06_42b8a275.png",
        "description": "Leap toward a target area and slam the ground with her Widow's Bite gauntlet, dealing damage to enemies within range",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Damage Range",
            "value": "5m radius",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Allied Agents",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-023s6ao1s3qto/avatar_a2f04fed.png",
        "anchorIds": [
          "hawkeye"
        ],
        "memberIds": [
          "hawkeye",
          "black-widow"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-023s6ao1s3qto/base_7bb5a2b4.png",
            "description": "Base Effect: Landing hits with Red Room Rifle builds Focus. At three stacks, enter Focused state; the next bullet gains the Hunter's Sight effect, granting Damage Boost and pierce effects, while also granting Bonus Health based on damage dealt.\nEnhanced Effect: When teaming up with Hawkeye, landing a critical hit prevents the Focused state from expiring, allowing continuous enhanced fire until missing a crit.",
            "stats": [
              {
                "label": "Focus Gained on Crit",
                "value": "2 stacks",
                "unit": ""
              },
              {
                "label": "Focus Gained on Red Room Rifle Hit",
                "value": "1 stack",
                "unit": ""
              },
              {
                "label": "Focused State Bullet Damage",
                "value": "55 damage per round",
                "unit": ""
              },
              {
                "label": "Damage-To-Bonus Health Conversion",
                "value": "50%, up to 75",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-023s6ao1s3qto/base_7bb5a2b4.png",
            "description": "Base Effect: Landing hits with Red Room Rifle builds Focus. At three stacks, enter Focused state; the next bullet gains the Hunter's Sight effect, granting Damage Boost and pierce effects, while also granting Bonus Health based on damage dealt.\nEnhanced Effect: When teaming up with Hawkeye, landing a critical hit prevents the Focused state from expiring, allowing continuous enhanced fire until missing a crit.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Landing a critical hit prevents the Focused state from expiring, allowing continuous enhanced fire until missing a crit.",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Burning Bullets",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0fiivwpc3axbz/avatar_c935d118.png",
        "anchorIds": [
          "phoenix",
          "black-widow"
        ],
        "memberIds": [
          "phoenix",
          "black-widow",
          "cyclops"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/023s6ao1s3qto-3jcs8kuv4wzpi/base_ca4bba6f.png",
            "description": "Base Effect: Activation grants the Red Room Rifle a Fire Rate Boost. Additionally, the Plasma Cannon projectile becomes a hitscan laser that no longer requires charging. Enhanced Effect: When teaming up with Phoenix, her Plasma Cannon gains a second ability charge.",
            "stats": [
              {
                "label": "Fire Rate Increase",
                "value": "15%",
                "unit": ""
              },
              {
                "label": "Plasma Cannon Damage",
                "value": "75",
                "unit": ""
              },
              {
                "label": "Plasma Cannon Cooldown",
                "value": "10s",
                "unit": ""
              },
              {
                "label": "Plasma Cannonrange",
                "value": "5m spherical radius",
                "unit": ""
              },
              {
                "label": "Plasma Cannon Slow Effect",
                "value": "40% for 3s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/023s6ao1s3qto-3jcs8kuv4wzpi/base_ca4bba6f.png",
            "description": "Base Effect: Activation grants the Red Room Rifle a Fire Rate Boost. Additionally, the Plasma Cannon projectile becomes a hitscan laser that no longer requires charging. Enhanced Effect: When teaming up with Phoenix, her Plasma Cannon gains a second ability charge.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Plasma Cannon has 2 charges",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "blade": {
    "id": "blade",
    "pageId": "34s5ggd4at7n9",
    "pageUrl": "https://www.marvelrivals.com/heroes/34s5ggd4at7n9/",
    "variants": [
      {
        "index": 0,
        "label": "Blade",
        "role": "Duelist",
        "health": "350",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Ancestral Sword",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/34s5ggd4at7n9/skills/duelist-01_49aab803.png",
        "description": "Slash forward with Blade's Ancestral Sword",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Cause 26 damage per single slash; double strike cause 13 damage per hit",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "2 strikes per second",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Hunter's Shotgun",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/34s5ggd4at7n9/skills/duelist-02_94007a83.png",
        "description": "Fire at enemies using your Shotgun",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory, which breaks into shrapnel after reaching a certain distance",
            "unit": ""
          },
          {
            "label": "Initial Projectile Maximum Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Initial Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          },
          {
            "label": "Initial Projectile Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Shrapnel Amount",
            "value": "11",
            "unit": ""
          },
          {
            "label": "Damage Per Shrapnel Hit",
            "value": "8",
            "unit": ""
          },
          {
            "label": "Shrapnel Projectile Speed",
            "value": "180 m/s",
            "unit": ""
          },
          {
            "label": "Shrapnel Damage Falloff",
            "value": "Falloff begins at 15m, decreasing to 60% at 20m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Scarlet Shroud",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/34s5ggd4at7n9/skills/duelist-03_dbabb093.png",
        "description": "Parry with Ancestral Sword to become Unstoppable for a brief period, reducing damage taken from the front and decreasing the cooldown of Daywalker Dash",
        "stats": [
          {
            "label": "Maximum Energy",
            "value": "120",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Activation&nbsp;cost",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Unstoppable Duration",
            "value": "1s after activation",
            "unit": ""
          },
          {
            "label": "Damage Reduction",
            "value": "80%",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Every 200 damage resisted grants 1 charge for Daywalker Dash",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Bloodline Awakening",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/34s5ggd4at7n9/skills/duelist-04_2745103a.png",
        "description": "Awaken the Dhampir bloodline, enhancing slash speed during continuous attacks and triggering Whirlwind Slash.If all Whirlwind Slash strikes hit, your Attack Speed will further increase. While under this state, you suffer Reduced Healing, but attacks gain Lifesteal",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Left Click/Shift key ability hits accumulate attack speed buff levels; within the Bloodline Awakening duration, attacks gain Lifesteal and movement speed boost but suffer Reduced Healing",
            "unit": ""
          },
          {
            "label": "Lifesteal Proportion",
            "value": "70%, Affected by Healing Reduction",
            "unit": ""
          },
          {
            "label": "Self Reduce Healing Proportion",
            "value": "25%",
            "unit": ""
          },
          {
            "label": "Movement Speed Boost",
            "value": "1.5 m/s",
            "unit": ""
          },
          {
            "label": "Max Attack Speed Boost Buff Stack",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Left Click Hit Buff Stack",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Shift Hit Buff Stack",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Attack Speed Boost Proportion from Each Buff Stack",
            "value": "10%",
            "unit": ""
          },
          {
            "label": "Duration of Each Buff Stack",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Whirlwind Slash Damage",
            "value": "64",
            "unit": ""
          },
          {
            "label": "Hits to Trigger the Whirlwind Slash",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Landing all four hits of Whirlwind Slash grants 1 slash speed stack; Excess lifesteal grants Bonus Health( max 75; conversion rate 50%)",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Daywalker Dash",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/34s5ggd4at7n9/skills/duelist-05_825bc7d5.png",
        "description": "Dash forward. If wielding your gun, shoot at enemies upon impact, applying Slow. If wielding your sword, deliver a cleaving strike that inflicts Healing Reduction",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash. Cause damage and special effects to the enemies hit",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "20 with the shotgun, 30 with the sword",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Hit while wielding the gun, inflict Slow effect to the enemy; hit while wielding the sword,  deal Healing Reduction to the enemy",
            "unit": ""
          },
          {
            "label": "Healing Reduction Proportion",
            "value": "apply 8% Healing Reduction per strike (32% total if all hit)",
            "unit": ""
          },
          {
            "label": "Healing Reduction Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Gun Second Hit Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Sword Second Hit Damage",
            "value": "10 per hit, 4 hits in total",
            "unit": ""
          },
          {
            "label": "Second Hit Damage Range",
            "value": "6.5m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Thousand-Fold Slash",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/34s5ggd4at7n9/skills/duelist-06_d7ca8bd3.png",
        "description": "Charge power and swiftly draw the Sword of Dracula, executing a powerful Iaido strike as you dash forward, leaving behind a slashing zone where the sword automatically strikes enemies. Enemies hit suffer Reduced Healing",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "2800",
            "unit": ""
          },
          {
            "label": "Self Slow",
            "value": "25%",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Charge Time for Max Distance",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "10m, maximum distance 24m after fully charged.",
            "unit": ""
          },
          {
            "label": "Direct Hit Damage",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Spell Field Damage Over Time",
            "value": "225/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "Length: Maximum dash distance; Width: 6m; Height: 4.5m",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Healing Reduction Proportion",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Healing Reduction Duration",
            "value": "4s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Blade of Khonshu",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1bw3qyyoyzg69/avatar_43ee91aa.png",
        "anchorIds": [
          "moon-knight"
        ],
        "memberIds": [
          "moon-knight",
          "blade",
          "the-hood"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-34s5ggd4at7n9/base_54fc271f.png",
            "description": "Base Effect: Perform a heavy forward cleave with the Ancestral Sword while performing a short dash. At the end of the dash, swiftly slash four times, each strike sending a Darkmoon Blade forward. When a Darkmoon Blade hits an enemy, it bounces to nearby targets.\nEnhanced Effect: When teaming up with Moon Knight, each Whirlwind Slash triggered generates one additional Darkmoon Blade.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Dash Duration",
                "value": "0.15",
                "unit": ""
              },
              {
                "label": "Max Dash Speed",
                "value": "60 m/s",
                "unit": ""
              },
              {
                "label": "Dash Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Darkmoon Blade Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "Darkmoon Blade Flight Speed",
                "value": "150 m/s",
                "unit": ""
              },
              {
                "label": "Darkmoon Blades Fired",
                "value": "4",
                "unit": ""
              },
              {
                "label": "Damage Falloff Per Bounce",
                "value": "-35%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-34s5ggd4at7n9/base_54fc271f.png",
            "description": "Base Effect: Perform a heavy forward cleave with the Ancestral Sword while performing a short dash. At the end of the dash, swiftly slash four times, each strike sending a Darkmoon Blade forward. When a Darkmoon Blade hits an enemy, it bounces to nearby targets.\nEnhanced Effect: When teaming up with Moon Knight, each Whirlwind Slash triggered generates one additional Darkmoon Blade.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Each Whirlwind Slash generates an additional Crescent Blade",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Bleed for Battle",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-34s5ggd4at7n9/avatar_1b78a5fa.png",
        "anchorIds": [
          "captain-america"
        ],
        "memberIds": [
          "captain-america",
          "blade"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-34s5ggd4at7n9/base_050e813a.png",
            "description": "Base Effect: For every set amount of damage taken, Blade builds a stack of Bloodline Awakening.\nEnhanced Effect: When teaming up with Captain America, taking critical damage instantly triggers the Bloodline Awakening state, gaining bonus stacks while raising the overall stack cap.",
            "stats": [
              {
                "label": "Bloodline Awakening Stacks Gained from Damage Taken",
                "value": "40 per stack",
                "unit": ""
              },
              {
                "label": "Bloodline Awakening Max Stacks Increase",
                "value": "2",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-34s5ggd4at7n9/base_050e813a.png",
            "description": "Base Effect: For every set amount of damage taken, Blade builds a stack of Bloodline Awakening.\nEnhanced Effect: When teaming up with Captain America, taking critical damage instantly triggers the Bloodline Awakening state, gaining bonus stacks while raising the overall stack cap.",
            "stats": [
              {
                "label": "Bloodline Awakening Max Stacks Increase",
                "value": "4",
                "unit": ""
              },
              {
                "label": "Health Percentage Threshold",
                "value": "65%",
                "unit": ""
              },
              {
                "label": "Bonus Stacks Gained",
                "value": "5",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "captain-america": {
    "id": "captain-america",
    "pageId": "2la9l05kjlraq",
    "pageUrl": "https://www.marvelrivals.com/heroes/2la9l05kjlraq/",
    "variants": [
      {
        "index": 0,
        "label": "Captain America",
        "role": "Vanguard",
        "health": "350+300 Regenerative Shield",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Sentinel Strike",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2la9l05kjlraq/skills/vanguard-01_26b6d3f0.png",
        "description": "Get up close to strike enemies. Landing the second hit enables a shield throw that can ricochet four times",
        "stats": [
          {
            "label": "Casting",
            "value": "Change Form",
            "unit": ""
          },
          {
            "label": "Melee Range",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Shield Flying Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Max Flying Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Melee Attack Damage: 45, Flying Shield Damage: 50",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "Melee 1st Hit: 0.4s, Melee 2nd Hit: 0.5s, Flying Shield 1st Hit: 0.5s, Flying Shield 2nd Hit: 0.57s",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Up to 4 throws",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Automatically target enemies near the crosshair",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Freedom Charge",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2la9l05kjlraq/skills/vanguard-02_9a773033.png",
        "description": "Shield held high, carve a path forward, granting both himself and allies along the path continuous Bonus Health and Movement Boosts. Allies also gain Ultimate Ability Charge Acceleration. Using Living Legend and Leading Dash while this ability is active can Launch Up enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Activation",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A spherical spell field with a 4m radius enveloping the caster, and a spell area with a width of 4m along the path",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Spell Area Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Health Recovery Rate",
            "value": "Cast to gain 150 Bonus Health and grant allies 100 Bonus Health. Every second afterward, gain 100 Bonus Health and grant allies 60 Bonus Health",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "Grant a 30% Movement Boost to both yourself and your allies",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Allies within its path gain a 20% boost to Ultimate Energy charge efficiency",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Leading Dash",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2la9l05kjlraq/skills/vanguard-03_54554a87.png",
        "description": "Boost speed and enable Fearless Leap to leap into the air",
        "stats": [
          {
            "label": "Casting",
            "value": "Channeled",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "33.40%",
            "unit": ""
          },
          {
            "label": "Fearless Leap Height",
            "value": "5m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Vibranium Energy Saw",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2la9l05kjlraq/skills/vanguard-04_146cade7.png",
        "description": "Hurl the energy-charged shield to strike enemies in a path",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile that can ricochet",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Number of Ricochets",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70,",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Liberty Rush",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2la9l05kjlraq/skills/vanguard-05_114f6f99.png",
        "description": "Raise the shield and charge forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast forward dash",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Super-Soldier Slam",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2la9l05kjlraq/skills/vanguard-06_e3692aa4.png",
        "description": "Slam down from the sky onto the targeted area",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "20m (horizontal)",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Living Legend",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2la9l05kjlraq/skills/vanguard-07_7c4ab49f.png",
        "description": "Raise the shield to deflect incoming projectiles, sending them ricocheting in random directions",
        "stats": [
          {
            "label": "Casting",
            "value": "Channeled",
            "unit": ""
          },
          {
            "label": "Maximum Shield Value",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Recovery Shield Value",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Delayed Recovery After Release",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Cooldown After Destroyed",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Ricochet Damage Falloff",
            "value": "50%",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Stars Aligned",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-29jechwuy3hum/avatar_d77493a6.png",
        "anchorIds": [
          "captain-america"
        ],
        "memberIds": [
          "captain-america",
          "winter-soldier"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-29jechwuy3hum/base_c9abe377.png",
            "description": "Base Effect: Captain America can leap directly to a teammate, providing Bonus Health to both himself and the ally, while redirecting a portion of their incoming damage to himself.\nEnhanced Effect: When teaming up with Winter Soldier, the duo can trigger a mutual rally. Upon confirmation, they charge at one another, slamming together to grant Bonus Health and Movement Speed to all nearby friends. The original effect remains, now additionally granting a Speed Boost to the targeted teammate.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Bonus Health",
                "value": "150",
                "unit": ""
              },
              {
                "label": "Damage Sharing Duration",
                "value": "2s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-29jechwuy3hum/base_c9abe377.png",
            "description": "Base Effect: Captain America can leap directly to a teammate, providing Bonus Health to both himself and the ally, while redirecting a portion of their incoming damage to himself.\nEnhanced Effect: When teaming up with Winter Soldier, the duo can trigger a mutual rally. Upon confirmation, they charge at one another, slamming together to grant Bonus Health and Movement Speed to all nearby friends. The original effect remains, now additionally granting a Speed Boost to the targeted teammate.",
            "stats": [
              {
                "label": "Movement Boost",
                "value": "1.5 m/s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Voltaic Union",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2dtihs4hzomix-0eez9a3uaamlz/avatar_56d959fd.png",
        "anchorIds": [
          "iron-man",
          "captain-america",
          "thor"
        ],
        "memberIds": [
          "iron-man",
          "captain-america",
          "thor"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-0eez9a3uaamlz/base_1826ea04.png",
            "description": "Base Effect: Modifies Sentinel Strike into a Lightning Shield projectile. After landing two hits, Captain America launches the piercing Lightning Shield four times.\nEnhanced Effect: When teaming up with Thor, the lightning energy imbued in the shield intensifies. Each hit from the Lightning Shield triggers an extra burst of damage in the surrounding area.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "25s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "10s",
                "unit": ""
              },
              {
                "label": "Thunderous Shield Damage",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "Automatically target enemies near the crosshair",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-0eez9a3uaamlz/base_1826ea04.png",
            "description": "Base Effect: Modifies Sentinel Strike into a Lightning Shield projectile. After landing two hits, Captain America launches the piercing Lightning Shield four times.\nEnhanced Effect: When teaming up with Thor, the lightning energy imbued in the shield intensifies. Each hit from the Lightning Shield triggers an extra burst of damage in the surrounding area.",
            "stats": [
              {
                "label": "Aoe Damage",
                "value": "5",
                "unit": ""
              },
              {
                "label": "Damage Range",
                "value": "3m spherical radius",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "cloak-and-dagger": {
    "id": "cloak-and-dagger",
    "pageId": "26wq9lvvt43cn",
    "pageUrl": "https://www.marvelrivals.com/heroes/26wq9lvvt43cn/",
    "variants": [
      {
        "index": 0,
        "label": "Cloak",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6m/s"
      },
      {
        "index": 1,
        "label": "Dagger",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Darkforce Cloak",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-01_4258d7b6.png",
        "description": "Inflict continuous damage on an enemy",
        "stats": [
          {
            "label": "Casting",
            "value": "Cylindrical Spell Field",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Attacks will target the nearest enemy to the crosshair, dealing damage",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "85/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "∞",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Eternal Bond",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-02_9ed6208d.png",
        "description": "Perform four rapid dashes, healing allies and damaging enemies along the path",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45/s",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "250/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a 4m radius and 15m in length",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "13s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4500",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Light's Embrace",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-03_6972b642.png",
        "description": "Switch to Dagger",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Terror Cape",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-04_6ead98e4.png",
        "description": "Deploy a Veil of Darkforce to damage enemies upon touch, applying Blind to narrow their sight and Vulnerability to amplify damage received",
        "stats": [
          {
            "label": "Casting",
            "value": "Spell Field",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The spell field advances along the casting path",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "55",
            "unit": ""
          },
          {
            "label": "Blinding Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Visibility is obstructed beyond 10m",
            "unit": ""
          },
          {
            "label": "Vulnerability",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Vulnerability Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Width: 6m, Height: 4.5m",
            "unit": ""
          },
          {
            "label": "Movement Speed",
            "value": "35m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Veil of Lightforce & Terror Cape share charges, capped out at 2 with each taking 10s to recharge. After using either, both abilities enter a 2s cooldown",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Dark Teleportation",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-05_19ce4222.png",
        "description": "Enshroud nearby allies in the Darkforce Dimension, plunging them into the Phased state, making them untargetable and invisible to enemies and granting them a Movement Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent Spell Field",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Allies within the area gain Invisibility and Movement Boost",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "10m spherical radius",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "normal",
        "name": "Lightforce Dagger",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-07_f1e0c148.png",
        "description": "Unleash a bouncing Lightforce Dagger to damage enemies and heal nearby allies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile that generates a spell area upon impact",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The projectile features an attraction effect, pulling in the closest target to the crosshair and creating a spell field upon impact. This spell field provides healing effects",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "20 damage per round",
            "unit": ""
          },
          {
            "label": "Healing Per Hit",
            "value": "15 per hit",
            "unit": ""
          },
          {
            "label": "Area of Effect Healing",
            "value": "20 per hit",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2.27 hits per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Eternal Bond",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-02_9ed6208d.png",
        "description": "Perform four rapid dashes, healing allies and damaging enemies along the path",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45/s",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "250/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a 4m radius and 15m in length",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "13s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4500",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Shadow's Embrace",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-09_78b4d7e1.png",
        "description": "Switch to Cloak",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Light Explosion",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-10_da6887d2.png",
        "description": "Deploy a Veil of Lightforce to heal allies upon touch and grant them a Healing Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Spell Field",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The spell field advances along the casting path",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Healing Boost",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Width: 6m, Height: 4.5m",
            "unit": ""
          },
          {
            "label": "Movement Speed",
            "value": "35m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Veil of Lightforce & Terror Cape share charges, capped out at 2 with each taking 10s to recharge. After using either, both abilities enter a 2s cooldown",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Each ally or enemy hit reduces Dagger Storm's cooldown by 0.6s.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Dagger Storm",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wq9lvvt43cn/skills/strategist-11_f40b484e.png",
        "description": "Launch a volley of daggers, creating a Healing Over Time field in the impact area",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount (ally)",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "When a Spell Field is created, allies in range get a One-Time Healing of 60",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Oblivion Shroud",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0v334i0a6c44e-1bw3qyyoyzg69/avatar_f599a1b4.png",
        "anchorIds": [
          "jubilee",
          "cloak-and-dagger",
          "the-hood"
        ],
        "memberIds": [
          "jubilee",
          "cloak-and-dagger",
          "the-hood"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-1bw3qyyoyzg69/base_956f82b9.png",
            "description": "Base Effect: Veil of Lightforce and Terror Cape are warped by hellfire energy, changing into Veil of Light and Veil of Darkness while retaining their original effects. Both veils knock back enemies hit along their path. After traveling a set distance, the veils halt in place. Enemy damage passing through the Veil of Light is weakened, while enemy healing passing through the Veil of Darkness suffers Healing Reduction.\nEnhanced Effect: When teaming up with The Hood, the width of both the Veil of Light and Veil of Darkness expands. Additionally, allies passing through the veils are empowered by hellfire energy, gaining Damage Boost for a duration.",
            "stats": [
              {
                "label": "Light Veil Enemy Damage Reduction",
                "value": "20%",
                "unit": ""
              },
              {
                "label": "Dark Veil Enemy Healing Reduction",
                "value": "20%",
                "unit": ""
              },
              {
                "label": "Veil Duration",
                "value": "4s",
                "unit": ""
              },
              {
                "label": "Veil Range",
                "value": "6m wide, 4.5m tall",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-1bw3qyyoyzg69/base_956f82b9.png",
            "description": "Base Effect: Veil of Lightforce and Terror Cape are warped by hellfire energy, changing into Veil of Light and Veil of Darkness while retaining their original effects. Both veils knock back enemies hit along their path. After traveling a set distance, the veils halt in place. Enemy damage passing through the Veil of Light is weakened, while enemy healing passing through the Veil of Darkness suffers Healing Reduction.\nEnhanced Effect: When teaming up with The Hood, the width of both the Veil of Light and Veil of Darkness expands. Additionally, allies passing through the veils are empowered by hellfire energy, gaining Damage Boost for a duration.",
            "stats": [
              {
                "label": "Damage Boost",
                "value": "15%",
                "unit": ""
              },
              {
                "label": "Veil Range",
                "value": "8m wide, 6m tall",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Frozen Haven",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-1zvubw4gcz9v9/avatar_f2e807d3.png",
        "anchorIds": [
          "luna-snow",
          "cloak-and-dagger"
        ],
        "memberIds": [
          "luna-snow",
          "cloak-and-dagger",
          "emma-frost"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-2medpbnf8yfaj/base_b78926c3.png",
            "description": "Base Effect: Channel frost energy outward to encase yourself in an absolute block of ice. This offers great protection, but Freezes you in place. While frozen, you can be healed and emit a weak healing aura to nearby allies.\nEnhanced Effect: When teaming up with Luna Snow, the healing aura provided to allies while Frozen becomes significantly stronger.",
            "stats": [
              {
                "label": "Ability Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "8m radius",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "50/s",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-2medpbnf8yfaj/base_b78926c3.png",
            "description": "Base Effect: Channel frost energy outward to encase yourself in an absolute block of ice. This offers great protection, but Freezes you in place. While frozen, you can be healed and emit a weak healing aura to nearby allies.\nEnhanced Effect: When teaming up with Luna Snow, the healing aura provided to allies while Frozen becomes significantly stronger.",
            "stats": [
              {
                "label": "Healing Amount",
                "value": "90/s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "cyclops": {
    "id": "cyclops",
    "pageId": "0fiivwpc3axbz",
    "pageUrl": "https://www.marvelrivals.com/heroes/0fiivwpc3axbz/",
    "variants": [
      {
        "index": 0,
        "label": "Cyclops",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Optic Blast",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0fiivwpc3axbz/skills/duelist-01_71dc3fe8.png",
        "description": "Fire a quick burst of kinetic force forward. Hitting enemies accelerates Ricochet Force charge rate",
        "stats": [
          {
            "label": "Tick Rate",
            "value": "0.03s per use",
            "unit": ""
          },
          {
            "label": "Damage Per Tick",
            "value": "23",
            "unit": ""
          },
          {
            "label": "Hit Checks Per Attack",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.6s",
            "unit": ""
          },
          {
            "label": "Ricochet Force Cd Reduction Per Hit",
            "value": "0.3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Concussive Beam",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0fiivwpc3axbz/skills/duelist-02_d8cb45fb.png",
        "description": "Continuously fire a powerful beam that can refract between enemies and the environment. Hitting enemies accelerates Ricochet Force charge rate",
        "stats": [
          {
            "label": "Tick Rate",
            "value": "0.083s per use",
            "unit": ""
          },
          {
            "label": "Damage Per Tick",
            "value": "11.5",
            "unit": ""
          },
          {
            "label": "Ricochet Damage Falloff",
            "value": "50%, minimum 10%",
            "unit": ""
          },
          {
            "label": "Environment Ricochet Damage Falloff",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Ricochet Force Cd Reduction Per Hit",
            "value": "0.15s",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Energy Cost Per Second",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Per Second",
            "value": "10/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ricochet Force",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0fiivwpc3axbz/skills/duelist-03_264b23b6.png",
        "description": "Fire a beam that can diffract and track nearby enemies after hitting terrain. Upon use, Cyclops gains Bonus Health",
        "stats": [
          {
            "label": "Beam Damage",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Environment Ricochet Damage Falloff",
            "value": "65%",
            "unit": ""
          },
          {
            "label": "Environment Refraction Damage Falloff",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Character Refraction Damage Falloff",
            "value": "50%",
            "unit": ""
          },
          {
            "label": "Environment Refraction Damage Falloff Distance",
            "value": "Falloff begins at 8m, decreasing to 40% at 12m",
            "unit": ""
          },
          {
            "label": "Environment Refraction Damage Scaling Per Refraction",
            "value": "After the first refraction, each additional refraction increases damage by 10%, up to 20%",
            "unit": ""
          },
          {
            "label": "Environment Refraction Character Tracking Range",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 15s to recharge. Base Cooldown 2s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Propulsion Burst",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0fiivwpc3axbz/skills/duelist-04_4de771f0.png",
        "description": "Fire a propulsion beam to push yourself and the target backward, applying a Slow effect to the enemy",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "Minimum 0.35s, maximum 1s",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "Minimum 11m, maximum 22m",
            "unit": ""
          },
          {
            "label": "Slow Effect",
            "value": "35% for 2s",
            "unit": ""
          },
          {
            "label": "Tick Rate",
            "value": "0.083s per use",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "5 per hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Optic Ascent",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0fiivwpc3axbz/skills/duelist-05_7d381bc3.png",
        "description": "Fire a propulsion beam directly downward to push yourself up and knock back hit enemies, applying a Slow effect to them",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "0.6s",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "35% for 2s",
            "unit": ""
          },
          {
            "label": "Tick Rate",
            "value": "0.083s per use",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "5 per hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Kinetic Hover",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0fiivwpc3axbz/skills/duelist-06_930d6fb3.png",
        "description": "Enter a slow-fall state while firing Concussive Beam mid-air",
        "stats": []
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ruby Rage",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0fiivwpc3axbz/skills/duelist-07_329a9083.png",
        "description": "Remove visor and fire a powerful sweeping beam forward. The blast leaves behind volatile excess energy that erupts, dealing massive secondary explosive damage",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "First Spell Field Damage",
            "value": "75+20%Maximum Health",
            "unit": ""
          },
          {
            "label": "Interval Between Two Fields",
            "value": "1.1s",
            "unit": ""
          },
          {
            "label": "Second Spell Field Damage",
            "value": "75+40%Maximum Health",
            "unit": ""
          },
          {
            "label": "Maximum Range",
            "value": "60m",
            "unit": ""
          },
          {
            "label": "Spell Field Width",
            "value": "First field 2m, second field 8m",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Slim and Red",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0fiivwpc3axbz/avatar_c935d118.png",
        "anchorIds": [
          "phoenix"
        ],
        "memberIds": [
          "phoenix",
          "cyclops"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0fiivwpc3axbz/base_5f48e8e5.png",
            "description": "Base Effect: Hitting an enemy with Ricochet Force summons the Phoenix Force to ignite them, causing continuous burn damage over a set duration. Hitting an ignited target with Optic Blast or Concussive Beam instantly triggers a percentage of the remaining burn damage as a single burst.\nEnhanced Effect: When teaming up with Phoenix, Spark detonations reduce the cooldown of Ricochet Force.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Burn Damage",
                "value": "5/hit, 2 times per second",
                "unit": ""
              },
              {
                "label": "Burn Damage Duration",
                "value": "3s",
                "unit": ""
              },
              {
                "label": "Spark Detonation Damage",
                "value": "50% of remaining Ignite damage",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0fiivwpc3axbz/base_5f48e8e5.png",
            "description": "Base Effect: Hitting an enemy with Ricochet Force summons the Phoenix Force to ignite them, causing continuous burn damage over a set duration. Hitting an ignited target with Optic Blast or Concussive Beam instantly triggers a percentage of the remaining burn damage as a single burst.\nEnhanced Effect: When teaming up with Phoenix, Spark detonations reduce the cooldown of Ricochet Force.",
            "stats": [
              {
                "label": "Ricochet Force Charges",
                "value": "0.5",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Kinetic Kin",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0fiivwpc3axbz/avatar_03a7f8ee.png",
        "anchorIds": [
          "gambit"
        ],
        "memberIds": [
          "gambit",
          "cyclops"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0fiivwpc3axbz/base_eb06b3fb.png",
            "description": "Base Effect: Release stored kinetic energy to enter an enhanced state for a duration. While active, Cyclops gains increased movement speed, jump height, and attack speed for both Optic Blast and Concussive Beam.\nEnhanced Effect: When teaming up with Gambit, during the enhanced state, the attack speeds for both Optic Blast and Concussive Beam are further increased.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Movement Boost",
                "value": "40%",
                "unit": ""
              },
              {
                "label": "Enhanced Jump Speed",
                "value": "5m/s",
                "unit": ""
              },
              {
                "label": "Optic Blast Attack Speed Boost",
                "value": "12%",
                "unit": ""
              },
              {
                "label": "Concussive Beam Attack Speed Boost",
                "value": "8%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0fiivwpc3axbz/base_eb06b3fb.png",
            "description": "Base Effect: Release stored kinetic energy to enter an enhanced state for a duration. While active, Cyclops gains increased movement speed, jump height, and attack speed for both Optic Blast and Concussive Beam.\nEnhanced Effect: When teaming up with Gambit, during the enhanced state, the attack speeds for both Optic Blast and Concussive Beam are further increased.",
            "stats": [
              {
                "label": "Optic Blast Attack Speed Boost",
                "value": "25%",
                "unit": ""
              },
              {
                "label": "Concussive Beam Attack Frequency Boost",
                "value": "15%",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "daredevil": {
    "id": "daredevil",
    "pageId": "0ecye05qgza4p",
    "pageUrl": "https://www.marvelrivals.com/heroes/0ecye05qgza4p/",
    "variants": [
      {
        "index": 0,
        "label": "Daredevil",
        "role": "Duelist",
        "health": "150+150 Regenerative Shield",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Justice Jab",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-01_5cdadfb2.png",
        "description": "Swing Billy Clubs forward. Gain Fury on hit",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4.5m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Gain 15 Fury on hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Righteous Cross",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-02_91d7905f.png",
        "description": "Cross your Billy Clubs and surge forward. Gain Fury on hit",
        "stats": [
          {
            "label": "Maximum Dash Distance",
            "value": "6m",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Spell Field Maximum Distance",
            "value": "6m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Gain 15 Fury on hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Objection!",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-03_d522d0a6.png",
        "description": "Whirl billy clubs in a tight guard to block frontal damage and reflect projectiles, becoming immune to all incoming harm during this stance and gain Fury",
        "stats": [
          {
            "label": "Duration",
            "value": "1.2s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Block frontal damage and reflect projectiles, becoming immune to all incoming harm during this stance. Gain 60 Fury when successfully blocking an attack.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Devil's Latch",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-04_0d46a7f6.png",
        "description": "Fire a grappling line that reels Daredevil and his target toward each other. On completion, gain Fury and temporarily enables Cross Interrogation",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "180m/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Enable Righteous Cross within 5 seconds after using this ability. Gain 30 Fury",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Infernal Fury",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-05_a7f36a7d.png",
        "description": "Expend Fury to unleash Devil's Chain or Devil's Throw. Devil's Chain converts damage into Bonus Health, and temporarily enables Cross Interrogation",
        "stats": [
          {
            "label": "Special Effect",
            "value": "During the activation, Daredevil can unleash Devil's Chain or Devil's Throw. Enable Righteous Cross within 5 seconds after using this ability",
            "unit": ""
          },
          {
            "label": "Fury Required for Activation",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Bonus Max Health",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Bonus Health Falloff",
            "value": "Falloff begins at 5s and decreases by 30/s",
            "unit": ""
          },
          {
            "label": "Key",
            "value": "mouse-left",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "Box shaped spell field. Length: 8m; Width: 4m; Height: 4m",
            "unit": ""
          },
          {
            "label": "High Damage Spell Field Range",
            "value": "2m spherical radius spell field at the end",
            "unit": ""
          },
          {
            "label": "Damage/bonus Health Conversion",
            "value": "0.7",
            "unit": ""
          },
          {
            "label": "Bonus Health Gained",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40. Cause 65 damage when the target caught in the high damage range",
            "unit": ""
          },
          {
            "label": "Key",
            "value": "mouse-right",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Max Number of Ricochets",
            "value": "4. Up to 2 ricochets if there are no targets",
            "unit": ""
          },
          {
            "label": "Bonus Health Gained",
            "value": "50",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Sonic Pursuit",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-06_e506ffd6.png",
        "description": "Locks onto a target, gaining increased Speed; and Damage Reduction when attacked. While in range, dash to the target, Blinding them and restore Fury",
        "stats": [
          {
            "label": "Movement Boost",
            "value": "2.1m/s. Falloff begins at 10m away from the target, decreasing to 0.9m/s at 40m from the target",
            "unit": ""
          },
          {
            "label": "Self Damage Reduction",
            "value": "10%",
            "unit": ""
          },
          {
            "label": "Select Range",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Dash Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Dash Select Range",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Max Dash Speed",
            "value": "100m/s",
            "unit": ""
          },
          {
            "label": "Dash Damage Range",
            "value": "1m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Dash Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "If Daredevil defeats the target, refresh the cooldown. Gain 60 Fury after the dash",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Radar Sense",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-07_a9931657.png",
        "description": "Detect enemy movements within a set radius",
        "stats": [
          {
            "label": "Maximum Detection Distance",
            "value": "40m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Blind Ascent",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-08_3b425b63.png",
        "description": "Run along walls and spring off them to reposition",
        "stats": [
          {
            "label": "Wall-Crawling Speed",
            "value": "10 m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Let the Devil Out",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0ecye05qgza4p/skills/duelist-09_c002dd12.png",
        "description": "Embrace the Beast within. Enemies in Daredevil's line of sight take damage and suffer a ramping Blind effect. Continually gain Fury while active",
        "stats": [
          {
            "label": "Time Required to Reach the Maximum Blind Range and Damage",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50/s. Cause 85 damage per second when reaching the max damage",
            "unit": ""
          },
          {
            "label": "Blind Effect",
            "value": "Visual range 35m, decreasing to 10m when the Blind effect reaches its maximum",
            "unit": ""
          },
          {
            "label": "Fury Recovery Speed",
            "value": "30/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Comprehensive Defense",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3qm0npe20wgl7-0ecye05qgza4p/avatar_8d709066.png",
        "anchorIds": [
          "iron-fist"
        ],
        "memberIds": [
          "iron-fist",
          "daredevil"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3qm0npe20wgl7-0ecye05qgza4p/base_98e5abb8.png",
            "description": "Base Effect: Objection! is enhanced. Whirling billy clubs now damage all enemies in range while deflecting Projectiles from all directions. Successfully deflecting attacks recovers Fury.\nEnhanced Effect: When teaming up with Iron Fist, Daredevil passively recovers Health for the entire duration of the ability.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Deflects projectiles from all directions while becoming invincible",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3qm0npe20wgl7-0ecye05qgza4p/base_98e5abb8.png",
            "description": "Base Effect: Objection! is enhanced. Whirling billy clubs now damage all enemies in range while deflecting Projectiles from all directions. Successfully deflecting attacks recovers Fury.\nEnhanced Effect: When teaming up with Iron Fist, Daredevil passively recovers Health for the entire duration of the ability.",
            "stats": [
              {
                "label": "Healing Amount",
                "value": "60/s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Devilish Affair",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/023s6ao1s3qto-0ecye05qgza4p/avatar_60812b1c.png",
        "anchorIds": [
          "black-widow"
        ],
        "memberIds": [
          "black-widow",
          "daredevil"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/023s6ao1s3qto-0ecye05qgza4p/base_14f27873.png",
            "description": "Base Effect: Swings Devil's Chain in a criss-cross pattern, dealing damage to enemies in front and inflicting a Slow.\nEnhanced Effect: When teaming up with Black Widow, the damage radius is expanded, and landing hits recovers Fury.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "8.5m radius, 5m tall, 120° cone spell field",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "55",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "25% for 1.5s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/023s6ao1s3qto-0ecye05qgza4p/base_14f27873.png",
            "description": "Base Effect: Swings Devil's Chain in a criss-cross pattern, dealing damage to enemies in front and inflicting a Slow.\nEnhanced Effect: When teaming up with Black Widow, the damage radius is expanded, and landing hits recovers Fury.",
            "stats": [
              {
                "label": "Spell Field Range",
                "value": "8.5m radius, 5m tall, 180° cone spell field",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "deadpool": {
    "id": "deadpool",
    "pageId": "3fwwmrinftem5",
    "pageUrl": "https://www.marvelrivals.com/heroes/3fwwmrinftem5/",
    "variants": [
      {
        "index": 0,
        "label": "Vanguard · Dual Eagles",
        "role": "Vanguard",
        "health": "500",
        "moveSpeed": "6m/s"
      },
      {
        "index": 1,
        "label": "Vanguard · Katana",
        "role": "Vanguard",
        "health": "500",
        "moveSpeed": "6m/s"
      },
      {
        "index": 2,
        "label": "Vanguard · Upgraded",
        "role": "Vanguard",
        "health": "500",
        "moveSpeed": "6m/s"
      },
      {
        "index": 3,
        "label": "Duelist · Dual Eagles",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "6m/s"
      },
      {
        "index": 4,
        "label": "Duelist · Katana",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "6m/s"
      },
      {
        "index": 5,
        "label": "Duelist · Upgraded",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "6m/s"
      },
      {
        "index": 6,
        "label": "Strategist · Dual Eagles",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6m/s"
      },
      {
        "index": 7,
        "label": "Strategist · Katana",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6m/s"
      },
      {
        "index": 8,
        "label": "Strategist · Upgraded",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Dual Desert Eagles - Vanguard",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-01_e5a0d483.png",
        "description": "Nobody lays a finger on my teammates! Anyone tries, and I'm firing these big boy bullets straight at their face!",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire projectile.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "36 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 15m, decreasing to 75% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "30",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "The Ban Hammer",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-02_47e7ebaa.png",
        "description": "You! Yeah, you - the hyper one! Eyes off my friends. I sentence you to...whatever! Get ready to be taunted. I get bonus HP and healing, and if you whiff your abilities, you take damage, and I get even more HP!",
        "stats": [
          {
            "label": "Damage from Per Ability Missed",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Bonus Health from Per Ability Missed",
            "value": "60 per ability missed",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Bonus Health Gained Upon Activation",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Healing Over Time During Activation",
            "value": "35/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Magical Unicorn Shield!",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-03_3209544e.png",
        "description": "Plushie power! It stops every single attack those chumps throw, giving my team a safety bubble. It's cute AND bulletproof",
        "stats": [
          {
            "label": "Summons' Health",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Maximum Duration for Summons",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Bunny Bounce",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-04_1bbb3b86.png",
        "description": "Yup, I can double jump in midair! During The Big Test and its upgrade, I can also stomp heads and wall jump to reset its cooldown. Stomp enemies so hard they won't get near my team!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "6s (reduced to 3s when stomping another character's head)",
            "unit": ""
          },
          {
            "label": "Maximum Jump Distance",
            "value": "16m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Healing Factor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-05_542e8c13.png",
        "description": "Out of combat? I'm healing up, staying battle-ready to protect my team. And if I'm about to croak? Surprise! I get a free pass, and my health zooms back up. Nice try, villains",
        "stats": [
          {
            "label": "Healing Over Time",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Healing Over Time from Activated Healing Factor",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "45s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The healing factor kicks in after Deadpool has been out of combat for 5s. If Deadpool takes more than 200 damage within a two-second window, the healing factor activates and boosts the healing",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Maximum Flair",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-06_1611f667.png",
        "description": "Listen up, eyes on the prize, don't wander off! Every time my abilities land on a bad guy, the style points shoot up a notch! When it's full, I can pop my ultimate! With me on the team, you're all staying alive and fabulous!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "The ultimate ability can be unleashed after reaching an S rating. The rating is cleared if Deadpool is defeated.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Upgrade!",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-07_edad7bbd.png",
        "description": "I'm here to smack baddies, get XP, and shield my friends! When my XP is full, I get to upgrade an ability! Bonus: Score the final hit and force your foe into a selfie—more XP for me! I'm invincible while striking my best duckface. No photobombs!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Accumulate XP in battle. When maxed, choose an ability to upgrade for powerful boosts",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Deadpool in Your Area - Vanguard",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-08_1570669a.png",
        "description": "Want to hurt my team? Good luck! I hit you with a taunt, mess up your vision, and burn your health nonstop! Best part: my swords and guns go full turbo for the duration. Blink and you'll miss it",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption. Increase left-click attack speed for the duration.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "normal",
        "name": "Kick@$$ Katana - Vanguard",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-10_e396ebf8.png",
        "description": "Protecting my team means my katanas go full savage. No mercy for the baddies!",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30 per hit",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "First strike: 0.6s; second strike: 0.53s; third strike: 0.6s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "The Big Test",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-11_2c5e18dd.png",
        "description": "Wake the #!&% up, hero! We've got a game to win! Speed and healing buffs for starters, bonus Hazardous Hijinks for me, and extra HP for me. Hit enough baddies with the right abilities exactly as I ask, and you unlock mega speed and healing, plus reset my Healing Factor cooldown!. Team protection mode: activated!",
        "stats": [
          {
            "label": "Ability Duration",
            "value": "The challenge lasts 12s. The buff lasts 6s after you complete it.",
            "unit": ""
          },
          {
            "label": "Boost Spell Field Range",
            "value": "6m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "Self: 400",
            "unit": ""
          },
          {
            "label": "Healing Over Time",
            "value": "Upon activation: 50/s; challenge completed: 100/s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "Upon activation: 15%; challenge completed: 30%",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Hazardous Hijinks - Vanguard",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-12_bced913d.png",
        "description": "Try getting to my teammates, I dare you! My dash slash knocks fools down, and if I hit, I get to do it again. Up to three times, baby!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy for up to 2 times.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "Up to 12m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Bunny Bounce",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-13_eadcfea0.png",
        "description": "Yup, I can double jump in midair! During The Big Test and its upgrade, I can also stomp heads and wall jump to reset its cooldown. Stomp enemies so hard they won't get near my team!",
        "stats": [
          {
            "label": "Maximum Dash Distance",
            "value": "16m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s (reduced to 3s when stomping another character's head)",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Healing Factor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-14_3aa641d3.png",
        "description": "Out of combat? I'm healing up, staying battle-ready to protect my team. And if I'm about to croak? Surprise! I get a free pass, and my health zooms back up. Nice try, villains",
        "stats": [
          {
            "label": "Healing Over Time",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Healing Over Time from Activated Healing Factor",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "45s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The healing factor kicks in after Deadpool has been out of combat for 5s. If Deadpool takes more than 200 damage within a two-second window, the healing factor activates and boosts the healing",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Maximum Flair",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-15_2435c09c.png",
        "description": "Listen up, eyes on the prize, don't wander off! Every time my abilities land on a bad guy, the style points shoot up a notch! When it's full, I can pop my ultimate! With me on the team, you're all staying alive and fabulous!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "The ultimate ability can be unleashed after reaching an S rating. The rating is cleared if Deadpool is defeated",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Upgrade!",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-16_6deef2eb.png",
        "description": "I'm here to smack baddies, get XP, and shield my friends! When my XP is full, I get to upgrade an ability! Bonus: Score the final hit and force your foe into a selfie—more XP for me! I'm invincible while striking my best duckface. No photobombs!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Accumulate XP in battle. When maxed, choose an ability to upgrade for powerful boosts.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Deadpool in Your Area - Vanguard",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-17_b4889aeb.png",
        "description": "Want to hurt my team? Good luck! I hit you with a taunt, mess up your vision, and burn your health nonstop! Best part: my swords and guns go full turbo for the duration. Blink and you'll miss it",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption. Increase left-click attack speed for the duration.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "normal",
        "name": "Dual Desert Eagles - Vanguard Upgraded",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-19_1d5cdcdb.png",
        "description": "I rack up shots, then, BOOM! A mind-blowing bubble bomb for all the enemies. Teammate security: maximum",
        "stats": [
          {
            "label": "Beam Damage",
            "value": "40 damage per round",
            "unit": ""
          },
          {
            "label": "Beam Attack Interval",
            "value": "2.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Projectile Attack Interval",
            "value": "After every 5 beam bullets fired, the next shot fires 1 additional projectile",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "3m radius spherical spell field",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "normal",
        "name": "Kick@$$ Katana - Vanguard Upgraded",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-20_7db873fa.png",
        "description": "Relax, you've got Deadpool on your side! Swords out, baddies out. My stab hits crit, and a Bad Bunny hit makes the next swing a stabby special",
        "stats": [
          {
            "label": "Damage",
            "value": "First strike: 35; second strike: 32 (4 hits, 8 each); third strike: 35",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "First strike: 0.5s; second strike: 0.43s; third strike: 0.5s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Deadpool in Your Area - Vanguard Upgraded",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-21_05ceb7ba.png",
        "description": "Teammates, stay safe! Dummies, look here! It's showtime: I taunt, blind you, and hit warp speed with my swords and guns. Plus, my crew gets a damage reduction buff, so they're basically invincible. Dummies that stick around too long will even have their UI taped over!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption. Increase left-click attack speed for the duration.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m",
            "unit": ""
          },
          {
            "label": "Damage Reduction",
            "value": "Self: 35%; allies: 25%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Hazardous Hijinks - Vanguard Upgraded",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-22_8cf138ce.png",
        "description": "Watch this pro bodyguard in action! I dash forward, nail the bad guy, and bounce in any direction I want. Oh, and I can do this two more times real quick!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 10s to recharge.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy for up to 2 times. Deadpool bounces as the ability hits an enemy.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "Up to 12m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Magical Unicorn Shield! - Upgraded",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-23_cd590325.png",
        "description": "My ultra-cool, super shiny, extra huggable, and totally blinged-out plushy. Toss it ahead, and it lands as an invincible sphere of awesomeness! Blocking attacks and keeping my team safe inside our furry fortress",
        "stats": [
          {
            "label": "Summons' Health",
            "value": "400",
            "unit": ""
          },
          {
            "label": "Maximum Duration for Summons",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "The Big Test - Upgraded",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-24_5503bf13.png",
        "description": "Hey, player! Warm-up's over, time for the main event! Speed, healing, dashes, for me, and bonus HP for me! Smash enough baddies with the skills I say, and you unlock super buffs (massive speed and healing), plus Healing Factor resets. For some time after completing the challenge, 150% of the damage I deal is converted into my own Bonus Health, no longer granting Bonus Health to nearby allies. Don't mess this up!",
        "stats": [
          {
            "label": "Ability Duration",
            "value": "The challenge lasts 12s. The buff lasts 8s after you complete it.",
            "unit": ""
          },
          {
            "label": "Boost Spell Field Range",
            "value": "6m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "Self: 400",
            "unit": ""
          },
          {
            "label": "Healing Over Time",
            "value": "Upon activation: 50/s; challenge completed: 100/s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "Upon activation: 15%; challenge completed: 30%",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          },
          {
            "label": "Damage/health Conversion",
            "value": "150%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "The Ban Hammer - Upgraded",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/vanguard-25_9d271214.png",
        "description": "Upgraded courtroom drama! Congrats, unlucky one! You're my pick; enjoy the taunt! I score bonus health and healing, and you take ongoing damage. If you miss an ability while court is in session, it's a double whammy. You get more pain, AND I get more extra HP! Thanks in advance!",
        "stats": [
          {
            "label": "Damage from Per Ability Missed",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Bonus Health from Per Ability Missed",
            "value": "70 per ability missed",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Bonus Health Upon Activation",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Healing During Activation",
            "value": "35/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          },
          {
            "label": "Damage Over Time",
            "value": "25/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "normal",
        "name": "Dual Desert Eagles - Duelist",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-01_e7df795a.png",
        "description": "Bang! Bang! Unleash two hand cannons left and right, because one gun is never enough. Pew pew, baby!",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire projectile",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "42 per hit",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 18m, decreasing to 80% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "30",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "ability",
        "name": "Skill Issue",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-02_c707d2c7.png",
        "description": "Let's play judge! Pick a dumb-dumb and slap a taunt. They miss an ability? Boom! Gavel drops, and I slap them with pain and snark",
        "stats": [
          {
            "label": "Damage from Per Ability Missed",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "ability",
        "name": "Headshot! - Duelist",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-03_c64568a7.png",
        "description": "Ever seen someone throw their own face? Watch me KO a crowd, then catch my mug on the rebound!. Don't lose your head over it",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "Unleash: 30; return: 25",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "4m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "ability",
        "name": "Bunny Hop",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-04_eadcfea0.png",
        "description": "Hippity-hoppity, Deadpool's on your property! Watch me squeeze in a second jump midair! Hop on heads or kick off walls with Bunny Hop to refresh the cooldown, and if I land on someone? A headache for them. Whee!",
        "stats": [
          {
            "label": "Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "ability",
        "name": "Healing Factor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-05_3aa641d3.png",
        "description": "Out of combat? I'm healing up, staying battle-ready to protect my team. And if I'm about to croak? Surprise! I get a free pass, and my health zooms back up. Nice try, villains",
        "stats": [
          {
            "label": "Healing Over Time",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Healing Over Time from Activated Healing Factor",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "45s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The healing factor kicks in after Deadpool has been out of combat for 5s. If Deadpool takes more than 200 damage within a two-second window, the healing factor activates and boosts the healing",
            "unit": ""
          },
          {
            "label": "Activated Healing Factor Duration",
            "value": "5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "ability",
        "name": "Maximum Flair",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-06_2435c09c.png",
        "description": "Listen up, eyes on the prize, don't wander off! Every time my abilities land on a bad guy, the style points shoot up a notch! When it's full, I can pop my ultimate! With me on the team, you're all staying alive and fabulous!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "The ultimate ability can be unleashed after reaching an S rating. The rating is cleared if Deadpool is defeated.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "ability",
        "name": "Upgrade!",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-07_6deef2eb.png",
        "description": "I'm here to smack baddies, get XP, and shield my friends! When my XP is full, I get to upgrade an ability! Bonus: Score the final hit and force your foe into a selfie—more XP for me! I'm invincible while striking my best duckface. No photobombs!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Accumulate XP in battle. When maxed, choose an ability to upgrade for powerful boosts.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 3,
        "type": "ability",
        "name": "Deadpool in Your Area - Duelist",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-08_b4889aeb.png",
        "description": "True heroes taunt face-to-face! I roast nearby baddies, mess up their vision, and tank their hits like a boss. Try me!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Self Damage Reduction",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "normal",
        "name": "Kick@$$ Katana - Duelist",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-10_e396ebf8.png",
        "description": "Slicey, dicey, twice as nicey! Swing both swords at whoever gets too close. Sushi, anyone?",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40 per hit",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "First strike: 0.6s; second strike: 0.53s; third strike: 0.6s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "ability",
        "name": "Pop Quiz!",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-11_2c5e18dd.png",
        "description": "Hey, you! Yeah, you! Ready for a challenge? Free speed and healing just for trying. Nail enough hits with the right abilities and unlock the deluxe speed-heal package. It's an A+ in chaos!",
        "stats": [
          {
            "label": "Ability Duration",
            "value": "The challenge lasts 12s. The buff lasts 6s after you complete it.",
            "unit": ""
          },
          {
            "label": "Healing Over Time",
            "value": "Upon activation: 25/s; challenge completed: 50/s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "Upon activation: 15%; challenge completed: 30%",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "ability",
        "name": "Hazardous Hijinks - Duelist",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-12_bced913d.png",
        "description": "Blink, and you'll miss my deadly dash combo. Slash, dash, repeat! Hit someone? You get to go again! (Up to 2 more times. Don't get greedy.) Who says I can't multitask?",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 10s to recharge.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy for up to 2 times.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "Up to 12m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "ability",
        "name": "Bunny Hop",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-13_eadcfea0.png",
        "description": "Hippity-hoppity, Deadpool's on your property! Watch me squeeze in a second jump midair! Hop on heads or kick off walls with Bunny Hop to refresh the cooldown, and if I land on someone? A headache for them. Whee!",
        "stats": [
          {
            "label": "Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy or an ally. Transform the next katana base attack to a Stab.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "ability",
        "name": "Healing Factor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-14_3aa641d3.png",
        "description": "Out of combat? I'm healing up, staying battle-ready to protect my team. And if I'm about to croak? Surprise! I get a free pass, and my health zooms back up. Nice try, villains",
        "stats": [
          {
            "label": "Healing Over Time",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Healing Over Time from Activated Healing Factor",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "45s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The healing factor kicks in after Deadpool has been out of combat for 5s. If Deadpool takes more than 200 damage within a two-second window, the healing factor activates and boosts the healing",
            "unit": ""
          },
          {
            "label": "Activated Healing Factor Duration",
            "value": "5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "ability",
        "name": "Maximum Flair",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-15_2435c09c.png",
        "description": "Listen up, eyes on the prize, don't wander off! Every time my abilities land on a bad guy, the style points shoot up a notch! When it's full, I can pop my ultimate! With me on the team, you're all staying alive and fabulous!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "The ultimate ability can be unleashed after reaching an S rating. The rating is cleared if Deadpool is defeated.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "ability",
        "name": "Upgrade!",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-16_6deef2eb.png",
        "description": "I'm here to smack baddies, get XP, and shield my friends! When my XP is full, I get to upgrade an ability! Bonus: Score the final hit and force your foe into a selfie—more XP for me! I'm invincible while striking my best duckface. No photobombs!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Accumulate XP in battle. When maxed, choose an ability to upgrade for powerful boosts.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 4,
        "type": "ability",
        "name": "Deadpool in Your Area - Duelist",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-17_b4889aeb.png",
        "description": "True heroes taunt face-to-face! I roast nearby baddies, mess up their vision, and tank their hits like a boss. Try me!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Self Damage Reduction",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 5,
        "type": "normal",
        "name": "Dual Desert Eagles - Duelist Upgraded",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-19_1d5cdcdb.png",
        "description": "Keep blasting till you trigger a BOOM. My thoughts literally explode onto the battlefield. Talk about mind-blowing firepower!",
        "stats": [
          {
            "label": "Beam Damage",
            "value": "46 damage per round",
            "unit": ""
          },
          {
            "label": "Beam Attack Interval",
            "value": "2 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Projectile Attack Interval",
            "value": "After every 5 beam bullets fired, the next shot fires 1 additional projectile",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "3m radius spherical spell field",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 5,
        "type": "normal",
        "name": "Kick@$$ Katana - Duelist Upgraded",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-20_7db873fa.png",
        "description": "Now with extra chop! Stabs can go straight for the noggin. Heads up! Do a Bunny Hop and POW! Stabby Stabby action guaranteed! Run while you can!",
        "stats": [
          {
            "label": "Damage",
            "value": "First strike: 45; second strike: 44 (4 hits, 11 each); third strike: 45",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "First strike: 0.5s; second strike: 0.43s; third strike: 0.5s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 5,
        "type": "ability",
        "name": "Deadpool in Your Area - Duelist Upgraded",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-21_05ceb7ba.png",
        "description": "Check out the best trash talk in the Chronoverse! Keep taunting and melting their HP! I even block their screen, so they can't see squat. Plus, I tank hits like a champ. Enemies that stick around too long get the bottom of their screen taped up. By the end, they won't even find their health bar and whatnot. Good luck fighting what you can't see, suckers!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Self Damage Reduction",
            "value": "35%",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 5,
        "type": "ability",
        "name": "Hazardous Hijinks - Duelist Upgraded",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-22_8cf138ce.png",
        "description": "Now with bouncy castle action! Slash, bounce, repeat. It's like the world's deadliest pinball!. Cooldowns? Never heard of 'em. Keep going as long as you hit stuff, just don't let me fall flat on my ass!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 10s to recharge.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy. Deadpool bounces as the ability hits an enemy.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "Up to 12m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 5,
        "type": "ability",
        "name": "Headshot! - Duelist Upgraded",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-23_b3565e43.png",
        "description": "Juggle my noggin for extra throws! If you catch it thrice, it goes kaboom. Everyone gets a piece of my mind",
        "stats": [
          {
            "label": "Projectile Damage",
            "value": "Unleash: 30; return: 25",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Third Unleash Explosion Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "First unleash: 1s; second unleash: 1s; third unleash: 2s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 5,
        "type": "ability",
        "name": "Pop Quiz! - Upgraded",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-24_5503bf13.png",
        "description": "Don't just stand there, you blockhead! The challenge's still rolling. But don't worry, I'm not one of those money-hungry scam artists. The buffs are on the house, no price hike. Take on this challenge, and you'll get three freebies: a little Speed boost, Continuous Healing, and Damage Up. Hit enough baddies with the right abilities exactly as I ask, and you unlock the ultimate bundle (Super Speed, Super Healing, Damage Boost AND reset all your cooldowns (except Healing Factor; no cheating!). Now THAT'S love",
        "stats": [
          {
            "label": "Ability Duration",
            "value": "The challenge lasts 12s. The buff lasts 8s after you complete it.",
            "unit": ""
          },
          {
            "label": "Healing Over Time",
            "value": "Upon activation: 35/s; challenge completed: 70/s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "Upon activation: 15%; challenge completed: 30%",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "Upon activation: 15%; challenge completed: 30%",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 5,
        "type": "ability",
        "name": "Skill Issue - Upgraded",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/duelist-25_9d271214.png",
        "description": "Dumbpoochu, I choose you! Taunt time! Their HP melts away, and if they whiff an ability, they get bonus pain AND Vulnerability. Double whammy! Objection? Overruled!",
        "stats": [
          {
            "label": "Damage from Per Ability Missed",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Vulnerability Ration from Ability Missed",
            "value": "10% for each stack. Up to 4 stacks.",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Damage Over Time",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "normal",
        "name": "Dual Desert Eagles - Strategist",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-01_e7df795a.png",
        "description": "Nobody lays a finger on my teammates! Anyone tries, and I'm firing these big boy bullets straight at their face!",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire projectile",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "25 damage per round",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "45 per round",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "30",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "ability",
        "name": "Pwnage Pound",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-02_c707d2c7.png",
        "description": "You! Yeah, you - the hyper one! Eyes off my friends. I sentence you to...whatever! Get ready to be taunted. I get bonus HP and healing, and if you whiff your abilities, you take damage, and I get even more HP!",
        "stats": [
          {
            "label": "Damage from Per Ability Missed",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Healing Over Time",
            "value": "80/s",
            "unit": ""
          },
          {
            "label": "Healing from Per Ability Missed",
            "value": "80 per ability missed",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "ability",
        "name": "Bouncing Bobblehead - Strategist",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-03_c64568a7.png",
        "description": "Plushie power! It stops every single attack those chumps throw, giving my team a safety bubble. It's cute AND bulletproof",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "Unleash: 20; return: 20",
            "unit": ""
          },
          {
            "label": "Projectile Healing",
            "value": "Unleash: 40; return: 40",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "4m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "ability",
        "name": "Healing Hop",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-04_eadcfea0.png",
        "description": "Yup, I can double jump in midair! During The Big Test and its upgrade, I can also stomp heads and wall jump to reset its cooldown. Stomp enemies so hard they won't get near my team!",
        "stats": [
          {
            "label": "Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "ability",
        "name": "Healing Factor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-05_3aa641d3.png",
        "description": "Out of combat? I'm healing up, staying battle-ready to protect my team. And if I'm about to croak? Surprise! I get a free pass, and my health zooms back up. Nice try, villains",
        "stats": [
          {
            "label": "Healing Over Time",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Healing Over Time from Activated Healing Factor",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "30s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The healing factor kicks in after Deadpool has been out of combat for 5s. If Deadpool takes more than 200 damage within a two-second window, the healing factor activates and boosts the healing",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "ability",
        "name": "Maximum Flair",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-06_2435c09c.png",
        "description": "Listen up, eyes on the prize, don't wander off! Every time my abilities land on a bad guy, the style points shoot up a notch! When it's full, I can pop my ultimate! With me on the team, you're all staying alive and fabulous!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "The ultimate ability can be unleashed after reaching an S rating. The rating is cleared if Deadpool is defeated.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "ability",
        "name": "Upgrade!",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-07_6deef2eb.png",
        "description": "I'm here to smack baddies, get XP, and shield my friends! When my XP is full, I get to upgrade an ability! Bonus: Score the final hit and force your foe into a selfie—more XP for me! I'm invincible while striking my best duckface. No photobombs!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Accumulate XP in battle. When maxed, choose an ability to upgrade for powerful boosts",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 6,
        "type": "ability",
        "name": "Deadpool in Your Area - Strategist",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-08_9c7c27d8.png",
        "description": "Want to hurt my team? Good luck! I hit you with a taunt, mess up your vision, and burn your health nonstop! Best part: my swords and guns go full turbo for the duration. Blink and you'll miss it",
        "stats": [
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "normal",
        "name": "Kick@$$ Katana - Strategist",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-10_e396ebf8.png",
        "description": "Protecting my team means my katanas go full savage. No mercy for the baddies!",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30 per hit",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "First strike: 0.6s; second strike: 0.53s; third strike: 0.6s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "5m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "32",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "ability",
        "name": "Final Exam",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-11_2c5e18dd.png",
        "description": "Wake the #!&% up, hero! We've got a game to win! Speed and healing buffs for starters, bonus Healing Hijinks for me, and extra HP for me and my nearby friends. Hit enough baddies with the right abilities exactly as I ask, and you unlock mega speed and healing, plus reset my Healing Factor cooldown!. Team protection mode: activated!",
        "stats": [
          {
            "label": "Ability Duration",
            "value": "The challenge lasts 12s. The buff lasts 6s after you complete it.",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "Upon activation: 70/s; challenge completed: 100/s",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "ability",
        "name": "Healing Hijinks - Strategist",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-12_3b0db77b.png",
        "description": "Try getting to my teammates, I dare you! My dash slash knocks fools down, and if I hit, I get to do it again. Up to three times, baby!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 10s to recharge.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "Up to 12m",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "5m spherical radius spell field",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "ability",
        "name": "Healing Hop",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-13_eadcfea0.png",
        "description": "Yup, I can double jump in midair! During Final Exam and its upgrade, I can also stomp heads and wall jump to reset its cooldown. Stomp enemies so hard they won't get near my team!",
        "stats": [
          {
            "label": "Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "ability",
        "name": "Healing Factor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-14_3aa641d3.png",
        "description": "Out of combat? I'm healing up, staying battle-ready to protect my team. And if I'm about to croak? Surprise! I get a free pass, and my health zooms back up. Nice try, villains",
        "stats": [
          {
            "label": "Healing Over Time",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Healing Over Time from Activated Healing Factor",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "30s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The healing factor kicks in after Deadpool has been out of combat for 5s. If Deadpool takes more than 200 damage within a two-second window, the healing factor activates and boosts the healing",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "ability",
        "name": "Maximum Flair",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-15_2435c09c.png",
        "description": "Listen up, eyes on the prize, don't wander off! Every time my abilities land on a bad guy, the style points shoot up a notch! When it's full, I can pop my ultimate! With me on the team, you're all staying alive and fabulous!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "The ultimate ability can be unleashed after reaching an S rating. The rating is cleared if Deadpool is defeated",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "ability",
        "name": "Upgrade!",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-16_6deef2eb.png",
        "description": "I'm here to smack baddies, get XP, and shield my friends! When my XP is full, I get to upgrade an ability! Bonus: Score the final hit and force your foe into a selfie—more XP for me! I'm invincible while striking my best duckface. No photobombs!",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Accumulate XP in battle. When maxed, choose an ability to upgrade for powerful boosts.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 7,
        "type": "ability",
        "name": "Deadpool in Your Area - Strategist",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-17_9c7c27d8.png",
        "description": "Want to hurt my team? Good luck! I hit you with a taunt, mess up your vision, and burn your health nonstop! Best part: my swords and guns go full turbo for the duration. Blink and you'll miss it",
        "stats": [
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 8,
        "type": "normal",
        "name": "Dual Desert Eagles - Strategist Upgraded",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-19_1d5cdcdb.png",
        "description": "I rack up shots, then, BOOM! A mind-blowing bubble bomb for all the enemies. Teammate security: maximum",
        "stats": [
          {
            "label": "Beam Damage",
            "value": "28",
            "unit": ""
          },
          {
            "label": "Beam Healing",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Beam Attack Interval",
            "value": "2.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Projectile Attack Interval",
            "value": "After every 5 beam bullets fired, the next shot fires 1 additional projectile",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Projectile Healing",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "3m radius spherical spell field",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 8,
        "type": "ability",
        "name": "Kick@$$ Katana - Strategist Upgraded",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-20_7db873fa.png",
        "description": "Relax, you've got Deadpool on your side! Swords out, baddies out. My stab hits crit, and a Healing Hop hit makes the next swing a stabby special",
        "stats": [
          {
            "label": "Damage",
            "value": "First strike: 35; second strike: 32 (4 hits, 8 each); third strike: 35",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "First strike: 0.5s; second strike: 0.43s; third strike: 0.5s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "35",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 8,
        "type": "ability",
        "name": "Deadpool in Your Area - Strategist Upgraded",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-21_8827f770.png",
        "description": "Teammates, stay safe! Dummies, look here! It's showtime: I taunt, blind you, and hit warp speed with my swords and guns. Plus, my crew gets a damage reduction buff, so they're basically invincible. Dummies that stick around too long will even have their UI taped over!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Disrupt enemies' vision in range and gain XP. Enemies can damage Deadpool to end the disruption.",
            "unit": ""
          },
          {
            "label": "Damage Needed to Remove the Disruption",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "70/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "A cylindrical spell field with a 6m radius and a height of 6m.",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "20%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 8,
        "type": "ability",
        "name": "Healing Hijinks - Strategist Upgraded",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-22_53e5518f.png",
        "description": "Watch this pro bodyguard in action! I dash forward, nail the bad guy, and bounce in any direction I want. Oh, and I can do this two more times real quick!",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 10s to recharge.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Refresh the cooldown if it hits an enemy for up to 2 times. Deadpool bounces as the ability hits an enemy.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "Up to 12m",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "55",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 8,
        "type": "ability",
        "name": "Bouncing Bobblehead - Strategist Upgraded",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-23_b3565e43.png",
        "description": "My ultra-cool, super shiny, extra huggable, and totally blinged-out plushy. Toss it ahead, and it lands as an invincible sphere of awesomeness! Blocking attacks and keeping my team safe inside our furry fortress",
        "stats": [
          {
            "label": "Projectile Damage",
            "value": "Unleash: 25; return: 20",
            "unit": ""
          },
          {
            "label": "Projectile Healing",
            "value": "Unleash: 45; return: 30",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "55/s",
            "unit": ""
          },
          {
            "label": "Third Unleash Explosion Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Third Unleash Explosion Healing",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "First unleash: 1s; second unleash: 1s; third unleash: 2s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 8,
        "type": "ability",
        "name": "Final Exam - Upgraded",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-24_5503bf13.png",
        "description": "Hey, player! Warm-up's over, time for the main event! Speed, healing, dashes, for me, and bonus HP for all! Smash enough baddies with the skills I say, and you unlock super buffs(massive speed and healing), plus Healing Factor resets. For some time after, each hit means more HP for the crew and you. Don't mess this up!",
        "stats": [
          {
            "label": "Ability Duration",
            "value": "The challenge lasts 12s. The buff lasts 8s after you complete it.",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "80/s upon activation; 120/s after completing the challenge",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Bonus Health from Completing the Challenge",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 8,
        "type": "ability",
        "name": "Pwnage Pound - Upgraded",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3fwwmrinftem5/skills/strategist-25_9d271214.png",
        "description": "Upgraded courtroom drama! Congrats, unlucky one! You're my pick; enjoy the taunt! I score bonus health and healing, and you take ongoing damage. If you miss an ability while court is in session, it's a double whammy. You get more pain, AND I get more extra HP! Thanks in advance!",
        "stats": [
          {
            "label": "Damage from Per Ability Missed",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Healing Over Time",
            "value": "100/s",
            "unit": ""
          },
          {
            "label": "Healing from Per Ability Missed",
            "value": "90 per ability missed",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "60s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Hel-Yeah, Honey",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3srgsedhnqwpy/avatar_c08d79ad.png",
        "anchorIds": [
          "hela"
        ],
        "memberIds": [
          "hela",
          "deadpool",
          "gorr-the-god-butcher"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3fwwmrinftem5/base_b97313da.png",
            "description": "Base Effect: Receive upgrades from Hel, allowing the Desert Eagles or Katanas to be upgraded one additional time. Hel-Yeah Desert Eagles: Duelist and Vanguard gain pierce, and the thought bubbles transform into homing death-rattle bubbles. Strategist death-rattle bubbles also home in on allies, exploding to provide healing. Hel-Yeah Katanas: Every strike injects undead energy into the enemy. Hitting an enemy three times with the Katanas detonates the energy, dealing percentage-based true damage scaling off their max Health.\nEnhanced Effect: When teaming up with Hela, BOTH the Desert Eagles and Katanas can be upgraded one extra time.",
            "stats": [
              {
                "label": "Vanguard Detonation Damage",
                "value": "5 + 1.5% of target's Max Health",
                "unit": ""
              },
              {
                "label": "Duelist Detonation Damage",
                "value": "5 + 2% of target's Max Health",
                "unit": ""
              },
              {
                "label": "Strategist Detonation Damage",
                "value": "5 + 0.5% of target's Max Health",
                "unit": ""
              },
              {
                "label": "Strategist Detonation Self-Healing",
                "value": "5",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3fwwmrinftem5/base_b97313da.png",
            "description": "Base Effect: Receive upgrades from Hel, allowing the Desert Eagles or Katanas to be upgraded one additional time. Hel-Yeah Desert Eagles: Duelist and Vanguard gain pierce, and the thought bubbles transform into homing death-rattle bubbles. Strategist death-rattle bubbles also home in on allies, exploding to provide healing. Hel-Yeah Katanas: Every strike injects undead energy into the enemy. Hitting an enemy three times with the Katanas detonates the energy, dealing percentage-based true damage scaling off their max Health.\nEnhanced Effect: When teaming up with Hela, BOTH the Desert Eagles and Katanas can be upgraded one extra time.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Both Desert Eagle and Katana can be further upgraded",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Gumbo Chimichangas",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0fiivwpc3axbz/avatar_03a7f8ee.png",
        "anchorIds": [
          "gambit",
          "deadpool"
        ],
        "memberIds": [
          "gambit",
          "deadpool",
          "cyclops"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3fwwmrinftem5-1e3akq165rqt0/base_e1f85204.png",
            "description": "Base Effect: Activate for kinetic energy, propelling Deadpool in a forward leap. Upon landing, he scatters a ring of kinetically charged chimichangas that deal damage to enemies.\nEnhanced Effect: When teaming up with Gambit, the kinetic energy causes Deadpool's landing to inflict a Stun effect on enemies in the blast radius.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Vanguard Spell Field Damage",
                "value": "60",
                "unit": ""
              },
              {
                "label": "Duelist Spell Field Damage",
                "value": "90",
                "unit": ""
              },
              {
                "label": "Strategist Spell Field Damage",
                "value": "35",
                "unit": ""
              },
              {
                "label": "Strategist Spell Field Healing",
                "value": "65",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "5m spherical radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3fwwmrinftem5-1e3akq165rqt0/base_e1f85204.png",
            "description": "Base Effect: Activate for kinetic energy, propelling Deadpool in a forward leap. Upon landing, he scatters a ring of kinetically charged chimichangas that deal damage to enemies.\nEnhanced Effect: When teaming up with Gambit, the kinetic energy causes Deadpool's landing to inflict a Stun effect on enemies in the blast radius.",
            "stats": [
              {
                "label": "Stun Duration",
                "value": "0.3s",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "10s",
                "unit": ""
              },
              {
                "label": "Vanguard Spell Field Damage",
                "value": "90",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "devil-dinosaur": {
    "id": "devil-dinosaur",
    "pageId": "1udf35cfda1w5",
    "pageUrl": "https://www.marvelrivals.com/heroes/1udf35cfda1w5/",
    "variants": [
      {
        "index": 0,
        "label": "Devil Dinosaur",
        "role": "Vanguard",
        "health": "825",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Primal Bite",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-01_fc568dab.png",
        "description": "Bite forward. Applies a Bleed that deals continuous Percentage Damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "1st and 3rd attacks: 1s; 2nd attack: 0.9s",
            "unit": ""
          },
          {
            "label": "Bleed Damage",
            "value": "1.2% Maximum Health",
            "unit": ""
          },
          {
            "label": "Bleed Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Bleed Tick Rate",
            "value": "2 times per second",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Impact Beam",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-02_92384ce6.png",
        "description": "Unleash a devastating beam of energy that inflicts a Bleed.",
        "stats": [
          {
            "label": "Ability Duration",
            "value": "3.3s",
            "unit": ""
          },
          {
            "label": "Attack Range",
            "value": "17m",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "40/s",
            "unit": ""
          },
          {
            "label": "Spell Field Radius",
            "value": "1.2m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Buddy Barrier",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-03_6686337a.png",
        "description": "Activate the heart-shaped generator to expand a spherical shield that blocks incoming damage.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Summons Max Health",
            "value": "400",
            "unit": ""
          },
          {
            "label": "Maximum Duration for Summons",
            "value": "4s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Savage Predation",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-04_dd36d466.png",
        "description": "Dash and pounce on your prey with a vicious bite, applying a Bleed. If the target is already Bleeding, clamp down before hurling them away",
        "stats": [
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Dashing Speed",
            "value": "15m/s",
            "unit": ""
          },
          {
            "label": "Bite Damage",
            "value": "50",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Frenzied Feast",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-05_3f9fbdac.png",
        "description": "Unleash a flurry of continuous bites, converting the damage dealt into Bonus Health. Deals extra damage against Bleeding targets",
        "stats": [
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Bite Damge",
            "value": "First 4 hits: 15 each; 5th hit: 30",
            "unit": ""
          },
          {
            "label": "Bonus Damage",
            "value": "First 4 hits: 6% Maximum Health each; 5th hit: 12% Maximum Health",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Prehistoric Plating",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-06_41819c42.png",
        "description": "Take reduced damage from headshots. Immune to launch-up, knock-back, and other displacement effects. Enemies and allies generate less Ultimate Ability Energy when damaging or healing him",
        "stats": [
          {
            "label": "Headshot Damage Taken Reduction",
            "value": "60%",
            "unit": ""
          },
          {
            "label": "Ultimate Energy Gain Reduction from Damage/healing Him",
            "value": "40%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Apex Advantage",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-07_8f22d410.png",
        "description": "Gain Bonus Health when you inflict Bleeding upon an enemy",
        "stats": [
          {
            "label": "Bonus Health",
            "value": "125% of Bleed Damage Dealt",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Devil-Beast Rampage",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1udf35cfda1w5/skills/vanguard-08_531cc9b6.png",
        "description": "Erupt in primal fury! Gain a massive Movement Speed Boost while unleashing earth-shattering stomps that Launch enemies and applies a Bleed. Thunderous roars also emit sonic waves that Slow enemies hit",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Stomp Field Spawn Interval",
            "value": "0.3",
            "unit": ""
          },
          {
            "label": "Enhanced Frenzied Feast Cooldown",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Enhanced Savage Predation Cooldown",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Speed Boost During Ultimate",
            "value": "70%",
            "unit": ""
          },
          {
            "label": "Stomp Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Stomp Field Damage",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Stomp Field Launch-Up Interval",
            "value": "0.8s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Primal Punishment",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-1udf35cfda1w5/avatar_22397d21.png",
        "anchorIds": [
          "the-punisher"
        ],
        "memberIds": [
          "the-punisher",
          "devil-dinosaur"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-1udf35cfda1w5/base_79a3912f.png",
            "description": "Base Effect: Adds a new ability. Upon activation, Primal Bite is replaced. Devil Dinosaur gains 2 magnetic cannons that can be fired forward; the cannonballs detonate when hitting enemies or the environment.\nEnhanced Effect: When teaming up with The Punisher, the duo can request an interaction. Once accepted, The Punisher rides atop Devil Dinosaur, restricting him to only Adjudication/Deliverance and Scourge Grenade while disabling other abilities. While mounted, The Punisher gains Damage Reduction; Devil Dinosaur absorbs a portion of all damage inflicted on The Punisher.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "18s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Fire Rate",
                "value": "0.25s per hit",
                "unit": ""
              },
              {
                "label": "Projectile Damage",
                "value": "5",
                "unit": ""
              },
              {
                "label": "Spell Field Damage",
                "value": "20",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "3m spherical radius",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "The explosion applies a Bleed effect to targets",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "X",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-1udf35cfda1w5/base_79a3912f.png",
            "description": "Base Effect: Adds a new ability. Upon activation, Primal Bite is replaced. Devil Dinosaur gains 2 magnetic cannons that can be fired forward; the cannonballs detonate when hitting enemies or the environment.\nEnhanced Effect: When teaming up with The Punisher, the duo can request an interaction. Once accepted, The Punisher rides atop Devil Dinosaur, restricting him to only Adjudication/Deliverance and Scourge Grenade while disabling other abilities. While mounted, The Punisher gains Damage Reduction; Devil Dinosaur absorbs a portion of all damage inflicted on The Punisher.",
            "stats": [
              {
                "label": "Damage Reduction",
                "value": "25%",
                "unit": ""
              },
              {
                "label": "Damage Conversion Rate",
                "value": "50%",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Surf & Turf",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0qmdlat6ntsoy-1udf35cfda1w5/avatar_cdc33bb6.png",
        "anchorIds": [
          "jeff-the-land-shark"
        ],
        "memberIds": [
          "jeff-the-land-shark",
          "devil-dinosaur"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0qmdlat6ntsoy-1udf35cfda1w5/base_6164ea24.png",
            "description": "Base Effect: Impact Beam is replaced by a frontal water spray. This stream damages enemies while providing healing to teammates.\nEnhanced Effect: When teaming up with Jeff the Land Shark, Jeff can ride atop Devil Dinosaur's head. While riding, both gain some Damage Reduction and are swirled in therapeutic waters, receiving Continuous Healing. Jeff can only cast Joyful Splash, Aqua Burst, and Healing Bubble during this time.",
            "stats": [
              {
                "label": "Maximum Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Max Attack Range",
                "value": "20m",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "60/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "X",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0qmdlat6ntsoy-1udf35cfda1w5/base_6164ea24.png",
            "description": "Base Effect: Impact Beam is replaced by a frontal water spray. This stream damages enemies while providing healing to teammates.\nEnhanced Effect: When teaming up with Jeff the Land Shark, Jeff can ride atop Devil Dinosaur's head. While riding, both gain some Damage Reduction and are swirled in therapeutic waters, receiving Continuous Healing. Jeff can only cast Joyful Splash, Aqua Burst, and Healing Bubble during this time.",
            "stats": [
              {
                "label": "Damage Reduction",
                "value": "12.5%",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "15/s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "doctor-strange": {
    "id": "doctor-strange",
    "pageId": "1885sylnb9foa",
    "pageUrl": "https://www.marvelrivals.com/heroes/1885sylnb9foa/",
    "variants": [
      {
        "index": 0,
        "label": "Doctor Strange",
        "role": "Vanguard",
        "health": "650",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Daggers of Denak",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1885sylnb9foa/skills/vanguard-01_c8de5655.png",
        "description": "Cast Daggers of Denak forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Five-round delayed hit projectiles",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80  m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "18",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 80% at 20m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "6.25 rounds per second, with a 0.03-second interval between every two rounds",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "12 (1 dagger per release)",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Eye of Agamotto",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1885sylnb9foa/skills/vanguard-02_bd1571d7.png",
        "description": "Separate nearby enemies' Souls from their bodies. Damage dealt to these Souls is transferred to their physical bodies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "10m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Soul Separation Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cloak of Levitation",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1885sylnb9foa/skills/vanguard-03_c3c40e99.png",
        "description": "Ascend and then enter a brief state of sustained flight",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Free-Flight Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Maelstrom of Madness",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1885sylnb9foa/skills/vanguard-04_689790d1.png",
        "description": "Release Dark Magic to deal damage to nearby enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Each point of Dark Magic deals 1.2 damage",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Pentagram of Farallah",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1885sylnb9foa/skills/vanguard-05_05f8b316.png",
        "description": "Open portals between two locations, enabling all units to travel through them",
        "stats": [
          {
            "label": "Casting",
            "value": "Multi-segment release",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "20s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "180s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Shield of the Seraphim",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1885sylnb9foa/skills/vanguard-06_87449123.png",
        "description": "Create a protective barrier against damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Channeled",
            "unit": ""
          },
          {
            "label": "Maximum Shield Value",
            "value": "800",
            "unit": ""
          },
          {
            "label": "Recovery Speed",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Delayed Recovery After Release",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Cooldown After Destroyed",
            "value": "3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Price of Magic",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1885sylnb9foa/skills/vanguard-07_a4f8e94f.png",
        "description": "Dark Magic accumulates with every hit on an enemy. If Dark Magic peaks for too long, Doctor Strange will be cursed with Anti-Heal",
        "stats": [
          {
            "label": "Anti-Heal Activation Delay at Peak Dark Magic",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Anti-Heal Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Generate Dark Magic",
            "value": "Daggers of Denak: Each hit generates 3.5 Dark Magic. When using the V key, every enemy hit generates 10 Dark Magic",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Gamma Maelstrom",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-2dtihs4hzomix/avatar_14e4f16e.png",
        "anchorIds": [
          "hulk-bruce-banner"
        ],
        "memberIds": [
          "hulk-bruce-banner",
          "doctor-strange",
          "iron-man"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-1885sylnb9foa/base_4683fa78.png",
            "description": "Base Effect: Upgrade Maelstrom of Madness to Gamma Maelstrom. This drastically boosts energy charge rates and removes the Anti-Heal curse.\nEnhanced Effect: When teaming up with Hulk, releasing Gamma Maelstrom retains some energy, and stored Gamma energy doesn't decay over time.",
            "stats": [
              {
                "label": "Damage",
                "value": "Each point of Dark Magic deals 1.2 damage.",
                "unit": ""
              },
              {
                "label": "Range",
                "value": "10m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "6s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-1885sylnb9foa/base_4683fa78.png",
            "description": "Base Effect: Upgrade Maelstrom of Madness to Gamma Maelstrom. This drastically boosts energy charge rates and removes the Anti-Heal curse.\nEnhanced Effect: When teaming up with Hulk, releasing Gamma Maelstrom retains some energy, and stored Gamma energy doesn't decay over time.",
            "stats": [
              {
                "label": "Minimum Energy",
                "value": "25",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Psionic Vortex",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2zwnmbtspadzd-3g61jk7soo18x/avatar_f5e01047.png",
        "anchorIds": [
          "invisible-woman",
          "doctor-strange"
        ],
        "memberIds": [
          "invisible-woman",
          "doctor-strange",
          "the-thing"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-2zwnmbtspadzd/base_e34cca63.png",
            "description": "Base Effect: Upgrade Maelstrom of Madness to Psionic Vortex. Enemies caught in are Launched toward you. Shield of the Seraphim also gains increased shield value.\nEnhanced Effect: When teaming up with Invisible Woman, any damage dealt by Psionic Vortex provides proportional Bonus Health for Doctor Strange.",
            "stats": [
              {
                "label": "Damage",
                "value": "Each point of Dark Magic deals 1.2 damage.",
                "unit": ""
              },
              {
                "label": "Range",
                "value": "8m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Shield of the Seraphim Health Boost",
                "value": "100",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "The spell field pulls enemies within range toward itself",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-2zwnmbtspadzd/base_e34cca63.png",
            "description": "Base Effect: Upgrade Maelstrom of Madness to Psionic Vortex. Enemies caught in are Launched toward you. Shield of the Seraphim also gains increased shield value.\nEnhanced Effect: When teaming up with Invisible Woman, any damage dealt by Psionic Vortex provides proportional Bonus Health for Doctor Strange.",
            "stats": [
              {
                "label": "Bonus Health (self)",
                "value": "0.7",
                "unit": ""
              },
              {
                "label": "Max Bonus Health",
                "value": "150",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "dracula": {
    "id": "dracula",
    "pageId": "36d3yjxcefa4b",
    "pageUrl": "https://www.marvelrivals.com/heroes/36d3yjxcefa4b/",
    "variants": [
      {
        "index": 0,
        "label": "Dracula",
        "role": "Vanguard",
        "health": "600",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Alchemical Cleave",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/36d3yjxcefa4b/skills/vanguard-01_b6694ff6.png",
        "description": "Slash forward. Holding at least 1 Blood Crystal extends range, and each crystal increases damage.",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage (0–3 Crystals)",
            "value": "1st Strike: 20×2 (2-hit combo); 2nd Strike: 42; 3rd Strike: 42",
            "unit": ""
          },
          {
            "label": "Damage (4+ Crystals)",
            "value": "1st Strike: 24×2 (2-hit combo); 2nd Strike: 52; 3rd Strike: 52",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 6m, decreasing to 75% at 10m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "1st Strike: 0.6s (2 slashes); 2nd Strike: 0.6s; 3rd Strike: 0.7s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "8m without Crystals; 10m with Crystals",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Crimson Surge",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/36d3yjxcefa4b/skills/vanguard-04_353424e1.png",
        "description": "Fire a torrent of blood that pulls struck foes toward you and applies Corrosion, dealing damage over time.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 8s to recharge.",
            "unit": ""
          },
          {
            "label": "Cast Interval",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Pull Effect",
            "value": "Within 8m: pulls to 3m in front of Dracula; beyond 8m: pulls 5m toward Dracula",
            "unit": ""
          },
          {
            "label": "Corrosion Damage",
            "value": "20/s for 2s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Phantom Cloud",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/36d3yjxcefa4b/skills/vanguard-06_425bfd4c.png",
        "description": "Turn into a bat swarm to reduce incoming damage and continuously damage nearby foes. If not ended early, it consumes Blood Crystals one by one upon expiring to extend flight; more crystals spent grant higher Movement Speed.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Crystal Extension",
            "value": "+1s per Blood Crystal consumed",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45/s",
            "unit": ""
          },
          {
            "label": "Damage Range",
            "value": "5m radius",
            "unit": ""
          },
          {
            "label": "Speed Boost",
            "value": "Base / 1 Crystal: +40%; 2 Crystals: +55%; 3+ Crystals: +70%",
            "unit": ""
          },
          {
            "label": "Damage Reduction",
            "value": "40%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Scarlet Sacrament",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/36d3yjxcefa4b/skills/vanguard-05_16d405f1.png",
        "description": "Conjure a blade array that continuously damages foes inside; its perimeter Slows and applies Corrosion. If not ended early, it consumes Blood Crystals one by one upon expiring to extend its duration, firing a homing Crimson Vortex at the nearest foe per crystal.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Crystal Extension",
            "value": "+2s per Blood Crystal consumed",
            "unit": ""
          },
          {
            "label": "Blade Array Damage",
            "value": "20/s",
            "unit": ""
          },
          {
            "label": "Blade Array Range",
            "value": "8m radius, 4m height",
            "unit": ""
          },
          {
            "label": "Blood Barrier Health",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Barrier Crossing Effect",
            "value": "25% Slow for 1s; applies Corrosion (20/s for 2s)",
            "unit": ""
          },
          {
            "label": "Crimson Vortex Damage",
            "value": "1/2/3+ Crystals consumed: 40/45/50/s",
            "unit": ""
          },
          {
            "label": "Crimson Vortex Range",
            "value": "1/2/3+ Crystals consumed: 5m/6m/7m radius",
            "unit": ""
          },
          {
            "label": "Crimson Vortex Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Crimson Vortex Movement Speed",
            "value": "10m/s (12.4m tracking radius)",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Blood Shield",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/36d3yjxcefa4b/skills/vanguard-03_85f0637c.png",
        "description": "Consume Blood Crystals to form a blood shield that blocks incoming damage.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Cost",
            "value": "2 Blood Crystals",
            "unit": ""
          },
          {
            "label": "Shield",
            "value": "125",
            "unit": ""
          },
          {
            "label": "Shield Duration",
            "value": "Up to 2s (decays at 150/s after 1s)",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Vampiric Thirst",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/36d3yjxcefa4b/skills/vanguard-02_cefd5106.png",
        "description": "Dealing damage grants Lifesteal, converting a portion of Lifesteal healing into Blood.",
        "stats": [
          {
            "label": "Lifesteal Ratio",
            "value": "25%",
            "unit": ""
          },
          {
            "label": "Healing-To-Blood Ratio",
            "value": "10.75x Blood gain multiplier from Corrosion damage Lifesteal",
            "unit": ""
          },
          {
            "label": "Blood-To-Crystal Ratio",
            "value": "125 Blood converts into 1 Blood Crystal",
            "unit": ""
          },
          {
            "label": "Max Blood Crystals",
            "value": "5",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Eternal Night",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/36d3yjxcefa4b/skills/vanguard-07_e9845c7b.png",
        "description": "Turn nearby allies into Thralls while gaining a Speed Boost and enhanced Lifesteal. A portion of Thralls' damage and healing heals you. If you survive until the ability ends, any defeated Thralls revive beside you with partial Health.",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Thrall Conversion Range",
            "value": "15m radius",
            "unit": ""
          },
          {
            "label": "Self Speed Boost",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Self Lifesteal Boost",
            "value": "15%",
            "unit": ""
          },
          {
            "label": "Thrall Damage-To-Healing Ratio",
            "value": "15%",
            "unit": ""
          },
          {
            "label": "Thrall Healing-To-Healing Ratio",
            "value": "15%",
            "unit": ""
          },
          {
            "label": "Thrall Revival Health",
            "value": "50% Max Health",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Vampiric Verses",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/36d3yjxcefa4b-1885sylnb9foa/avatar_c5087373.png",
        "anchorIds": [
          "dracula",
          "doctor-strange"
        ],
        "memberIds": [
          "dracula",
          "doctor-strange"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/36d3yjxcefa4b-1885sylnb9foa/base_ded25bf6.png",
            "description": "Base Effect: Launch multiple piercing blood swords that deal damage and apply Corrosion to enemies in their path, stopping and spinning in place upon reaching maximum distance or hitting terrain.\nEnhanced Effect: When teaming up with Doctor Strange, recast the ability to recall the blood swords, dealing damage and applying Corrosion to all foes in their path.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Blood Swords",
                "value": "5",
                "unit": ""
              },
              {
                "label": "Projectile Damage",
                "value": "35 per sword (multi-hit falloff on same target: 100%/60%/40%/30%/20%)",
                "unit": ""
              },
              {
                "label": "Projectile Speed",
                "value": "80m/s",
                "unit": ""
              },
              {
                "label": "Maximum Flight Distance",
                "value": "20m",
                "unit": ""
              },
              {
                "label": "Spinning Damage",
                "value": "22.5/s (multi-hit falloff on same target: 100%/60%/40%/30%/20%)",
                "unit": ""
              },
              {
                "label": "Spinning Range",
                "value": "1.5m radius",
                "unit": ""
              },
              {
                "label": "Spinning Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Hit Effect",
                "value": "Applies Corrosion (20/s for 2s)",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/36d3yjxcefa4b-1885sylnb9foa/enhanced_f7cb7a33.png",
            "description": "Base Effect: Launch multiple piercing blood swords that deal damage and apply Corrosion to enemies in their path, stopping and spinning in place upon reaching maximum distance or hitting terrain.\nEnhanced Effect: When teaming up with Doctor Strange, recast the ability to recall the blood swords, dealing damage and applying Corrosion to all foes in their path.",
            "stats": [
              {
                "label": "Recall Damage",
                "value": "35 per sword (multi-hit falloff on same target: 100%/60%/40%/30%/20%)",
                "unit": ""
              },
              {
                "label": "Recall Speed",
                "value": "80m/s",
                "unit": ""
              },
              {
                "label": "Recall Hit Effect",
                "value": "Applies Corrosion (20/s for 2s)",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Feast of Fangs",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/36d3yjxcefa4b-09hxm7p0c7nmn/avatar_8ac2e8da.png",
        "anchorIds": [
          "dracula",
          "wolverine"
        ],
        "memberIds": [
          "dracula",
          "wolverine"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/36d3yjxcefa4b-09hxm7p0c7nmn/base_10f48d70.png",
            "description": "Base Effect: Continuously generate Blood for a period when Health drops below half.\nEnhanced Effect: When teaming up with Wolverine, Dracula's maximum Blood Crystal cap is increased, and he generates even more Blood when Health drops below half.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "45s",
                "unit": ""
              },
              {
                "label": "Trigger Condition",
                "value": "Health below 50%",
                "unit": ""
              },
              {
                "label": "Continuous Blood Gain",
                "value": "125/s for 5s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/36d3yjxcefa4b-09hxm7p0c7nmn/enhanced_10f48d70.png",
            "description": "Base Effect: Continuously generate Blood for a period when Health drops below half.\nEnhanced Effect: When teaming up with Wolverine, Dracula's maximum Blood Crystal cap is increased, and he generates even more Blood when Health drops below half.",
            "stats": [
              {
                "label": "Max Blood Crystals",
                "value": "6",
                "unit": ""
              },
              {
                "label": "Enhanced Continuous Blood Gain",
                "value": "125/s for 6s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "elsa-bloodstone": {
    "id": "elsa-bloodstone",
    "pageId": "1a68bjjit9agr",
    "pageUrl": "https://www.marvelrivals.com/heroes/1a68bjjit9agr/",
    "variants": [
      {
        "index": 0,
        "label": "Elsa Bloodstone",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Double-Barrel Blaster",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-01_dcda440e.png",
        "description": "Fire your shotgun forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Shotgun projectiles that hit instantly",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "4.5 per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 70% at 30m",
            "unit": ""
          },
          {
            "label": "Bullets Fired Each Cast",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius(at 10m)",
            "value": "0.13m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "The firing interval between shots is 0.12s, with an interval of 0.8s between each round of shooting",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Monster-Piercer",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-02_e7557853.png",
        "description": "Unleash your elephant gun forward. Bullets pierce enemies and deal high damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Shotgun projectiles that hit instantly",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "12+0.8% of enemy's maximum health",
            "unit": ""
          },
          {
            "label": "Bullets Fired Each Cast",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "6m",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Inherited Instinct",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-03_adb0c5c3.png",
        "description": "Dealing damage increases hunting Instinct. Defeating enemies caught by Smoky Snare grants additional Instinct. Higher Instinct reduces the cooldown of Helix Advance",
        "stats": [
          {
            "label": "Instinct from Kos",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Additional Instinct from Kos Caught by Smoky Snare",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Damage/instinct Conversion Rate",
            "value": "0.09",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Instinct levels up when it reaches 100, up to 3 levels",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "For each Instinct level gained, reduce the cooldown of Helix Advance by 2s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ruthless Pursuit",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-04_779aa2c1.png",
        "description": "Dash forward, gaining Bonus Health and launching enemies hit. Follow up with a Double-Barrel Blaster shot that propels you backward and Slows enemies. Using either stage empowers your next Double-Barrel Blaster, transforming it into Monster-Piercer",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Max Dash Speed",
            "value": "40m/s",
            "unit": ""
          },
          {
            "label": "Max Dash Duration",
            "value": "0.3s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Launch up enemies hit, and activate the follow up in 5s",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Using either stage empowers your next Double-Barrel Blaster, transforming it into Monster-Piercer",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "Every unleash of Ruthless Pursuit and Helix Advance grants 25 bonus health. Max bonus health is 75",
            "unit": ""
          },
          {
            "label": "Key",
            "value": "E",
            "unit": ""
          },
          {
            "label": "Max Damage Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Dash Speed",
            "value": "15 m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Helix Advance",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-05_006ae57b.png",
        "description": "Dash forward. Your next Double-Barrel Blaster becomes Monster-Piercer",
        "stats": [
          {
            "label": "Max Dash Speed",
            "value": "27.5m/s",
            "unit": ""
          },
          {
            "label": "Max Dash Duration",
            "value": "0.28s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "In 6s after unleashing Helix Advance, the next Double-Barrel Blaster becomes Monster-Piercer",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Every unleash of Ruthless Pursuit and Helix Advance grants 25 bonus health. Max bonus health is 75",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "11s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Living Bullet",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-06_0c0291cd.png",
        "description": "Fire a Living Bullet round that splits upon impact, seeking nearby enemies and marking each with a Spectral Sigil. Hitting marked targets with Double-Barrel Blaster or Monster-Piercer grants Elsa a brief Speed boost. Living Bullets deal extra damage to shields and enemies with Bonus Health",
        "stats": [
          {
            "label": "Projectile Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "After hits an enemy, the projectile splits to several bullets to trace the enemies in range",
            "unit": ""
          },
          {
            "label": "Tracing Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Maximum Splits",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Projectile deals 40 extra damage to shields and enemies with bonus health",
            "unit": ""
          },
          {
            "label": "Speed Boost",
            "value": "Increase movement speed by 40% for 1s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Smoky Snare",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-07_aaf8d3d2.png",
        "description": "Launch a trap containing the monster Diablo. Once deployed, it becomes Invulnerable. When an enemy triggers it, Diablo Immobilizes and Damages them. Use to dash to the trapped enemy. Enemies can destroy Diablo to break free",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Trap Health",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Maximum Immobilizing Duration",
            "value": "1.2s",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "The trap is visible immediately upon cast, and becomes Invulnerable after deployment until triggered",
            "unit": ""
          },
          {
            "label": "Triggered Trap Damage",
            "value": "Cause 5 damage every 0.2s, last 1.2s",
            "unit": ""
          },
          {
            "label": "Summons' Health",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Defeat the summon to end the Immobolized state early",
            "unit": ""
          },
          {
            "label": "Special Effect 3",
            "value": "Elsa can dash to the enemy who triggers the trap",
            "unit": ""
          },
          {
            "label": "Maximum Select Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Maximum Dash Duration",
            "value": "0.25s",
            "unit": ""
          },
          {
            "label": "Maximum Dash Speed",
            "value": "60m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Apex Predator",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1a68bjjit9agr/skills/duelist-08_c6501399.png",
        "description": "Summon the Glartrox to charge forward. The Glartrox can be recalled to charge back toward Elsa. When colliding with terrain or upon return, it bites fiercely, dealing heavy damage",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Glartrox Health",
            "value": "400",
            "unit": ""
          },
          {
            "label": "Glartrox Seize Damage",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Glartrox Bite Damage",
            "value": "125",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Enemies seized by Glartrox cannot use their abilities until it stops moving",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Elsa can recall Glartrox at any time",
            "unit": ""
          },
          {
            "label": "Special Effect 3",
            "value": "When the Glartrox collides with terrain, returns, or reaches its maximum dash duration, it bites fiercely, dealing massive damage. If Glartrox is defeated, the bite will not be triggered",
            "unit": ""
          },
          {
            "label": "Glartrox Movement Speed",
            "value": "15m/s",
            "unit": ""
          },
          {
            "label": "Glartrox Maximum Dash Duration",
            "value": "Maximum durations for dashing and returning are 3.5s each",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Glartrox cannot be critical hit. Drag 8 targets at most",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Prehistoric Trap",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1a68bjjit9agr-1udf35cfda1w5/avatar_a8578851.png",
        "anchorIds": [
          "elsa-bloodstone",
          "devil-dinosaur"
        ],
        "memberIds": [
          "elsa-bloodstone",
          "devil-dinosaur"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "F",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1a68bjjit9agr-1udf35cfda1w5/base_d7eeec41.png",
            "description": "Base Effect: After deploying the Smoky Snare trap, Diablo will monitor the area. If enemies approach, Diablo Immobilizes and Damages them. He also releases a lethal gas, causing continuous area damage.\nEnhanced Effect: When teaming up with Devil Dinosaur and activating Prehistoric Trap, Smoky Snare no longer gains an additional ability charge; its cooldown is reduced from 15s to 12s.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Trap Trigger Range",
                "value": "5m radius",
                "unit": ""
              },
              {
                "label": "Trap Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Lethal Gas Range",
                "value": "3m radius",
                "unit": ""
              },
              {
                "label": "Lethal Gas Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Lethal Gas Damage",
                "value": "35/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "F",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1a68bjjit9agr-1udf35cfda1w5/base_d7eeec41.png",
            "description": "Base Effect: After deploying the Smoky Snare trap, Diablo will monitor the area. If enemies approach, Diablo Immobilizes and Damages them. He also releases a lethal gas, causing continuous area damage.\nEnhanced Effect: When teaming up with Devil Dinosaur and activating Prehistoric Trap, Smoky Snare no longer gains an additional ability charge; its cooldown is reduced from 15s to 12s.",
            "stats": [
              {
                "label": "Smoky Snare Cooldown After Activating Prehistoric Trap",
                "value": "12s (no longer grants an additional ability charge)",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Loudmouth Mercs",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3fwwmrinftem5-1a68bjjit9agr/avatar_4d19a594.png",
        "anchorIds": [
          "deadpool"
        ],
        "memberIds": [
          "deadpool",
          "elsa-bloodstone"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3fwwmrinftem5-1a68bjjit9agr/base_b82bd98f.png",
            "description": "Base Effect: Living Bullet changes to special rounds that Taunt targets with Deadpool's chatter, while Slowing, and damaging nearby enemies over time. After a timer, the bullet auto-recalls, healing Elsa based on the damage dealt while adding one extra gauge block to her Inherited Instinct passive cap.\nEnhanced Effect: When teaming up with Deadpool, Deadpool breaks the fourth wall, significantly boosting Instinct acquisition rate.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Projectile Damage",
                "value": "60",
                "unit": ""
              },
              {
                "label": "Split Bullet Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "Damage Over Time",
                "value": "20/s for 2s",
                "unit": ""
              },
              {
                "label": "Slow Effect",
                "value": "25% for 2s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3fwwmrinftem5-1a68bjjit9agr/base_b82bd98f.png",
            "description": "Base Effect: Living Bullet changes to special rounds that Taunt targets with Deadpool's chatter, while Slowing, and damaging nearby enemies over time. After a timer, the bullet auto-recalls, healing Elsa based on the damage dealt while adding one extra gauge block to her Inherited Instinct passive cap.\nEnhanced Effect: When teaming up with Deadpool, Deadpool breaks the fourth wall, significantly boosting Instinct acquisition rate.",
            "stats": [
              {
                "label": "Energy Gained Per Point of Damage",
                "value": "0.12",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "emma-frost": {
    "id": "emma-frost",
    "pageId": "1zvubw4gcz9v9",
    "pageUrl": "https://www.marvelrivals.com/heroes/1zvubw4gcz9v9/",
    "variants": [
      {
        "index": 0,
        "label": "Emma Frost",
        "role": "Vanguard",
        "health": "675",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Telepathic Pulse",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-01_04437a26.png",
        "description": "Fire a psionic beam to deal damage; the longer the beam hits, the higher the damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Channeled",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Damage increases with energy: 0 - 70/s, 99 - 110/s, full energy - 140/s",
            "unit": ""
          },
          {
            "label": "Attack Range",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Ammo Consumption",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Energy gain: Hero hit: 12/s; Sentience hit: 18/s; Common summons hit: 6/s; Shield hit: 6/s. Falloff begins 4s after not hitting an enemy, at a rate of 30/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Mind's Aegis",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-02_08548308.png",
        "description": "Create a levitating barrier at the designated location",
        "stats": [
          {
            "label": "Casting",
            "value": "Deployable Shield",
            "unit": ""
          },
          {
            "label": "Maximum Shield Value",
            "value": "350",
            "unit": ""
          },
          {
            "label": "Recovery Speed",
            "value": "65/s",
            "unit": ""
          },
          {
            "label": "Delayed Recovery After Release",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Reposition Cooldown",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Cooldown After Destroyed",
            "value": "4s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Psychic Spear",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-03_7992b026.png",
        "description": "Seize control of an enemy's sentience—damage dealt to the sentience cascades to the physical form and can be pierced by Telepathic Pulse. When the sentience shatters, it unleashes extra damage on its owner",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast delayed projectile",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "24m",
            "unit": ""
          },
          {
            "label": "Sentience Health",
            "value": "Target's 25% Current Health",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Deal 5 damage per direct hit. When the sentience shatters, it deals damage to the target, which is equal to 60 + 10% of the target's maximum health",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "When the distance between the target and its sentience is more than 15m, their linkage can be broken",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Diamond Form",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-04_7c3657df.png",
        "description": "Activate Diamond Form to transform your attack style while gaining Damage Reduction and becoming Unstoppable",
        "stats": [
          {
            "label": "Casting",
            "value": "Switch Form",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "25% Damage Reduction in Diamond form",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Faceted Fury",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-05_c95bc56d.png",
        "description": "In Diamond Form, deliver a crushing double-fisted strike to enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "First & second hit: 50; third hit: 70; fourth hit: 80",
            "unit": ""
          },
          {
            "label": "Attack Range",
            "value": "4m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Crystal Kick",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-06_ffe5ed43.png",
        "description": "In Diamond Form, unleash a flying kick forward and knock back enemies; extra damage is dealt if they're propelled into a wall",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Hit Range",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Hit damage: 40; damage increases to 90 when the target is knocked into walls",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Maximum knockback distance: 10m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Carbon Crush",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-07_d58bf2a8.png",
        "description": "In Diamond Form, lunge forward to grab an enemy, then execute a back slam to inflict damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash Based Control",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "8.5m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Control effect duration: 1.6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Psionic Seduction",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1zvubw4gcz9v9/skills/vanguard-08_500fe05f.png",
        "description": "Project a forward psychic assault that stuns foes and prevents them from unleashing their Ultimate Abilities; if the effect lingers, it gradually commandeers their mind, forcing them to move toward Emma Frost",
        "stats": [
          {
            "label": "Casting",
            "value": "Large-ranged Persistent Spell Field",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Cone shape spell field, angle range: 80°, length: 30m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Basic damage 80/s; distance falloff: falloff begins at 10m, decreasing to 70% at 30m; angle falloff: falloff begins at 7° from the center of view, decreasing to 80% at 20°",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "When exposed to the ability, enemies accumulate 10 stacks per second, and the stacks decrease by 10 stacks per second when they leave the exposure. At 15 stacks, a control effect is triggered. Each enemy can only be controlled once per ultimate activation. Gain 25% Damage Reduction during the ability.",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Spirit Breaker",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-1zvubw4gcz9v9/avatar_b1256625.png",
        "anchorIds": [
          "mantis"
        ],
        "memberIds": [
          "mantis",
          "emma-frost"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-1zvubw4gcz9v9/base_3e8a7695.png",
            "description": "Base Effect: Deals damage to the summoned Soul Crystal, which can be converted into Bonus Healthfor yourself.\nEnhanced Effect: When Emma Frost teams up with Mantis, shattering the Soul Crystalgrants a one-time Bonus Healthand reduces the cooldown of Mind Control.",
            "stats": [
              {
                "label": "Bonus Health Conversion Rate from Damage",
                "value": "150%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-1zvubw4gcz9v9/base_3e8a7695.png",
            "description": "Base Effect: Deals damage to the summoned Soul Crystal, which can be converted into Bonus Healthfor yourself.\nEnhanced Effect: When Emma Frost teams up with Mantis, shattering the Soul Crystalgrants a one-time Bonus Healthand reduces the cooldown of Mind Control.",
            "stats": [
              {
                "label": "Mind Control Cd Reduction",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "One-Time Bonus Health",
                "value": "100",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Iced Out Diamond",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-1zvubw4gcz9v9/avatar_f2e807d3.png",
        "anchorIds": [
          "luna-snow"
        ],
        "memberIds": [
          "luna-snow",
          "emma-frost"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-1zvubw4gcz9v9/base_70e497d4.png",
            "description": "Base Effect: Emma Frost releases winter energy forward, dealing damage and Slowto enemies. She can also enhance her diamond form, condensing frost in front of her to form Zero Diamondthat blocks enemy attacks and movement.\nEnhanced Effect: When Emma Frost teams up with Luna Snow, after activating Diamond Form, all ability damage applies Slow, and Soul Wavealso applies Slow.",
            "stats": [
              {
                "label": "Summons' Health",
                "value": "300",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "8m radius, 3m tall, 60° cone spell field",
                "unit": ""
              },
              {
                "label": "Spell Field Damage",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "25% for 2s",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-1zvubw4gcz9v9/base_70e497d4.png",
            "description": "Base Effect: Emma Frost releases winter energy forward, dealing damage and Slowto enemies. She can also enhance her diamond form, condensing frost in front of her to form Zero Diamondthat blocks enemy attacks and movement.\nEnhanced Effect: When Emma Frost teams up with Luna Snow, after activating Diamond Form, all ability damage applies Slow, and Soul Wavealso applies Slow.",
            "stats": [
              {
                "label": "Diamond Form Damage Slow Amount",
                "value": "20% for 2s",
                "unit": ""
              },
              {
                "label": "Telepathic Pulse Added Slow Effect",
                "value": "Scales with energy, up to 10% at 100 energy",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "gambit": {
    "id": "gambit",
    "pageId": "1e3akq165rqt0",
    "pageUrl": "https://www.marvelrivals.com/heroes/1e3akq165rqt0/",
    "variants": [
      {
        "index": 0,
        "label": "Strategist · Form 1",
        "role": "Strategist",
        "health": "250",
        "moveSpeed": "600"
      },
      {
        "index": 1,
        "label": "Strategist · Form 2",
        "role": "Strategist",
        "health": "250",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Kinetic Cards",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-01_ce84639f.png",
        "description": "Launch three kinetic-charged cards in an arc ahead. Each card detonates on impact, creating a single-target explosion that damages enemies and heals allies",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Cards Launched Per Unleash",
            "value": "3 cards per unleash",
            "unit": ""
          },
          {
            "label": "Angle Between the Side Cards and the Center Card",
            "value": "3°",
            "unit": ""
          },
          {
            "label": "Card Damage",
            "value": "20 damage per round",
            "unit": ""
          },
          {
            "label": "Card Healing",
            "value": "30 health per round",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.45s per round",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "21",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "60m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ragin' Royal Flush",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-02_f81c8987.png",
        "description": "Lock onto an ally within sight and unleash multiple Aces that heal and Purify. Both enter the Kinetic Transfer state, granting increased Movement Speed and Jump Boost, while enhancing attacks with additional single-target explosive damage and providing the ally with Ultimate Ability Charge Acceleration",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4500",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Cone shape spell field, angle range: 110°, length: 30m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Gambit and the targeted ally receive the Purify and Jump Boost effect.",
            "unit": ""
          },
          {
            "label": "One-Time Healing",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Movement Speed Boost Ratio",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Enhanced Damage Ratio",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Damage Trigger Interval",
            "value": "0.5s",
            "unit": ""
          },
          {
            "label": "Healing Over Time",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Ultimate Abilities Charge Acceleration Ratio",
            "value": "10%",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "8s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cajun Charge",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-03_845e28d3.png",
        "description": "Side-step forward with bo staff in hand, dashing a short distance",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 12.5s to recharge.",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "8m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Healing Hearts",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-04_27639ee8.png",
        "description": "Conjure a Heart card by consuming one stack of Sleight of Hand to Heal and switch to the Healing Hearts deck",
        "stats": [
          {
            "label": "Cooldown",
            "value": "4 charges, with each charge taking 7s to recharge.",
            "unit": ""
          },
          {
            "label": "Self Healing",
            "value": "Heal 20 health per second within duration",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Within the duration, consume one stack of Sleight of Hand to use Bridge Boost and Purifying Pick-Up.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Breaking Spades",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-05_d00672f6.png",
        "description": "Conjure a Spade card by consuming one stack of Sleight of Hand to gain Damage Boost and switch to the Breaking Spades deck",
        "stats": [
          {
            "label": "Cooldown",
            "value": "4 charges, with each charge taking 7s to recharge",
            "unit": ""
          },
          {
            "label": "Self Damage Boost",
            "value": "10%",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Within the duration, consume one stack of Sleight of Hand to use Explosive Trick and Bidding Barrage",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Bayou Bash",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-06_74337cd2.png",
        "description": "Channel kinetic energy into the bo staff, then slam it into the ground after a sweeping strike, creating a shockwave that damages nearby enemies and heals allies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 8s to recharge",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "To allies: 60; self: 60",
            "unit": ""
          },
          {
            "label": "Key",
            "value": "mouse-right",
            "unit": ""
          },
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Spell Field Generation Quantity",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Spell Field Generation Interval",
            "value": "0.1",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "25 per field",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "To allies and self: 15/hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Bridge Boost",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-08_bc4c2eac.png",
        "description": "While Healing Hearts deck is active, trigger Flush Empowerment to card spring and fire a full deck forward. Cards bounce between allies on impact, granting Health and a Healing Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The projectile automatically tracks allies and will bounce between allies on impact. Bridge Boost bounces on a single target are set to a maximum of 2",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Max Number of Ricochets",
            "value": "6",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "65 per round",
            "unit": ""
          },
          {
            "label": "Healing Boost Ratio",
            "value": "0.15",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "4s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Purifying Pick-Up",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-09_cbfd7d85.png",
        "description": "While Healing Hearts deck is active, trigger Raise Empowerment to launch a cluster of cards in an arc ahead. Explosions heal nearby allies and Purify them",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that generates a spell field upon impact.",
            "unit": ""
          },
          {
            "label": "Number of Generated Projectiles",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "70 per field",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The spell field applies Purify to allies upon impact. This can take effect on allies a maximum of 2 times and on himself once.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Explosive Trick",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-10_c25c5852.png",
        "description": "While Breaking Spades deck is active, trigger Flush Empowerment to fire a full set of cards forward. Cards explode on impact, dealing damage while inflicting Reduced Healing",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Reduced Healing Ratio",
            "value": "0.25",
            "unit": ""
          },
          {
            "label": "Reduced Healing Duration",
            "value": "4s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Bidding Barrage",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1e3akq165rqt0/skills/strategist-11_ecc58b2e.png",
        "description": "While Breaking Spades deck is active, trigger Raise Empowerment to scattering cards in an arc in all directions. Explosions damage enemies and Launch them up",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Number of Projectiles",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Launch enemies up on hit, which can take effect only once.",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Favorable Odds",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-0arjd4dso01gy/avatar_5f59939f.png",
        "anchorIds": [
          "magneto"
        ],
        "memberIds": [
          "magneto",
          "gambit",
          "rogue"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-1e3akq165rqt0/base_88f1ce40.png",
            "description": "Base Effect: Throw two magnetic playing cards forward. Upon hitting the environment or a character, the two cards magnetically repel and unfurl, spinning in place for a duration. They heal allies they hit, while damaging and Launchingenemies.\nEnhanced Effect: When teaming up with Magneto, after the duration ends, the magnetic poles of the two cards reverse. They violently slam back together and explode, providing an extra burst of healing to allies and damage to enemies.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "5m spherical radius",
                "unit": ""
              },
              {
                "label": "Spell Field Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "55/s",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "50/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-1e3akq165rqt0/base_88f1ce40.png",
            "description": "Base Effect: Throw two magnetic playing cards forward. Upon hitting the environment or a character, the two cards magnetically repel and unfurl, spinning in place for a duration. They heal allies they hit, while damaging and Launchingenemies.\nEnhanced Effect: When teaming up with Magneto, after the duration ends, the magnetic poles of the two cards reverse. They violently slam back together and explode, providing an extra burst of healing to allies and damage to enemies.",
            "stats": [
              {
                "label": "One-Time Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "One-Time Healing",
                "value": "60",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Sparkling Staff",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-solo/avatar_6861c0a0.png",
        "anchorIds": [
          "gambit",
          "jubilee"
        ],
        "memberIds": [
          "gambit",
          "jubilee"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-solo/base_65c66c05.png",
            "description": "Base Effect: Twirl your firework-energy enhanced bo staff. The radiating firework sparks provide healing to nearby allies. Concurrently, the staff deals damage to close-range enemies, and the rapid spinning blocks incoming damage from most projectiles.\nEnhanced Effect: When teaming up with Jubilee, both Bayou Bashand Big Easy Impactgain an additional Continuous Healingaura.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Damage Spell Field Range",
                "value": "5m spherical radius",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "45/s",
                "unit": ""
              },
              {
                "label": "Healing Spell Field Range",
                "value": "8m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "70/s",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "Successfully blocking projectiles restores 1 Sleight of Hand card for Gambit",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-solo/base_65c66c05.png",
            "description": "Base Effect: Twirl your firework-energy enhanced bo staff. The radiating firework sparks provide healing to nearby allies. Concurrently, the staff deals damage to close-range enemies, and the rapid spinning blocks incoming damage from most projectiles.\nEnhanced Effect: When teaming up with Jubilee, both Bayou Bashand Big Easy Impactgain an additional Continuous Healingaura.",
            "stats": [
              {
                "label": "Bonus Healing",
                "value": "10/s for 3s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "gorr-the-god-butcher": {
    "id": "gorr-the-god-butcher",
    "pageId": "3srgsedhnqwpy",
    "pageUrl": "https://www.marvelrivals.com/heroes/3srgsedhnqwpy/",
    "variants": [
      {
        "index": 0,
        "label": "Gorr",
        "role": "Duelist",
        "health": "175 Health + 175 Regenerative Shield",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "All-Black",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3srgsedhnqwpy/skills/duelist-01_5395f2b4.png",
        "description": "Unleash up to a 4-strike rapid combo with All-Black the Necrosword",
        "stats": [
          {
            "label": "Type",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40 for the 1st/3rd hits, 60 for the 2nd/4th hits",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.4s for the 1st/3rd hits, 0.6s for the 2nd/4th hits",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "7m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Necro-Power",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3srgsedhnqwpy/skills/duelist-02_74cb9825.png",
        "description": "Charge and launch a symbiote mass forward. Hitting an enemy Slows and teleports nearby Black Berserkers to them, or spawns a new one. Arriving Berserkers unleash a two-strike melee attack to Launch Up nearby enemies before reverting to ranged mode",
        "stats": [
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Berserker Summon Range",
            "value": "12m radius",
            "unit": ""
          },
          {
            "label": "Black Berserker Melee Damage",
            "value": "20 per hit, 2 hits",
            "unit": ""
          },
          {
            "label": "Slow Effect",
            "value": "15% for 2s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Shadow Harvest",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3srgsedhnqwpy/skills/duelist-03_a16421b8.png",
        "description": "Warp to a selected Black Berserker, sacrificing it for Bonus Health equal to half its Health and triggering a symbiote explosion. Briefly unlocks Shadow Scythe: fire a piercing shockwave forward. All-Black then becomes a scythe for a set duration or 4 slashes",
        "stats": [
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Maximum Select Distance",
            "value": "22m",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "50% of the Black Berserker's remaining Health, up to 50; shares the Bonus Health cap with Berserker Swarm",
            "unit": ""
          },
          {
            "label": "Explosion Damage",
            "value": "5 + 5% Max Health",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "5m radius",
            "unit": ""
          },
          {
            "label": "Shadow Scythe Damage",
            "value": "50 + 2% Max Health",
            "unit": ""
          },
          {
            "label": "Shadow Scythe Attack Interval",
            "value": "0.6s",
            "unit": ""
          },
          {
            "label": "Shadow Scythe Maximum Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Shockwave Damage",
            "value": "55",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Black Berserker",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3srgsedhnqwpy/skills/duelist-04_1e79fbd0.png",
        "description": "Lob a symbiote mass that spawns a Black Berserker on landing to immediately shoot the nearest enemy. If summoned beside an enemy via Necro-Power, it unleashes a two-strike melee attack instead",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, 10s recharge each.",
            "unit": ""
          },
          {
            "label": "Summon Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Summon Maximum Health",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Summon Damage",
            "value": "7.5 per hit",
            "unit": ""
          },
          {
            "label": "Summon Attack Interval",
            "value": "0.7s",
            "unit": ""
          },
          {
            "label": "Summon Attack Range",
            "value": "30m radius",
            "unit": ""
          },
          {
            "label": "Black Berserker Melee Damage",
            "value": "20 per hit, 2 hits",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Living Abyss",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3srgsedhnqwpy/skills/duelist-05_57f56da0.png",
        "description": "Surge forward as an Invincible symbiote mass, leaving a Black Berserker behind and driving all active Berserkers into a Frenzied State. Upon landing, manifest a Necroverse that continuously damages trapped enemies, converting them into Bonus Health",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "10m/s",
            "unit": ""
          },
          {
            "label": "Attack Speed Boost to Frenzied Berserkers",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Necroverse Damage",
            "value": "30/s",
            "unit": ""
          },
          {
            "label": "Necroverse Range",
            "value": "10m radius",
            "unit": ""
          },
          {
            "label": "Damage/health Conversion",
            "value": "100%, up to 50",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Symbiote Swarm",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3srgsedhnqwpy/skills/duelist-06_e75a0f28.png",
        "description": "Black Berserker damage grants Gorr Bonus Health. Defeating an enemy instantly spawns a Black Berserker at their location",
        "stats": [
          {
            "label": "Summon Damage/health Conversion",
            "value": "100%, up to 50; shares the Bonus Health cap with Shadow Harvest",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Twilight of the Gods",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3srgsedhnqwpy/skills/duelist-07_9ebb3ae6.png",
        "description": "Unseal All-Black's true power, transforming it into the Annihilablade. Upon activation, an expanding Necroverse is formed, instantly spawning a Black Berserker next to all enemies caught inside. While active, every slash of the Annihilablade deals devastating damage. The Necroverse moves with Gorr; Berserkers within the field will not expire and remain locked in a perpetual Frenzied State",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Berserker Spawn Range",
            "value": "10m radius",
            "unit": ""
          },
          {
            "label": "Necroverse Range",
            "value": "30m radius",
            "unit": ""
          },
          {
            "label": "Annihilablade Damage",
            "value": "65 + 10% Max Health",
            "unit": ""
          },
          {
            "label": "Annihilablade Attack Interval",
            "value": "0.6s",
            "unit": ""
          },
          {
            "label": "Annihilablade Maximum Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 8m, decreasing to 80% at 10m",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Ragnarök",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3srgsedhnqwpy/avatar_c08d79ad.png",
        "anchorIds": [
          "hela"
        ],
        "memberIds": [
          "hela",
          "gorr-the-god-butcher"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3srgsedhnqwpy/base_9801d37f.png",
            "description": "Base Effect: Gain a new ability to morph the All-Black into a scythe and execute a sweeping strike, damaging and briefly Grounding nearby enemies. The weapon stays in scythe form for a short duration.\nEnhanced Effect: When teaming up with Hela, the scythe's attack range is expanded. Each hit scatters symbiote fragments, granting Bonus Health to Gorr and nearby allies",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Grounded Duration",
                "value": "1s",
                "unit": ""
              },
              {
                "label": "Sweeping Range",
                "value": "5m radius",
                "unit": ""
              },
              {
                "label": "Sweeping Damage",
                "value": "45",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3srgsedhnqwpy/enhanced_d0ea344f.png",
            "description": "Base Effect: Gain a new ability to morph the All-Black into a scythe and execute a sweeping strike, damaging and briefly Grounding nearby enemies. The weapon stays in scythe form for a short duration.\nEnhanced Effect: When teaming up with Hela, the scythe's attack range is expanded. Each hit scatters symbiote fragments, granting Bonus Health to Gorr and nearby allies",
            "stats": [
              {
                "label": "Bonus Health",
                "value": "10 per use",
                "unit": ""
              },
              {
                "label": "Shadow Scythe Maximum Distance Boost",
                "value": "2m",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Hive Mind",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3srgsedhnqwpy/avatar_9790b45f.png",
        "anchorIds": [
          "venom"
        ],
        "memberIds": [
          "venom",
          "gorr-the-god-butcher"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3srgsedhnqwpy/base_94717a09.png",
            "description": "Base Effect: Gain a new ability to fire a Symbiote Claw forward, dealing piercing damage to enemies in its path. Upon reaching max distance, it retracts, Launching caught enemies toward Gorr.\nEnhanced Effect: When teaming up with Venom, Black Berserkers receive a slight Damage Boost and apply a Slow effect to enemies they strike",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Symbiote Claw Maximum Flight Distance",
                "value": "25m",
                "unit": ""
              },
              {
                "label": "Symbiote Claw Damage",
                "value": "40 when fired, 20 when retracted",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3srgsedhnqwpy/enhanced_94717a09.png",
            "description": "Base Effect: Gain a new ability to fire a Symbiote Claw forward, dealing piercing damage to enemies in its path. Upon reaching max distance, it retracts, Launching caught enemies toward Gorr.\nEnhanced Effect: When teaming up with Venom, Black Berserkers receive a slight Damage Boost and apply a Slow effect to enemies they strike",
            "stats": [
              {
                "label": "Black Berserker Damage Boost",
                "value": "33%",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "30% for 1s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "groot": {
    "id": "groot",
    "pageId": "3ab3nnuhj0l01",
    "pageUrl": "https://www.marvelrivals.com/heroes/3ab3nnuhj0l01/",
    "variants": [
      {
        "index": 0,
        "label": "Groot",
        "role": "Vanguard",
        "health": "825",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Vine Strike",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3ab3nnuhj0l01/skills/vanguard-01_c129f9ce.png",
        "description": "Launch vines to attack enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "22m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.7s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Strangling Prison",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3ab3nnuhj0l01/skills/vanguard-02_79104af9.png",
        "description": "Fire a massive vine cluster that pulls nearby enemies to its center and Imprisons them",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with a downward delay that creates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The projectile deals 10 damage, while the spell field deals 70 damage. While imprisoning enemies, it deals 25 damage every 0.5s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "2800",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Imprison enemies for 3.5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Thornlash Wall",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3ab3nnuhj0l01/skills/vanguard-03_4a2e3adb.png",
        "description": "Target a location and grow a Thornlash Wall. When Awakened, it strikes nearby enemies attacked by Groot and his allies",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "18m",
            "unit": ""
          },
          {
            "label": "Thornlash Wall Health",
            "value": "250",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 6s to recharge",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Thornlash Wall deals 65 damage every 0.5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ironwood Wall",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3ab3nnuhj0l01/skills/vanguard-04_767754df.png",
        "description": "Target a location and grow an Ironwood Wall. When the wall is Awakened, damage dealt by Groot and nearby allies grants Groot Bonus Health. Groot gains Unstoppable while near Ironwood Walls",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Thornlash Wall Health",
            "value": "550",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Ironwood Wall heals 50 Bonus Health per second, up to 250 Bonus Health; gain Unstoppable status when within 15m of Awakened Ironwood Walls",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spore Bomb",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3ab3nnuhj0l01/skills/vanguard-05_0d4398f2.png",
        "description": "Throw an explosive Spore Bomb that splits into multiple small explosive spores",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with a downward delay that creates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Spore Bomb generates a spell field with a 5m spherical radius, while small explosive spores create a spell field with a 1.5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The projectile itself deals no damage, while Spore Bomb deals 55 damage and explosive spores deal 10 damage",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Spore Bomb explodes into 6 explosive spores",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Flora Colossus",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3ab3nnuhj0l01/skills/vanguard-06_3fffbed3.png",
        "description": "Wooden walls near Groot will Awaken, activating an extra effect. Right-click while building a wooden wall to continue building additional walls",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a 24m radius and a height of 40m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Furious Flora",
        "key": "V",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3ab3nnuhj0l01/skills/vanguard-07_4a5a1d4c.png",
        "description": "Perform a combo with his arms, and the third strike will slightly Launch Up the hit enemy airborne",
        "stats": [
          {
            "label": "Range",
            "value": "The first two strikes can reach 3m, while the third strike can reach 4m",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Wild Wall",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-1zvubw4gcz9v9/avatar_b1256625.png",
        "anchorIds": [
          "mantis"
        ],
        "memberIds": [
          "mantis",
          "emma-frost",
          "groot"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-3ab3nnuhj0l01/base_88373f10.png",
            "description": "Base Effect: Summon a Wild Wall that provides Continuous Healing and Bonus Health to allies within its range. Wild Wall is also affected by the Flora Colossus passive, with the same effect as Thornlash Wall.\nEnhanced Effect: When teaming up with Mantis, the Wild Wall evolves after providing a certain amount of healing, increasing its healing",
            "stats": [
              {
                "label": "Cooldown",
                "value": "10s",
                "unit": ""
              },
              {
                "label": "Wild Wall Range",
                "value": "15m radius",
                "unit": ""
              },
              {
                "label": "Buff Frequency",
                "value": "Once per second",
                "unit": ""
              },
              {
                "label": "Buff Duration Per Application",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "20/s",
                "unit": ""
              },
              {
                "label": "Bonus Health",
                "value": "10/hit",
                "unit": ""
              },
              {
                "label": "Wild Wall Health",
                "value": "200",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-3ab3nnuhj0l01/base_88373f10.png",
            "description": "Base Effect: Summon a Wild Wall that provides Continuous Healing and Bonus Health to allies within its range. Wild Wall is also affected by the Flora Colossus passive, with the same effect as Thornlash Wall.\nEnhanced Effect: When teaming up with Mantis, the Wild Wall evolves after providing a certain amount of healing, increasing its healing",
            "stats": [
              {
                "label": "Healing Required to Enhance",
                "value": "200",
                "unit": ""
              },
              {
                "label": "Enhanced Healing",
                "value": "35/s",
                "unit": ""
              },
              {
                "label": "Health Increase Per Upgrade",
                "value": "50",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Bubble Buddies",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0qmdlat6ntsoy-1udf35cfda1w5/avatar_cdc33bb6.png",
        "anchorIds": [
          "jeff-the-land-shark",
          "groot"
        ],
        "memberIds": [
          "jeff-the-land-shark",
          "groot",
          "devil-dinosaur"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3ab3nnuhj0l01-0qmdlat6ntsoy/base_b28cb528.png",
            "description": "Base Effect: Retreat inside a Bubble Shield to enter an Invincible state, granting self-targeted Continuous Healing.\nEnhanced Effect: When teaming up with Jeff the Land Shark, the healing effect inside the bubble is enhanced, and any excess healing converts into Bonus Health.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Shield Value",
                "value": "350",
                "unit": ""
              },
              {
                "label": "Maximum Duration",
                "value": "4s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "40/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "X",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3ab3nnuhj0l01-0qmdlat6ntsoy/base_b28cb528.png",
            "description": "Base Effect: Retreat inside a Bubble Shield to enter an Invincible state, granting self-targeted Continuous Healing.\nEnhanced Effect: When teaming up with Jeff the Land Shark, the healing effect inside the bubble is enhanced, and any excess healing converts into Bonus Health.",
            "stats": [
              {
                "label": "Increase Healing Amount",
                "value": "40/s",
                "unit": ""
              },
              {
                "label": "Overhealing to Bonus Health Conversion Rate",
                "value": "50%",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "hawkeye": {
    "id": "hawkeye",
    "pageId": "0k4tfqxvuk48o",
    "pageUrl": "https://www.marvelrivals.com/heroes/0k4tfqxvuk48o/",
    "variants": [
      {
        "index": 0,
        "label": "Hawkeye",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Piercing Arrow",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-01_98b9180b.png",
        "description": "Shoot a powerful arrow",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged projectile with an arced trajectory",
            "unit": ""
          },
          {
            "label": "Slow Rate While Charging",
            "value": "-20%",
            "unit": ""
          },
          {
            "label": "Minimum Charge Time",
            "value": "0.7s",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "140 - 210 m/s (Maximum speed is achieved after 0.9s of charging)",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "28 - 70 (Maximum damage is achieved after 0.9s of charging)",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Infinite",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Blast Arrow",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-02_165ff522.png",
        "description": "Shoot three explosive arrows",
        "stats": [
          {
            "label": "Casting",
            "value": "Arced projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Slow Rate While Charging",
            "value": "-20%",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "16",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "34",
            "unit": ""
          },
          {
            "label": "Blast Arrows Per Cast",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Spread Angle",
            "value": "11.3°",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "0.5s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "3",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hunter's Sight",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-03_d6061209.png",
        "description": "Capture Afterimages of enemies in his view. Damage dealt to an Afterimage is transferred to the corresponding enemy",
        "stats": [
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Afterimage Generation Interval",
            "value": "0.5s",
            "unit": ""
          },
          {
            "label": "Afterimage Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Draw Speed Boost Multiplier",
            "value": "1.5",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "While Hunter's Sight is active, bow draw speed is increased",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Crescent Slash",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-04_998f9caf.png",
        "description": "Unsheathe a katana and slash forward, launching up enemies hit",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hypersonic Arrow",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-05_2d63e26d.png",
        "description": "Shoot a Hypersonic Arrow, dealing two instances of damage to enemies in its path and inflicting them with Slow. This ability can Knock Down flying heroes",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that is accompanied by a spell field",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          },
          {
            "label": "First Spell Field Range",
            "value": "Length: 3m, Width: 5m, Height: 2.7m",
            "unit": ""
          },
          {
            "label": "First Damage",
            "value": "55",
            "unit": ""
          },
          {
            "label": "Second Spell Field Range",
            "value": "Length: 3m, Width: 5m, Height: 1.6m",
            "unit": ""
          },
          {
            "label": "Second Damage",
            "value": "55",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "-40%",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ronin Slash",
        "key": "V",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-06_36e8982a.png",
        "description": "Swing a wakizashi to strike frontal enemies, deflecting all incoming projectiles",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "This ability cannot block explosions or effects created by projectiles on hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Skyward Leap",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-07_00ca6111.png",
        "description": "Perform a double jump in the direction of movement",
        "stats": [
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Archer's Focus",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0k4tfqxvuk48o/skills/duelist-08_25d3d9c9.png",
        "description": "Aim at an enemy to improve focus, enhancing the damage inflicted by Piercing Arrow",
        "stats": [
          {
            "label": "Bonus Damage",
            "value": "0 - 90 (Maximum damage is achieved after 0.9s of aiming)",
            "unit": ""
          },
          {
            "label": "Triggering Distance",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Apply bonus damage to the base damage of Piercing Arrow",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Senbonzakura Strike",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-0jhzg2kej6tzh/avatar_ff61eed9.png",
        "anchorIds": [
          "psylocke",
          "hawkeye"
        ],
        "memberIds": [
          "psylocke",
          "hawkeye",
          "white-fox"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "LMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-0igyncbe3223v/base_00fee962.png",
            "description": "Base Effect: Upgrade Blast Arrow to Psionic Arrow. While drawn, Hawkeye can continuously bank extra Psionic Arrows. Releasing the bowstring rapidly fires all accumulated arrows forward in sequence.\nEnhanced Effect: When teaming up with Psylocke, the nocking speed for each Psionic Arrow is significantly quickened, and they explode upon hitting enemies or the environment.",
            "stats": [
              {
                "label": "Charge Time Per Arrow (s)",
                "value": "0.09",
                "unit": ""
              },
              {
                "label": "Spread Type",
                "value": "Fixed spread",
                "unit": ""
              },
              {
                "label": "Psionic Arrows Fired",
                "value": "5",
                "unit": ""
              },
              {
                "label": "Psionic Arrow Damage",
                "value": "33/shot",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "LMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-0igyncbe3223v/base_00fee962.png",
            "description": "Base Effect: Upgrade Blast Arrow to Psionic Arrow. While drawn, Hawkeye can continuously bank extra Psionic Arrows. Releasing the bowstring rapidly fires all accumulated arrows forward in sequence.\nEnhanced Effect: When teaming up with Psylocke, the nocking speed for each Psionic Arrow is significantly quickened, and they explode upon hitting enemies or the environment.",
            "stats": [
              {
                "label": "Charge Time Per Arrow (s)",
                "value": "0.07",
                "unit": ""
              },
              {
                "label": "Psionic Arrow Damage",
                "value": "24/shot",
                "unit": ""
              },
              {
                "label": "Psionic Arrow Explosion Damage",
                "value": "8 damage per round",
                "unit": ""
              },
              {
                "label": "Explosion Range",
                "value": "2m spherical radius spell field",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Moonlit Slash",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-26wq9lvvt43cn/avatar_222c466c.png",
        "anchorIds": [
          "hawkeye",
          "cloak-and-dagger"
        ],
        "memberIds": [
          "hawkeye",
          "cloak-and-dagger"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Shift",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-26wq9lvvt43cn/base_90a87c7f.png",
            "description": "Base Effect: Upgrade Crescent Slash to Moonlit Slash, projecting a radiant slash outward. It heals and boosts healing for allies, while damaging enemies and applying Vulnerability.\nEnhanced Effect: When teaming up with Cloak & Dagger, Moonlit Slash can be chained into a three-hit combo, firing off three consecutive sweeping light blades.",
            "stats": [
              {
                "label": "Light Blade Damage",
                "value": "65",
                "unit": ""
              },
              {
                "label": "Vulnerability Rate",
                "value": "15% for 4s",
                "unit": ""
              },
              {
                "label": "Light Blade Healing",
                "value": "65",
                "unit": ""
              },
              {
                "label": "Healing Boost Rate",
                "value": "15% for 4s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Shift",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-26wq9lvvt43cn/base_90a87c7f.png",
            "description": "Base Effect: Upgrade Crescent Slash to Moonlit Slash, projecting a radiant slash outward. It heals and boosts healing for allies, while damaging enemies and applying Vulnerability.\nEnhanced Effect: When teaming up with Cloak & Dagger, Moonlit Slash can be chained into a three-hit combo, firing off three consecutive sweeping light blades.",
            "stats": [
              {
                "label": "Light Blade Damage",
                "value": "35/shot, 3 shots total",
                "unit": ""
              },
              {
                "label": "Vulnerability Rate",
                "value": "15% for 4s",
                "unit": ""
              },
              {
                "label": "Sword Aura Healing",
                "value": "35/shot, 3 shots total",
                "unit": ""
              },
              {
                "label": "Healing Boost Rate",
                "value": "15% for 4s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "hela": {
    "id": "hela",
    "pageId": "2ggfqgft8uagz",
    "pageUrl": "https://www.marvelrivals.com/heroes/2ggfqgft8uagz/",
    "variants": [
      {
        "index": 0,
        "label": "Hela",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Nightsword Thorn",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2ggfqgft8uagz/skills/duelist-01_6615a035.png",
        "description": "Throw Nightsword thorns",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast direct hit",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "80",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 18m, decreasing to 75% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Goddess of Death",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2ggfqgft8uagz/skills/duelist-02_5b57dfe0.png",
        "description": "Soar into the sky and unleash Nastrond Crows from each hand at will",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Nastrond Crow Health",
            "value": "1200",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1 rounds per second",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "6m spherical radius",
            "unit": ""
          },
          {
            "label": "Explosion Damage",
            "value": "140",
            "unit": ""
          },
          {
            "label": "Explosion Damage Falloff",
            "value": "Damage falls off to 40% beyond 4m",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4000",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Astral Flock",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2ggfqgft8uagz/skills/duelist-03_53d7de42.png",
        "description": "Transform into a Nastrond Crow to glide forth, press again to undo the transformation. Gain Bonus Health when the transformation ends",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Dash Speed",
            "value": "15 m/s",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "18m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Shapeshift into a Nastrond Crow and gain invincibility",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Soul Drainer",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2ggfqgft8uagz/skills/duelist-04_35c3f4a9.png",
        "description": "Project an explosive Hel sphere to Stun nearby enemies.",
        "stats": [
          {
            "label": "Casting",
            "value": "Arced projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "40 m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "1",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Stun Duration",
            "value": "0.3s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Piercing Night",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2ggfqgft8uagz/skills/duelist-05_39df7a8f.png",
        "description": "Fire multiple Nightsword thorns that detonate after a delay",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Number of Projectiles",
            "value": "4",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Explosion Delay",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "35 damage per round",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Projectiles stick to enemies on hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Nastrond Crowstorm",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2ggfqgft8uagz/skills/duelist-06_5caa9ec0.png",
        "description": "Defeating an enemy will generate a Nastrond Crow, exploding after a duration",
        "stats": [
          {
            "label": "Delay",
            "value": "1.8s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "90",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hel's Descent",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2ggfqgft8uagz/skills/duelist-07_6744ede6.png",
        "description": "Hold Space to fall slowly",
        "stats": [
          {
            "label": "Horizontal Movement Speed",
            "value": "6 m/s",
            "unit": ""
          },
          {
            "label": "Descending Speed",
            "value": "3.5 m/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Hel Tendrils",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3srgsedhnqwpy/avatar_9790b45f.png",
        "anchorIds": [
          "venom",
          "hela"
        ],
        "memberIds": [
          "venom",
          "hela",
          "gorr-the-god-butcher"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-0igspdjvuz3u1/base_ad4ccc11.png",
            "description": "Base Effect: Replace Soul Drainer with Hel Tendrils. Upon hit, tendrils pull nearby enemies toward the impact point and links them, Slowingenemies that try to escape. Enhanced Effect: When teaming up with Venom, Piercing Night fires a dense volley of symbiote-infused Nightsword Thorns. Each direct Nightsword Thorn hit restores a portion of Hela's Health",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Gravity Field Range",
                "value": "3m spherical radius",
                "unit": ""
              },
              {
                "label": "Max Gravity Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Stun Duration",
                "value": "0.5s",
                "unit": ""
              },
              {
                "label": "Slow Effect",
                "value": "20%, up to 40% at 2.5m from center",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "50",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-0igspdjvuz3u1/base_ad4ccc11.png",
            "description": "Base Effect: Replace Soul Drainer with Hel Tendrils. Upon hit, tendrils pull nearby enemies toward the impact point and links them, Slowingenemies that try to escape. Enhanced Effect: When teaming up with Venom, Piercing Night fires a dense volley of symbiote-infused Nightsword Thorns. Each direct Nightsword Thorn hit restores a portion of Hela's Health",
            "stats": [
              {
                "label": "Nightsword Thorn Increase",
                "value": "2",
                "unit": ""
              },
              {
                "label": "Health Restored",
                "value": "20 per round",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Deep Wrath",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-14srzf1eun6qj/avatar_7da2d2c7.png",
        "anchorIds": [
          "hela"
        ],
        "memberIds": [
          "hela",
          "namor"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-14srzf1eun6qj/base_78831220.png",
            "description": "Base Effect: Whenever Hela participates in a KO, an Undead Monstro spawns at the fallen enemy's position. While an Undead Monstro is present, casting Piercing Night will command the Monstro to spit a Nightsword Thorn at the nearest enemy.\nEnhanced Effect: When teaming up with Namor, each attack during Goddess of Death spawns an Undead Monstro at the point of impact.",
            "stats": [
              {
                "label": "Undead Monstro Health",
                "value": "150",
                "unit": ""
              },
              {
                "label": "Undead Monstro Damage",
                "value": "10 per round",
                "unit": ""
              },
              {
                "label": "Damage Falloff",
                "value": "Falloff begins at 20m, decreasing to 50% at 40m",
                "unit": ""
              },
              {
                "label": "Attack Speed",
                "value": "0.33s per round",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-14srzf1eun6qj/base_78831220.png",
            "description": "Base Effect: Whenever Hela participates in a KO, an Undead Monstro spawns at the fallen enemy's position. While an Undead Monstro is present, casting Piercing Night will command the Monstro to spit a Nightsword Thorn at the nearest enemy.\nEnhanced Effect: When teaming up with Namor, each attack during Goddess of Death spawns an Undead Monstro at the point of impact.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Each attack during Goddess of Death spawns an Undead Monstro at the point of impact.",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "hulk-bruce-banner": {
    "id": "hulk-bruce-banner",
    "pageId": "26wbd16jct7y3",
    "pageUrl": "https://www.marvelrivals.com/heroes/26wbd16jct7y3/",
    "variants": [
      {
        "index": 0,
        "label": "Bruce Banner",
        "role": "Vanguard",
        "health": "225",
        "moveSpeed": "6m/s"
      },
      {
        "index": 1,
        "label": "Hero Hulk",
        "role": "Vanguard",
        "health": "400+300 Regenerative Shield",
        "moveSpeed": "6.5m/s"
      },
      {
        "index": 2,
        "label": "Monster Hulk",
        "role": "Vanguard",
        "health": "1500",
        "moveSpeed": "6.5m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Gamma Ray Gun",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-01_33b06dba.png",
        "description": "Fire with a Gamma Ray Gun",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "16",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Puny Banner",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-02_b73db967.png",
        "description": "Transform from Bruce Banner into Hero Hulk",
        "stats": [
          {
            "label": "Casting",
            "value": "Transformation",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "600",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The caster is immobilized during the transformation process and gains Invincibility",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Gamma Grenade",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-03_96b09edd.png",
        "description": "Launch a Gamma Grenade to inflict damage and Launch Up enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with a downward delay that creates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "When the caster enters the spell field, it restores 100 gamma energy",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "normal",
        "name": "Heavy Blow",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-05_5b8da2ab.png",
        "description": "Swing fists forward to punch enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "4.5m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.467s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Hulk Smash!",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-06_d23474ff.png",
        "description": "Unleash stored gamma energy, transforming from Hero Hulk into Monster Hulk for a limited time period",
        "stats": [
          {
            "label": "Casting",
            "value": "Transformation",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3700",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The caster is immobilized during the transformation process and gains Invincibility",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Indestructible Guard",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-07_f66aecfa.png",
        "description": "Generate gamma shields for Hero Hulk and nearby allies, absorbing and converting damage into energy for HULK SMASH",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Caster's Shield Value",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Ally's Shield Value",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Max Shield Duration",
            "value": "2.5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "When the caster's shield takes damage, 130% of the damage is converted into gamma energy. When an ally's shield takes damage, 10% of the damage is converted into gamma energy",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Radioactive Lockdown",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-08_4eb658c6.png",
        "description": "Emit gamma energy to irradiate enemies and render them immobilize and immune to all ability effects. Using Heavy Blow or Gamma Burst will prematurely remove this status",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile.",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Max Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Heavy Blow and Gamma Burst can detect and damage irradiated enemies, and prematurely remove the status",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Incredible Leap",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-09_0fdf5650.png",
        "description": "HOLD Space to perform a charged leap that allows Hero Hulk to Knock a flying enemy to the ground",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged Dash",
            "unit": ""
          },
          {
            "label": "Minimum Charge Time",
            "value": "0.4s",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "1.7s",
            "unit": ""
          },
          {
            "label": "Speed at Minimum Charge Time",
            "value": "19m/s",
            "unit": ""
          },
          {
            "label": "Speed at Maximum Charge Time",
            "value": "25m/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Press Space during the Incredible Leap to cling to the wall you encounter",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Gamma Burst",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-10_57eee3b8.png",
        "description": "Emit gamma-ray bursts to inflict damage. Reduce Indestructible Guard cooldown upon hit",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile that can pierce through enemies",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Basic Cooldown 2s, with a charge of 6s per use.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Each direct hit reduces Indestructible Guard cooldown by 1s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "normal",
        "name": "Heavy Blow",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-05_5b8da2ab.png",
        "description": "Swing fists forward to punch and launch up enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.52s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "World Breaker",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-14_ae3175b7.png",
        "description": "Grab and smash the enemy in front",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Delivers 5 hits, each dealing 40 damage",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "While performing the smash, Hulk gains a 30% Damage Reduction",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Radioactive Lockdown",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-15_4eb658c6.png",
        "description": "Emit gamma energy to irradiate enemies and render them immobilize and immune to all ability effects. Using Heavy Blow or Gamma Burst will prematurely remove this status",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Max Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Heavy Blow and Gamma Burst can detect and damage irradiated enemies, and prematurely remove the status",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Incredible Leap",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-09_0fdf5650.png",
        "description": "HOLD Space to perform a charged leap that allows Monster Hulk to Knock a flying enemy to the ground",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged Dash",
            "unit": ""
          },
          {
            "label": "Minimum Charge Time",
            "value": "0.7s",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Speed at Minimum Charge Time",
            "value": "19.4m/s",
            "unit": ""
          },
          {
            "label": "Speed at Maximum Charge Time",
            "value": "25m/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Press Space during the Incredible Leap to cling to the wall you encounter",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 2,
        "type": "ability",
        "name": "Gamma Burst",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/26wbd16jct7y3/skills/vanguard-17_57eee3b8.png",
        "description": "Emit gamma-ray bursts to inflict damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile that can pierce through enemies",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "125",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "1s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Savage Slam",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2la9l05kjlraq-34s5ggd4at7n9/avatar_1b78a5fa.png",
        "anchorIds": [
          "captain-america",
          "hulk-bruce-banner"
        ],
        "memberIds": [
          "captain-america",
          "hulk-bruce-banner",
          "blade"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-2la9l05kjlraq/base_47b37e71.png",
            "description": "Base Effect: Leap high and smash the ground, dealing damage to enemies and reducing the cooldowns of other abilities based on remaining Health.\nEnhanced Effect: When teaming up with Captain America, the ground slam additionally applies Vulnerability to enemies hit.",
            "stats": [
              {
                "label": "Launch Speed",
                "value": "60 m/s",
                "unit": ""
              },
              {
                "label": "Landing Damage Range",
                "value": "8m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Landing Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "Gamma Burst Cd Reduction",
                "value": "1s, up to 3s at 400 HP",
                "unit": ""
              },
              {
                "label": "Radioactive Lockdown Cd Reduction",
                "value": "1s, up to 3s at 400 HP",
                "unit": ""
              },
              {
                "label": "Indestructible Guard Cd Reduction",
                "value": "2s, up to 5s at 400 HP",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-2la9l05kjlraq/base_47b37e71.png",
            "description": "Base Effect: Leap high and smash the ground, dealing damage to enemies and reducing the cooldowns of other abilities based on remaining Health.\nEnhanced Effect: When teaming up with Captain America, the ground slam additionally applies Vulnerability to enemies hit.",
            "stats": [
              {
                "label": "Landing Damage",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Vulnerability Rate",
                "value": "20% for 3s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Gamma Fastball",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-09hxm7p0c7nmn/avatar_d0a86840.png",
        "anchorIds": [
          "hulk-bruce-banner"
        ],
        "memberIds": [
          "hulk-bruce-banner",
          "wolverine"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-09hxm7p0c7nmn/base_0eaf7371.png",
            "description": "Base Effect: Enter a Furious state upon activation, gaining Speed Boost and Attack Speed for a duration. Also unlocks the Dances With Werewolves ability, granting Unstoppable for a period when Health drops to a certain threshold.\nEnhanced Effect: When teaming up with Wolverine, unlocks the Fastball Special. Upon mutual confirmation, Hulk hurls Wolverine forward",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Furious Duration",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Movement Speed Boost",
                "value": "25%",
                "unit": ""
              },
              {
                "label": "Attack Speed Boost",
                "value": "25%",
                "unit": ""
              },
              {
                "label": "Unstoppable Threshold",
                "value": "400",
                "unit": ""
              },
              {
                "label": "Unstoppable Duration",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Unstoppable Cd",
                "value": "45s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "X",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-09hxm7p0c7nmn/base_0eaf7371.png",
            "description": "Base Effect: Enter a Furious state upon activation, gaining Speed Boost and Attack Speed for a duration. Also unlocks the Dances With Werewolves ability, granting Unstoppable for a period when Health drops to a certain threshold.\nEnhanced Effect: When teaming up with Wolverine, unlocks the Fastball Special. Upon mutual confirmation, Hulk hurls Wolverine forward",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "human-torch": {
    "id": "human-torch",
    "pageId": "0y3irl675pm6t",
    "pageUrl": "https://www.marvelrivals.com/heroes/0y3irl675pm6t/",
    "variants": [
      {
        "index": 0,
        "label": "Human Torch",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Fire Cluster",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0y3irl675pm6t/skills/duelist-01_683a645e.png",
        "description": "Launch forward a splittable fireball with a fixed projectile spread",
        "stats": [
          {
            "label": "Casting",
            "value": "Burst Projectile",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "6",
            "unit": ""
          },
          {
            "label": "Charge Speed",
            "value": "Instantly recover all Fire Cluster energy after not using Fire Cluster for 1s",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.5s per round",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Shot Damage",
            "value": "5.5 per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 60% at 20m.",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "0.33m",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Blazing Blast",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0y3irl675pm6t/skills/duelist-02_a3e641f2.png",
        "description": "Launch a fireball to create a Flame Field at the targeted area",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spherical spell field upon impact.",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Charge Speed",
            "value": "2.5s per strike",
            "unit": ""
          },
          {
            "label": "Blazing Blast Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Blazing Blast Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Flame Field Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Flame Field Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Flame Field Continuous Damage",
            "value": "20/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Flaming Meteor",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0y3irl675pm6t/skills/duelist-03_fed7c23f.png",
        "description": "Dive towards the ground, dealing damage to enemies and detonating any Flame Fields hit",
        "stats": [
          {
            "label": "Max Dash Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Flame Field Detonation Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Flame Field Detonation Damage",
            "value": "55",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Plasma Body",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0y3irl675pm6t/skills/duelist-04_10677205.png",
        "description": "Enter a state of accelerated ascent",
        "stats": [
          {
            "label": "Movement Boost",
            "value": "2.5m/s",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 8s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Pyro-Prison",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0y3irl675pm6t/skills/duelist-05_1ed4f50a.png",
        "description": "Form a fire wall between Fire Fields to burn enemies",
        "stats": [
          {
            "label": "Max Link Distance",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Max Link Height",
            "value": "2m",
            "unit": ""
          },
          {
            "label": "Fire Wall Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Fire Wall Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Pyro-Prison Continuous Damage",
            "value": "40/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Supernova",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0y3irl675pm6t/skills/duelist-06_9534bad5.png",
        "description": "Explode with cosmic fire to deal damage to enemies within range. Upon skill activation, all Flame Fields will transform into Flame Tornadoes, dealing extra damage",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "4000",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Activation Shock Wave Range",
            "value": "20m spherical radius",
            "unit": ""
          },
          {
            "label": "Activation Wave Damage",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Flame Tornado Unleash Speed",
            "value": "0.7s per use",
            "unit": ""
          },
          {
            "label": "Flame Tornado Range",
            "value": "3m spherical radius; 8m high capsule-shaped spell field.",
            "unit": ""
          },
          {
            "label": "Flame Tornado Continuous Damage",
            "value": "110/s",
            "unit": ""
          },
          {
            "label": "Supernova Damage Reduction",
            "value": "-30%",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Fiery Sparks",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-solo/avatar_6861c0a0.png",
        "anchorIds": [
          "gambit",
          "human-torch",
          "jubilee"
        ],
        "memberIds": [
          "gambit",
          "human-torch",
          "jubilee"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-solo/base_9e68c61b.png",
            "description": "Base Effect: Passively detect enemies in the immediate vicinity and launch tracking Sparks to chip away their health.\nEnhanced Effect: When teaming up with Jubilee, successfully landing a Firework Spark on an enemy grants Human Torch Bonus Health.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "10m spherical radius",
                "unit": ""
              },
              {
                "label": "Tick Rate",
                "value": "0.1s per use",
                "unit": ""
              },
              {
                "label": "Spark Damage",
                "value": "7 per round",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-solo/base_9e68c61b.png",
            "description": "Base Effect: Passively detect enemies in the immediate vicinity and launch tracking Sparks to chip away their health.\nEnhanced Effect: When teaming up with Jubilee, successfully landing a Firework Spark on an enemy grants Human Torch Bonus Health.",
            "stats": [
              {
                "label": "Bonus Health Gain Through Sparks",
                "value": "4 per round",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Storming Ignition",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0y3irl675pm6t/avatar_01050541.png",
        "anchorIds": [
          "storm"
        ],
        "memberIds": [
          "storm",
          "human-torch"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0y3irl675pm6t/base_c51bf62c.png",
            "description": "Base Effect: Unleash a storm-driven blaze of fire forward, generating a persistent Fire Vortex upon impact that continuously damages and pulls in enemies.\nEnhanced Effect: When teaming up with Storm, her Omega Hurricane ignites into a Burning Hurricane if it crosses a Flame Tornado. Furthermore, any Omega Hurricane, Jeff-Nado, or Flame Tornado that sweeps across a Flame Field left by Human Torch will instantly generate a new Flame Tornado.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Single-Cast Spell Field",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Damage Over Time",
                "value": "5/hit, 5 times per second",
                "unit": ""
              },
              {
                "label": "Spell Field Duration",
                "value": "4s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "5m radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0y3irl675pm6t/base_c51bf62c.png",
            "description": "Base Effect: Unleash a storm-driven blaze of fire forward, generating a persistent Fire Vortex upon impact that continuously damages and pulls in enemies.\nEnhanced Effect: When teaming up with Storm, her Omega Hurricane ignites into a Burning Hurricane if it crosses a Flame Tornado. Furthermore, any Omega Hurricane, Jeff-Nado, or Flame Tornado that sweeps across a Flame Field left by Human Torch will instantly generate a new Flame Tornado.",
            "stats": [
              {
                "label": "Flame Nado Damage",
                "value": "35/hit, 2 times per second",
                "unit": ""
              },
              {
                "label": "Flame Tornado Range",
                "value": "3m radius, 6m height",
                "unit": ""
              },
              {
                "label": "Burning Hurricane Damage",
                "value": "75 damage per hit, 2 hits per second",
                "unit": ""
              },
              {
                "label": "Duration Increase from Passing Through Flame Field",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Burning Hurricane Max Duration",
                "value": "11s",
                "unit": ""
              },
              {
                "label": "Burning Hurricane Radius",
                "value": "10m",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "invisible-woman": {
    "id": "invisible-woman",
    "pageId": "2zwnmbtspadzd",
    "pageUrl": "https://www.marvelrivals.com/heroes/2zwnmbtspadzd/",
    "variants": [
      {
        "index": 0,
        "label": "Invisible Woman",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Orb Projection",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2zwnmbtspadzd/skills/strategist-01_03fed4a7.png",
        "description": "Launch a force field orbs that can pierce heroes, flying to maximum distance before returning to Invisible Woman; damaging enemies and healing teammates",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Orbs can pierce heroes and return to Invisible Woman after reaching their maximum distance. They damage enemies and heal teammates",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Deal 30 damage per hit upon being shot out and 15 damage per hit on its return journey.",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "No falloff",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "Heal 50 health per hit upon being shot out and 40 health per hit on its return journey.",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.5s per hit",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Flight Distance",
            "value": "35m",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Guardian Shield",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2zwnmbtspadzd/skills/strategist-02_2e64eac7.png",
        "description": "Generate a force shield in front of a selected ally or in front of you. The shield can block damage and provide Healing Over Time to nearby allies. Enemies that pass through the shield are slowed",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "50/sec, self 20/sec",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m radius",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "35%",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Maximum Shield Value",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Before the shield is destroyed, Invisible Woman can choose to reproject the shield onto a selected teammate at any time",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "After the shield has been damaged, Invisible Woman can press the F key to reclaim the shield and restore its value",
            "unit": ""
          },
          {
            "label": "Special Effect 3",
            "value": "If no Guardian Shield is present, pressing the recall key now deploys a shield in front of Invisible Woman",
            "unit": ""
          },
          {
            "label": "Recovery Shield Value Per Second",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown After Destroyed",
            "value": "5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Psionic Vortex",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2zwnmbtspadzd/skills/strategist-03_75cd9052.png",
        "description": "Gather psionic energy and then cast it, upon impact or pressing the Ability key again, it erupts into a psionic vortex, continuously drawing in enemies and causing damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "40 m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "5m radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "25/sec",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Applies a slow effect to enemies within the spell field; the closer they are to the center of the field, the greater the slow effect",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "Center 40%, Edge 20%",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Force Physics",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2zwnmbtspadzd/skills/strategist-04_61f84ed7.png",
        "description": "Manipulate psionic energy to push or pull enemies in front of her",
        "stats": [
          {
            "label": "Casting",
            "value": "Cylindrical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "1.5m radius, 35m length",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Push Range",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Pull-Range",
            "value": "7m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Invisible Boundary",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2zwnmbtspadzd/skills/strategist-05_1177c944.png",
        "description": "Manifest an unseen force field within a chosen area, rendering allies inside undetectable by enemies and provide Healing Over Time. Enemies that pass through the field are slowed",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted, generates a cylindrical spell field",
            "unit": ""
          },
          {
            "label": "Pass-Through Slow Rate",
            "value": "55%",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "200/sec",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "10m radius, 40m height",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Slows enemies within range by 20%",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4300",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Covert Advance",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2zwnmbtspadzd/skills/strategist-06_dea9bab9.png",
        "description": "Enter Invisible state some time after disengaging from combat and grant yourself Healing Over Time",
        "stats": [
          {
            "label": "Healing Amount",
            "value": "30/sec",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Veiled Step",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2zwnmbtspadzd/skills/strategist-07_8222cda9.png",
        "description": "Generate a force field at your feet, stepping on it propels her into the Invisible state",
        "stats": [
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "For the first 1s after entering Invisible state, taking damage will no longer break stealth",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "United Siblings",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-3g61jk7soo18x/avatar_652c8152.png",
        "anchorIds": [
          "human-torch"
        ],
        "memberIds": [
          "human-torch",
          "invisible-woman",
          "the-thing"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-2zwnmbtspadzd/base_3b37cde7.png",
            "description": "Base Effect: Generate a Flame Shield for a targeted ally that blocks incoming damage while providing a Continuous Healing aura to everyone nearby. Projectiles from teammates shot through the Flame Shield receive a Damage Boost. Enemies that pass though the shield are Slowed\nEnhanced Effect: When teaming up with Human Torch, the Flame Shield boasts a larger radius and heavily increased shield value.",
            "stats": [
              {
                "label": "Piercing Damage Boost Rate",
                "value": "12%",
                "unit": ""
              },
              {
                "label": "Maximum Shield Value",
                "value": "225",
                "unit": ""
              },
              {
                "label": "Cooldown After Destroyed",
                "value": "5s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-2zwnmbtspadzd/base_3b37cde7.png",
            "description": "Base Effect: Generate a Flame Shield for a targeted ally that blocks incoming damage while providing a Continuous Healing aura to everyone nearby. Projectiles from teammates shot through the Flame Shield receive a Damage Boost. Enemies that pass though the shield are Slowed\nEnhanced Effect: When teaming up with Human Torch, the Flame Shield boasts a larger radius and heavily increased shield value.",
            "stats": [
              {
                "label": "Maximum Shield Value",
                "value": "300",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "First Family",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/109bxrqivqg25-2zwnmbtspadzd/avatar_408dfc2b.png",
        "anchorIds": [
          "mister-fantastic"
        ],
        "memberIds": [
          "mister-fantastic",
          "invisible-woman"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/109bxrqivqg25-2zwnmbtspadzd/base_b7516da1.png",
            "description": "Base Effect: Invisible Woman and surrounding allies enter Invisible state, gaining healing and a Speed Boost. The effect ends if they take damage or the duration expires. Disengaging from combat for a duration will reenter the Invisible state.\nEnhanced Effect: When teaming up with Mister Fantastic, the healing and Speed Boost effects are enhanced, and the Invisible state duration is increased",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "4s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "25/s",
                "unit": ""
              },
              {
                "label": "Movement Boost",
                "value": "1.2m/s",
                "unit": ""
              },
              {
                "label": "Re-Stealth Interval After Breaking Invisibility",
                "value": "0.6s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/109bxrqivqg25-2zwnmbtspadzd/base_b7516da1.png",
            "description": "Base Effect: Invisible Woman and surrounding allies enter Invisible state, gaining healing and a Speed Boost. The effect ends if they take damage or the duration expires. Disengaging from combat for a duration will reenter the Invisible state.\nEnhanced Effect: When teaming up with Mister Fantastic, the healing and Speed Boost effects are enhanced, and the Invisible state duration is increased",
            "stats": [
              {
                "label": "Ability Duration",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "25/s",
                "unit": ""
              },
              {
                "label": "Movement Boost",
                "value": "1.8m/s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "iron-fist": {
    "id": "iron-fist",
    "pageId": "3qm0npe20wgl7",
    "pageUrl": "https://www.marvelrivals.com/heroes/3qm0npe20wgl7/",
    "variants": [
      {
        "index": 0,
        "label": "Iron Fist",
        "role": "Duelist",
        "health": "300",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Jeet Kune Do",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-01_d09a039d.png",
        "description": "Strike the targeted enemy with Jeet Kune Do, reducing the cooldown of Block and Strike with every hit",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The first four strikes each deal 38 damage, while the fifth strike deals 60 damage",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "The first four strikes have an interval of 0.45s between them, while the fifth strike has a 0.67s interval from the fourth strike",
            "unit": ""
          },
          {
            "label": "Maximum Pull-In Distance",
            "value": "6m",
            "unit": ""
          },
          {
            "label": "Dragon's Defense Cooldown Reduction Per Hit",
            "value": "1.2s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Yat Jee Chung Kuen",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-02_99262004.png",
        "description": "Dash forward to pursue the targeted enemy and unleash a flurry of attacks",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Maximum Pull-In Distance",
            "value": "11m",
            "unit": ""
          },
          {
            "label": "Dashing Speed Without Target",
            "value": "12 m/s",
            "unit": ""
          },
          {
            "label": "Dashing Distance Without Target",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "8 base damage + 3.1% of the enemy's Max Health per strike",
            "unit": ""
          },
          {
            "label": "Attack Speed",
            "value": "7 strikes per second",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Living Chi",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-03_edf71d2b.png",
        "description": "Become living Chi to boost his speed, damage, and attack range, delivering stronger punches while reducing the cooldown of Dragon's Defense",
        "stats": [
          {
            "label": "Duration",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Yat Jee Chung Kuen Bonus Range",
            "value": "100%",
            "unit": ""
          },
          {
            "label": "K'un-Lun Kick Bonus Range",
            "value": "100%",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Yat Jee Chung Kuen Cooldown Reduction",
            "value": "-80%",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "K'un-Lun Kick",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-04_ce5fdc6b.png",
        "description": "Dash forward, delivering a flying kick when hitting an enemy or reaching full range, dealing damage to nearby enemies. Damage increases with lower enemy health",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Dashing Speed",
            "value": "40 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Dash Distance",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "First Flying Kick Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Second Flying Kick Damage",
            "value": "35 - 70 (Maximum damage is achieved when the target is at 50% Health)",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Harmony Recovery",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-05_3862d494.png",
        "description": "Cross legs and channel Chi, slowly gaining Bonus Health",
        "stats": [
          {
            "label": "Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Healing Per Second",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Excess Healing/max Health Conversion",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Crane Leap",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-06_39d3a7de.png",
        "description": "Perform up to three consecutive jumps while airborne",
        "stats": [
          {
            "label": "Cooldown",
            "value": "3 charges, with each charge taking 1s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Dragon's Defense",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-07_60ccff1e.png",
        "description": "Assume a defensive stance with a boost of Chi to block incoming attacks and gain Damage Reduction, then strike back with Yat Jee Chung Kuen",
        "stats": [
          {
            "label": "Block Time",
            "value": "1.2s",
            "unit": ""
          },
          {
            "label": "Damage Reduction",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Bonus Health/damage Blocked Conversion",
            "value": "1.3",
            "unit": ""
          },
          {
            "label": "Max Health/damage Blocked Conversion",
            "value": "175",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Wall Runner",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-08_188fc096.png",
        "description": "Run horizontally along the walls",
        "stats": [
          {
            "label": "Wall-Crawling Speed",
            "value": "9 m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Chi Absorption",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3qm0npe20wgl7/skills/duelist-09_e9c0e5f7.png",
        "description": "Assists in taking down enemies allow him to absorb their Chi and gain Bonus Health",
        "stats": [
          {
            "label": "Bonus Health",
            "value": "50",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Iron & Stone",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/109bxrqivqg25-3g61jk7soo18x/avatar_6a7a0b62.png",
        "anchorIds": [
          "mister-fantastic",
          "the-thing"
        ],
        "memberIds": [
          "mister-fantastic",
          "the-thing",
          "iron-fist"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3g61jk7soo18x-3qm0npe20wgl7/base_835e6516.png",
            "description": "Base Effect: Unleash a powerful uppercut to Launch Up enemies; can be followed up with a sweeping kick after release.\nEnhanced Effect: When teaming up The Thing, the uppercut can still be chained directly into a sweeping leg kick, and the damage dealt is increased.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Damage Distance",
                "value": "5m",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "45",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "LMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3g61jk7soo18x-3qm0npe20wgl7/base_835e6516.png",
            "description": "Base Effect: Unleash a powerful uppercut to Launch Up enemies; can be followed up with a sweeping kick after release.\nEnhanced Effect: When teaming up The Thing, the uppercut can still be chained directly into a sweeping leg kick, and the damage dealt is increased.",
            "stats": [
              {
                "label": "Damage Distance",
                "value": "5m",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "50",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Kumiho Palm",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3qm0npe20wgl7-0jhzg2kej6tzh/avatar_fabbcb47.png",
        "anchorIds": [
          "iron-fist",
          "white-fox"
        ],
        "memberIds": [
          "iron-fist",
          "white-fox"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3qm0npe20wgl7-0jhzg2kej6tzh/base_7316a2f2.png",
            "description": "Base Effect: Hitting an enemy with Yat Jee Chung Kuen provides a burst of healing to nearby allies.\nEnhanced Effect: When teaming up White Fox, the lock-on distance for Yat Jee Chung Kuen is significantly increased.",
            "stats": [
              {
                "label": "Healing Amount",
                "value": "6",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "6m spherical radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3qm0npe20wgl7-0jhzg2kej6tzh/base_7316a2f2.png",
            "description": "Base Effect: Hitting an enemy with Yat Jee Chung Kuen provides a burst of healing to nearby allies.\nEnhanced Effect: When teaming up White Fox, the lock-on distance for Yat Jee Chung Kuen is significantly increased.",
            "stats": [
              {
                "label": "Targetless Dash Speed Increase",
                "value": "4 m/s",
                "unit": ""
              },
              {
                "label": "Target Selection Max Range Increase",
                "value": "2m",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "7.5",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "iron-man": {
    "id": "iron-man",
    "pageId": "2dtihs4hzomix",
    "pageUrl": "https://www.marvelrivals.com/heroes/2dtihs4hzomix/",
    "variants": [
      {
        "index": 0,
        "label": "Iron Man",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Repulsor Blast",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-01_d588df49.png",
        "description": "Fire nano pulse cannons forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Special Mechanic 1",
            "value": "After firing the one-handed repulsor twice in a row, the next attack will fire two repulsors at once",
            "unit": ""
          },
          {
            "label": "Special Mechanic 2",
            "value": "Repulsor Blast and Unibeam share the same ammo count",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Spell Field Damage Falloff",
            "value": "40% falloff at 3m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.67 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo Consumption",
            "value": "10 ammo per shot",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Spell Field Damage Falloff",
            "value": "40% falloff at 5m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.39 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo Consumption",
            "value": "14 ammo per shot",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Repulsor Blast (armor Overdrive)",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-01_d588df49.png",
        "description": "Fire nano pulse cannons forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Infinite",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Spell Field Damage Falloff",
            "value": "40% falloff at 5m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.33 rounds per second",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Unibeam",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-03_d4c37bf6.png",
        "description": "Fire nano pulse cannons forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Channeled",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Repulsor Blast and Unibeam share the same ammo count",
            "unit": ""
          },
          {
            "label": "Beam Length",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "140 damage per second",
            "unit": ""
          },
          {
            "label": "Ammo Consumption",
            "value": "10/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Unibeam (armor Overdrive)",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-03_d4c37bf6.png",
        "description": "Fire nano pulse cannons forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Channeled",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Infinite",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Beam Length",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "180/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Invincible Pulse Cannon",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-05_1e77d14c.png",
        "description": "Fire a devastating pulse cannon in the targeted direction, delivering catastrophic damage to the targeted area upon impact",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "25 m/s",
            "unit": ""
          },
          {
            "label": "Dispersive Spell Field",
            "value": "Length: 15m, Width: 5m, Height: 5m",
            "unit": ""
          },
          {
            "label": "Damage Over Time",
            "value": "300/s",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "10m spherical radius",
            "unit": ""
          },
          {
            "label": "Explosion Damage",
            "value": "1000",
            "unit": ""
          },
          {
            "label": "Spell Field Damage Falloff",
            "value": "5% falloff at 10m",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "As the projectile travels, it creates a dispersive spell field that deals Damage Over Time to nearby enemies",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hyper-Velocity",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-06_d3bf77fc.png",
        "description": "Activate Hyper-Velocity state for swift forward flight",
        "stats": [
          {
            "label": "Movement Boost",
            "value": "100%",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "120",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "10/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hyper-Velocity (armor Overdrive)",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-06_d3bf77fc.png",
        "description": "Activate Hyper-Velocity state for swift forward flight",
        "stats": [
          {
            "label": "Movement Boost",
            "value": "100%",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "Infinite",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Armor Overdrive",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-08_d9a6490f.png",
        "description": "Activate Armor Overdrive state, enhancing the damage of Repulsor Blast and Unibeam",
        "stats": [
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "50, up to 100",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "20s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Each KO while Armor Overdrive is active extends its duration by 2s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Micro-Missile Barrage",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-09_f860dc09.png",
        "description": "When Hyper-Velocity or Armor Overdrive is used, Iron Man can launch a missile bombardment",
        "stats": [
          {
            "label": "Casting",
            "value": "Scatter-type projectile that generates a spell area upon impact",
            "unit": ""
          },
          {
            "label": "Missiles",
            "value": "16",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "2m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10 damage per round",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Launch missiles directly beneath Iron Man",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Micro-Missile Barrage (armor Overdrive)",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2dtihs4hzomix/skills/duelist-09_f860dc09.png",
        "description": "When Hyper-Velocity or Armor Overdrive is used, Iron Man can launch a missile bombardment",
        "stats": [
          {
            "label": "Casting",
            "value": "Scatter-type projectile that generates a spell area upon impact",
            "unit": ""
          },
          {
            "label": "Missiles",
            "value": "18",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "2m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "10 damage per round",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Launch in the direction of Iron Man's crosshair",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Gamma Charge",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-2dtihs4hzomix/avatar_14e4f16e.png",
        "anchorIds": [
          "hulk-bruce-banner"
        ],
        "memberIds": [
          "hulk-bruce-banner",
          "iron-man"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-2dtihs4hzomix/base_9bc54935.png",
            "description": "Base Effect: Upgrade Armor Overdrive to Gamma Overdrive. In this state, Iron Man gains a Gamma Shield and can fire significantly stronger Repulsor Blasts and Unibeams.\nEnhanced Effect: When teaming up with Hulk, releasing Invincible Invincible Pulse Cannon generates a Gamma Shield and heavily infuses the blast, creating a Gamma Pulse Cannon. Its radiation creates a massive damage increase while the projectile flies",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "10s",
                "unit": ""
              },
              {
                "label": "Ability Duration Extension Per Assist/kill (s)",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Pulse Cannon Projectile Hit Damage",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Pulse Cannon Spell Field Damage",
                "value": "65",
                "unit": ""
              },
              {
                "label": "Pulse Cannon Spell Field Range",
                "value": "5m spherical radius",
                "unit": ""
              },
              {
                "label": "Pulse Cannon Damage Falloff",
                "value": "Falloff starts at 0.3m, down to 40% at 5m",
                "unit": ""
              },
              {
                "label": "Unibeam Damage",
                "value": "20/hit, 10 times per second",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-2dtihs4hzomix/base_9bc54935.png",
            "description": "Base Effect: Upgrade Armor Overdrive to Gamma Overdrive. In this state, Iron Man gains a Gamma Shield and can fire significantly stronger Repulsor Blasts and Unibeams.\nEnhanced Effect: When teaming up with Hulk, releasing Invincible Invincible Pulse Cannon generates a Gamma Shield and heavily infuses the blast, creating a Gamma Pulse Cannon. Its radiation creates a massive damage increase while the projectile flies",
            "stats": [
              {
                "label": "Gamma Shield Health",
                "value": "75",
                "unit": ""
              },
              {
                "label": "Gamma Shield Max Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Dissipation Damage",
                "value": "45",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Thunder Overdrive",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2dtihs4hzomix-0eez9a3uaamlz/avatar_56d959fd.png",
        "anchorIds": [
          "iron-man",
          "thor"
        ],
        "memberIds": [
          "iron-man",
          "thor"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2dtihs4hzomix-0eez9a3uaamlz/base_1ab7adcd.png",
            "description": "Base Effect: Enhance Unibeam both in and out of Armor Overdrive. When fired, a ring of volatile lightning energy forms, dealing bonus damage to enemies caught near the beam's edge.\nEnhanced Effect: When teaming up with Thor, Armor Overdrive cooldown is massively reduced.",
            "stats": [
              {
                "label": "Unibeam Outer Ring Range",
                "value": "0.75m radius",
                "unit": ""
              },
              {
                "label": "Unibeam Outer Ring Damage",
                "value": "8/hit, 10 times per second",
                "unit": ""
              },
              {
                "label": "Unibeam Damage",
                "value": "14/hit, 10 times per second",
                "unit": ""
              },
              {
                "label": "Thunder Overdrive Unibeam Outer Ring Range",
                "value": "1.2m radius",
                "unit": ""
              },
              {
                "label": "Thunder Overdrive Unibeam Outer Ring Range",
                "value": "9/hit, 10 times per second",
                "unit": ""
              },
              {
                "label": "Thunder Overdrive Unibeam Outer Ring Range",
                "value": "18/hit, 10 times per second",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2dtihs4hzomix-0eez9a3uaamlz/base_1ab7adcd.png",
            "description": "Base Effect: Enhance Unibeam both in and out of Armor Overdrive. When fired, a ring of volatile lightning energy forms, dealing bonus damage to enemies caught near the beam's edge.\nEnhanced Effect: When teaming up with Thor, Armor Overdrive cooldown is massively reduced.",
            "stats": [
              {
                "label": "Thunder Overdrive Cd Reduction",
                "value": "5s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "jeff-the-land-shark": {
    "id": "jeff-the-land-shark",
    "pageId": "0qmdlat6ntsoy",
    "pageUrl": "https://www.marvelrivals.com/heroes/0qmdlat6ntsoy/",
    "variants": [
      {
        "index": 0,
        "label": "Jeff the Land Shark",
        "role": "Strategist",
        "health": "250",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Joyful Splash",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0qmdlat6ntsoy/skills/strategist-01_92453aed.png",
        "description": "Unleash a healing splash",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire, delayed projectile",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "140/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70/s",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Damage falloff starts at 15m to a maximum of 60% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "20 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Aqua Burst",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0qmdlat6ntsoy/skills/strategist-02_0a79e459.png",
        "description": "Launch a high-speed water sphere that bursts upon impact, dealing damage to enemies within range",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Projectile Damage: 30 damage per round, Spell Field Damage: 45 damage per cast",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 1m, decreasing to 50% at 3m (projectile damage has no falloff)",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.75 rounds per second",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3 charges, with each charge taking approximately 3.33s to recharge",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Direct hits can launch enemies up",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "It's Jeff!",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0qmdlat6ntsoy/skills/strategist-03_cb6ff95d.png",
        "description": "Deep dive into the scene and resurface to swallow both enemies and allies within range, activating Hide and Seek for a brief duration before ejecting the swallowed heroes forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Special Effect1",
            "value": "After swallowing allies and enemies, Jeff will deal damage to enemies and heal allies for the duration of the effect, during which they will also benefit from Hide and Seek",
            "unit": ""
          },
          {
            "label": "Special Effect2",
            "value": "It's Jeff! (Ultimate Ability) leaves an 8m radius Healing Pool at the point of activation that heals allies within range by 130/s. Healing Pool lasts for 8s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "10m radius,5m high cylindrical spell field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "225/s",
            "unit": ""
          },
          {
            "label": "Bonus Health (ally)",
            "value": "Overflow healing on swallowed allies grants 45 Health per second as Bonus Health, up to 150",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4500",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hide and Seek",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0qmdlat6ntsoy/skills/strategist-04_3b7023bc.png",
        "description": "Dive into the scene with only his dorsal fin exposed, granting himself a Movement Boost. Jeff can heal while submerged and gains the wall-crawl ability",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "During the dive, gain Unstoppable, healing over time, and a Movement Boost, while Jeff's hitbox is reduced",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "60%",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "120",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "20/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "15/s",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "35/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Healing Bubble",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0qmdlat6ntsoy/skills/strategist-05_3966c197.png",
        "description": "Spit a bubble that heals the ally who collects it, granting them Healing Boost and Movement Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Summons",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Touching the bubble will immediately activate its effect",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "30/s",
            "unit": ""
          },
          {
            "label": "Healing Boost",
            "value": "15%",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "60%",
            "unit": ""
          },
          {
            "label": "Buff Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "180s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3 charges, with each charge taking 6s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Oblivious Cuteness",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0qmdlat6ntsoy/skills/strategist-06_77f0c736.png",
        "description": "Reduce damage taken from critical hits",
        "stats": [
          {
            "label": "Critical Hit Damage Reduction",
            "value": "50%",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Guardian of the Deep",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3srgsedhnqwpy/avatar_9790b45f.png",
        "anchorIds": [
          "venom"
        ],
        "memberIds": [
          "venom",
          "gorr-the-god-butcher",
          "jeff-the-land-shark"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-0qmdlat6ntsoy/base_b209a505.png",
            "description": "Base Effect: Shoot out healing tendrils; linked allies receive Continuous Healing, and excess healing is converted into Bonus Health.\nEnhanced Effect: When teaming up with Venom, symbiote tendrils can also lash out at nearby enemies within range, inflicting continuous damage.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "15m spherical radius",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "45/s",
                "unit": ""
              },
              {
                "label": "Overhealing to Bonus Health Conversion Rate",
                "value": "0.5",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "One-Time Healing",
                "value": "45",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-0qmdlat6ntsoy/base_b209a505.png",
            "description": "Base Effect: Shoot out healing tendrils; linked allies receive Continuous Healing, and excess healing is converted into Bonus Health.\nEnhanced Effect: When teaming up with Venom, symbiote tendrils can also lash out at nearby enemies within range, inflicting continuous damage.",
            "stats": [
              {
                "label": "Damage Over Time",
                "value": "35/s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Mr. Pool's Interdimensional Toy Box",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3fwwmrinftem5-1a68bjjit9agr/avatar_4d19a594.png",
        "anchorIds": [
          "deadpool",
          "jeff-the-land-shark"
        ],
        "memberIds": [
          "deadpool",
          "jeff-the-land-shark",
          "elsa-bloodstone"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0qmdlat6ntsoy-3fwwmrinftem5/base_6ea72864.png",
            "description": "Base Effect: Gain a new ability to spit out a Deadpool Plushie. The plushie continuously Taunts nearby enemies while spraying a healing mist onto surrounding allies.\nEnhanced Effect: When teaming up with Deadpool, the Deadpool Plushie asserts a much stronger Taunt while concurrently damaging enemies caught in its radius.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15",
                "unit": ""
              },
              {
                "label": "Deadpool Plushie Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Deadpool Plushie Range",
                "value": "6m radius",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "30/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0qmdlat6ntsoy-3fwwmrinftem5/base_6ea72864.png",
            "description": "Base Effect: Gain a new ability to spit out a Deadpool Plushie. The plushie continuously Taunts nearby enemies while spraying a healing mist onto surrounding allies.\nEnhanced Effect: When teaming up with Deadpool, the Deadpool Plushie asserts a much stronger Taunt while concurrently damaging enemies caught in its radius.",
            "stats": [
              {
                "label": "Damage",
                "value": "30/s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "jubilee": {
    "id": "jubilee",
    "pageId": "0v334i0a6c44e",
    "pageUrl": "https://www.marvelrivals.com/heroes/0v334i0a6c44e/",
    "variants": [
      {
        "index": 0,
        "label": "Jubilee",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Energy Plasmoids",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0v334i0a6c44e/skills/strategist-01_993f10d3.png",
        "description": "Fire lumikinetic explosive light blasts forward to heal friends and damage foes. Triggering a Sparkle Mark briefly boosts Attack Speed and enables firing without consuming energy",
        "stats": [
          {
            "label": "Fire Rate",
            "value": "8 per second",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "200m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "11 per hit",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "15 per hit",
            "unit": ""
          },
          {
            "label": "Energy",
            "value": "48",
            "unit": ""
          },
          {
            "label": "Speed Boost: Fire Rate",
            "value": "32 per second",
            "unit": ""
          },
          {
            "label": "Speed Boost: Damage",
            "value": "5 per hit",
            "unit": ""
          },
          {
            "label": "Speed Boost: Healing",
            "value": "6.5 per hit",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 70% at 30m",
            "unit": ""
          },
          {
            "label": "Attack Speed Boost Duration Per Sparkle Mark Triggered",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Blooming Ball",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0v334i0a6c44e/skills/strategist-02_3bd010db.png",
        "description": "Launch a tracking orb of vampiric energy that damages enemies and heals allies in its radius. Striking the orb or hitting targets near it charges it up, increasing both its size and healing power. Press F to manually recall it.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 12s to recharge.",
            "unit": ""
          },
          {
            "label": "Orb Maximum Duration",
            "value": "6 seconds; when reaching its max charge for the first time, duration is increased by 6 seconds",
            "unit": ""
          },
          {
            "label": "Energy Required to Charge Orb&nbsp;",
            "value": "250 Healing/Damage",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "4m radius, increasing linearly with energy; up to 8m at max energy",
            "unit": ""
          },
          {
            "label": "Healing",
            "value": "35/sec, increasing linearly with energy; up to 50/sec at max energy",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "10 per second",
            "unit": ""
          },
          {
            "label": "Returned Energy on Recall",
            "value": "0; increases linearly with energy, reaching max when the orb's remaining duration is greater than 6 seconds, restoring 1 charge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Sparking Sprint",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0v334i0a6c44e/skills/strategist-03_0d5eb5a9.png",
        "description": "Wrap yourself in vampiric energy to gain a Speed Boost. While active, jump height and Attack Speed are increased, and Energy Blasts can be fired at no cost",
        "stats": [
          {
            "label": "Speed Boost Multiplier",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Self Healing Amount",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery",
            "value": "1/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "30",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Dazzling Detonation",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0v334i0a6c44e/skills/strategist-04_359d9bc2.png",
        "description": "Detonate a firework energy orb, dealing damage to enemies in the area and applying a Blind effect. The energy can also be transferred to an ally, granting them healing and a Speed Boost",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "Matches current range of selected orb",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Blind Duration",
            "value": "0.8s",
            "unit": ""
          },
          {
            "label": "Vulnerability",
            "value": "10% for 3s",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Generation Interval",
            "value": "0.2s",
            "unit": ""
          },
          {
            "label": "One-Time Healing Amount",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Healing Over Time Amount",
            "value": "25/sec for 3s",
            "unit": ""
          },
          {
            "label": "Speed Boost Multiplier",
            "value": "40% for 3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Sparkle Mark",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0v334i0a6c44e/skills/strategist-05_a07063ad.png",
        "description": "Hitting targets with Dazzling Detonation and Firework Finale applies a Sparkle Mark. Energy Plasmoids can detonate marks, granting allies Bonus Health, while dealing burst damage to enemies",
        "stats": [
          {
            "label": "Bonus Health",
            "value": "50",
            "unit": ""
          },
          {
            "label": "One-Time Damage",
            "value": "25",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Firework Finale",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0v334i0a6c44e/skills/strategist-06_f033c6b2.png",
        "description": "Charge up and unleash a massive ring of outward-flying firework clusters, Knocking Back nearby enemies. These clusters then orbit you, creating a field that damages enemies and heals allies. Expanding the cluster radius outward will Launch Up struck enemies",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "4300",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "Inner circle radius 6m; Outer circle radius 10m",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "20/s",
            "unit": ""
          },
          {
            "label": "Spell Field Healing",
            "value": "190/s",
            "unit": ""
          },
          {
            "label": "Firework Cluster Range",
            "value": "2m radius",
            "unit": ""
          },
          {
            "label": "Firework Cluster Healing Amount",
            "value": "40 per hit",
            "unit": ""
          },
          {
            "label": "Firework Cluster Damage",
            "value": "25 per hit",
            "unit": ""
          },
          {
            "label": "Firework Cluster",
            "value": "25 m/s",
            "unit": ""
          },
          {
            "label": "Firework Cluster Amount",
            "value": "5",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Hellfire Sparks",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0v334i0a6c44e-1bw3qyyoyzg69/avatar_f599a1b4.png",
        "anchorIds": [
          "jubilee",
          "the-hood"
        ],
        "memberIds": [
          "jubilee",
          "the-hood"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0v334i0a6c44e-1bw3qyyoyzg69/base_20ecc5a4.png",
            "description": "Base Effect: When Attack Speed is enhanced, Energy Plasmoids transform into a hitscan attack that grants self-healing on hit and is capable of dealing critical hits.\nEnhanced Effect: When teaming up with The Hood, the Void Magic Mark is never cleared, allowing her to indefinitely sustain the hitscan attack form.",
            "stats": [
              {
                "label": "Hitscan Attack Damage",
                "value": "5 per use",
                "unit": ""
              },
              {
                "label": "Hitscan Attack Healing",
                "value": "6.5 damage per use",
                "unit": ""
              },
              {
                "label": "Damage Falloff",
                "value": "Falloff starts at 10m, down to 70% at 30m",
                "unit": ""
              },
              {
                "label": "Healing on Hit",
                "value": "2/shot",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0v334i0a6c44e-1bw3qyyoyzg69/base_20ecc5a4.png",
            "description": "Base Effect: When Attack Speed is enhanced, Energy Plasmoids transform into a hitscan attack that grants self-healing on hit and is capable of dealing critical hits.\nEnhanced Effect: When teaming up with The Hood, the Void Magic Mark is never cleared, allowing her to indefinitely sustain the hitscan attack form.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "The Void Magic mark is never cleared",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Vampiric Kin",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/34s5ggd4at7n9-0v334i0a6c44e/avatar_f6e0b2a7.png",
        "anchorIds": [
          "blade"
        ],
        "memberIds": [
          "blade",
          "jubilee"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/34s5ggd4at7n9-0v334i0a6c44e/base_9d57b4c3.png",
            "description": "Base Effect: Deploy a Vampiric Field. Allies standing within the field gain Life Steal when attacking enemies.\nEnhanced Effect: When teaming up with Blade, allies inside the field receive an additional Continuous Healing effect.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Field Range",
                "value": "12m spherical radius spell field",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Lifesteal Rate (self and Allies Within Range)",
                "value": "40%",
                "unit": ""
              },
              {
                "label": "Healing Over Time",
                "value": "15/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/34s5ggd4at7n9-0v334i0a6c44e/base_9d57b4c3.png",
            "description": "Base Effect: Deploy a Vampiric Field. Allies standing within the field gain Life Steal when attacking enemies.\nEnhanced Effect: When teaming up with Blade, allies inside the field receive an additional Continuous Healing effect.",
            "stats": [
              {
                "label": "Healing Over Time",
                "value": "25/s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "loki": {
    "id": "loki",
    "pageId": "1d6lxkihe5j49",
    "pageUrl": "https://www.marvelrivals.com/heroes/1d6lxkihe5j49/",
    "variants": [
      {
        "index": 0,
        "label": "Loki",
        "role": "Strategist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Mystical Missile",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1d6lxkihe5j49/skills/strategist-01_88993615.png",
        "description": "Fire Mystical Missiles to heal allies or deal damage to enemies. Direct hits on allies provide extra healing",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The projectile deals no damage, while the spell field inflicts 25 damage per cast",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 0.5m, decreasing to 80% at 2.5m",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120 m/s",
            "unit": ""
          },
          {
            "label": "Area of Effect Healing",
            "value": "40 per hit",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.75 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Healing Per Hit",
            "value": "15 per hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "God of Mischief",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1d6lxkihe5j49/skills/strategist-02_3d110b0b.png",
        "description": "Shapeshift into a targeted ally or enemy hero and use all their abilities except any of their Team-Up Abilities",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "After transforming, Loki's Ultimate ability will be fully charged. Casting a transformation-type Ultimate ability will extend the duration of God of Mischief until the transformation ability ends",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4500",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Regeneration Domain",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1d6lxkihe5j49/skills/strategist-03_c0abc7c5.png",
        "description": "Use Rune Stones to create a magical field that provides allies Healing and converts incoming damage into further healing",
        "stats": [
          {
            "label": "Casting",
            "value": "Release a spell field at the location of Loki and the Illusion",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The spell field is sustained by Rune Stones. It will disappear if the Rune Stone is destroyed or if its maximum duration is reached. Allies within the field will receive healing over time, and any damage taken will be converted into healing based on the amount of damage taken",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a radius of 5m and a height of 2m",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Conversion Rate",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "100/s",
            "unit": ""
          },
          {
            "label": "Rune Stone Health",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "30s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Doppelganger",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1d6lxkihe5j49/skills/strategist-04_2a68fc6c.png",
        "description": "Project an Illusion that can cast some of Loki's abilities",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Project an Illusion at a selected location",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 12s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Devious Exchange",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1d6lxkihe5j49/skills/strategist-05_4bfee936.png",
        "description": "Swap with the selected Illusion",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Backstab",
        "key": "V",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1d6lxkihe5j49/skills/strategist-06_7f83412b.png",
        "description": "Pull out a dagger to stab enemies, dealing extra damage when attacking an enemy from behind",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Damage: 30; Backstab Damage: +15 (total of 45)",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Deception",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1d6lxkihe5j49/skills/strategist-07_e50fa1ac.png",
        "description": "Become Invisible and conjure an Illusion to deceive enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Loki leaves an illusion in his place and becomes invisible while continuously healing himself. This invisibility has no time limit, but any actions other than casting Devious Exchange, reloading, or casting Doppelganger will render him visible",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "Health regenerates at a rate of 30 Health per second while invisible",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "18s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Villain's Illusion",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3srgsedhnqwpy/avatar_c08d79ad.png",
        "anchorIds": [
          "hela",
          "loki"
        ],
        "memberIds": [
          "hela",
          "loki",
          "gorr-the-god-butcher"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1d6lxkihe5j49-2ggfqgft8uagz/base_409b3b9b.png",
            "description": "Base Effect: Gain a new ability to target fallen heroes (friend or foe), letting Loki assume their form for a set time (cannot cast their Ultimate Ability). When Hela is selected as the Team-Up partner, each destroyed Illusion reduces the cooldowns of Doppelganger and Devious Exchange by 1s each.\nEnhanced Effect: When teaming up with Hela, Loki's transformation lasts slightly longer. Furthermore, taking lethal damage while transformed or in his Ultimate Ability state will merely revert him back to Loki with a sliver of Health, preventing a KO.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "6s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1d6lxkihe5j49-2ggfqgft8uagz/base_409b3b9b.png",
            "description": "Base Effect: Gain a new ability to target fallen heroes (friend or foe), letting Loki assume their form for a set time (cannot cast their Ultimate Ability). When Hela is selected as the Team-Up partner, each destroyed Illusion reduces the cooldowns of Doppelganger and Devious Exchange by 1s each.\nEnhanced Effect: When teaming up with Hela, Loki's transformation lasts slightly longer. Furthermore, taking lethal damage while transformed or in his Ultimate Ability state will merely revert him back to Loki with a sliver of Health, preventing a KO.",
            "stats": [
              {
                "label": "Ability Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Health Retained on Death",
                "value": "150",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Vibrant Vitality",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-1zvubw4gcz9v9/avatar_b1256625.png",
        "anchorIds": [
          "mantis",
          "loki"
        ],
        "memberIds": [
          "mantis",
          "loki",
          "emma-frost",
          "groot"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Shift",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1d6lxkihe5j49-25xs3w66dq13a/base_20ecfc98.png",
            "description": "Base Effect: The Runestone triggers a psychic catalysis, expanding Regeneration Domain's radius.\nEnhanced Effect: When teaming up with Mantis, deploying Regeneration Domain emits a shockwave of psychic energy that damages enemies within the radius and slightly Launches them up.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "30s",
                "unit": ""
              },
              {
                "label": "Summon Health Bar",
                "value": "100",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Field Range",
                "value": "6.5m radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Shift",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1d6lxkihe5j49-25xs3w66dq13a/base_20ecfc98.png",
            "description": "Base Effect: The Runestone triggers a psychic catalysis, expanding Regeneration Domain's radius.\nEnhanced Effect: When teaming up with Mantis, deploying Regeneration Domain emits a shockwave of psychic energy that damages enemies within the radius and slightly Launches them up.",
            "stats": [
              {
                "label": "One-Time Damage",
                "value": "45",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "luna-snow": {
    "id": "luna-snow",
    "pageId": "2medpbnf8yfaj",
    "pageUrl": "https://www.marvelrivals.com/heroes/2medpbnf8yfaj/",
    "variants": [
      {
        "index": 0,
        "label": "Luna Snow",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Light & Dark Ice",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-01_0a654c7a.png",
        "description": "Fire ice shots that damage enemies or heal allies",
        "stats": [
          {
            "label": "Casting",
            "value": "A triple shot that hits instantly",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "24 damage per round, for a total of 72 damage",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 75% at 40m",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "24 health per round, for a total of 72 health",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.5s for three shots. The interval between the first two shots is 0.05s",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Fate of Both Worlds",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-02_e695ef33.png",
        "description": "Take center stage and start dancing! Press to toggle between two performances: Heal allies or grant them Damage Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "250/s",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Cast to Heal the Ally Once",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Shield Value",
            "value": "250",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4800",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ice Arts",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-03_e4e0f824.png",
        "description": "Fire ice shards for a short duration, damaging enemies or healing allies while restoring her own Health",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast spell field that pierces through enemies",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Replace the previous Light & Dark Ice cast",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50 damage per round",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "85 health per round",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a radius of 1m and a height of 40m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.43 rounds per second",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Share the Stage",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-04_2f559fb3.png",
        "description": "Attach Idol Aura to an ally. Allies with Idol Aura also restore Health when Luna Snow is healing others",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Healing Boost",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Provide healing to allies marked with Idol Aura; Reduce Ice Arts cooldown by 2s whenever a hero with Idol Aura takes part in a KO",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Absolute Zero",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-05_a4f32585.png",
        "description": "Cast a clump of ice to Freeze the hit enemy and restore Health",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Freeze enemies for a total of 1.5s; attacking them can end the freeze early. Grants 50 Bonus Health per enemy hit",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cryo Heart",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-06_bb05ae1e.png",
        "description": "Automatically restore Health when casting Ice Arts or Absolute Zero",
        "stats": [
          {
            "label": "Healing Amount",
            "value": "35/s for 3 seconds",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Smooth Skate",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-07_2b74e7c2.png",
        "description": "Keep moving forward to start ice skating and enable higher jumps",
        "stats": [
          {
            "label": "Time Required to Start Skating",
            "value": "0.5s",
            "unit": ""
          },
          {
            "label": "Skating Speed",
            "value": "9.6m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Number One Idol",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2medpbnf8yfaj/skills/strategist-08_98a49e4c.png",
        "description": "Boost Healing. Gain extra healing when healing others",
        "stats": [
          {
            "label": "Healing Boost",
            "value": "20%",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Atlas Bond",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3qm0npe20wgl7-0jhzg2kej6tzh/avatar_fabbcb47.png",
        "anchorIds": [
          "iron-fist",
          "luna-snow"
        ],
        "memberIds": [
          "iron-fist",
          "luna-snow",
          "white-fox"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-0jhzg2kej6tzh/base_c0e26d5b.png",
            "description": "Base Effect: Unleash a spirit fox forward that damages enemies without applying Charm while healing any allies in its path. Activating the ability instantly cleanses all negative status effects on Luna Snow.\nEnhanced Effect: When teaming up with White Fox, the spirit fox automatically returns after reaching its maximum distance, and the self-cleanse is retained.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "80",
                "unit": ""
              },
              {
                "label": "Flight Speed",
                "value": "60 m/s",
                "unit": ""
              },
              {
                "label": "Maximum Flight Distance",
                "value": "40m",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "45",
                "unit": ""
              },
              {
                "label": "Damage Radius",
                "value": "3m",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-0jhzg2kej6tzh/base_c0e26d5b.png",
            "description": "Base Effect: Unleash a spirit fox forward that damages enemies without applying Charm while healing any allies in its path. Activating the ability instantly cleanses all negative status effects on Luna Snow.\nEnhanced Effect: When teaming up with White Fox, the spirit fox automatically returns after reaching its maximum distance, and the self-cleanse is retained.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "10",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Duality Dance",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-366w78k4i4gap/avatar_3bb9bcc4.png",
        "anchorIds": [
          "star-lord",
          "luna-snow",
          "adam-warlock"
        ],
        "memberIds": [
          "star-lord",
          "luna-snow",
          "adam-warlock"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-366w78k4i4gap/base_3c240051.png",
            "description": "Base Effect: Cast Soul Bond to tether all characters within range. Attacking tethered enemies or healing linked allies restores your Health.\nEnhanced Effect: When teaming up with Adam Warlock, scoring critical hits with Light & Dark Ice reduces the cooldowns of Absolute Zero and Ice Arts.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Chain Cast Detection Range",
                "value": "20m radius",
                "unit": ""
              },
              {
                "label": "Max Chain Distance",
                "value": "25m",
                "unit": ""
              },
              {
                "label": "Damage Dealt to Self-Healing Ratio",
                "value": "50%",
                "unit": ""
              },
              {
                "label": "Ally Healing to Self-Healing Ratio",
                "value": "35%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-366w78k4i4gap/base_3c240051.png",
            "description": "Base Effect: Cast Soul Bond to tether all characters within range. Attacking tethered enemies or healing linked allies restores your Health.\nEnhanced Effect: When teaming up with Adam Warlock, scoring critical hits with Light & Dark Ice reduces the cooldowns of Absolute Zero and Ice Arts.",
            "stats": [
              {
                "label": "Ice Arts Cd Reduction Per Crit",
                "value": "1.5s",
                "unit": ""
              },
              {
                "label": "Absolute Zero Cd Reduction Per Crit",
                "value": "0.5s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "magik": {
    "id": "magik",
    "pageId": "28nlw6cpjo8pz",
    "pageUrl": "https://www.marvelrivals.com/heroes/28nlw6cpjo8pz/",
    "variants": [
      {
        "index": 0,
        "label": "Duelist · Form 1",
        "role": "Duelist",
        "health": "150+125 Regenerative Shield",
        "moveSpeed": "6m/s"
      },
      {
        "index": 1,
        "label": "Duelist · Form 2",
        "role": "Duelist",
        "health": "150+125 Regenerative Shield",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Soulsword",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-01_b41a4ec3.png",
        "description": "Slash forward with the Soulsword",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "6.5m",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 4.5m, decreasing to 50% at 6.5m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.83s per hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Darkchild",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-02_665d7aa9.png",
        "description": "Transform into Darkchild, gaining enhancements to all her abilities",
        "stats": [
          {
            "label": "Casting",
            "value": "Transformation",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "When in the Darkchild state, all of Magik's abilities are enhanced",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Stepping Discs",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-03_83194cbf.png",
        "description": "Jump through a Stepping Disc, teleporting a short distance in the direction of movement. Become Invincible while teleporting",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "12m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Combo Ability Casting Window",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Magik is invincible while moving",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Magik can perform a combo ability within a certain time frame, choosing between Eldritch Whirl or Demon's Rage",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Umbral Incursion",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-04_6ab67956.png",
        "description": "Dash forward and launch up enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "46m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "16m",
            "unit": ""
          },
          {
            "label": "Upward Slash Damage",
            "value": "85",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Eldritch Whirl",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-05_b4c1d217.png",
        "description": "Spin while swinging the Soulsword after exiting a Stepping Disc",
        "stats": [
          {
            "label": "Casting",
            "value": "A cylindrical spell field in melee range",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a radius of 6m and a height of 5m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Magik Slash",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-06_1e36a838.png",
        "description": "Strike forward an air slash",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged projectile that travels in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45 - 81 (Maximum damage is achieved after 1.2s of charging)",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Projectile pierces enemies and reduces Stepping Discs cooldown by 1s per enemy pierced",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Demon's Rage",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-07_60515905.png",
        "description": "Summon a Limbo demon that attacks enemies after exiting a Stepping Disc",
        "stats": [
          {
            "label": "Casting",
            "value": "A cuboid spell field in melee range",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "20 damage per hit",
            "unit": ""
          },
          {
            "label": "Attack Speed",
            "value": "0.25s per hit",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Length: 6.5m, Width: 3m, Height: 3m",
            "unit": ""
          },
          {
            "label": "Maximum Duration for Summons",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Summons' Health",
            "value": "100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Limbo's Might",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-08_71c54f7c.png",
        "description": "Convert damage inflicted on enemies into Bonus Health to herself",
        "stats": [
          {
            "label": "Conversion Rate",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Bonus Max Health",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Energy Cost Special Effect",
            "value": "Convert damage taken into Bonus Health",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "normal",
        "name": "Soulsword",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-10_ad967fcd.png",
        "description": "Slash forward with the Soulsword",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Deals 3 hits at intervals of 0.15s, with each hit dealing 35 damage",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 6m, decreasing to 25% at 10m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "1 hit per second",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Stepping Discs",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-11_fc0f4dbd.png",
        "description": "Jump through a Stepping Disc, teleporting a short distance in the direction of movement. Become Invincible while teleporting",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "17m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Combo Ability Casting Window",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Magik is invincible while moving",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Magik can perform a combo ability within a certain time frame, choosing between Eldritch Whirl or Demon's Rage",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Umbral Incursion",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-12_e8b7d835.png",
        "description": "Dash forward and launch up enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Upward Slash Damage",
            "value": "140",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Eldritch Whirl",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-13_de1d4436.png",
        "description": "Spin while swinging the Soulsword after exiting a Stepping Disc",
        "stats": [
          {
            "label": "Casting",
            "value": "A cylindrical spell field in melee range",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Deals 3 hits at intervals of 0.25s, each dealing 45 damage",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a radius of 12m and a height of 5m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Magik Slash",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-14_c0e6ca76.png",
        "description": "Strike forward an air slash",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "90 - 180 (Maximum damage is achieved after 1.2s of charging)",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Demon's Rage",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/28nlw6cpjo8pz/skills/duelist-15_e3edd4b6.png",
        "description": "Summon a Limbo demon that attacks enemies after exiting a Stepping Disc",
        "stats": [
          {
            "label": "Casting",
            "value": "A cuboid spell field in melee range",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "25 damage per hit",
            "unit": ""
          },
          {
            "label": "Attack Speed",
            "value": "0.25s per hit",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Length: 6m, Width: 4m, Height: 4m",
            "unit": ""
          },
          {
            "label": "Maximum Duration for Summons",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Summons' Health",
            "value": "200",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Chain of Cyttorak",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-20s4uxvi8x721/avatar_c67c5b71.png",
        "anchorIds": [
          "doctor-strange"
        ],
        "memberIds": [
          "doctor-strange",
          "magik",
          "scarlet-witch"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-28nlw6cpjo8pz/base_474bf970.png",
            "description": "Base Effect: Chain of Cyttorak can tether two enemies simultaneously, dragging both targets to the same location.\nEnhanced Effect: When teaming up with Doctor Strange, Chain of Cyttorak can tether multiple enemies at once, pulling the entire group to a singular point.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "Begins at 0%, growing to 40% at 5m",
                "unit": ""
              },
              {
                "label": "Chain Damage Over Time",
                "value": "10/s, up to 4s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-28nlw6cpjo8pz/base_474bf970.png",
            "description": "Base Effect: Chain of Cyttorak can tether two enemies simultaneously, dragging both targets to the same location.\nEnhanced Effect: When teaming up with Doctor Strange, Chain of Cyttorak can tether multiple enemies at once, pulling the entire group to a singular point.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Cyttorak Chains can link multiple enemies at once, pulling them to the same location",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Void Pentagram",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0v334i0a6c44e-1bw3qyyoyzg69/avatar_f599a1b4.png",
        "anchorIds": [
          "jubilee",
          "magik",
          "the-hood"
        ],
        "memberIds": [
          "jubilee",
          "magik",
          "the-hood"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/28nlw6cpjo8pz-1bw3qyyoyzg69/base_6c5b0e8a.png",
            "description": "Base Effect: Casting Stepping Discs within an Hellish Magic Circle refunds energy, and each use of Stepping Discs summons a Limbo Demon.\nEnhanced Effect: When teaming up with The Hood, the summoned Limbo Demons have heavily increased Health and a wider attack range.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Magic Circle Range",
                "value": "8m radius",
                "unit": ""
              },
              {
                "label": "Hellfire Trail Energy Refund",
                "value": "0.5",
                "unit": ""
              },
              {
                "label": "Limbo Demo Health",
                "value": "100",
                "unit": ""
              },
              {
                "label": "Limbo Demo Duration",
                "value": "4s",
                "unit": ""
              },
              {
                "label": "Limbo Demo Attack Range",
                "value": "6.5m",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "20/hit, 4 times per second",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/28nlw6cpjo8pz-1bw3qyyoyzg69/base_6c5b0e8a.png",
            "description": "Base Effect: Casting Stepping Discs within an Hellish Magic Circle refunds energy, and each use of Stepping Discs summons a Limbo Demon.\nEnhanced Effect: When teaming up with The Hood, the summoned Limbo Demons have heavily increased Health and a wider attack range.",
            "stats": [
              {
                "label": "Hell Frontier Demon Health Increase",
                "value": "25",
                "unit": ""
              },
              {
                "label": "Hell Frontier Demon Attack Range Increase",
                "value": "2.5m",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "magneto": {
    "id": "magneto",
    "pageId": "0wgpqtfwmiobl",
    "pageUrl": "https://www.marvelrivals.com/heroes/0wgpqtfwmiobl/",
    "variants": [
      {
        "index": 0,
        "label": "Magneto",
        "role": "Vanguard",
        "health": "600",
        "moveSpeed": "3s per charge"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Iron Volley",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0wgpqtfwmiobl/skills/vanguard-01_f6b36e85.png",
        "description": "Fire a volley of magnetic orbs forward. The range of the resulting explosion increases based on distance flown",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80m/s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Initially, it produces a spell field with a 1m spherical radius; when the projectile reaches maximum distance, the explosion radius expands to a spell field with a 3m spherical radius",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.8s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Projectile Damage: 40. The spell field deals 40 damage at its center, reducing to 50% within a 3m radius from the center",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Meteor M",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0wgpqtfwmiobl/skills/vanguard-02_75eb2454.png",
        "description": "Draw in all materials around to forge an iron meteor that deals massive damage upon impact. Absorbing enemy projectiles can enhance the meteor's power, yet overloading will cause it to self-destruct",
        "stats": [
          {
            "label": "Casting",
            "value": "Create a persistent spell field that launches a projectile upon completion, which generates another spell field on impact",
            "unit": ""
          },
          {
            "label": "Projectile Absorption Range",
            "value": "15m spherical radius",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "45m/s",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "Initially, the ability has a spherical range with a radius of 5m. After charging for 4s, it expands to an 8m radius",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The projectile deals no damage. The base damage at the center of the spell field starts at 100 and increases to 350 when fully charged. Each point of Energy adds an extra 3 points of damage to the spell field, with damage reducing to 50% at a distance of 6m from the center",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "For each point of projectile damage absorbed, the power increases by 0.125, with a maximum absorption of 800 projectile damage",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Metallic Curtain",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0wgpqtfwmiobl/skills/vanguard-03_f36367dd.png",
        "description": "Change the magnetic field around to form a metallic curtain, blocking all incoming projectiles",
        "stats": [
          {
            "label": "Casting",
            "value": "Shield",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "65/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Delay",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "11/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Metal Bulwark",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0wgpqtfwmiobl/skills/vanguard-04_408105bf.png",
        "description": "Conjure a metal shield around a chosen ally. Damage taken will transform into rings on Magneto's back",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Shield Value",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Max Shield Duration",
            "value": "2.5s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The shield grants one charge of Iron Ring for every 100 damage it absorbs",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Iron Bulwark",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0wgpqtfwmiobl/skills/vanguard-05_b5c57c0b.png",
        "description": "Conjure an iron shield around himself. Damage taken will transform into rings on Magneto's back",
        "stats": [
          {
            "label": "Shield Value",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Max Shield Duration",
            "value": "2.5s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The shield grants one charge of Iron Ring for every 100 damage it absorbs",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Mag-Cannon",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0wgpqtfwmiobl/skills/vanguard-06_985eb337.png",
        "description": "Convert the iron rings on Magneto's back into a Mag-Cannon and launch a metallic mass forward. Higher stacks of rings increase damage, and full stacks knock back enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Iron Rings' first charge deals 40 damage, the second charge deals 65 damage, and the third charge deals 90 damage",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "No cooldown, but the ability can only be activated when the Iron Ring has at least one charge",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "When fully charged, the Iron Ring has a 6m knockback distance",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Magnetic Descent",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0wgpqtfwmiobl/skills/vanguard-07_41a25f79.png",
        "description": "Hold Space to fall slowly",
        "stats": [
          {
            "label": "Horizontal Movement Speed",
            "value": "6m/s",
            "unit": ""
          },
          {
            "label": "Descending Speed",
            "value": "3.5m/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Metallic Chaos",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/20s4uxvi8x721-1bw3qyyoyzg69/avatar_c64b9751.png",
        "anchorIds": [
          "scarlet-witch",
          "magneto"
        ],
        "memberIds": [
          "scarlet-witch",
          "magneto",
          "the-hood"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-20s4uxvi8x721/base_9c11fe67.png",
            "description": "Base Effect: Summons a Chaos Greatsword that deals damage to enemies in front.\nEnhanced Effect: When teaming up with Scarlet Witch, Magnetic Cannon becomes a charged ability. Charging consumes passive energy, and each energy segment consumed fires a Chaos Greatsword that deals damage to enemies.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "18s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Projectile Hit Damage",
                "value": "45",
                "unit": ""
              },
              {
                "label": "Spell Field Explosion Damage",
                "value": "35",
                "unit": ""
              },
              {
                "label": "Projectile Damage Falloff",
                "value": "Falloff starts at 20m, down to 70% at 30m",
                "unit": ""
              },
              {
                "label": "Spell Field Damage Falloff",
                "value": "Falloff starts at 0m, down to 70% at 3m",
                "unit": ""
              },
              {
                "label": "Projectile Speed",
                "value": "120m/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-20s4uxvi8x721/base_9c11fe67.png",
            "description": "Base Effect: Summons a Chaos Greatsword that deals damage to enemies in front.\nEnhanced Effect: When teaming up with Scarlet Witch, Magnetic Cannon becomes a charged ability. Charging consumes passive energy, and each energy segment consumed fires a Chaos Greatsword that deals damage to enemies.",
            "stats": [
              {
                "label": "Charge Interval",
                "value": "0.33s per use",
                "unit": ""
              },
              {
                "label": "Projectile Hit Damage",
                "value": "10",
                "unit": ""
              },
              {
                "label": "Spell Field Explosion Damage",
                "value": "25",
                "unit": ""
              },
              {
                "label": "Projectile Speed",
                "value": "120m/s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Magnetic Resonance",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-1zvubw4gcz9v9/avatar_110e01e8.png",
        "anchorIds": [
          "psylocke",
          "magneto",
          "emma-frost"
        ],
        "memberIds": [
          "psylocke",
          "magneto",
          "emma-frost"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-1zvubw4gcz9v9/base_963eaa1f.png",
            "description": "Base Effect: Cast a magnetic projection that mimics Magneto's movement and ability casts perfectly from the enemy's perspective.\nEnhanced Effect: When teaming up with Emma Frost, the magnetic projection receives a massive Health bump and will persist indefinitely unless destroyed or manually recalled.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Magnetic Projection Max Damage Absorbed",
                "value": "300",
                "unit": ""
              },
              {
                "label": "Magnetic Projection Damage Dealt Ratio",
                "value": "50%",
                "unit": ""
              },
              {
                "label": "Magnetic Projection Max Duration",
                "value": "6s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-1zvubw4gcz9v9/base_963eaa1f.png",
            "description": "Base Effect: Cast a magnetic projection that mimics Magneto's movement and ability casts perfectly from the enemy's perspective.\nEnhanced Effect: When teaming up with Emma Frost, the magnetic projection receives a massive Health bump and will persist indefinitely unless destroyed or manually recalled.",
            "stats": [
              {
                "label": "Magnetic Projection Max Damage Absorbed Increase",
                "value": "150",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "mantis": {
    "id": "mantis",
    "pageId": "25xs3w66dq13a",
    "pageUrl": "https://www.marvelrivals.com/heroes/25xs3w66dq13a/",
    "variants": [
      {
        "index": 0,
        "label": "Mantis",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Life Energy Blast",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/25xs3w66dq13a/skills/strategist-01_af98be6a.png",
        "description": "Fire an energy thorn and regain one Life Orb after a critical hit or 0.3 Life Orbs after a non-critical hit.",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "55 damage per round",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 85% at 40m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Critical hit generates 1 Life Orb; a non-critical hit generates 0.3 Life Orbs",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Soul Resurgence",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/25xs3w66dq13a/skills/strategist-02_77fd5410.png",
        "description": "Release energy around her while moving, providing Healing Over Time and Movement Boosts for surrounding allies. Excess healing converts to Bonus Health",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Caster & Ally One-Time Healing Amount",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "3m/s",
            "unit": ""
          },
          {
            "label": "Excess Healing/bonus Health Conversion",
            "value": "100%",
            "unit": ""
          },
          {
            "label": "Excess Healing/max Health Conversion",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "15m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4300",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spore Slumber",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/25xs3w66dq13a/skills/strategist-03_b3fb8f5c.png",
        "description": "Throw a spore to Sedate the nearest enemy",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Sedation Duration",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "A Mantis illusions will manifest beside the sedated heroes. Allies can attack this illusion to awaken the affected hero",
            "unit": ""
          },
          {
            "label": "Illusion Health",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Allied Inspiration",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/25xs3w66dq13a/skills/strategist-04_ed70bd00.png",
        "description": "Consume Life Orbs to grant allies a Damage Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "8%",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "1m/s",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s (16s maximum duration)",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Consume 2 Life Orbs",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Natural Anger",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/25xs3w66dq13a/skills/strategist-05_9481b95a.png",
        "description": "Consume Life Orbs to grant herself a Damage Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "12%",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s (the duration cannot stack; repeatedly casting will only refresh the duration)",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Consume 1 Life Orb",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Healing Flower",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/25xs3w66dq13a/skills/strategist-06_142a307f.png",
        "description": "Consume Life Orbs to grant allies Healing Over Time",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Healing Flower provides two types of healing effects: One-time Healing and Healing Over Time",
            "unit": ""
          },
          {
            "label": "One-Time Healing Amount",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Healing Over Time Amount",
            "value": "12 + 3% of the target's maximum Health per second",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s (16s maximum duration)",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Consume 1 Life Orb",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Nature's Favor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/25xs3w66dq13a/skills/strategist-07_3878e626.png",
        "description": "Receive a Movement Boost when not injured and Healing Over Time when consuming Life Orbs",
        "stats": [
          {
            "label": "Time Required to Leave Combat",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Out-Of-Combat Movement Speed",
            "value": "7.5m/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Consume Life Orbs to receive Healing Over Time",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "8 per second",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Star Blossom",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-2g4bea0bj96lx/avatar_a118d105.png",
        "anchorIds": [
          "star-lord",
          "mantis"
        ],
        "memberIds": [
          "star-lord",
          "mantis",
          "angela"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-1w5x2xvuh39tq/base_a42381d6.png",
            "description": "Base Effect: Recasting Healing Flower on a teammate with the effect enhances and spreads the healing aura.\nEnhanced Effect: When teaming up with Star-Lord, using Healing Flower on any teammate instantly triggers the enhanced Spell Field and healing effect.",
            "stats": [
              {
                "label": "Healing Flower Healing Amount",
                "value": "10+Target's 3% Maximum Health/s",
                "unit": ""
              },
              {
                "label": "Spread Spell Field Range",
                "value": "8m radius",
                "unit": ""
              },
              {
                "label": "Spread Healing",
                "value": "7.5+Targe's 1.75% Maximum Health/s",
                "unit": ""
              },
              {
                "label": "Enhanced Heal Bonus Healing",
                "value": "10+Target's 3.5% Maximum Health/s",
                "unit": ""
              },
              {
                "label": "Spread Spell Field One-Time Healing",
                "value": "10, 15 when enhanced",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-1w5x2xvuh39tq/base_a42381d6.png",
            "description": "Base Effect: Recasting Healing Flower on a teammate with the effect enhances and spreads the healing aura.\nEnhanced Effect: When teaming up with Star-Lord, using Healing Flower on any teammate instantly triggers the enhanced Spell Field and healing effect.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Casting Healing Flower on any ally enhances and spreads the healing effect",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Vitality Pact",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-366w78k4i4gap/avatar_3bb9bcc4.png",
        "anchorIds": [
          "star-lord",
          "mantis",
          "adam-warlock"
        ],
        "memberIds": [
          "star-lord",
          "mantis",
          "adam-warlock"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-366w78k4i4gap/base_84ce405e.png",
            "description": "Base Effect: Upon defeat, Mantis can freely move as a soul, healing nearby allies, and reforge her body at a chosen spot. After using Natural Anger, the effect of Nature's Favor is enhanced, increasing the amount of healing provided.\nEnhanced Effect: When teaming up with Adam Warlock, her soul state can forge Soul Bond with nearby teammates, granting Healing Over Timeand distributing damage taken across the bond.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "90",
                "unit": ""
              },
              {
                "label": "Area of Effect Healing",
                "value": "30/s",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "When Adam Warlock is selected as her Team-Up partner, the Nature's Favor passive effect is enhanced. After casting Natural Anger (and ONLY while Natural Anger is active), increase her self-healing from 12.5/s to 17.5/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/25xs3w66dq13a-366w78k4i4gap/base_84ce405e.png",
            "description": "Base Effect: Upon defeat, Mantis can freely move as a soul, healing nearby allies, and reforge her body at a chosen spot. After using Natural Anger, the effect of Nature's Favor is enhanced, increasing the amount of healing provided.\nEnhanced Effect: When teaming up with Adam Warlock, her soul state can forge Soul Bond with nearby teammates, granting Healing Over Timeand distributing damage taken across the bond.",
            "stats": [
              {
                "label": "Max Damage Shared Per Character",
                "value": "300",
                "unit": ""
              },
              {
                "label": "Range",
                "value": "15m radius",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "When Adam Warlock is selected as her Team-Up partner, the Nature's Favor passive effect is enhanced. After casting Natural Anger (and ONLY while Natural Anger is active), increase her self-healing from 12.5/s to 17.5/s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "mister-fantastic": {
    "id": "mister-fantastic",
    "pageId": "109bxrqivqg25",
    "pageUrl": "https://www.marvelrivals.com/heroes/109bxrqivqg25/",
    "variants": [
      {
        "index": 0,
        "label": "Mister Fantastic",
        "role": "Duelist",
        "health": "375",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Stretch Punch",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/109bxrqivqg25/skills/duelist-01_c205aa3b.png",
        "description": "Stretch out a forward punch to attack enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight Spell Field",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "1.1s per hit",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Infinite",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "None",
            "unit": ""
          },
          {
            "label": "Gained Elasticity",
            "value": "8",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Swinging your arms can attack multiple targets",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Distended Grip",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/109bxrqivqg25/skills/duelist-02_47d0faad.png",
        "description": "Extend arms forward to entangle an enemy, then press Primary Attack to pull the hit enemy toward him, or select and yank another enemy, Knocking Them Airborne against each other. Hit targets are Immobilized",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Initial Projectile Range",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Secondary Release Maximum Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Initial Projectile Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Secondary Projectile Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Single-Target Pull Range",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Single-Target Pull Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Dual-Target Pull Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Gained Elasticity",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "After successfully pulling an enemy with Distended Grip, the target is afflicted with a 1-second immobilize effect",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Flexible Elongation",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/109bxrqivqg25/skills/duelist-03_c258b5d3.png",
        "description": "Gain a Shield, select a target and dash towards them, dealing damage to enemies or granting a Shield to allies",
        "stats": [
          {
            "label": "Maximum Select Distance",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Bonus Health (self)",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Bonus Health (ally)",
            "value": "75",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Gained Elasticity",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Reflexive Rubber",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/109bxrqivqg25/skills/duelist-04_9d99c85b.png",
        "description": "Stretch the body to absorb damage before launching stored damage in the targeted direction",
        "stats": [
          {
            "label": "Shield Value",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Self Slow Rate",
            "value": "-35%",
            "unit": ""
          },
          {
            "label": "Damage Absorbed - Damage Reflected Conversion Rate",
            "value": "60%",
            "unit": ""
          },
          {
            "label": "Reflected Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Brainiac Bounce",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/109bxrqivqg25/skills/duelist-05_b06ae21d.png",
        "description": "Leap upward and smash the ground, slowing enemies within range. Mister Fantastic can leap again upon landing a hit",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "10m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "Initial 70, Each Additional Leap +14, Max 140",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Start at 3m, 71.4% falloff at 10m",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "Per Leap -10%, Can Stack, Max -60%",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Minimum Leaps",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Maximum Leaps",
            "value": "6",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "After the minimum number of leaps, each additional leap must hit an enemy to trigger the next one",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "When Mister Fantastic uses Brainiac Bounce (Ultimate Ability), immediately gain Bonus Health equal to that gained when entering inflated state",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Elastic Strength",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/109bxrqivqg25/skills/duelist-06_bf6adeb4.png",
        "description": "Using abilities generates Elasticity, boosting attack power. Reaching full Elasticity triggers an Inflated state that increases Maximum Health, further boosts damage, and enables the use of Reflexive Rubber",
        "stats": [
          {
            "label": "Max Elasticity",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Inflated Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "80",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.92s per hit",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "gain 350 Maximum Health and a one-time heal of 350, which is removed upon exiting the Inflated state",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "20%",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Fantastic Amplifier",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-109bxrqivqg25/avatar_b4d78123.png",
        "anchorIds": [
          "rocket-raccoon"
        ],
        "memberIds": [
          "rocket-raccoon",
          "mister-fantastic"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "F",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-109bxrqivqg25/base_e6b247f7.png",
            "description": "Base Effect: Equips the Fantastic Amplifier. For the duration, Mister Fantastic's maximum Elasticity is increased, and he can actively enter Inflation State.\nEnhanced Effect: When teaming up with Rocket Raccoon, Brainiac Bounce Launches hit enemies.",
            "stats": [
              {
                "label": "Active Inflation Cooldown",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Max Elasticity",
                "value": "200",
                "unit": ""
              },
              {
                "label": "Inflation State Elasticity Decay",
                "value": "12.5 per second",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Q",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-109bxrqivqg25/base_e6b247f7.png",
            "description": "Base Effect: Equips the Fantastic Amplifier. For the duration, Mister Fantastic's maximum Elasticity is increased, and he can actively enter Inflation State.\nEnhanced Effect: When teaming up with Rocket Raccoon, Brainiac Bounce Launches hit enemies.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Brainiac Bounce knocks enemies airborne",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Clobberin' Research Dept.",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/109bxrqivqg25-3g61jk7soo18x/avatar_6a7a0b62.png",
        "anchorIds": [
          "mister-fantastic",
          "the-thing"
        ],
        "memberIds": [
          "mister-fantastic",
          "the-thing"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/109bxrqivqg25-3g61jk7soo18x/base_345fb27e.png",
            "description": "Base Effect: In brawler stance, Stretch Punch becomes a charged ability, firing a forward Brawling Punch. Hitting an enemy grants Bonus Health scaling with damage, and a full charge Launches hit enemies.\nEnhanced Effect: When teaming up with The Thing, while in the brawling stance, Distended Grip also becomes a charged ability, slamming down a Distended Hammer. Hitting enemies grants Bonus Health based on damage, and Launches enemies at full charge.",
            "stats": [
              {
                "label": "Brawling Punch Damage",
                "value": "65, 90 when fully charged",
                "unit": ""
              },
              {
                "label": "Time to Full Charge",
                "value": "0.75s",
                "unit": ""
              },
              {
                "label": "Max Hold Time",
                "value": "0.75s",
                "unit": ""
              },
              {
                "label": "Bonus Health Conversion Rate from Damage",
                "value": "0.75",
                "unit": ""
              },
              {
                "label": "Max Bonus Health",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Attack Range",
                "value": "15m",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/109bxrqivqg25-3g61jk7soo18x/base_345fb27e.png",
            "description": "Base Effect: In brawler stance, Stretch Punch becomes a charged ability, firing a forward Brawling Punch. Hitting an enemy grants Bonus Health scaling with damage, and a full charge Launches hit enemies.\nEnhanced Effect: When teaming up with The Thing, while in the brawling stance, Distended Grip also becomes a charged ability, slamming down a Distended Hammer. Hitting enemies grants Bonus Health based on damage, and Launches enemies at full charge.",
            "stats": [
              {
                "label": "Distended Hammer Cooldown",
                "value": "3s",
                "unit": ""
              },
              {
                "label": "Distended Hammer Damage",
                "value": "70, 100 when fully charged",
                "unit": ""
              },
              {
                "label": "Time to Full Charge",
                "value": "1s",
                "unit": ""
              },
              {
                "label": "Max Hold Time",
                "value": "1s",
                "unit": ""
              },
              {
                "label": "Bonus Health Conversion Rate from Damage",
                "value": "0.75",
                "unit": ""
              },
              {
                "label": "Max Bonus Health",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Attack Range",
                "value": "25m",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "moon-knight": {
    "id": "moon-knight",
    "pageId": "0n19dqb03eafq",
    "pageUrl": "https://www.marvelrivals.com/heroes/0n19dqb03eafq/",
    "variants": [
      {
        "index": 0,
        "label": "Moon Knight",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Crescent Dart",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-01_dfda4dd7.png",
        "description": "Unleash Crescent Darts forward that can bounce between enemies and Ankhs, dealing damage to enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Triple shot that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "The firing interval between shots is 0.05s, with an interval of 0.57s between each round of shooting",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "25 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 30m, decreasing to 50% at 50m",
            "unit": ""
          },
          {
            "label": "Maximum Bounce Distance",
            "value": "7m",
            "unit": ""
          },
          {
            "label": "Maximum Number of Bounces",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Damage Falloff Per Bounce",
            "value": "-20%",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hand of Khonshu",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-02_78283f04.png",
        "description": "Open a portal that allows Khonshu to bombard enemies with his talons",
        "stats": [
          {
            "label": "Casting",
            "value": "Delayed Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "4.5s",
            "unit": ""
          },
          {
            "label": "Descending Range",
            "value": "8m radius",
            "unit": ""
          },
          {
            "label": "Frequency",
            "value": "4 hits per second",
            "unit": ""
          },
          {
            "label": "Number of Hits",
            "value": "18",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "150 damage per hit",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Start at 1.5m, 70% falloff at 5m",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Night Glider",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-03_9bdde672.png",
        "description": "Hold SHIFT to glide",
        "stats": [
          {
            "label": "Horizontal Movement Speed",
            "value": "8.7m/s",
            "unit": ""
          },
          {
            "label": "Descending Speed",
            "value": "1.5m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ancient Ankh",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-04_876d3b3d.png",
        "description": "Fire an Ankh to launch up enemies within its radius towards the center",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Pull-In Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Pull-In Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Bouncing Range",
            "value": "7m spherical radius",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Moonlight Hook",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-05_82c92037.png",
        "description": "Launch a frontal grappling hook that pulls Moon Knight towards it",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Grappling Hook Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Grappling Hook Length",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "21.5m/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Rising Leap",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-06_f894ebcd.png",
        "description": "Perform a double jump",
        "stats": [
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Moon Blade",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-07_565479e3.png",
        "description": "Launch forward a Moon Blade that can bounce between enemies and Ankhs, dealing damage to enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 30m, decreasing to 50% at 50m",
            "unit": ""
          },
          {
            "label": "Maximum Bounce Distance",
            "value": "7m",
            "unit": ""
          },
          {
            "label": "Maximum Number of Bounces",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Damage Falloff Per Bounce",
            "value": "-30%",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "25, up to a max of 75 Bonus Health",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Triple Eclipse",
        "key": "V",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0n19dqb03eafq/skills/duelist-08_77b63918.png",
        "description": "Perform a combo with his truncheon, and the third strike will launch up the enemy hit slightly",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3m",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Luminous Moon",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-26wq9lvvt43cn/avatar_222c466c.png",
        "anchorIds": [
          "hawkeye",
          "cloak-and-dagger"
        ],
        "memberIds": [
          "hawkeye",
          "cloak-and-dagger",
          "moon-knight"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-0n19dqb03eafq/base_99966870.png",
            "description": "Base Effect: Enter Phased state and dash forward. Upon concluding, emit a Light Energy Healing Wave that heals Moon Knight and nearby allies.\nEnhanced Effect: When teaming up with Cloak & Dagger, the dash distance increases, and the Light Energy Healing Wave boasts a larger radius and stronger healing output.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12",
                "unit": ""
              },
              {
                "label": "Dash Duration",
                "value": "0.35s",
                "unit": ""
              },
              {
                "label": "Dashing Speed",
                "value": "50 m/s",
                "unit": ""
              },
              {
                "label": "Phased Duration",
                "value": "0.35s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "55",
                "unit": ""
              },
              {
                "label": "Healing Range",
                "value": "5m radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-0n19dqb03eafq/base_99966870.png",
            "description": "Base Effect: Enter Phased state and dash forward. Upon concluding, emit a Light Energy Healing Wave that heals Moon Knight and nearby allies.\nEnhanced Effect: When teaming up with Cloak & Dagger, the dash distance increases, and the Light Energy Healing Wave boasts a larger radius and stronger healing output.",
            "stats": [
              {
                "label": "Dash Duration",
                "value": "0.35s",
                "unit": ""
              },
              {
                "label": "Phased Duration",
                "value": "0.35s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "65, gains a 3s healing effect of 20 Health/s after leaving the Phased state",
                "unit": ""
              },
              {
                "label": "Healing Range",
                "value": "8m radius",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Blood Moon",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1a68bjjit9agr/avatar_ab8bf532.png",
        "anchorIds": [
          "moon-knight"
        ],
        "memberIds": [
          "moon-knight",
          "elsa-bloodstone"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1a68bjjit9agr/base_a8a7cde8.png",
            "description": "Base Effect: Deploy an Ankh Trap. Upon triggering, an Ankh materializes at the location, while summoning a single Talon of Khonshu to Launch enemies toward the trap's center.\nEnhanced Effect: When teaming up with Elsa Bloodstone, triggering the trap summons multiple Talons of Khonshu to bombard the area.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15",
                "unit": ""
              },
              {
                "label": "Trap Health",
                "value": "100",
                "unit": ""
              },
              {
                "label": "Ankh Health",
                "value": "125",
                "unit": ""
              },
              {
                "label": "Time for Trap to Turn Invisible",
                "value": "1s",
                "unit": ""
              },
              {
                "label": "Talons of Khonshu Range",
                "value": "5m radius",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "70",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1a68bjjit9agr/base_a8a7cde8.png",
            "description": "Base Effect: Deploy an Ankh Trap. Upon triggering, an Ankh materializes at the location, while summoning a single Talon of Khonshu to Launch enemies toward the trap's center.\nEnhanced Effect: When teaming up with Elsa Bloodstone, triggering the trap summons multiple Talons of Khonshu to bombard the area.",
            "stats": [
              {
                "label": "Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "Talons of Khonshu Generated",
                "value": "3",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "namor": {
    "id": "namor",
    "pageId": "14srzf1eun6qj",
    "pageUrl": "https://www.marvelrivals.com/heroes/14srzf1eun6qj/",
    "variants": [
      {
        "index": 0,
        "label": "Namor",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Trident of Neptune",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/14srzf1eun6qj/skills/duelist-01_bc980d2a.png",
        "description": "Throw the trident forward, reducing Aquatic Dominion's cooldown upon enemy impact. Critical hits cause Monstro Spawn to enter a berserk state, gaining increased Attack Speed",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile with an arced trajectory",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "80",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.09 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Infinite",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          },
          {
            "label": "Aquatic Dominion Charge Per Hit",
            "value": "0.13",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Horn of Proteus",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/14srzf1eun6qj/skills/duelist-02_94b5c246.png",
        "description": "Summon Giganto to leap atop enemies within range, disabling their mobility abilities",
        "stats": [
          {
            "label": "Casting",
            "value": "Cylindrical Spell Field",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with an inner circle radius of 3.5m, an outer circle radius of 9m, and a height of 3m",
            "unit": ""
          },
          {
            "label": "Hit Delay",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Inner Circle Damage: 500; Outer Circle Damage: 180",
            "unit": ""
          },
          {
            "label": "Immobilize Duration",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Blessing of the Deep",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/14srzf1eun6qj/skills/duelist-03_a07b2994.png",
        "description": "Summon a protective barrier while flying upwards",
        "stats": [
          {
            "label": "Vertical Moving Distance",
            "value": "7m",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "20s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Aquatic Dominion",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/14srzf1eun6qj/skills/duelist-04_4cc11e60.png",
        "description": "Summon a Monstro Spawn that can autonomously attack enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Arced Trajectory (Summon Monstro Spawn), Direct Hit (Monstro Spawn)",
            "unit": ""
          },
          {
            "label": "Projectile Speed (summon Monstro Spawn)",
            "value": "30 m/s",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Maximum Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Health",
            "value": "125",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Attack Range",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Maximum Quantity",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Default Charging Speed",
            "value": "0.1/s",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Fire Rate",
            "value": "2 rounds per second",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Damage",
            "value": "18",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 50% at 40m",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Fire Rate",
            "value": "5 rounds per second",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Damage",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Monstro Spawn Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 50% at 40m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Wrath of the Seven Seas",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/14srzf1eun6qj/skills/duelist-05_0ce9d6e9.png",
        "description": "Launch the trident forward to damage nearby enemies, then direct all Monstro Spawn to perform an enhanced attack on the nearest hit enemy. When the trident hits an enemy, Monstro Spawn to enter a berserk state, gaining increased Attack Speed",
        "stats": [
          {
            "label": "Casting",
            "value": "Arced projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Spell Field Damage Falloff",
            "value": "50% falloff at 3m",
            "unit": ""
          },
          {
            "label": "Enhanced Monstro Spawn Projectile Damage",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Enhanced Monstro Spawn Projectile Speed",
            "value": "120 m/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Gamma Monstro",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-2dtihs4hzomix/avatar_14e4f16e.png",
        "anchorIds": [
          "hulk-bruce-banner"
        ],
        "memberIds": [
          "hulk-bruce-banner",
          "iron-man",
          "namor"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-14srzf1eun6qj/base_48dd36bd.png",
            "description": "Base Effect: Summon an extra Gamma Monstro that continuously damages the nearest enemy. Upon landing critical hits, the Gamma Monstro gains increased Attack Speed. Hitting an enemy with Wrath of the Seven Seas prompts it to fire a powerful beam.\nEnhanced Effect: When teaming up with Hulk, casting Blessing of the Deep creates a water barrier infused with Gamma energy. Standing inside accelerates the Gamma Monstro cooldown and grants it a Damage Boost.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "25",
                "unit": ""
              },
              {
                "label": "Gamma Monstro Attack Interval",
                "value": "0.1s per use",
                "unit": ""
              },
              {
                "label": "Gamma Monstro Attack Damage",
                "value": "5.5 per hit",
                "unit": ""
              },
              {
                "label": "Gamma Monstro Damage Growth Rate Over Time",
                "value": "10% per second",
                "unit": ""
              },
              {
                "label": "Gamma Monstro Health",
                "value": "150",
                "unit": ""
              },
              {
                "label": "Gamma Monstro Frenzy Attack Damage",
                "value": "3.5",
                "unit": ""
              },
              {
                "label": "Gamma Monstro Frenzy Attack Interval",
                "value": "0.05",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wbd16jct7y3-14srzf1eun6qj/base_48dd36bd.png",
            "description": "Base Effect: Summon an extra Gamma Monstro that continuously damages the nearest enemy. Upon landing critical hits, the Gamma Monstro gains increased Attack Speed. Hitting an enemy with Wrath of the Seven Seas prompts it to fire a powerful beam.\nEnhanced Effect: When teaming up with Hulk, casting Blessing of the Deep creates a water barrier infused with Gamma energy. Standing inside accelerates the Gamma Monstro cooldown and grants it a Damage Boost.",
            "stats": [
              {
                "label": "Cooldown Recovery Speed Boost",
                "value": "200%",
                "unit": ""
              },
              {
                "label": "Gamma Octopus Damage Boost Rate",
                "value": "25%",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Chilling Charisma",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-1zvubw4gcz9v9/avatar_f2e807d3.png",
        "anchorIds": [
          "luna-snow"
        ],
        "memberIds": [
          "luna-snow",
          "emma-frost",
          "namor"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-14srzf1eun6qj/base_a0f09a3f.png",
            "description": "Base Effect: Gain a new ability to summon a Frost Tide forward. The wave damages, Pushes Back, and inflicts a Slow on all enemies hit.\nEnhanced Effect: When teaming up with Luna Snow, the Frost Tide gains 1 charge and crashes down upon reaching its maximum range, dealing area damage and Slowing enemies caught near the endpoint.",
            "stats": [
              {
                "label": "Frost Tide Damage",
                "value": "75",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "25% for 2s",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Frost Tide Movement Speed",
                "value": "17.5m/s",
                "unit": ""
              },
              {
                "label": "Frost Tide Max Travel Time",
                "value": "1s",
                "unit": ""
              },
              {
                "label": "Frost Tide Range",
                "value": "6m wide, 3m tall",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "replace Namor's Monstro Spawn with Frozen Spawn. The Frozen Spawn attacks apply a 15% slow effect on hit, lasting 1s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2medpbnf8yfaj-14srzf1eun6qj/base_a0f09a3f.png",
            "description": "Base Effect: Gain a new ability to summon a Frost Tide forward. The wave damages, Pushes Back, and inflicts a Slow on all enemies hit.\nEnhanced Effect: When teaming up with Luna Snow, the Frost Tide gains 1 charge and crashes down upon reaching its maximum range, dealing area damage and Slowing enemies caught near the endpoint.",
            "stats": [
              {
                "label": "Frost Wave Damage at Max Distance",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "40% for 2s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "nightcrawler": {
    "id": "nightcrawler",
    "pageId": "2mpwiwa9ct6hn",
    "pageUrl": "https://www.marvelrivals.com/heroes/2mpwiwa9ct6hn/",
    "variants": [
      {
        "index": 0,
        "label": "Nightcrawler",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Forged Brimstone",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2mpwiwa9ct6hn/skills/strategist-01_0a6e990c.png",
        "description": "Toss 3 consecutive grenades forward that explode on impact, damaging enemies while healing allies.",
        "stats": [
          {
            "label": "Damage",
            "value": "10 on impact, 15 in the spell field",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.9s per 3 shots",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "10 on impact, 30 in the spell field",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Three-Sword Style",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2mpwiwa9ct6hn/skills/strategist-02_c55c3ad6.png",
        "description": "Strike forward with continuous thrusts using two cutlasses and the Hopesword. Can deal critical damage.",
        "stats": [
          {
            "label": "Maximum Energy",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "20/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "10/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "11 per thrust",
            "unit": ""
          },
          {
            "label": "Critical Damage",
            "value": "150%",
            "unit": ""
          },
          {
            "label": "Maximum Range",
            "value": "7m",
            "unit": ""
          },
          {
            "label": "Thrust Frequency",
            "value": "9 thrusts/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Swift Intervention",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2mpwiwa9ct6hn/skills/strategist-03_4e6b2bc1.png",
        "description": "Target an ally and teleport to their side, granting them a one-time heal, Healing Boost, and Healing Over Time.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 12s to recharge.",
            "unit": ""
          },
          {
            "label": "Interval Between Uses",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Maximum Targeting Range",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Instant Healing to Ally",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Healing Over Time to Self and Ally",
            "value": "25/sec for 4 seconds",
            "unit": ""
          },
          {
            "label": "Healing Boost",
            "value": "20% for 4s",
            "unit": ""
          },
          {
            "label": "Invincibility Duration",
            "value": "0.5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Smoke Shift",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2mpwiwa9ct6hn/skills/strategist-04_31e7d3f7.png",
        "description": "Mark your starting point with brimstone smoke and dash forward in a spinning slash to deal damage. The dash creates a smoke blast that damages and Launches enemies while healing allies. Can be recast shortly after; the third activation teleports you back to the initial mark.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Slash Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Dash Damage",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Smoke Explosion Damage",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Smoke Healing to Allies",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Slash Range",
            "value": "6m radius",
            "unit": ""
          },
          {
            "label": "Recast Window",
            "value": "4s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Tandem Teleport",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2mpwiwa9ct6hn/skills/strategist-05_d3c26b97.png",
        "description": "Send an invitation to an ally. Upon confirmation, teleport to their side and pull them back to your original location, granting both instant Healing and Healing Over Time.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Maximum Select Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Instant Healing to Ally",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Healing Over Time Amount",
            "value": "25/sec for 4 seconds",
            "unit": ""
          },
          {
            "label": "Speed Boost",
            "value": "20% for 4s",
            "unit": ""
          },
          {
            "label": "Invincibility Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Maximum Teleport Distance",
            "value": "25m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Crawler Cling",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2mpwiwa9ct6hn/skills/strategist-06_da8b898a.png",
        "description": "Press the Jump key to crawl on vertical surfaces.",
        "stats": [
          {
            "label": "Effect",
            "value": "Can cling to walls and crawl freely.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Phasing Finale",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2mpwiwa9ct6hn/skills/strategist-07_d593cc8d.png",
        "description": "Select a target location to teleport all nearby allies there one by one, granting them Damage Boost and Healing Over Time while creating a Smoke Domain at the destination. Cast again to teleport to and slash all enemies within the Smoke Domain, pulling them to your location.",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "4500",
            "unit": ""
          },
          {
            "label": "Maximum Select Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Teleport Range",
            "value": "20m radius",
            "unit": ""
          },
          {
            "label": "Landing Spread Radius",
            "value": "Vanguards 4m / Duelists 2.5m / Strategists 0.75m",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "20% for 10s",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "200; an additional 200 upon landing after teleportation",
            "unit": ""
          },
          {
            "label": "Healing Over Time Amount",
            "value": "50/sec for 10 seconds",
            "unit": ""
          },
          {
            "label": "Area of Effect Healing",
            "value": "50/sec",
            "unit": ""
          },
          {
            "label": "Enemy Teleport Range",
            "value": "15m radius",
            "unit": ""
          },
          {
            "label": "Second-Stage Damage",
            "value": "60",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Protective Siblings",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2mpwiwa9ct6hn-0arjd4dso01gy/avatar_e27d0aeb.png",
        "anchorIds": [
          "nightcrawler",
          "rogue"
        ],
        "memberIds": [
          "nightcrawler",
          "rogue"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2mpwiwa9ct6hn-0arjd4dso01gy/base_697c9274.png",
            "description": "Base Effect: Rogue infuses Nightcrawler with Chronovium Power. Upon activation, briefly vanish, and the energy radiates outward from your vanishing point, damaging enemies and healing allies. After a short delay, reappear above your original location, slamming down with three swords to deal secondary damage to enemies in range.\nEnhanced Effect: When teaming up with Rogue, the Chronovium Power is recalled after the downward thrust. The recall heals allies, damages enemies, and Launches enemies toward you.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "15",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Range",
                "value": "5m radius",
                "unit": ""
              },
              {
                "label": "Slam Down Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "Slam Down Range",
                "value": "3m radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2mpwiwa9ct6hn-0arjd4dso01gy/enhanced_97a26467.png",
            "description": "Base Effect: Rogue infuses Nightcrawler with Chronovium Power. Upon activation, briefly vanish, and the energy radiates outward from your vanishing point, damaging enemies and healing allies. After a short delay, reappear above your original location, slamming down with three swords to deal secondary damage to enemies in range.\nEnhanced Effect: When teaming up with Rogue, the Chronovium Power is recalled after the downward thrust. The recall heals allies, damages enemies, and Launches enemies toward you.",
            "stats": [
              {
                "label": "Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Range",
                "value": "8m radius",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Hope & Soul",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2mpwiwa9ct6hn-28nlw6cpjo8pz/avatar_02e17111.png",
        "anchorIds": [
          "nightcrawler"
        ],
        "memberIds": [
          "nightcrawler",
          "magik"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2mpwiwa9ct6hn-28nlw6cpjo8pz/base_cb77700e.png",
            "description": "Base Effect: Magik empowers Nightcrawler with Limbo's demonic magic. Each spatial warp (all 3 stages of Smoke Shift, both stages of Tandem Teleport, or the single stage of Swift Intervention) generates a spell field that damages enemies and heals allies.\nEnhanced Effect: When teaming up with Magik, every warp also coalesces demonic armor, granting Bonus Health.",
            "stats": [
              {
                "label": "Damage",
                "value": "10",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Range",
                "value": "8m radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2mpwiwa9ct6hn-28nlw6cpjo8pz/enhanced_cb77700e.png",
            "description": "Base Effect: Magik empowers Nightcrawler with Limbo's demonic magic. Each spatial warp (all 3 stages of Smoke Shift, both stages of Tandem Teleport, or the single stage of Swift Intervention) generates a spell field that damages enemies and heals allies.\nEnhanced Effect: When teaming up with Magik, every warp also coalesces demonic armor, granting Bonus Health.",
            "stats": [
              {
                "label": "Bonus Health",
                "value": "25",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "peni-parker": {
    "id": "peni-parker",
    "pageId": "3d57v7spb7z92",
    "pageUrl": "https://www.marvelrivals.com/heroes/3d57v7spb7z92/",
    "variants": [
      {
        "index": 0,
        "label": "Peni Parker",
        "role": "Vanguard",
        "health": "650",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Cyber-Web Cluster",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3d57v7spb7z92/skills/vanguard-01_9123c3f7.png",
        "description": "Launch forward a Cyber-Web Cluster",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire, delayed projectile that is accompanied by a spell field",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "1.5m spherical radius",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "4 rounds per second",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Projectile Damage: 15; Spell Field Damage: 12",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spider-Sweeper",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3d57v7spb7z92/skills/vanguard-02_646c451f.png",
        "description": "Enhance the SP//dr suit, launching up enemies in its path and deploying Arachno-Mines, Spider-Drones, and Cyber-Webs repeatedly",
        "stats": [
          {
            "label": "Casting",
            "value": "Enhancement",
            "unit": ""
          },
          {
            "label": "Sweep Range",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Spider-Drone Generation Interval",
            "value": "0.5s",
            "unit": ""
          },
          {
            "label": "Arachno-Mine Attack Interval",
            "value": "0.7s",
            "unit": ""
          },
          {
            "label": "Maximum Arachno-Mine Quantity",
            "value": "7",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "4m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Sweep Attack Damage: 60",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Gain 450 Bonus Health and a 70% Movement Boost",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Bionic Spider-Nest",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3d57v7spb7z92/skills/vanguard-03_61f853f3.png",
        "description": "Generate a Bionic Spider-Nest at a targeted area, periodically spawning Spider-Drones and creating Cyber-Webs. While in the Cyber-Web, Peni gains Healing Over Time and a Movement Boost. Excess healing converts into Bonus Health. Spider-Drones inflict a Slow effect on hit, which can stack and refresh its effect period with multiple hits",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Spider-Nest Health",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "12m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Each Spider-Drone inflicts 40 damage",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Two Spider-Drones are generated every 3s, slows hit enemies by 8% for 2s, each hit stacks the effect and resets the slow period, stacking up to 40%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Arachno-Mine",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3d57v7spb7z92/skills/vanguard-04_0f4bea7d.png",
        "description": "Deploy Arachno-Mines that can be concealed within the confines of a Cyber-Web",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "4 charges, with each charge taking 4s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cyber-Bond",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3d57v7spb7z92/skills/vanguard-05_f81fa146.png",
        "description": "Shoot a web strand that links to the targeted area or Cyber-Web. If stretched too far, it will trigger a pullback",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Pull-Back Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Maximum Cyber-Bond Distance",
            "value": "19m, with the possibility to exceed this distance if descending",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100m/s",
            "unit": ""
          },
          {
            "label": "Minimum Dash Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Maximum Dash Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Wall Crawl",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3d57v7spb7z92/skills/vanguard-06_f178e0d9.png",
        "description": "HOLD Jump to crawl on vertical surfaces",
        "stats": [
          {
            "label": "Wall-Crawling Speed",
            "value": "7.2m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cyber-Web Snare",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3d57v7spb7z92/skills/vanguard-07_787e5d5e.png",
        "description": "Cast webbing that applies a Web-Tracer and Slows enemies. Hitting an enemy with a Web-Tracer again Immobilizes them. Hitting the environment creates a Cyber-Web. While in the Cyber-Web, Peni gains Healing Over Time and a Movement Boost. Excess healing converts into Bonus Health",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 3s to recharge",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Web-Tracer Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "If an enemy with a Web-Tracer is hit by the snare again, they will be Immobilized for 0.7s",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "While trapped in the Cyber-Web, Peni Parker receives 25 healing per second. Any excess healing is converted into Bonus Health, up to a maximum of 150 Health, and grants a 25% Movement Boost",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Vibranium Mech",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-03kacngf2fr99/avatar_d4dd754d.png",
        "anchorIds": [
          "black-panther"
        ],
        "memberIds": [
          "black-panther",
          "black-cat",
          "peni-parker"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-3d57v7spb7z92/base_088890be.png",
            "description": "Base Effect: Upon activation, briefly grants Cyber-Web Clusteran Attack Speedand DamageBoost.\nEnhanced Effect: When teaming up with Black Panther, activating the ability deploys a frontal Vibranium Shield, while reducing the Vibranium Energy cost of Cyber-Web Cluster.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Barrier Health",
                "value": "300",
                "unit": ""
              },
              {
                "label": "Attack Interval",
                "value": "0.18s per shot",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2se8196a55ypo-3d57v7spb7z92/base_088890be.png",
            "description": "Base Effect: Upon activation, briefly grants Cyber-Web Clusteran Attack Speedand DamageBoost.\nEnhanced Effect: When teaming up with Black Panther, activating the ability deploys a frontal Vibranium Shield, while reducing the Vibranium Energy cost of Cyber-Web Cluster.",
            "stats": [
              {
                "label": "Barrier Health",
                "value": "400",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Rocket Network",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-109bxrqivqg25/avatar_b4d78123.png",
        "anchorIds": [
          "rocket-raccoon"
        ],
        "memberIds": [
          "rocket-raccoon",
          "mister-fantastic",
          "peni-parker"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-3d57v7spb7z92/base_8d6eca2f.png",
            "description": "Base Effect: Deploy an Armored Spider-Nestthat periodically drops Spider-Dronesand Armor Packsthat grant Bonus Health.\nEnhanced Effect: When teaming up with Rocket Raccoon, the Armored Spider-Nestpassively regenerates its own Health. Furthermore, Rocket's B.R.B.will generate Cyber-Webs, and spawn both Spider-Dronesand Arachno-Mines.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "25s",
                "unit": ""
              },
              {
                "label": "Spider-Nest Health",
                "value": "200",
                "unit": ""
              },
              {
                "label": "Armor Pack Generate Interval",
                "value": "3s",
                "unit": ""
              },
              {
                "label": "Bonus Health from Armor Pack",
                "value": "45",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-3d57v7spb7z92/base_8d6eca2f.png",
            "description": "Base Effect: Deploy an Armored Spider-Nestthat periodically drops Spider-Dronesand Armor Packsthat grant Bonus Health.\nEnhanced Effect: When teaming up with Rocket Raccoon, the Armored Spider-Nestpassively regenerates its own Health. Furthermore, Rocket's B.R.B.will generate Cyber-Webs, and spawn both Spider-Dronesand Arachno-Mines.",
            "stats": [
              {
                "label": "Spider-Drone Self Healing",
                "value": "25",
                "unit": ""
              },
              {
                "label": "Spider-Drone Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "Spider-Drone Generate Interval",
                "value": "8s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "phoenix": {
    "id": "phoenix",
    "pageId": "3jcs8kuv4wzpi",
    "pageUrl": "https://www.marvelrivals.com/heroes/3jcs8kuv4wzpi/",
    "variants": [
      {
        "index": 0,
        "label": "Phoenix",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Cosmic Flames",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3jcs8kuv4wzpi/skills/duelist-01_402f361c.png",
        "description": "Launch a fiery projectile forward, applying 1 Spark to enemies hit. Critical hits apply 2 Sparks. At 3 Sparks, Phoenix triggers a fiery explosion that applies 1 Spark to enemies around and briefly grants Phoenix Bonus Health. Sparks from explosions will not stack within a brief period",
        "stats": [
          {
            "label": "Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 65% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.435s per round",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Apply 1 Spark to enemies hit. Critical hits apply 2 Sparks. At 3 Sparks, Phoenix triggers a fiery explosion that applies 1 Spark to enemies around. Sparks from explosions will not stack within a brief period.",
            "unit": ""
          },
          {
            "label": "Explosion Direct Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Explosion Range Damage",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "4m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Self Bonus Health After the Explosion",
            "value": "5/s for 4 s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Psionic Detonation",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3jcs8kuv4wzpi/skills/duelist-02_826b9b98.png",
        "description": "Mark a targeted area with psionic energy, followed by a series of fiery explosions. The first blast Stuns enemies, while the subsequent two explosions inflict Slow. Applies 1 Spark to enemies hit",
        "stats": [
          {
            "label": "Target Explosion Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Target Explosion Range",
            "value": "A cylindrical spell field with a 2m radius and a height of 4m.",
            "unit": ""
          },
          {
            "label": "Subsequent Explosion Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Subsequent Explosion Range",
            "value": "A cylindrical spell field with a 3m radius and a height of 6m.",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The first blast Stuns enemies, while the subsequent two explosions inflict Slow.",
            "unit": ""
          },
          {
            "label": "Stun Duration",
            "value": "0.3s",
            "unit": ""
          },
          {
            "label": "Slow Effect",
            "value": "Inflict 30% Slow for 2 seconds.",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Dark Ascent",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3jcs8kuv4wzpi/skills/duelist-03_c36f2350.png",
        "description": "Merge with the Phoenix, entering a state of free flight. Gain a Movement Boost",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Enter a state of free flight within the duration. Gain a 50% Movement Boost",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "1200",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "400/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery",
            "value": "120/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Telepathic Illusion",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3jcs8kuv4wzpi/skills/duelist-04_ac3104d6.png",
        "description": "Leave behind an illusion and instantly teleport in the desired direction, followed by detonating the illusion. Enemies hit are applied with 1 Spark",
        "stats": [
          {
            "label": "Dash Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Detonation Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Detonation Range",
            "value": "3m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The detonation applies 1 Spark to enemies hit.",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Endsong Inferno",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3jcs8kuv4wzpi/skills/duelist-05_f1013d13.png",
        "description": "Soar into the sky with the Phoenix and crash down onto a selected area, dealing devastating damage to enemies while creating a shockwave that destroys enemy summons, shields, and any Bonus Health. Enemies hit by the explosion spell field are applied with 2 Sparks; enemies hit by the shockwave are applied with 1 Spark",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Explosion Damage",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "10m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Shockwave Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Summons' Health",
            "value": "500",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The shockwave destroys enemy summons, shields, and any Bonus Health. Enemies hit by the explosion spell field are applied with 2 Sparks; enemies hit by the shockwave are applied with 1 Spark.",
            "unit": ""
          },
          {
            "label": "Self Healing Amount",
            "value": "250",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Circle of Life",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3srgsedhnqwpy/avatar_c08d79ad.png",
        "anchorIds": [
          "hela"
        ],
        "memberIds": [
          "hela",
          "gorr-the-god-butcher",
          "phoenix"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3jcs8kuv4wzpi/base_4e792e48.png",
            "description": "Base Effect: The cooldown of Psionic Detonation is reduced. Phoenix Netherfire replaces Psionic Detonation and applies a Telekinetic Mark to the targeted location. Upon hitting, it triggers an initial small explosion that briefly Stuns enemies, followed by two larger explosions. Every single blast inflicts Sparks onto the enemies.\nEnhanced Effect: When teaming up with Hela, every blast in the sequence applies multiple stacks of Sparks to enemies caught within.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "First Spell Field Damage",
                "value": "20",
                "unit": ""
              },
              {
                "label": "2nd & 3rd Spell Field Damage",
                "value": "20",
                "unit": ""
              },
              {
                "label": "Stun Duration",
                "value": "0.3s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3jcs8kuv4wzpi/base_4e792e48.png",
            "description": "Base Effect: The cooldown of Psionic Detonation is reduced. Phoenix Netherfire replaces Psionic Detonation and applies a Telekinetic Mark to the targeted location. Upon hitting, it triggers an initial small explosion that briefly Stuns enemies, followed by two larger explosions. Every single blast inflicts Sparks onto the enemies.\nEnhanced Effect: When teaming up with Hela, every blast in the sequence applies multiple stacks of Sparks to enemies caught within.",
            "stats": [
              {
                "label": "Ember Stacks Added Per Hit",
                "value": "2",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Telekinetic Beatdown",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0arjd4dso01gy/avatar_e27d0aeb.png",
        "anchorIds": [
          "phoenix",
          "rogue"
        ],
        "memberIds": [
          "phoenix",
          "rogue"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0arjd4dso01gy/base_547b347d.png",
            "description": "Base Effect: Fire a telekinetic shockwave forward. If it lands, the Phoenix Force rushes the enemy and delivers a powerful punch. If there are other targets nearby, the Phoenix Force rapidly blinks between them to strike them as well, inflicting Sparks on each victim while healing Phoenix.\nEnhanced Effect: When Phoenix teams up with Rogue, the Phoenix Force applies one additional Spark per strike, restores more Health to Phoenix, and can strike more times.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "10s",
                "unit": ""
              },
              {
                "label": "Direct Hit Damage",
                "value": "55",
                "unit": ""
              },
              {
                "label": "Bounce Damage",
                "value": "55",
                "unit": ""
              },
              {
                "label": "Bounce Spell Field Detection Range",
                "value": "8m radius",
                "unit": ""
              },
              {
                "label": "Self Health Recovery",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Spark Stacks Added Per Hit",
                "value": "1",
                "unit": ""
              },
              {
                "label": "Maximum Number of Bounces",
                "value": "3",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0arjd4dso01gy/base_547b347d.png",
            "description": "Base Effect: Fire a telekinetic shockwave forward. If it lands, the Phoenix Force rushes the enemy and delivers a powerful punch. If there are other targets nearby, the Phoenix Force rapidly blinks between them to strike them as well, inflicting Sparks on each victim while healing Phoenix.\nEnhanced Effect: When Phoenix teams up with Rogue, the Phoenix Force applies one additional Spark per strike, restores more Health to Phoenix, and can strike more times.",
            "stats": [
              {
                "label": "Spark Stacks Added on Hit",
                "value": "2",
                "unit": ""
              },
              {
                "label": "Maximum Number of Bounces",
                "value": "4",
                "unit": ""
              },
              {
                "label": "Self Healing Amount",
                "value": "65",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "psylocke": {
    "id": "psylocke",
    "pageId": "0igyncbe3223v",
    "pageUrl": "https://www.marvelrivals.com/heroes/0igyncbe3223v/",
    "variants": [
      {
        "index": 0,
        "label": "Psylocke",
        "role": "Duelist",
        "health": "150+100 Regenerative Shield",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Psionic Crossbow",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igyncbe3223v/skills/duelist-01_a26c1d1c.png",
        "description": "Unleash bolts with psionic crossbows to damage enemies and reduce the cooldowns of all her abilities",
        "stats": [
          {
            "label": "Casting",
            "value": "Double projectile with spread",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "11 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 8m, decreasing to 70% at 30m",
            "unit": ""
          },
          {
            "label": "Bullets Fired Each Cast",
            "value": "4",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "0.2m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "The firing interval between shots is 0.2s, with an interval of 0.6s between each round of shooting",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "16",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          },
          {
            "label": "Critical Damage",
            "value": "150%",
            "unit": ""
          },
          {
            "label": "Cooldown Reduction on Hit",
            "value": "0.3s per hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Dance of the Butterfly",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igyncbe3223v/skills/duelist-02_02afb85f.png",
        "description": "Slash nearby enemies with a psionic katana, dealing massive damage",
        "stats": [
          {
            "label": "Range",
            "value": "10m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "-15%",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "2 hits per second",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "160 damage per hit",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Psylocke will slash a random enemy, giving priority to the one who has been hit the least",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Psi-Blade Dash",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igyncbe3223v/skills/duelist-03_108571b7.png",
        "description": "Dash forward and slice through enemies along the path with psionic blades",
        "stats": [
          {
            "label": "Average Speed",
            "value": "43 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Casting this ability will automatically recall the Wing Shurikens. The shurikens will first travel to Psylocke's starting position before returning to her",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Psychic Stealth",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igyncbe3223v/skills/duelist-04_dac5f70f.png",
        "description": "Enter stealth and gain a Movement Boost",
        "stats": [
          {
            "label": "Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "50%",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "When attacked while in stealth, Psylocke will remain in stealth but will briefly become visible for a short duration",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Wing Shurikens",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igyncbe3223v/skills/duelist-05_e6447526.png",
        "description": "Launch a volley of psionic shurikens that stick to enemies, dealing damage and granting herself Bonus Health. Press again to recall the shurikens",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory.",
            "unit": ""
          },
          {
            "label": "Number of Projectiles",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Recall Window",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "10 bonus health per round",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "When the projectile is recalled, it will move 20m toward the crosshair before returning to Psylocke",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "10 damage per round",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120 m/s",
            "unit": ""
          },
          {
            "label": "Spread Angle",
            "value": "0.86°",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 15m, decreasing to 80% at 25m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "10 per hit",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150 m/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Mental Projection",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-1zvubw4gcz9v9/avatar_110e01e8.png",
        "anchorIds": [
          "psylocke",
          "emma-frost"
        ],
        "memberIds": [
          "psylocke",
          "emma-frost"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-1zvubw4gcz9v9/base_75516afb.png",
            "description": "Base Effect: Create an illusory projection that automatically dashes forward to use Psi-Blade Dash, while Psylocke enters Stealth. If Psylocke attacks, the illusion mimics her strikes.\nEnhanced Effect: When teaming up with Emma Frost, Psylocke's mental powers are elevated, allowing her to reactivate the ability to instantly swap places with her illusion.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Flex Up",
                "value": "0.5",
                "unit": ""
              },
              {
                "label": "Illusion Damage",
                "value": "15%",
                "unit": ""
              },
              {
                "label": "Magnetic Projection Max Duration",
                "value": "3s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-1zvubw4gcz9v9/base_75516afb.png",
            "description": "Base Effect: Create an illusory projection that automatically dashes forward to use Psi-Blade Dash, while Psylocke enters Stealth. If Psylocke attacks, the illusion mimics her strikes.\nEnhanced Effect: When teaming up with Emma Frost, Psylocke's mental powers are elevated, allowing her to reactivate the ability to instantly swap places with her illusion.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "While the illusion exists, reactivate the ability to swap places with the Psionic Illusion, up to once",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Light & Dark Darts",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0k4tfqxvuk48o-26wq9lvvt43cn/avatar_222c466c.png",
        "anchorIds": [
          "hawkeye",
          "cloak-and-dagger"
        ],
        "memberIds": [
          "hawkeye",
          "cloak-and-dagger",
          "psylocke"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-0igyncbe3223v/base_183308b3.png",
            "description": "Base Effect: Unleash a ring of Light Darts in all directions that damage enemies and restore Psylocke's Health upon impact, leaving behind a Shadow Domain. Staying inside the domain for a short time will re-enter Stealth.\nEnhanced Effect: When teaming up with Cloak & Dagger, the radius of the Shadow Domain expands, and each time re-entering Stealth, the Light Darts are fired in all directions again.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Projectile Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "20",
                "unit": ""
              },
              {
                "label": "Field Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Field Range",
                "value": "6m spherical radius",
                "unit": ""
              },
              {
                "label": "Psionic Crossbow Base Damage Per Shot",
                "value": "13",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/26wq9lvvt43cn-0igyncbe3223v/base_183308b3.png",
            "description": "Base Effect: Unleash a ring of Light Darts in all directions that damage enemies and restore Psylocke's Health upon impact, leaving behind a Shadow Domain. Staying inside the domain for a short time will re-enter Stealth.\nEnhanced Effect: When teaming up with Cloak & Dagger, the radius of the Shadow Domain expands, and each time re-entering Stealth, the Light Darts are fired in all directions again.",
            "stats": [
              {
                "label": "Field Range",
                "value": "8m spherical radius",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "rocket-raccoon": {
    "id": "rocket-raccoon",
    "pageId": "1r7dptnv9wuzj",
    "pageUrl": "https://www.marvelrivals.com/heroes/1r7dptnv9wuzj/",
    "variants": [
      {
        "index": 0,
        "label": "Rocket Raccoon",
        "role": "Strategist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Bombard Mode",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1r7dptnv9wuzj/skills/strategist-01_5c6a60e4.png",
        "description": "Fire energy projectiles that deal damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire, delayed projectile",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "17 damage per round",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "180 m/s",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 15m, decreasing to 55% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "12.05 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Repair Mode",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1r7dptnv9wuzj/skills/strategist-02_7d3f1ed4.png",
        "description": "Shoot bouncing spheres to heal allies",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast projectile with delayed impact that also generates a spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount (ally)",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "One-Time Healing Amount",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Healing Amount (self)",
            "value": "20/s",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "One-time healing for allies when projectile hits them，Bouncing Spheres will bounce off surfaces upon contact, with a maximum of 10 bounces. When they approach injured allies, their speed will reduce",
            "unit": ""
          },
          {
            "label": "Projectile Speed Reduction",
            "value": "7 m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "C.y.a.",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1r7dptnv9wuzj/skills/strategist-03_919b5e05.png",
        "description": "Deploy a Cosmic Yarn Amplifier that grants allies a Damage Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted ability that, when activated, summons a creature and detects allies within the area.",
            "unit": ""
          },
          {
            "label": "Damage Boost",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Bonus Health",
            "value": "100/s",
            "unit": ""
          },
          {
            "label": "Bonus Max Health",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "25m radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Summons' Health",
            "value": "800",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "During the ability's duration, linked allies will receive an additional 100 Bonus Health points per second, capping at 150. After breaking the link, this bonus starts to falloff after 1 second at a rate of 75 per/s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4300",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Jetpack Dash",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1r7dptnv9wuzj/skills/strategist-04_4f2bfbc8.png",
        "description": "Dash forward, granting yourself 25 Bonus Health with each cast",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Dash Direction",
            "value": "Crosshair Direction",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2 charges, with each charge taking 10s to recharge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "B.r.b.",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1r7dptnv9wuzj/skills/strategist-05_780f4425.png",
        "description": "Deploy a Battle Rebirth Beacon that revives a fallen ally and periodically produces armor packs and rocket jet packs",
        "stats": [
          {
            "label": "Casting",
            "value": "Summons",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Generate an item every 3s, including Armor Pack and Rocket Boots",
            "unit": ""
          },
          {
            "label": "Maximum Revive Distance",
            "value": "50m",
            "unit": ""
          },
          {
            "label": "Bonus Health from Armor Pack",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "300s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "40s. You can reclaim the beacon by pressing E. When reclaimed, the cooldown will be reduced based on the beacon's remaining health. If you reclaim a full-health beacon, the minimum cooldown will be 5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Wild Crawl",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1r7dptnv9wuzj/skills/strategist-06_0044cf71.png",
        "description": "Hold Space to run on a wall",
        "stats": [
          {
            "label": "Wall-Crawling Speed",
            "value": "8m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Flying Ace",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1r7dptnv9wuzj/skills/strategist-07_af79d87d.png",
        "description": "Hold Space to fall slowly",
        "stats": [
          {
            "label": "Descending Speed",
            "value": "3.5m/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Mammalian Bond",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-2oorwtc594su0/avatar_28c73434.png",
        "anchorIds": [
          "rocket-raccoon",
          "squirrel-girl"
        ],
        "memberIds": [
          "rocket-raccoon",
          "squirrel-girl"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-2oorwtc594su0/base_45e20aa1.png",
            "description": "Base Effect: Tosses out a scattered batch of augmented Vitality Acorns. Acorns that hit the floor can be collected. Whether struck directly or picked up, teammates receive a burst of healing and global cooldown reduction.\nEnhanced Effect: When teaming up with Squirrel Girl, the maximum charge count for this ability is increased.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "2 charges, with each charge taking 20s to recharge.",
                "unit": ""
              },
              {
                "label": "Vitality Acorn Amount",
                "value": "5",
                "unit": ""
              },
              {
                "label": "Vitality Acorn Healing Amount",
                "value": "30 per acorn",
                "unit": ""
              },
              {
                "label": "Ability Cooldown Reduction",
                "value": "0.5s per acorn",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-2oorwtc594su0/base_45e20aa1.png",
            "description": "Base Effect: Tosses out a scattered batch of augmented Vitality Acorns. Acorns that hit the floor can be collected. Whether struck directly or picked up, teammates receive a burst of healing and global cooldown reduction.\nEnhanced Effect: When teaming up with Squirrel Girl, the maximum charge count for this ability is increased.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "3 charges, with each charge taking 20s to recharge.",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Planet X Pals",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3ab3nnuhj0l01-1w5x2xvuh39tq/avatar_b89d0ee0.png",
        "anchorIds": [
          "groot",
          "rocket-raccoon"
        ],
        "memberIds": [
          "groot",
          "rocket-raccoon",
          "star-lord"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-3ab3nnuhj0l01/base_6babe345.png",
            "description": "Base Effect: Converts Bombard Mode to launch Thorny Spores. Upon impact, they deal continuous damage to enemies within the radius while healing and granting Bonus Health to allies.\nEnhanced Effect: When teaming up with Groot, Rocket can ride on Groot's shoulders, and the active duration of the Thorny Spores field is extended.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Spore Fire Rate",
                "value": "0.2s per shot",
                "unit": ""
              },
              {
                "label": "Spore Damage",
                "value": "18 per hit",
                "unit": ""
              },
              {
                "label": "Damage Over Time",
                "value": "5 per round for 1 second",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "20 per round",
                "unit": ""
              },
              {
                "label": "Bonus Health",
                "value": "20 damage per round",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "5m spherical radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "X",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-3ab3nnuhj0l01/base_6babe345.png",
            "description": "Base Effect: Converts Bombard Mode to launch Thorny Spores. Upon impact, they deal continuous damage to enemies within the radius while healing and granting Bonus Health to allies.\nEnhanced Effect: When teaming up with Groot, Rocket can ride on Groot's shoulders, and the active duration of the Thorny Spores field is extended.",
            "stats": [
              {
                "label": "Duration:",
                "value": "4s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "rogue": {
    "id": "rogue",
    "pageId": "0arjd4dso01gy",
    "pageUrl": "https://www.marvelrivals.com/heroes/0arjd4dso01gy/",
    "variants": [
      {
        "index": 0,
        "label": "Rogue",
        "role": "Vanguard",
        "health": "350+275 Regenerative Shield",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Power Surge Punch",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0arjd4dso01gy/skills/vanguard-01_f36b0d80.png",
        "description": "Punch forward with both fists",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The first two strikes deal 40 damage, while the third strike deals 45 damage",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4.5m",
            "unit": ""
          },
          {
            "label": "Attack Speed",
            "value": "The first two strikes: 0.33s/hit; the third strike: 0.73s/hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Defensive Stance",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0arjd4dso01gy/skills/vanguard-02_cff661f9.png",
        "description": "Absorb nearby projectiles and reduce incoming damage; absorbed damage powers up your next Southern Brawl",
        "stats": [
          {
            "label": "Damage Reduction",
            "value": "60%",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "25/s",
            "unit": ""
          },
          {
            "label": "Energy Consumption",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Energy Required to Activate the Ability",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "The reduced damage transforms into backlash energy that powers up the next Southern Brawl.",
            "unit": ""
          },
          {
            "label": "Reduced Damage-Backlash Energy Conversion Ratio",
            "value": "0.6",
            "unit": ""
          },
          {
            "label": "Maximum Backlash Energy",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Maximum Backlash Energy Falloff",
            "value": "20/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Southern Brawl",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0arjd4dso01gy/skills/vanguard-03_f313e1b2.png",
        "description": "While in Defensive Stance, dash forward and slam enemies in front, dealing area damage",
        "stats": [
          {
            "label": "Dash Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Base Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Backlash Energy-Extra Damage Conversion Ratio",
            "value": "0.75",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Launch up the enemies hit",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Chrono Kick Combo",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0arjd4dso01gy/skills/vanguard-04_c67f87b5.png",
        "description": "Dash forward and launch the enemy, entering flight; activate again to Knock Down nearby enemies. Your next two Power Surge Punch attacks become ranged, piercing enemies and granting Bonus Health",
        "stats": [
          {
            "label": "Spell Field Range",
            "value": "Box shaped spell field. Length: 6.5m; Width: 4.5m; Height: 2m",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Launch up the enemy hit, entering flight. The next two Power Surge Punch attacks become ranged, and Chrono Kick Combo can be unleashed again.",
            "unit": ""
          },
          {
            "label": "Maximum Flight Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Knock Down Spell Field Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Knock Down Spell Field Range",
            "value": "6m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "60",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100 m/s",
            "unit": ""
          },
          {
            "label": "Projectile Maximum Flying Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Fatal Attraction",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0arjd4dso01gy/skills/vanguard-05_7bc9010c.png",
        "description": "Dash forward. Press again to unleash a burst of Chronovium Power, dealing continuous damage to nearby foes; after a delay, the energy retracts, pulling all enemies towards Rogue",
        "stats": [
          {
            "label": "Dash Distance",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Dash Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Spreading Spell Field Range",
            "value": "Cylindrical Spell Field with a height of 3m, whose radius will expand to 8m after 0.8s",
            "unit": ""
          },
          {
            "label": "Spreading Spell Field Damage",
            "value": "40/s",
            "unit": ""
          },
          {
            "label": "Retrieve Spell Field Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ability Absorption",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0arjd4dso01gy/skills/vanguard-06_3ccfc324.png",
        "description": "Dash forward to knock down your target and absorb their energy; after absorbing, replace Ability Absorption with one of their abilities or refresh Fatal Attraction. Also absorb Health and stats based on their role",
        "stats": [
          {
            "label": "Dash Distance",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Knock down the target. Rogue becomes Unstoppable during the absorption.",
            "unit": ""
          },
          {
            "label": "Absorption Damage Over Time",
            "value": "30/s",
            "unit": ""
          },
          {
            "label": "Absorption Healing Over Time",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Absorbed Ability Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Boost from Vanguard Ability Absorption",
            "value": "150 Maximum Health",
            "unit": ""
          },
          {
            "label": "Boost from Duelist Ability Absorption",
            "value": "20% Damage Boost",
            "unit": ""
          },
          {
            "label": "Boost from Strategist Ability Absorption",
            "value": "Self healing 20/s",
            "unit": ""
          },
          {
            "label": "Absorption Process",
            "value": "0.75s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "After absorbing, replace Ability Absorption with one of their abilities or refresh Fatal Attraction.",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "25s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Heartbreaker",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0arjd4dso01gy/skills/vanguard-07_20865bb9.png",
        "description": "Continuously absorb Ultimate Ability Energy from nearby enemies and steal stats based on their role",
        "stats": [
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Ultimate Ability Energy Absorption Speed",
            "value": "Absorb 4% of ultimate ability energy per second",
            "unit": ""
          },
          {
            "label": "Maximum Stats Stolen from Vanguards",
            "value": "400 maximum health",
            "unit": ""
          },
          {
            "label": "Maximum Stats Stolen from Duelists",
            "value": "35% damage boost",
            "unit": ""
          },
          {
            "label": "Maximum Stats Stolen from Strategists",
            "value": "Self healing 75/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "8m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "15/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Mr. & Mrs. X",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0fiivwpc3axbz/avatar_03a7f8ee.png",
        "anchorIds": [
          "gambit"
        ],
        "memberIds": [
          "gambit",
          "cyclops",
          "rogue"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0arjd4dso01gy/base_d37dea1f.png",
            "description": "Base Effect: After activation, every attack triggers a kinetic explosion, dealing area damage to surrounding enemies while simultaneously healing nearby allies.\nEnhanced Effect: When teaming up with Gambit, Rogue remains permanently locked in the \"Hearts as One\" state.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "8m spherical radius",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "3+Target's 1% Maximum Health",
                "unit": ""
              },
              {
                "label": "Healing",
                "value": "10",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0arjd4dso01gy/base_d37dea1f.png",
            "description": "Base Effect: After activation, every attack triggers a kinetic explosion, dealing area damage to surrounding enemies while simultaneously healing nearby allies.\nEnhanced Effect: When teaming up with Gambit, Rogue remains permanently locked in the \"Hearts as One\" state.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Permanently maintains the Hearts as One state",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Explosive Entanglement",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-0arjd4dso01gy/avatar_5f59939f.png",
        "anchorIds": [
          "magneto"
        ],
        "memberIds": [
          "magneto",
          "rogue"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-0arjd4dso01gy/base_a6f61863.png",
            "description": "Base Effect: Defensive Stance is fortified. Activating the ability expands a magnetic field, drastically boosting the Damage Reduction ratio of Defensive Stance. Furthermore, all damage absorbed by the field is converted directly into damage for Southern Brawl.\nEnhanced Effect: When teaming up with Magneto, Southern Brawl Knocks back enemies. Extra damage is dealt if they're propelled into a wall.",
            "stats": [
              {
                "label": "Damage Reduction",
                "value": "75%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0wgpqtfwmiobl-0arjd4dso01gy/base_a6f61863.png",
            "description": "Base Effect: Defensive Stance is fortified. Activating the ability expands a magnetic field, drastically boosting the Damage Reduction ratio of Defensive Stance. Furthermore, all damage absorbed by the field is converted directly into damage for Southern Brawl.\nEnhanced Effect: When teaming up with Magneto, Southern Brawl Knocks back enemies. Extra damage is dealt if they're propelled into a wall.",
            "stats": [
              {
                "label": "Wall Collision Bonus Damage",
                "value": "60",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "scarlet-witch": {
    "id": "scarlet-witch",
    "pageId": "20s4uxvi8x721",
    "pageUrl": "https://www.marvelrivals.com/heroes/20s4uxvi8x721/",
    "variants": [
      {
        "index": 0,
        "label": "Scarlet Witch",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Chaos Control",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-01_0db40be5.png",
        "description": "Unleash Chaos Magic on enemies to deal damage and restore Chaos Energy. Concurrently damages any enemies within range bearing a Chaos Magic mark",
        "stats": [
          {
            "label": "Casting",
            "value": "Cylindrical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a radius of 3m and a height of 20m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.1s per hit",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "7.5 per hit",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 90% at 20m",
            "unit": ""
          },
          {
            "label": "Chthonian Burst Recharge Per Hit",
            "value": "0.15 per hit",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Infinite",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Special Effect 1",
            "value": "Attack the nearest enemy within range",
            "unit": ""
          },
          {
            "label": "Special Effect 2",
            "value": "Hitting with Chaos Control charges Chthonian Burst",
            "unit": ""
          },
          {
            "label": "Marked Enemy Pull-In Range",
            "value": "120° cone",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Reality Erasure",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-02_39b5c94c.png",
        "description": "Engage in free-flight while gaining Bonus Health and charging energy. While flying, continuously pull in nearby enemies and inflict Chaos Marks, dealing gradually increasing damage over time. Then, unleash the charged energy to deal massive area damage. Small chance to be immune to incoming damage from enemies within the ultimate's attack range",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "15m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "9999",
            "unit": ""
          },
          {
            "label": "Charge Time",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "Begin to slow down by 1.5s, with the effect gradually increasing to -25% by 3.5s",
            "unit": ""
          },
          {
            "label": "Bonus Health (self)",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "During this period, Scarlet Witch enters a Free-flight state, pulls in nearby enemies (within 15m radius) during cast charge. Max pull speed up to 3m/s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Damage Over Time",
            "value": "50/s, increasing to 80/s over 4s",
            "unit": ""
          },
          {
            "label": "Affected Enemies' Attack Chance",
            "value": "0.5%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Mystic Projection",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-03_ed57f304.png",
        "description": "Enter the Phased state for free-flight. Press again to exit early",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "35%",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Recharge Speed",
            "value": "12s per charge",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "During this period, Scarlet Witch enters the Projection state, can be healed by teammates",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Dark Seal",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-04_d3dc4841.png",
        "description": "Land a hit on a target or the scene, or press again to generate a Force Field. The initial explosion Stuns enemies within range, while continuing to apply a Slow effect for the remaining duration. Continuously inflicts Chaos Marks on enemies within range",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Generation Delay",
            "value": "0.8s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Duration",
            "value": "4.5s",
            "unit": ""
          },
          {
            "label": "Detection Interval",
            "value": "1.25s",
            "unit": ""
          },
          {
            "label": "Initial Explosion Stun Duration",
            "value": "0.3s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "20/s",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "30%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Telekinesis",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-05_4a05e00b.png",
        "description": "Hold Space to fall slowly",
        "stats": [
          {
            "label": "Horizontal Movement Speed",
            "value": "6 m/s",
            "unit": ""
          },
          {
            "label": "Descending Speed",
            "value": "3.5 m/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Chthonian Burst",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-06_4e433e7d.png",
        "description": "Consume Chaos Energy to fire explosive magic missiles, damaging enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120 m/s",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "4",
            "unit": ""
          },
          {
            "label": "Default Charging Speed",
            "value": "0.2/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Scarlet Hex",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-07_6f7dfadd.png",
        "description": "Unleash a shockwave of Chaos Magic forward, dealing damage and applying a Chaos Magic mark to enemies",
        "stats": [
          {
            "label": "CD",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "4m-radius, 20m-long cylindrical field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Chaos Mark",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/20s4uxvi8x721/skills/duelist-08_a7697ca8.png",
        "description": "While the mark is active, using Chaos Control deals damage to marked enemies. Dealing damage to enemies with a Chaos Mark grants Bonus Health",
        "stats": [
          {
            "label": "Damage/health Conversion",
            "value": "25%",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Sorcerers Supreme",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-20s4uxvi8x721/avatar_c67c5b71.png",
        "anchorIds": [
          "doctor-strange"
        ],
        "memberIds": [
          "doctor-strange",
          "scarlet-witch"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-20s4uxvi8x721/base_e1c3ca3e.png",
            "description": "Base Effect: Chthonian Burst is replaced with Mystic Burst upon activation. Hold down the attack button to unleash a rapid, relentless salvo of magical missiles in the target direction.\nEnhanced Effect: When teaming up with Doctor Strange, Scarlet Witch's maximum total Chaos Energy pool increases, and Chaos Control generates energy much faster when attacking.",
            "stats": [
              {
                "label": "Projectile Firing Interval",
                "value": "0.12s/shot",
                "unit": ""
              },
              {
                "label": "Ability Energy",
                "value": "300",
                "unit": ""
              },
              {
                "label": "Natural Recovery Per Second",
                "value": "15",
                "unit": ""
              },
              {
                "label": "Natural Decay Per Second",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Energy Required to Activate",
                "value": "15",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1885sylnb9foa-20s4uxvi8x721/base_e1c3ca3e.png",
            "description": "Base Effect: Chthonian Burst is replaced with Mystic Burst upon activation. Hold down the attack button to unleash a rapid, relentless salvo of magical missiles in the target direction.\nEnhanced Effect: When teaming up with Doctor Strange, Scarlet Witch's maximum total Chaos Energy pool increases, and Chaos Control generates energy much faster when attacking.",
            "stats": [
              {
                "label": "Ability Energy",
                "value": "450",
                "unit": ""
              },
              {
                "label": "Natural Recovery Per Second",
                "value": "22.5",
                "unit": ""
              },
              {
                "label": "Natural Decay Per Second",
                "value": "56.5",
                "unit": ""
              },
              {
                "label": "Energy Required to Activate",
                "value": "22.5",
                "unit": ""
              },
              {
                "label": "Charge Per Enemy Detected by Magic Mastery",
                "value": "9",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Hex Fireworks",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-solo/avatar_6861c0a0.png",
        "anchorIds": [
          "gambit",
          "scarlet-witch",
          "jubilee"
        ],
        "memberIds": [
          "gambit",
          "scarlet-witch",
          "jubilee"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/20s4uxvi8x721-solo/base_36a98725.png",
            "description": "Base Effect: Infuse firework energy into the Dark Seal forcefield, turning it into a Plasmoid Seal, allowing for a secondary blast. After expanding the Plasmoid Seal, pressing the E key again while it persists will detonate the fireworks, dealing damage and inflicting Vulnerability.\nEnhanced Effect: When teaming up with Jubilee, Scarlet Witch receives constant healing from the firework energy while using Mystic Projection.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Explosion Damage",
                "value": "40",
                "unit": ""
              },
              {
                "label": "Vulnerability",
                "value": "15%",
                "unit": ""
              },
              {
                "label": "Vulnerability Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Explosion Range",
                "value": "6m spherical radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Shift",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/20s4uxvi8x721-solo/base_36a98725.png",
            "description": "Base Effect: Infuse firework energy into the Dark Seal forcefield, turning it into a Plasmoid Seal, allowing for a secondary blast. After expanding the Plasmoid Seal, pressing the E key again while it persists will detonate the fireworks, dealing damage and inflicting Vulnerability.\nEnhanced Effect: When teaming up with Jubilee, Scarlet Witch receives constant healing from the firework energy while using Mystic Projection.",
            "stats": [
              {
                "label": "Healing Amount",
                "value": "30/sec",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "spider-man": {
    "id": "spider-man",
    "pageId": "0lnmr1uivtdwz",
    "pageUrl": "https://www.marvelrivals.com/heroes/0lnmr1uivtdwz/",
    "variants": [
      {
        "index": 0,
        "label": "Spider-Man",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Spider-Power",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-01_e628684f.png",
        "description": "Swing fists forward to strike, dealing extra damage to the enemy with a Spider-Tracer",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "The default attack is a punch, but after landing two consecutive punches, the next attack will be a flying kick",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.37s per punch",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.82s per kick",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Web-Cluster",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-02_16dc3f08.png",
        "description": "Shoot a Web-Cluster that deals damage and attaches a Spider-Tracer to the hit enemy",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Recharge Speed",
            "value": "2s per shot",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120 m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "30",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 50% at 40m",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Spider-Tracer Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Spider-Tracer Damage",
            "value": "45",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spectacular Spin",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-03_7da56b91.png",
        "description": "Launch Web-Clusters all around to damage and Stun enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "2.4s",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.08s per hit",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "15 damage per hit",
            "unit": ""
          },
          {
            "label": "Bonus Health (self)",
            "value": "250",
            "unit": ""
          },
          {
            "label": "Slow Effect",
            "value": "-3% per hit",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Hits Required to Stun",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Stun Duration",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "2800",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Striking an enemy applies a stacking Slow effect, and after reaching a certain number of stacks, the enemy will be Stunned",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Web-Swing",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-04_23fb6ebf.png",
        "description": "Shoot a strand of webbing to swing.",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Maximum Webbing Length",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Recharge Speed",
            "value": "6s per charge",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Get Over Here!",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-05_78f92a7b.png",
        "description": "Shoot webbing to reel in the hit enemy. If the enemy is tagged with a Spider-Tracer, Spider-Man will get pulled to them instead",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Kicking Distance",
            "value": "24m",
            "unit": ""
          },
          {
            "label": "Kick Damage",
            "value": "55",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Attack enemies marked with a Spider-Tracer, pulling Spider-Man towards them and performing a flying kick",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Amazing Combo",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-06_a03ff52f.png",
        "description": "Launch an enemy upward, dealing extra damage to the enemy with a Spider-Tracer",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "4m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Recharge Speed",
            "value": "6s per charge",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "1s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Thwip and Flip",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-07_43beb287.png",
        "description": "Perform a double jump",
        "stats": [
          {
            "label": "Special Mechanic",
            "value": "Can only be cast again after landing",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spider-Sense",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-08_6a8c42e8.png",
        "description": "Give a warning of enemies that have been around",
        "stats": [
          {
            "label": "Disappearance Time to Trigger Detection",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Wall Crawl",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0lnmr1uivtdwz/skills/duelist-09_8138090f.png",
        "description": "Press Space to wall crawl, and while crawling, left-click to sprint",
        "stats": [
          {
            "label": "Wall-Crawling Speed",
            "value": "3 m/s",
            "unit": ""
          },
          {
            "label": "Sprinting Speed",
            "value": "9 m/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Symbiote Bond",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3srgsedhnqwpy/avatar_9790b45f.png",
        "anchorIds": [
          "venom"
        ],
        "memberIds": [
          "venom",
          "gorr-the-god-butcher",
          "spider-man"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-0lnmr1uivtdwz/base_7ff4a787.png",
            "description": "Base Effect: Venom shares a part of his symbiote with Spider-Man, activating their symbiote abilities. Spider-Man can convert the symbiotes into explosive spikes that inflict harm on nearby enemies and relentlessly drive them back.\nEnhanced Effect: When teaming up with Venom, this triggers additional Touch of Klyntar tendrils that continuously tether and damage enemies on top of the base effect.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Damage Reduction Rate",
                "value": "90%",
                "unit": ""
              },
              {
                "label": "One-Time Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Damage Over Time",
                "value": "10/hit, once per second",
                "unit": ""
              },
              {
                "label": "Damage Range",
                "value": "5m spherical radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-0lnmr1uivtdwz/base_7ff4a787.png",
            "description": "Base Effect: Venom shares a part of his symbiote with Spider-Man, activating their symbiote abilities. Spider-Man can convert the symbiotes into explosive spikes that inflict harm on nearby enemies and relentlessly drive them back.\nEnhanced Effect: When teaming up with Venom, this triggers additional Touch of Klyntar tendrils that continuously tether and damage enemies on top of the base effect.",
            "stats": [
              {
                "label": "Damage Over Time",
                "value": "1/hit, 10 times per second",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "50%",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Parker Power-Up",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-3d57v7spb7z92/avatar_57064f7a.png",
        "anchorIds": [
          "ultron",
          "spider-man",
          "peni-parker"
        ],
        "memberIds": [
          "ultron",
          "spider-man",
          "peni-parker"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0lnmr1uivtdwz-3d57v7spb7z92/base_d54ef60d.png",
            "description": "Base Effect: Peni Parker whips up a Sticky Spider-Bomb for Spider-Man! Prime it, then toss it before the timer's up for a blast that damages nearby enemies and attaches a Spider-Tracer to them. If not thrown in time, it explodes on Spider-Man, recharging all Web-Cluster shots.\nEnhanced Effect: When teaming up with Peni Parker, Spider-Tracers applied by Web-Cluster are upgraded. Detonating these upgraded marks generates <Buff>Bonus Health for Spider-Man.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "10s",
                "unit": ""
              },
              {
                "label": "Sticky Spider-Bomb Explosion Damage",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Bonus Health",
                "value": "50",
                "unit": ""
              },
              {
                "label": "Explosion Countdown",
                "value": "2s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0lnmr1uivtdwz-3d57v7spb7z92/base_d54ef60d.png",
            "description": "Base Effect: Peni Parker whips up a Sticky Spider-Bomb for Spider-Man! Prime it, then toss it before the timer's up for a blast that damages nearby enemies and attaches a Spider-Tracer to them. If not thrown in time, it explodes on Spider-Man, recharging all Web-Cluster shots.\nEnhanced Effect: When teaming up with Peni Parker, Spider-Tracers applied by Web-Cluster are upgraded. Detonating these upgraded marks generates <Buff>Bonus Health for Spider-Man.",
            "stats": [
              {
                "label": "Bonus Health from Detonating Mark",
                "value": "40",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "squirrel-girl": {
    "id": "squirrel-girl",
    "pageId": "2oorwtc594su0",
    "pageUrl": "https://www.marvelrivals.com/heroes/2oorwtc594su0/",
    "variants": [
      {
        "index": 0,
        "label": "Squirrel Girl",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Burst Acorn",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2oorwtc594su0/skills/duelist-01_59a29891.png",
        "description": "Shoot bouncing Burst Acorns",
        "stats": [
          {
            "label": "Casting",
            "value": "Arced projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "95",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Damage decreases to 60% at 3m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.49 acorns per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Unbeatable Squirrel Tsunami",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2oorwtc594su0/skills/duelist-02_655c69a1.png",
        "description": "Summon a horde of squirrels to charge forward, dealing damage while bouncing against structures",
        "stats": [
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Length: 3m, Width: 5m, Height: 1.75m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Squirrel Horde Health",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Squirrel Horde Movement Speed",
            "value": "9 m/s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "2800",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "The squirrels will rush towards the nearest enemy after bouncing instead of bouncing randomly",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Tail Bounce",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2oorwtc594su0/skills/duelist-03_9b3c7763.png",
        "description": "Rocket upwards with a bounce of her tail, gaining 25 Bonus Health upon activation",
        "stats": [
          {
            "label": "Jump Height",
            "value": "9m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Mammal Bond",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2oorwtc594su0/skills/duelist-04_7f870e2d.png",
        "description": "Reload Burst Acorns and can use an ability without cooldown once in a short duration. Upon activation, gain a 100% Attack Speed Boost for 5s. During this time, Burst Acorn projectile speed increases to 120 m/s, damage per acorn is 65% of normal, and projectiles are unaffected by gravity. This boost persists until its duration ends, even after using the refreshed ability",
        "stats": [
          {
            "label": "Maximum Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Squirrel Blockade",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/2oorwtc594su0/skills/duelist-05_f4d4195c.png",
        "description": "Launch an acorn to unleash Squirrel Guards, Imprisoning the first hit enemy. Upon hitting, create an acorn rain centered on the enemy's current position, continuously damaging and Slowing enemies within the area",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged projectile with an arced trajectory",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "1.5s",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 - 90 m/s (Maximum speed is achieved after 0.7s of charging)",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Imprison Duration",
            "value": "0.8s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Squirrel Missile",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-2dtihs4hzomix/avatar_5fac0fa0.png",
        "anchorIds": [
          "ultron",
          "squirrel-girl",
          "iron-man"
        ],
        "memberIds": [
          "ultron",
          "squirrel-girl",
          "iron-man"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2oorwtc594su0-2dtihs4hzomix/base_4037beb5.png",
            "description": "Base Effect: Squirrel Girl gains the Squirrel Missile ability. She directs a squirrel to ride Iron Man's nanotech glove as a homing missile. Upon hit, the squirrel flees just before a fiery explosion.\nEnhanced Effect: When teaming up with Iron Man, using Squirrel Blockade simultaneously fires a Squirrel Missile.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "70",
                "unit": ""
              },
              {
                "label": "Flight Speed",
                "value": "40 m/s",
                "unit": ""
              },
              {
                "label": "Explosion Range",
                "value": "8m radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2oorwtc594su0-2dtihs4hzomix/base_4037beb5.png",
            "description": "Base Effect: Squirrel Girl gains the Squirrel Missile ability. She directs a squirrel to ride Iron Man's nanotech glove as a homing missile. Upon hit, the squirrel flees just before a fiery explosion.\nEnhanced Effect: When teaming up with Iron Man, using Squirrel Blockade simultaneously fires a Squirrel Missile.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "When Squirrel Girl uses Squirrel Blockade, she simultaneously launches Squirrel Missiles",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Esu Alumnus",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0lnmr1uivtdwz-03kacngf2fr99/avatar_f107f074.png",
        "anchorIds": [
          "spider-man",
          "squirrel-girl"
        ],
        "memberIds": [
          "spider-man",
          "squirrel-girl",
          "black-cat"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2oorwtc594su0-0lnmr1uivtdwz/base_9e18efd8.png",
            "description": "Base Effect: Spider-Man gives Squirrel Girl a web bomb. She can launch it to unleash an explosion upon contact with the environment or an enemy, briefly Slowing and damaging enemies caught in the blast.\nEnhanced Effect: When teaming up with Spider-Man, Squirrel Girl receives more Web Fluid. After throwing Webbed Acorn, viscous web fluid coats the ground alongside the explosion, leaving behind a sticky Web Area. Enemies within suffer a continuous Slow that scales into a Stun if they linger too long.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "4m spherical radius",
                "unit": ""
              },
              {
                "label": "Spell Field Damage",
                "value": "65",
                "unit": ""
              },
              {
                "label": "Slow Duration",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "35%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2oorwtc594su0-0lnmr1uivtdwz/base_9e18efd8.png",
            "description": "Base Effect: Spider-Man gives Squirrel Girl a web bomb. She can launch it to unleash an explosion upon contact with the environment or an enemy, briefly Slowing and damaging enemies caught in the blast.\nEnhanced Effect: When teaming up with Spider-Man, Squirrel Girl receives more Web Fluid. After throwing Webbed Acorn, viscous web fluid coats the ground alongside the explosion, leaving behind a sticky Web Area. Enemies within suffer a continuous Slow that scales into a Stun if they linger too long.",
            "stats": [
              {
                "label": "Web Area Range",
                "value": "6m spherical radius",
                "unit": ""
              },
              {
                "label": "Web Area Damage",
                "value": "2.5/hit, 10 times per second",
                "unit": ""
              },
              {
                "label": "Web Area Duration",
                "value": "3s",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "Stunned after remaining in the web zone for 2s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "star-lord": {
    "id": "star-lord",
    "pageId": "1w5x2xvuh39tq",
    "pageUrl": "https://www.marvelrivals.com/heroes/1w5x2xvuh39tq/",
    "variants": [
      {
        "index": 0,
        "label": "Star-Lord",
        "role": "Duelist",
        "health": "150+125 Regenerative Shield",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Element Guns",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1w5x2xvuh39tq/skills/duelist-01_6e38893d.png",
        "description": "Shoot enemies with dual Element Guns",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire shots with spread.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "6.5 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 10m, decreasing to 60% at 20m",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "After 2 consecutive shots, the spread increases to 0.15m; after 5 consecutive shots, the spread expands to 0.2m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "40 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Galactic Legend",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1w5x2xvuh39tq/skills/duelist-02_f039eb91.png",
        "description": "Engage in free-flight and lock onto enemies in sight",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire projectile.",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "6.5 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 25m, decreasing to 75% at 40m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "40 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Reload Time Reduction",
            "value": "70%",
            "unit": ""
          },
          {
            "label": "Maximum Locking Distance",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "During this period, Star-Lord's Reload Speed increases significantly",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Rocket Propulsion",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1w5x2xvuh39tq/skills/duelist-03_419b8f5f.png",
        "description": "Consume energy to gain a Movement Boost and soar forward",
        "stats": [
          {
            "label": "Movement Boost",
            "value": "100%",
            "unit": ""
          },
          {
            "label": "Maximum Energy",
            "value": "1800",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "300/s",
            "unit": ""
          },
          {
            "label": "Energy Recovery Speed",
            "value": "120/s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Blaster Barrage",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1w5x2xvuh39tq/skills/duelist-04_9dad1195.png",
        "description": "Fire a frenzy of shots, causing damage to enemies within range.",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.1 per hit",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "8 damage per hit",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 4m, decreasing to 80% at 8m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Damage Reduction",
            "value": "40%",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Stellar Shift",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1w5x2xvuh39tq/skills/duelist-05_c8650b13.png",
        "description": "Dodge in the direction of movement and swiftly reload",
        "stats": [
          {
            "label": "Invincibility Duration",
            "value": "0.37s",
            "unit": ""
          },
          {
            "label": "Charges",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Recharge Speed",
            "value": "5s per charge",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Flora Munitions",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3ab3nnuhj0l01-1w5x2xvuh39tq/avatar_b89d0ee0.png",
        "anchorIds": [
          "groot"
        ],
        "memberIds": [
          "groot",
          "star-lord"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3ab3nnuhj0l01-1w5x2xvuh39tq/base_04646113.png",
            "description": "Gain a new ability to toss Twisted Thorn Seeds forward. Upon landing, they rapidly Sprout and take root, generating Thorn Snares around the area. Enemies stepping on a snare take damage and suffer a Root effect.\nEnhanced Effect: When teaming up with Groot, the number of Thorn Snares deployed increases, and the damage dealt when an enemy steps on them is boosted.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Traps Generated",
                "value": "5",
                "unit": ""
              },
              {
                "label": "Trap Generation Delay",
                "value": "1",
                "unit": ""
              },
              {
                "label": "Trap Duration",
                "value": "4",
                "unit": ""
              },
              {
                "label": "Imprison Duration",
                "value": "0.8s",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "30 each",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3ab3nnuhj0l01-1w5x2xvuh39tq/base_04646113.png",
            "description": "Gain a new ability to toss Twisted Thorn Seeds forward. Upon landing, they rapidly Sprout and take root, generating Thorn Snares around the area. Enemies stepping on a snare take damage and suffer a Root effect.\nEnhanced Effect: When teaming up with Groot, the number of Thorn Snares deployed increases, and the damage dealt when an enemy steps on them is boosted.",
            "stats": [
              {
                "label": "Traps Generated",
                "value": "8",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "45 each",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Star-Soul",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-366w78k4i4gap/avatar_3bb9bcc4.png",
        "anchorIds": [
          "star-lord",
          "adam-warlock"
        ],
        "memberIds": [
          "star-lord",
          "adam-warlock"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-366w78k4i4gap/base_9736bb3c.png",
            "description": "Base Effect: Gain a new ability to place a Telekinetic Beacon. You can teleport back to the location where the beacon is deployed from anywhere on the map. Upon defeat, Star-Lord will cocoon and respawn at the Telekinetic Beacon's coordinates.\nEnhanced Effect: When teaming up with Adam Warlock, every time Star-Lord participates in a KO, Telekinetic Beaconcooldown is reduced.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "25s",
                "unit": ""
              },
              {
                "label": "Cooldown to Respawn",
                "value": "105s",
                "unit": ""
              },
              {
                "label": "Cooldown to Replace After Canceling Telekinetic Beacon",
                "value": "5s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1w5x2xvuh39tq-366w78k4i4gap/base_9736bb3c.png",
            "description": "Base Effect: Gain a new ability to place a Telekinetic Beacon. You can teleport back to the location where the beacon is deployed from anywhere on the map. Upon defeat, Star-Lord will cocoon and respawn at the Telekinetic Beacon's coordinates.\nEnhanced Effect: When teaming up with Adam Warlock, every time Star-Lord participates in a KO, Telekinetic Beaconcooldown is reduced.",
            "stats": [
              {
                "label": "Ability Cd Reduction Per Ko",
                "value": "10s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "storm": {
    "id": "storm",
    "pageId": "0szgnvcxspazm",
    "pageUrl": "https://www.marvelrivals.com/heroes/0szgnvcxspazm/",
    "variants": [
      {
        "index": 0,
        "label": "Storm",
        "role": "Duelist",
        "health": "250",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Wind Blade",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0szgnvcxspazm/skills/duelist-01_ca6e8535.png",
        "description": "Launch forward-piercing Wind Blades",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "150m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "60 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 15m, decreasing to 75% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Wind Blade pierces through enemies",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Omega Hurricane",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0szgnvcxspazm/skills/duelist-02_228cf09f.png",
        "description": "Transform into a hurricane to draw in nearby enemies and deal damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Maximum Selection Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Tornado Duration",
            "value": "4.5s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "2 hits per second",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "80",
            "unit": ""
          },
          {
            "label": "Bonus Health (self)",
            "value": "450",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Weather effects will be disabled during the Ultimate",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Weather Control",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0szgnvcxspazm/skills/duelist-03_b5c9c59a.png",
        "description": "Switch the weather to empower allies: Tornado grants a Movement Boost; Thunder grants a Damage Boost",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "15m spherical radius",
            "unit": ""
          },
          {
            "label": "Movement Boost (self)",
            "value": "16%",
            "unit": ""
          },
          {
            "label": "Movement Boost (ally)",
            "value": "8%",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Using Wind Blade and Bolt Rush under this aura grants Storm Bonus Health. Damage Conversion Ratio: 25%, up to a max of 75 Bonus Health",
            "unit": ""
          },
          {
            "label": "Damage Boost (self)",
            "value": "12%",
            "unit": ""
          },
          {
            "label": "Damage Boost (ally)",
            "value": "8%",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Under this aura, Wind Blade hits reduce Bolt Rush cooldown by 0.5s (only once per cast, even if hitting multiple enemies). Increase Bolt Rush spell field range radius from 1m to 1.5m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Goddess Boost",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0szgnvcxspazm/skills/duelist-04_0086de69.png",
        "description": "Channel the power of the weather to empower Storm: Tornado grants a Movement Boost and inflicts Slow on enemies; Thunder grants a Damage Boost and summons lightning to inflict damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "15m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Movement Boost (self)",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Movement Boost (ally)",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Enemy Slow Rate",
            "value": "-15%",
            "unit": ""
          },
          {
            "label": "Damage Boost (self)",
            "value": "25%",
            "unit": ""
          },
          {
            "label": "Damage Boost (ally)",
            "value": "15%",
            "unit": ""
          },
          {
            "label": "Strike Frequency",
            "value": "2s per strike",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "35",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Bolt Rush",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0szgnvcxspazm/skills/duelist-05_d71571f9.png",
        "description": "Unleash a lightning bolt forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "A cylindrical spell field with a radius of 1m and a height of 40m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "80",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Gods of Thunder",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2dtihs4hzomix-0eez9a3uaamlz/avatar_56d959fd.png",
        "anchorIds": [
          "iron-man",
          "storm",
          "thor"
        ],
        "memberIds": [
          "iron-man",
          "storm",
          "thor"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "LMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0eez9a3uaamlz/base_e3699b6c.png",
            "description": "Base Effect: Upgrade Wind Blade into a hitscan beam that detonates upon striking a target.\nEnhanced Effect: When teaming up with Thor, Bolt Rush becomes Chain Lightning, allowing it to bounce from foe to foe",
            "stats": [
              {
                "label": "Beam Damage",
                "value": "45",
                "unit": ""
              },
              {
                "label": "Damage Falloff",
                "value": "Falloff begins at 20m, decreasing to 75% at 40m",
                "unit": ""
              },
              {
                "label": "Critical Hit",
                "value": "Yes",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "3m spherical radius",
                "unit": ""
              },
              {
                "label": "Spell Field Damage",
                "value": "15",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0eez9a3uaamlz/base_e3699b6c.png",
            "description": "Base Effect: Upgrade Wind Blade into a hitscan beam that detonates upon striking a target.\nEnhanced Effect: When teaming up with Thor, Bolt Rush becomes Chain Lightning, allowing it to bounce from foe to foe",
            "stats": [
              {
                "label": "Cooldown",
                "value": "6s",
                "unit": ""
              },
              {
                "label": "Bolt Rush Attack Range",
                "value": "60m",
                "unit": ""
              },
              {
                "label": "Bolt Rush Bounce Range",
                "value": "8m radius",
                "unit": ""
              },
              {
                "label": "Bolt Rush Hit Damage",
                "value": "80",
                "unit": ""
              },
              {
                "label": "Bolt Rush Bounce Damage",
                "value": "50",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Jaws of Fate",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0qmdlat6ntsoy-1udf35cfda1w5/avatar_cdc33bb6.png",
        "anchorIds": [
          "jeff-the-land-shark",
          "storm"
        ],
        "memberIds": [
          "jeff-the-land-shark",
          "storm",
          "devil-dinosaur"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0qmdlat6ntsoy/base_84d113c8.png",
            "description": "Base Effect: Unleash a torrential downpour that continuously heals both herself and her teammates.\nEnhanced Effect: When teaming up with Jeff the Land Shark, casting Omega Hurricane allows Jeff to swim inside the cyclone, generating a localized Jeff-nado.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Healing Downpour Range",
                "value": "15m radius",
                "unit": ""
              },
              {
                "label": "Self-Healing Rate",
                "value": "35/s",
                "unit": ""
              },
              {
                "label": "Ally-Healing Rate",
                "value": "25/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "X",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0szgnvcxspazm-0qmdlat6ntsoy/base_84d113c8.png",
            "description": "Base Effect: Unleash a torrential downpour that continuously heals both herself and her teammates.\nEnhanced Effect: When teaming up with Jeff the Land Shark, casting Omega Hurricane allows Jeff to swim inside the cyclone, generating a localized Jeff-nado.",
            "stats": [
              {
                "label": "Jeff-Nado Damage",
                "value": "80/hit, 2 times per second",
                "unit": ""
              },
              {
                "label": "Jeff-Nado Ability Duration Increase",
                "value": "2s",
                "unit": ""
              },
              {
                "label": "Jeff-Nado Range",
                "value": "10m radius",
                "unit": ""
              },
              {
                "label": "Jeff-Nado Ally-Healing Rate",
                "value": "10/s",
                "unit": ""
              },
              {
                "label": "Jeff-Nado Self-Healing Rate",
                "value": "15/s",
                "unit": ""
              },
              {
                "label": "Time Required to Swallow",
                "value": "2.5",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "the-hood": {
    "id": "the-hood",
    "pageId": "1bw3qyyoyzg69",
    "pageUrl": "https://www.marvelrivals.com/heroes/1bw3qyyoyzg69/",
    "variants": [
      {
        "index": 0,
        "label": "The Hood",
        "role": "Vanguard",
        "health": "550",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Accursed Pistols",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1bw3qyyoyzg69/skills/vanguard-01_01bba62d.png",
        "description": "Shoot forward dual-wielded pistols. Gain increased Attack Speed when Demonic Energy exceeds 50%",
        "stats": [
          {
            "label": "Shooting Damage",
            "value": "26 per round",
            "unit": ""
          },
          {
            "label": "Shooting Interval",
            "value": "0.2s",
            "unit": ""
          },
          {
            "label": "Shooting Damage After Demonic Energy Exceeds 50%",
            "value": "21 per round",
            "unit": ""
          },
          {
            "label": "Shooting Interval After Demonic Energy Exceeds 50%",
            "value": "0.15s",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 8m, decreasing to 55% at 20m",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "40",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Leaded Transformation",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1bw3qyyoyzg69/skills/vanguard-02_9d6d6da1.png",
        "description": "Enter Half-Demon State, transforming your arms into demonic rifles to unleash a rain of lead. These rifles have increased Attack Speed and Infinite Ammo. Every bullet that strikes an enemy triggers Lifesteal",
        "stats": [
          {
            "label": "Shooting Damage",
            "value": "3.5 per round",
            "unit": ""
          },
          {
            "label": "Shooting Interval",
            "value": "0.05s",
            "unit": ""
          },
          {
            "label": "Lifesteal Ratio",
            "value": "10%",
            "unit": ""
          },
          {
            "label": "Leaded Transformation Damage/bonus Health Conversion",
            "value": "40%, Max100",
            "unit": ""
          },
          {
            "label": "Bullet Spread Radius",
            "value": "Spread radius reaches 0.5m after 10 consecutive shots (calculated at 10m distance)",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 8m, decreasing to 80% at 20m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Mantle of Oblivion",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1bw3qyyoyzg69/skills/vanguard-03_04ac609b.png",
        "description": "Spread your cloak to form a spherical barrier, blocking incoming enemy attacks. When Demonic Energy exceeds 50%, the radius of the sphere expands further.",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Max Duration",
            "value": "1s",
            "unit": ""
          },
          {
            "label": "Sphere Radius",
            "value": "2m",
            "unit": ""
          },
          {
            "label": "Sphere Radius After Demonic Energy Exceeds 50%",
            "value": "3m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Abyssal Veil",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1bw3qyyoyzg69/skills/vanguard-04_159dacfd.png",
        "description": "Throw a dark magic sphere that generates a Veil upon landing. Accursed Pistols shots passing through it generate more Demonic Energy and bullets from Leaded Transformation gain increased Lifesteal. Enemy projectiles passing through suffer reduced damage and healing output. Enemies who pass through the Veil take damage",
        "stats": [
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Summon Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Veil Size",
            "value": "Width: 8m, Height: 3.5m.",
            "unit": ""
          },
          {
            "label": "Damage Reduction",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Healing Reduction",
            "value": "20%",
            "unit": ""
          },
          {
            "label": "Leaded Transformation Lifesteal Ratio",
            "value": "10%",
            "unit": ""
          },
          {
            "label": "Energy Gain Increased Per Accursed Pistols Hit",
            "value": "0.75",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "60.00",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Void Walk",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1bw3qyyoyzg69/skills/vanguard-05_d6323686.png",
        "description": "Enter the Void for free-flight. Upon reappearing, gain a decaying Movement Boost and damage surrounding enemies",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "40% during the Ability, decaying to 0% over 3s after it ends",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "4.5m spherical radius",
            "unit": ""
          },
          {
            "label": "Max Duration",
            "value": "1.2s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ruinous Pact",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1bw3qyyoyzg69/skills/vanguard-06_5db86bd4.png",
        "description": "Accumulate Demonic Energy by dealing damage via Accursed Pistols, blocking attacks with Mantle of Oblivion, or by using Void Walk. Reaching full energy automatically triggers the Half-Demon State",
        "stats": [
          {
            "label": "Max Energy",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Energy Gain Per Accursed Pistols Hit",
            "value": "2",
            "unit": ""
          },
          {
            "label": "Mantle of Oblivion Block Damage/energy Conversion",
            "value": "3.75%",
            "unit": ""
          },
          {
            "label": "Energy Gain from Void Walk",
            "value": "20",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Demon of the End",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/1bw3qyyoyzg69/skills/vanguard-07_04228c10.png",
        "description": "Enter Full Demon State. Fire up to 6 high-powered shots that pierce through enemies and barriers, with the final shot being the most powerful. Hitting enemies grants Bonus Health to yourself and nearby allies",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Max Duration",
            "value": "12",
            "unit": ""
          },
          {
            "label": "Demon State Health",
            "value": "1000",
            "unit": ""
          },
          {
            "label": "First 5 Rounds Damage",
            "value": "90 + 10% of Target's Max Health",
            "unit": ""
          },
          {
            "label": "Final Round Damage",
            "value": "140 + 15% of Target's Max Health",
            "unit": ""
          },
          {
            "label": "Bonus Health Per Firing",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Damage/bonus Health Conversion",
            "value": "50%",
            "unit": ""
          },
          {
            "label": "Bonus Health Range",
            "value": "8m radius",
            "unit": ""
          },
          {
            "label": "Max Bonus Health",
            "value": "200",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Chaos Collision",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/20s4uxvi8x721-1bw3qyyoyzg69/avatar_c64b9751.png",
        "anchorIds": [
          "scarlet-witch"
        ],
        "memberIds": [
          "scarlet-witch",
          "the-hood"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/20s4uxvi8x721-1bw3qyyoyzg69/base_5ed943a1.png",
            "description": "Base Effect: Gain a New Ability. Create an arcane zone that continuously damages enemies and applies stacking Damage and Healing Reduction. Reactivate to teleport to the zone's center.\nEnhanced Effect: When teaming up with Scarlet Witch, after teleporting, unleash a magical shockwave, dealing one-time damage to nearby enemies while launching them towards The Hood",
            "stats": [
              {
                "label": "Cooldown",
                "value": "16",
                "unit": ""
              },
              {
                "label": "Max Select Distance",
                "value": "20m",
                "unit": ""
              },
              {
                "label": "Max Teleport Distance",
                "value": "30m",
                "unit": ""
              },
              {
                "label": "Spell Field Duration",
                "value": "4s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "5m spherical radius",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "20 per hit, 2 hits per second",
                "unit": ""
              },
              {
                "label": "Damage Reduction",
                "value": "5% per hit, Up to 40%",
                "unit": ""
              },
              {
                "label": "Healing Reduction",
                "value": "5% per hit, Up to 40%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/20s4uxvi8x721-1bw3qyyoyzg69/enhanced_37ea5e23.png",
            "description": "Base Effect: Gain a New Ability. Create an arcane zone that continuously damages enemies and applies stacking Damage and Healing Reduction. Reactivate to teleport to the zone's center.\nEnhanced Effect: When teaming up with Scarlet Witch, after teleporting, unleash a magical shockwave, dealing one-time damage to nearby enemies while launching them towards The Hood",
            "stats": [
              {
                "label": "One-Time Damage",
                "value": "60",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "New Moon's Shadow",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1bw3qyyoyzg69/avatar_43ee91aa.png",
        "anchorIds": [
          "moon-knight"
        ],
        "memberIds": [
          "moon-knight",
          "the-hood"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1bw3qyyoyzg69/base_5fc50e0d.png",
            "description": "Base Effect: Enhances Abyssal Veil into a Lunar Barrier that blocks projectiles. Upon breaking, it detonates, damaging enemies. Enemies passing through take damage.\nEnhanced Effect: When teaming up with Moon Knight, the Lunar Barrier has greater shield value, and The Hood's attacks that pass through it gain a bounce effect",
            "stats": [
              {
                "label": "Summons' Health",
                "value": "200",
                "unit": ""
              },
              {
                "label": "Explosion Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Explosion Range",
                "value": "8m spherical radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "E",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1bw3qyyoyzg69/enhanced_5fc50e0d.png",
            "description": "Base Effect: Enhances Abyssal Veil into a Lunar Barrier that blocks projectiles. Upon breaking, it detonates, damaging enemies. Enemies passing through take damage.\nEnhanced Effect: When teaming up with Moon Knight, the Lunar Barrier has greater shield value, and The Hood's attacks that pass through it gain a bounce effect",
            "stats": [
              {
                "label": "Summons' Health",
                "value": "300",
                "unit": ""
              },
              {
                "label": "Max Bounce Distance",
                "value": "6m",
                "unit": ""
              },
              {
                "label": "Max Number of Bounces",
                "value": "3",
                "unit": ""
              },
              {
                "label": "Damage Falloff Per Bounce",
                "value": "50%",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "the-punisher": {
    "id": "the-punisher",
    "pageId": "004fazux9pvyb",
    "pageUrl": "https://www.marvelrivals.com/heroes/004fazux9pvyb/",
    "variants": [
      {
        "index": 0,
        "label": "The Punisher",
        "role": "Duelist",
        "health": "300",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Adjudication",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/004fazux9pvyb/skills/duelist-01_b4a32cb6.png",
        "description": "Fire at enemies with Adjudication, his Automatic Rifle",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire projectile",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "20 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 85% at 40m",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "Up to a 0.075m radius.",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "10 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Deliverance",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/004fazux9pvyb/skills/duelist-02_adbe55e8.png",
        "description": "Fire at enemies with Deliverance, his Shotgun",
        "stats": [
          {
            "label": "Casting",
            "value": "Shotgun projectiles that hit instantly",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "9.5 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 8m, decreasing to 40% at 15m",
            "unit": ""
          },
          {
            "label": "Bullets Fired Each Cast",
            "value": "16",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "0.6m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.43 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "8",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Final Judgement",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/004fazux9pvyb/skills/duelist-03_24488683.png",
        "description": "Unleash two Gatling guns and missiles to attack enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire projectiles that hit instantly and have a tracking trajectory",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Slow Rate While Shooting",
            "value": "-30%",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3400",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "8 damage per round",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 85% at 40m",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "Start with a spread radius of 0.6m, which reduces to 0.3m after 50 shots, and further decreases to 0.15m after 100 shots",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "33.33 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "Infinite",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Interval Between Volleys",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Interval Between Missiles",
            "value": "0.3s",
            "unit": ""
          },
          {
            "label": "Maximum Number of Missiles Per Volley",
            "value": "8",
            "unit": ""
          },
          {
            "label": "Maximum Number of Locked-On Missiles Per Target",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Maximum Locking Distance",
            "value": "40m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Vantage Connection",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/004fazux9pvyb/skills/duelist-04_15631214.png",
        "description": "Launch a hook to generate a cable that enables the Punisher to move rapidly by pressing F",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Cable Attachment Angle",
            "value": "20° - 160°",
            "unit": ""
          },
          {
            "label": "Cable Length",
            "value": "5m - 35m",
            "unit": ""
          },
          {
            "label": "Dash Speed",
            "value": "25 m/s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "20s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Culling Turret",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/004fazux9pvyb/skills/duelist-05_53aea5ae.png",
        "description": "Deploy a Culling Turret that grounds Punisher and blocks damage from the front while dealing massive damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Rapid-fire projectiles that create a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "10 damage per round",
            "unit": ""
          },
          {
            "label": "Explosion Damage",
            "value": "10 damage per round",
            "unit": ""
          },
          {
            "label": "Explosion Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Crosshair Spread Radius (at 10m)",
            "value": "Start with a spread radius of 0.2m, which reduces to 0.1m after 10 shots, and further decreases to 0.05m after 20 shots",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "12.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "200",
            "unit": ""
          },
          {
            "label": "Turret Health",
            "value": "600",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "20s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Scourge Grenade",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/004fazux9pvyb/skills/duelist-06_0c9b432e.png",
        "description": "Throw a smoke grenade forward to obscure enemy vision and leap backward",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile with an arced trajectory",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "40 m/s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          },
          {
            "label": "Backward Jump Distance",
            "value": "9m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Create a temporary smokescreen that obstructs vision",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Warrior's Gaze",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/004fazux9pvyb/skills/duelist-07_3cf994f0.png",
        "description": "Retain vision of enemies that disappear from view for a short duration",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Retain vision of enemies that disappear from view for a short duration",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "30m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "3s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Bestial Hunt",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-0ecye05qgza4p/avatar_f5cc9a49.png",
        "anchorIds": [
          "the-punisher",
          "daredevil"
        ],
        "memberIds": [
          "the-punisher",
          "daredevil"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-0ecye05qgza4p/base_3a396e74.png",
            "description": "Base Effect: Shoot piercing bullets that carry a Damage Boost effect.\nEnhanced Effect: When teaming up with Daredevil, the bullets break enemy summoned walls and shields more quickly.",
            "stats": [
              {
                "label": "Adjudication Piercing Beam Damage",
                "value": "21 damage per round",
                "unit": ""
              },
              {
                "label": "Deliverance Piercing Beam Damage",
                "value": "10 damage per round",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-0ecye05qgza4p/base_3a396e74.png",
            "description": "Base Effect: Shoot piercing bullets that carry a Damage Boost effect.\nEnhanced Effect: When teaming up with Daredevil, the bullets break enemy summoned walls and shields more quickly.",
            "stats": [
              {
                "label": "Bonus Damage to Barriers",
                "value": "40%",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Ammo Overload",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1r7dptnv9wuzj-109bxrqivqg25/avatar_b4d78123.png",
        "anchorIds": [
          "rocket-raccoon",
          "the-punisher"
        ],
        "memberIds": [
          "rocket-raccoon",
          "the-punisher",
          "mister-fantastic"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-1r7dptnv9wuzj/base_0309cc6c.png",
            "description": "Base Effect: Throw an Ammo Overload Device in the target direction. Upon entering the device's range, receive Faster Firing.\nEnhanced Effect: When teaming up with Rocket Raccoon, the device grants Infinite Ammo.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "25s",
                "unit": ""
              },
              {
                "label": "Device Effect Range",
                "value": "5m radius",
                "unit": ""
              },
              {
                "label": "Adjudication Fire Rate Boost",
                "value": "35%",
                "unit": ""
              },
              {
                "label": "Deliverance Fire Rate Boost",
                "value": "40%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-1r7dptnv9wuzj/base_0309cc6c.png",
            "description": "Base Effect: Throw an Ammo Overload Device in the target direction. Upon entering the device's range, receive Faster Firing.\nEnhanced Effect: When teaming up with Rocket Raccoon, the device grants Infinite Ammo.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Adds unlimited ammo on top of the base effect",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "the-thing": {
    "id": "the-thing",
    "pageId": "3g61jk7soo18x",
    "pageUrl": "https://www.marvelrivals.com/heroes/3g61jk7soo18x/",
    "variants": [
      {
        "index": 0,
        "label": "The Thing",
        "role": "Vanguard",
        "health": "725",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Rocky Jab",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3g61jk7soo18x/skills/vanguard-01_2d3da3c4.png",
        "description": "Rapidly punch forward",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Double strike, 40 per hit",
            "unit": ""
          },
          {
            "label": "Attack Range",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "Double strike 0.33s between attacks, 1s between sets.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Stone Haymaker",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3g61jk7soo18x/skills/vanguard-02_9db53c5c.png",
        "description": "Deliver a devastating Heavy Blow. Can Knock Down flying enemies.",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "55+8% of enemies' max Health per hit",
            "unit": ""
          },
          {
            "label": "Attack Range",
            "value": "8m",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Move forward 3 meters while punching; gain Bonus Health equal to damage dealt (up to 150); once hit, this ability can knock down flying enemies to the ground",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Yancy Street Charge",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3g61jk7soo18x/skills/vanguard-03_5b48b9ef.png",
        "description": "Continuously charge forward, launching up enemies and leaving behind a zone at the final position that prevents the use of mobility abilities",
        "stats": [
          {
            "label": "Movement Boost",
            "value": "100%",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Charge: 30; ground slam: 20; immobilization zone: 15 per/s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "Ground slam: 8m radius, 2.5m high cylindrical spell field. Immobilization zone: 8m radius, 4m high cylindrical spell field",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Gain 200 Bonus Health during skill activation",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Embattled Leap",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3g61jk7soo18x/skills/vanguard-04_3ec7a96f.png",
        "description": "Jump toward an ally and apply damage reduction to yourself and allies within the landing area",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Basic Cooldown 3s, with a charge of 10s per use",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Apply a 20% damage reduction effect to self and 20% damage reduction to all allies within 5m of his landing point for 3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Battle Blitz",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3g61jk7soo18x/skills/vanguard-05_4f8a2403.png",
        "description": "Jump toward an enemy and apply Vulnerability to enemies within the landing area",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "20m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "Basic Cooldown 3s, with a charge of 10s per use, shares the same Cooldown with the E Key ability",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Apply a 20% Vulnerability to all enemies within 5m of his landing point for 3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Clobberin' Time",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3g61jk7soo18x/skills/vanguard-06_0142069e.png",
        "description": "Use immense power to launch up all enemies in front of the Thing into the air",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Step spell field: 3m high, 10m wide, advancing 2m every 0.1 seconds, up to a maximum of 18m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Stun duration 2.5s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Unyielding Will",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3g61jk7soo18x/skills/vanguard-07_4c5c46bc.png",
        "description": "Immune to launch-up, knock-back, and other displacement effects",
        "stats": [
          {
            "label": "Special Effect",
            "value": "Immune to launch-up, knock-back, and other displacement effects",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Two in One",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-3g61jk7soo18x/avatar_652c8152.png",
        "anchorIds": [
          "human-torch"
        ],
        "memberIds": [
          "human-torch",
          "the-thing"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-3g61jk7soo18x/base_821cd6c2.png",
            "description": "Base Effect: Enter an enhanced state upon activation. For the duration, The Thing's fists are violently engulfed in flames. Every Rocky Jab deals splash damage, and every Stone Haymaker creates an explosion, dealing damage in a frontal cone.\nEnhanced Effect: When teaming up with Human Torch, Human Torch can lift The Thing into the air and slam him down, dealing damage and Stun to enemies. The Thing then automatically enters his flaming enhanced state upon landing.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "18s",
                "unit": ""
              },
              {
                "label": "Rock Jab Max Attack Range",
                "value": "6m",
                "unit": ""
              },
              {
                "label": "Stone Haymaker Max Attack Range",
                "value": "9.5m",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "Increases the cast speed of Rock Jab and Stone Haymaker",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "X",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0y3irl675pm6t-3g61jk7soo18x/base_821cd6c2.png",
            "description": "Base Effect: Enter an enhanced state upon activation. For the duration, The Thing's fists are violently engulfed in flames. Every Rocky Jab deals splash damage, and every Stone Haymaker creates an explosion, dealing damage in a frontal cone.\nEnhanced Effect: When teaming up with Human Torch, Human Torch can lift The Thing into the air and slam him down, dealing damage and Stun to enemies. The Thing then automatically enters his flaming enhanced state upon landing.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "30s",
                "unit": ""
              },
              {
                "label": "Spell Field Range",
                "value": "8m spherical radius",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "45",
                "unit": ""
              },
              {
                "label": "Stun Duration",
                "value": "1s",
                "unit": ""
              },
              {
                "label": "Flight Speed",
                "value": "12 m/s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Unbreakable Forces",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2zwnmbtspadzd-3g61jk7soo18x/avatar_f5e01047.png",
        "anchorIds": [
          "invisible-woman"
        ],
        "memberIds": [
          "invisible-woman",
          "the-thing"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2zwnmbtspadzd-3g61jk7soo18x/base_004f432c.png",
            "description": "Base Effect: Generate a layer of Psionic Armor upon activation, granting Bonus Health scaling off currently missing Health.\nEnhanced Effect: When teaming up Invisible Woman, the Psionic Armor is fortified. While active, every time The Thing takes a set amount of damage, the armor pulses out a wave of area healing for allies. Furthermore, the conversion ratio for missing Health into Bonus Health is increased.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Bonus Health Recovery",
                "value": "15/hit",
                "unit": ""
              },
              {
                "label": "Bonus Health Generation Frequency",
                "value": "5 times per second",
                "unit": ""
              },
              {
                "label": "Special Effect",
                "value": "When Health reaches 50%, Bonus Health generation frequency increases by 100%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2zwnmbtspadzd-3g61jk7soo18x/base_004f432c.png",
            "description": "Base Effect: Generate a layer of Psionic Armor upon activation, granting Bonus Health scaling off currently missing Health.\nEnhanced Effect: When teaming up Invisible Woman, the Psionic Armor is fortified. While active, every time The Thing takes a set amount of damage, the armor pulses out a wave of area healing for allies. Furthermore, the conversion ratio for missing Health into Bonus Health is increased.",
            "stats": [
              {
                "label": "Bonus Health Recovery",
                "value": "20 per hit",
                "unit": ""
              },
              {
                "label": "Damage Taken Required to Trigger Healing",
                "value": "125",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "80",
                "unit": ""
              },
              {
                "label": "Healing Spell Field Range",
                "value": "8m radius",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "thor": {
    "id": "thor",
    "pageId": "0eez9a3uaamlz",
    "pageUrl": "https://www.marvelrivals.com/heroes/0eez9a3uaamlz/",
    "variants": [
      {
        "index": 0,
        "label": "Thor",
        "role": "Vanguard",
        "health": "325+300 Regenerative Shield",
        "moveSpeed": "6.5 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Mjolnir Bash",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0eez9a3uaamlz/skills/vanguard-01_3310e6f0.png",
        "description": "Wield Mjolnir to strike enemies. When Awakened, Thor can launch lightning arc waves to deal damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "4m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.6s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "45",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "God of Thunder",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0eez9a3uaamlz/skills/vanguard-02_6ed25adc.png",
        "description": "Soar upwards and smite the ground after charging for a duration, inflicting damage on enemies within range",
        "stats": [
          {
            "label": "Casting",
            "value": "A persistent spell field that generates a one-time spell field upon expiration",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "The sustained spell field is cylindrical, measuring 8m in radius and 20m in height, whereas the one-time spell field has an 8m spherical radius",
            "unit": ""
          },
          {
            "label": "Height",
            "value": "9m",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "2.5s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The sustained spell field lasts for 0.5s, dealing 40 damage, while the one-time spell field deals 220 damage",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "After Ultimate Ability lands, Stun surrounding enemies for 1s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Storm Surge",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0eez9a3uaamlz/skills/vanguard-03_856342a9.png",
        "description": "Hold to spin Mjolnir before dashing forward and knocking back enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Charged Dash",
            "unit": ""
          },
          {
            "label": "Maximum Charge Time",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "No charge: 10m; Full charge: 20m. When carrying an enemy, the ranges are 6m with no charge and 13m with full",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "No Charge Damage: 40; Full Charge Damage: 60",
            "unit": ""
          },
          {
            "label": "Thorforce Cost",
            "value": "1",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Lightning Realm",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0eez9a3uaamlz/skills/vanguard-04_ddd8a7d3.png",
        "description": "Summon lightning that restores Thorforce based on the number of hit enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Persistent Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Deal 50 damage when enemies cross the boundaries",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "For each enemy within the spell area, 1 point of Thorforce is restored. Enemies that cross the boundary will be Slowed by 30%, Enemies that cross the boundary will receive an additional debuff that restricts aerial abilities for 2s.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Awakening Rune",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0eez9a3uaamlz/skills/vanguard-05_a187aa4e.png",
        "description": "Consume Thorforce to enter the Awakened state, granting Bonus Health and enhancing Mjolnir Bash",
        "stats": [
          {
            "label": "Casting",
            "value": "Ability Enhancement",
            "unit": ""
          },
          {
            "label": "Key (enhanced)",
            "value": "mouse-left",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "60 m/s",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "The first three stages last for 0.4s each, while the fourth stage lasts for 0.8s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m spherical radius",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Projectile Damage: 70, Spell Field Damage: 15 per second",
            "unit": ""
          },
          {
            "label": "Max Shield Duration",
            "value": "2.5s",
            "unit": ""
          },
          {
            "label": "Thorforce Cost",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Inflict damage over time on nearby enemies; After casting Awakening Rune, you can manually cancel the Awakened state after a brief delay. At the end of the Awakened state, Thor restores 1 point of Thunderforce.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Hammer Throw",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0eez9a3uaamlz/skills/vanguard-06_dc8d6cde.png",
        "description": "Throw Mjolnir forward which then returns",
        "stats": [
          {
            "label": "Casting",
            "value": "Launch a single-target projectile that returns after a delayed hit",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "The projectile travels outward at a speed of 60m per second and returns at a speed of 80m per second",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "24m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Outward Projectile Damage: 50; Returning Projectile Damage: 25",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "No",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Hits grant 75 Bonus Health (only triggers once per throw, even if hitting multiple enemies)",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Thorforce",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0eez9a3uaamlz/skills/vanguard-07_0646bd38.png",
        "description": "Consume Thorforce to gain Bonus Health. Landing Mjolnir Bash on an enemy instantly recharges Thorforce",
        "stats": [
          {
            "label": "Maximum Thorforce",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Thorforce Recovery Speed",
            "value": "5s per Thorforce",
            "unit": ""
          },
          {
            "label": "Bonus Health Per Thorforce",
            "value": "Each point of Thorforce consumed grants 50 Bonus Health, while abilities that consume 3 points of Thorforce grant 150 Bonus Health",
            "unit": ""
          },
          {
            "label": "Bonus Max Health",
            "value": "150",
            "unit": ""
          },
          {
            "label": "Mjolnir Bash Energy Recovery Per Thorforce",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Thorforce Consumption Cooldown",
            "value": "1.5s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Ragnarok Rebirth",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-3srgsedhnqwpy/avatar_c08d79ad.png",
        "anchorIds": [
          "hela"
        ],
        "memberIds": [
          "hela",
          "gorr-the-god-butcher",
          "thor"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-0eez9a3uaamlz/base_5fda110e.png",
            "description": "Base Effect: Receiving fatal damage prevents immediate defeat, Thor gains a decaying pool of Bonus Health. If he participates in a KO during this time, he resurrects and recovers a small amount of Health.\nEnhanced Effect: When teaming up with Hela, if either of them participates in a KO, Thor instantly revives, restoring Health equal to his remaining Bonus Health and gaining a Continuous Healing effect.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "50s",
                "unit": ""
              },
              {
                "label": "Cooldown on Failed Resurrection",
                "value": "30s",
                "unit": ""
              },
              {
                "label": "Minimum Health Gained on Successful Resurrection",
                "value": "300",
                "unit": ""
              },
              {
                "label": "Bonus Health",
                "value": "600",
                "unit": ""
              },
              {
                "label": "Damage Reduction While Active",
                "value": "40%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/2ggfqgft8uagz-0eez9a3uaamlz/base_5fda110e.png",
            "description": "Base Effect: Receiving fatal damage prevents immediate defeat, Thor gains a decaying pool of Bonus Health. If he participates in a KO during this time, he resurrects and recovers a small amount of Health.\nEnhanced Effect: When teaming up with Hela, if either of them participates in a KO, Thor instantly revives, restoring Health equal to his remaining Bonus Health and gaining a Continuous Healing effect.",
            "stats": [
              {
                "label": "Healing Over Time",
                "value": "50/s for 3s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Divine Armory",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0eez9a3uaamlz-2g4bea0bj96lx/avatar_4a40f7c2.png",
        "anchorIds": [
          "thor",
          "angela"
        ],
        "memberIds": [
          "thor",
          "angela"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0eez9a3uaamlz-2g4bea0bj96lx/base_a74d74ad.png",
            "description": "Base Effect: Hurl a Thunder Spear that restores Thorforce for each enemy struck. Afterward, Thor can leap to the spear's explosion point, dealing a second wave of damage to all enemies within range.\nEnhanced Effect: When teaming up with Angela, leaping to the Thunder Spear grants Bonus Health.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "15s",
                "unit": ""
              },
              {
                "label": "Thunder Spear Spell Field Damage",
                "value": "30",
                "unit": ""
              },
              {
                "label": "Thunder Spear Spell Field Range",
                "value": "5m spherical radius",
                "unit": ""
              },
              {
                "label": "Ground Slam Damage",
                "value": "45",
                "unit": ""
              },
              {
                "label": "Ground Slam Damage Range",
                "value": "5m spherical radius",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0eez9a3uaamlz-2g4bea0bj96lx/base_a74d74ad.png",
            "description": "Base Effect: Hurl a Thunder Spear that restores Thorforce for each enemy struck. Afterward, Thor can leap to the spear's explosion point, dealing a second wave of damage to all enemies within range.\nEnhanced Effect: When teaming up with Angela, leaping to the Thunder Spear grants Bonus Health.",
            "stats": [
              {
                "label": "Bonus Health",
                "value": "100",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "ultron": {
    "id": "ultron",
    "pageId": "3967ycx3ftnjf",
    "pageUrl": "https://www.marvelrivals.com/heroes/3967ycx3ftnjf/",
    "variants": [
      {
        "index": 0,
        "label": "Ultron",
        "role": "Strategist",
        "health": "250",
        "moveSpeed": "6m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Encephalo-Ray",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3967ycx3ftnjf/skills/strategist-01_867d3ac2.png",
        "description": "Unleash a burning energy beam",
        "stats": [
          {
            "label": "Casting",
            "value": "First constant beam; Second single-cast cylindrical spell field",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "6",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "First beam 6 rounds in 0.5s, 12 per hit; second single-cast spell field 75 per hit",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 75% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "1.58s per round",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Imperative: Firewall",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3967ycx3ftnjf/skills/strategist-02_b10360ae.png",
        "description": "Deploy drones to an ally marked by Imperative: Patch, granting them increased Speed and Damage. Additionally, all allies within range of you and the chosen teammate receive Bonus Health.",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          },
          {
            "label": "Bonus Health to Ultron",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Bonus Health to Allies Near Ultron and the Drones",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Bonus Health Falloff Begins at",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Bonus Health Falloff Speed",
            "value": "40/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Grant bonus health to Ultron and Allies within range, centered around Ultron and the drones; the selected ally gains a 10% Movement Speed and 10% Damage boost",
            "unit": ""
          },
          {
            "label": "Self Healing Amount",
            "value": "20 per second",
            "unit": ""
          },
          {
            "label": "Self Healing Duration",
            "value": "3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Imperative: Patch",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3967ycx3ftnjf/skills/strategist-03_55533604.png",
        "description": "Command up to 2 giant drones to follow 2 allies, constantly healing allies within its radius, with more healing for the designated allies.",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Target Distance",
            "value": "25m",
            "unit": ""
          },
          {
            "label": "Healing Amount to the Targeted Ally",
            "value": "40/s",
            "unit": ""
          },
          {
            "label": "Healing Amount to Other Allies Within Range",
            "value": "35/s",
            "unit": ""
          },
          {
            "label": "Drone Healing Range",
            "value": "8m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Maximum Vision",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Max Tolerance Duration Out of Sight",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Imperative: Patch can deploy up to 2 drones, allowing support for two allies at once",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Dynamic Flight",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3967ycx3ftnjf/skills/strategist-04_f7fddc8a.png",
        "description": "Fly quickly in the direction of movement and then enter an Accelerated state",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Dynamic Flight can trigger a one-time dash followed by an constant accelerated effect.",
            "unit": ""
          },
          {
            "label": "Dash Direction",
            "value": "Reticle direction combined with key input",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Dash Distance",
            "value": "12m",
            "unit": ""
          },
          {
            "label": "Accelerate Duration",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Bonus Health (self)",
            "value": "50",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Rage of Ultron",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/3967ycx3ftnjf/skills/strategist-05_1491d2e8.png",
        "description": "Summon Ultron Drones to fire Encephalo-Rays, damaging enemies or healing allies",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact.",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Beam Damage",
            "value": "Ultron's Encephalo-Rays 18, Drone's Encephalo-Rays 12",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Starts at 1.5m after Encephalo-Rays explode, with a max falloff to 50% at 3m",
            "unit": ""
          },
          {
            "label": "Beam Healing Amount",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Total Ray Amount",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Ray Amount Per Shot",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Fire Interval Between Shots",
            "value": "0.2s",
            "unit": ""
          },
          {
            "label": "Ultimate Total Fire Rounds",
            "value": "5 rounds",
            "unit": ""
          },
          {
            "label": "Fire Interval Between Rounds",
            "value": "0.5s",
            "unit": ""
          },
          {
            "label": "Spell Field Range",
            "value": "3m spherical radius spell field",
            "unit": ""
          },
          {
            "label": "Duration",
            "value": "9s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "4300",
            "unit": ""
          },
          {
            "label": "Ultimate Self-Healing",
            "value": "50/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Ultron is Unstoppable during his ultimate. Each hit deals 2 additional damage to Bonus Health.",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Stark Protocol",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-2dtihs4hzomix/avatar_5fac0fa0.png",
        "anchorIds": [
          "ultron",
          "iron-man"
        ],
        "memberIds": [
          "ultron",
          "iron-man"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-2dtihs4hzomix/base_f47c3ce9.png",
            "description": "Base Effect: Upgrade Encephalo-Ray to Nano-Ray, firing multiple damaging nano-projectiles forward.\nEnhanced Effect:When teaming up with Iron Man, Imperative: Firewall fires powerful homing missiles at enemies in range, causing area damage.",
            "stats": [
              {
                "label": "Ability Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Ray Damage",
                "value": "70/s",
                "unit": ""
              },
              {
                "label": "Damage Falloff",
                "value": "Falloff begins at 20m, decreasing to 75% at 30m",
                "unit": ""
              },
              {
                "label": "Ray Healing Amount",
                "value": "70/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-2dtihs4hzomix/base_f47c3ce9.png",
            "description": "Base Effect: Upgrade Encephalo-Ray to Nano-Ray, firing multiple damaging nano-projectiles forward.\nEnhanced Effect:When teaming up with Iron Man, Imperative: Firewall fires powerful homing missiles at enemies in range, causing area damage.",
            "stats": [
              {
                "label": "Missiles Fired",
                "value": "4",
                "unit": ""
              },
              {
                "label": "Missile Explosion Damage Range",
                "value": "1.5m spherical radius",
                "unit": ""
              },
              {
                "label": "Missile Explosion Damage",
                "value": "10",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "12",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "SP//DR Sync",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-3d57v7spb7z92/avatar_57064f7a.png",
        "anchorIds": [
          "ultron",
          "peni-parker"
        ],
        "memberIds": [
          "ultron",
          "peni-parker"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-3d57v7spb7z92/base_b0efb51b.png",
            "description": "Base Effect: Apply Imperative: Patch to all allies.\nEnhanced Effect: When teaming up with Peni Parker, Imperative: Firewall applies to all Drones, allowing the ability effects to be triggered multiple times simultaneously.",
            "stats": [
              {
                "label": "Ability Duration",
                "value": "3s",
                "unit": ""
              },
              {
                "label": "Cooldown",
                "value": "20s",
                "unit": ""
              },
              {
                "label": "Healing Amount to the Targeted Ally",
                "value": "40/s",
                "unit": ""
              },
              {
                "label": "Healing Amount to Other Allies Within Range",
                "value": "15/s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3967ycx3ftnjf-3d57v7spb7z92/base_b0efb51b.png",
            "description": "Base Effect: Apply Imperative: Patch to all allies.\nEnhanced Effect: When teaming up with Peni Parker, Imperative: Firewall applies to all Drones, allowing the ability effects to be triggered multiple times simultaneously.",
            "stats": [
              {
                "label": "Right-Click Cooldown",
                "value": "12s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "venom": {
    "id": "venom",
    "pageId": "0igspdjvuz3u1",
    "pageUrl": "https://www.marvelrivals.com/heroes/0igspdjvuz3u1/",
    "variants": [
      {
        "index": 0,
        "label": "Venom",
        "role": "Vanguard",
        "health": "500+250 Regenerative Shield",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Dark Predation",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igspdjvuz3u1/skills/vanguard-01_842ebd1e.png",
        "description": "Unleash tentacles forward to attack enemies",
        "stats": [
          {
            "label": "Casting",
            "value": "Quad-cast delayed spell field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "0.9s, with a 0.1s interval between each tendril",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Yes",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Feast of the Abyss",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igspdjvuz3u1/skills/vanguard-02_beb3ddc6.png",
        "description": "Burrow underground for free movement. After a duration or by left-clicking, devour enemies above to deal damage based on the enemy's current health and generate equivalent Bonus Health. Devoured enemies suffer Reduced Healing",
        "stats": [
          {
            "label": "Casting",
            "value": "Single-cast spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Movement Boost",
            "value": "80%",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "7m spherical radius",
            "unit": ""
          },
          {
            "label": "Maximum Duration",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Inflict damage equal to 50% of the target's health, followed by an additional 50 damage",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "2500",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "130% of damage dealt is converted into Bonus Health",
            "unit": ""
          },
          {
            "label": "Healing Reduction Proportion",
            "value": "30%",
            "unit": ""
          },
          {
            "label": "Healing Reduction Duration",
            "value": "4s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Venom Swing",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igspdjvuz3u1/skills/vanguard-03_9f58460c.png",
        "description": "Launch webbing forward, allowing for a singular swing in the desired direction",
        "stats": [
          {
            "label": "Casting",
            "value": "Dash",
            "unit": ""
          },
          {
            "label": "Maximum Webbing Length",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Symbiotic Resilience",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igspdjvuz3u1/skills/vanguard-04_de752d6b.png",
        "description": "Generate Bonus Health against damage. The lower Venom's Health, the greater the Bonus Health generated",
        "stats": [
          {
            "label": "Casting",
            "value": "Instant Cast",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Grant 75 Bonus Health and convert 100% of lost Health into Bonus Health",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Frenzied Arrival",
        "key": "F",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igspdjvuz3u1/skills/vanguard-05_8dda4853.png",
        "description": "Dash to the target location from a certain height. Upon landing, damage nearby enemies, launching them up toward the landing point",
        "stats": [
          {
            "label": "Casting",
            "value": "Targeted",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Minimum Distance",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "6m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "65 damage, with damage falloff starting at 3m from the center of the spell field and decreasing to 60% at 6m",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Knocks enemies inward, with an inward knockback angle of 75°",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Cellular Corrosion",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igspdjvuz3u1/skills/vanguard-06_563a58ae.png",
        "description": "Unleash tentacles to Slow enemies within reach. Enemies unable to break free in time will suffer damage",
        "stats": [
          {
            "label": "Casting",
            "value": "Spell field that surrounds the caster",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "The spell field deals 5 damage, increasing to 80 damage if the target remains in the area for a duration",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "Tendrils apply a 25% Slow on the target and take 3s to inflict damage. If the distance from Venom exceeds 11m, the tendrils will detach",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Alien Biology",
        "key": "Space",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0igspdjvuz3u1/skills/vanguard-07_016b36c8.png",
        "description": "Press Space to wall crawl, and while crawling, left-click to sprint",
        "stats": [
          {
            "label": "Wall-Crawling Speed",
            "value": "3 m/s",
            "unit": ""
          },
          {
            "label": "Sprinting Speed",
            "value": "9 m/s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Blood Leech",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/34s5ggd4at7n9-0v334i0a6c44e/avatar_f6e0b2a7.png",
        "anchorIds": [
          "blade",
          "venom"
        ],
        "memberIds": [
          "blade",
          "venom",
          "jubilee"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "RMB",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-34s5ggd4at7n9/base_35c00de4.png",
            "description": "Base Effect: Cellular Corrosion new effect: while tethered to enemies, continuously siphon health from every linked target, restoring Venom's Health.\nEnhanced Effect: When teaming up with Blade, Venom gains a burst of one-time healing when using certain specific abilities.",
            "stats": [
              {
                "label": "Damage Over Time",
                "value": "2/hit, 10 times per second",
                "unit": ""
              },
              {
                "label": "Damage Over Time to Healing Conversion Rate",
                "value": "100%",
                "unit": ""
              },
              {
                "label": "Tentacle Explosion Damage to Healing Conversion Rate",
                "value": "50%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-34s5ggd4at7n9/base_35c00de4.png",
            "description": "Base Effect: Cellular Corrosion new effect: while tethered to enemies, continuously siphon health from every linked target, restoring Venom's Health.\nEnhanced Effect: When teaming up with Blade, Venom gains a burst of one-time healing when using certain specific abilities.",
            "stats": [
              {
                "label": "One-Time Healing Amount",
                "value": "40",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Abyssal Flames",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/3jcs8kuv4wzpi-0fiivwpc3axbz/avatar_c935d118.png",
        "anchorIds": [
          "phoenix",
          "venom"
        ],
        "memberIds": [
          "phoenix",
          "venom",
          "cyclops"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3jcs8kuv4wzpi/base_59fe20ed.png",
            "description": "Base Effect: Ignites the symbiote with Phoenix Flames for a duration, replacing Dark Predation with a sweeping Phoenix Touch frontal slash.\nEnhanced Effect: When teaming up with Phoenix, Venom's Phoenix Force is enhanced: every Phoenix Touch applies Sparks. Upon reaching three stacks, the Sparks detonate.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Attack Range",
                "value": "10m",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "55",
                "unit": ""
              },
              {
                "label": "Attack Interval",
                "value": "0.8s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igspdjvuz3u1-3jcs8kuv4wzpi/base_59fe20ed.png",
            "description": "Base Effect: Ignites the symbiote with Phoenix Flames for a duration, replacing Dark Predation with a sweeping Phoenix Touch frontal slash.\nEnhanced Effect: When teaming up with Phoenix, Venom's Phoenix Force is enhanced: every Phoenix Touch applies Sparks. Upon reaching three stacks, the Sparks detonate.",
            "stats": [
              {
                "label": "Explosion Range",
                "value": "3m spherical radius",
                "unit": ""
              },
              {
                "label": "Explosion Damage",
                "value": "20",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "white-fox": {
    "id": "white-fox",
    "pageId": "0jhzg2kej6tzh",
    "pageUrl": "https://www.marvelrivals.com/heroes/0jhzg2kej6tzh/",
    "variants": [
      {
        "index": 0,
        "label": "Strategist · Form 1",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "600"
      },
      {
        "index": 1,
        "label": "Strategist · Form 2",
        "role": "Strategist",
        "health": "275",
        "moveSpeed": "600"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Yeowoo Guseul",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-01_481bbb97.png",
        "description": "Fire a Fox Marble forward that bounces off terrain or heroes, then homes in on nearby heroes. It damages enemies, heals allies, and restores Spirit Tail energy",
        "stats": [
          {
            "label": "Projectile Speed",
            "value": "120m/s",
            "unit": ""
          },
          {
            "label": "Bounce Projectile Speed",
            "value": "100m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "40m",
            "unit": ""
          },
          {
            "label": "Bounce Projectile Max Distance",
            "value": "6m",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "Direct hit: 55 per round; bounce hit: 40 per round",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "Direct hit: 40 per round; bounce hit: 25 per round",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "0.45s per round",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Claw Strike",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-02_1e38861b.png",
        "description": "While Awakened, slash forward with a flurry of attacks",
        "stats": [
          {
            "label": "Attack Interval",
            "value": "0.45s per use",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40 per hit",
            "unit": ""
          },
          {
            "label": "Attack Range",
            "value": "5m",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spectral Surge",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-03_f61d7351.png",
        "description": "Consume one Spirit Tail to send a spectral fox forward. It heals allies it passes through without granting invulnerability, damages and Charms enemies, forcing foes to move toward White Fox",
        "stats": [
          {
            "label": "Projectile Speed",
            "value": "60m/s",
            "unit": ""
          },
          {
            "label": "Damage/healing Radius",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Charm Radius",
            "value": "0.4m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          },
          {
            "label": "Charm Duration",
            "value": "0.4s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "35m",
            "unit": ""
          },
          {
            "label": "Self Healing Amount",
            "value": "50",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Fox Form Awakening",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-04_fe9c6dbe.png",
        "description": "Enter Awakened state, transforming Spirit Tails into physical tails. While active, continuously drain Spirit Tail energy and heal nearby allies. Striking enemies provides additional area healing",
        "stats": [
          {
            "label": "Cooldown",
            "value": "12s",
            "unit": ""
          },
          {
            "label": "Attack Generated Healing Spell Field Range",
            "value": "10m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "25 per hit",
            "unit": ""
          },
          {
            "label": "Healing Spell Field That Surrounds the Caster",
            "value": "10m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "40/s",
            "unit": ""
          },
          {
            "label": "Ability Duration",
            "value": "Base duration: 8s; each Spirit Tail extends the duration by 2s, up to a maximum of 12s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Spirit Sanctuary",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-05_f3d788e4.png",
        "description": "Teleport to a chosen ally, instantly healing allies in the area while generating a shield",
        "stats": [
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          },
          {
            "label": "Summon Health",
            "value": "100",
            "unit": ""
          },
          {
            "label": "One-Time Healing Amount",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "30m",
            "unit": ""
          },
          {
            "label": "Healing Spell Field Range",
            "value": "5m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Maximum Duration for Summons",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "While the shield is active, it provides 20/s Healing Over Time to allies (including White Fox) within the shield's range",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Tail Sweep",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-06_6b7da197.png",
        "description": "While Awakened, sweep forward tails to launch up hit enemies",
        "stats": [
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Attack Range",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Predatory Pounce",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-07_e42f697a.png",
        "description": "While Awakened, dash forward. Hit an enemy to slow them, enabling a second dash that knocks back enemies",
        "stats": [
          {
            "label": "Cooldown",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "10m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Key",
            "value": "Shift",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "4s",
            "unit": ""
          },
          {
            "label": "Dash Duration",
            "value": "15m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "40",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Kumiho Unleashed",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-08_a899ea54.png",
        "description": "Manifest the full Nine-Tailed Fox form and continuously heal nearby allies.",
        "stats": [
          {
            "label": "Energy Cost",
            "value": "4300",
            "unit": ""
          },
          {
            "label": "Maximum Health",
            "value": "1000",
            "unit": ""
          },
          {
            "label": "Continuous Healing Spell Field Range",
            "value": "10m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "85/s",
            "unit": ""
          },
          {
            "label": "Special Effect",
            "value": "After casting, automatically apply the Blessed by the Nine effect to all allies within a 10m radius for 3s.",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "normal",
        "name": "Ninefold Slam",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-11_f112edf2.png",
        "description": "In Kumiho Form, slam the ground, causing an explosive shockwave. Hitting enemies or summons grants One-Time Healing to self and nearby allies",
        "stats": [
          {
            "label": "Max Attack Range",
            "value": "5m",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "50 per hit",
            "unit": ""
          },
          {
            "label": "Explosion Damage",
            "value": "50 per hit",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "1 per second",
            "unit": ""
          },
          {
            "label": "Attack Generated Healing Spell Field Range",
            "value": "10m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Explosion Spell Field Range",
            "value": "6m radius spherical spell field",
            "unit": ""
          },
          {
            "label": "Healing Amount",
            "value": "100 per hit",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 1,
        "type": "ability",
        "name": "Blessed by the Nine",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/0jhzg2kej6tzh/skills/strategist-12_1b0ee678.png",
        "description": "In Kumiho Form, select an ally to grant Continuous Healing, Unstoppable, and Life-Steal for a short time",
        "stats": [
          {
            "label": "Maximum Select Distance",
            "value": "50m",
            "unit": ""
          },
          {
            "label": "Healing Over Time Amount",
            "value": "60/s",
            "unit": ""
          },
          {
            "label": "Unstoppable State Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Life-Steal Ratio",
            "value": "0.25",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "2s",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Lucky Loan",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0jhzg2kej6tzh-03kacngf2fr99/avatar_ed535033.png",
        "anchorIds": [
          "white-fox",
          "black-cat"
        ],
        "memberIds": [
          "white-fox",
          "black-cat"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0jhzg2kej6tzh-03kacngf2fr99/base_fe8a54fc.png",
            "description": "Base Effect: White Fox receives an Orb of Life from Black Cat. Upon use, it recovers Spirit Tail energy and converts life energy into Nine-Tailed Aura that shoots out in all directions. This automatically tracks nearby allies and enemies, granting Speed and Healing to allies while damaging and Slowing enemies.\nnhanced Effect: When teaming up with Black Cat, using the Orb triggers a state where Spirit Tail Energy is no longer consumed for a duration, allowing free use of Spectral Surge and Fox Form Awakening.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "25s",
                "unit": ""
              },
              {
                "label": "Spell Field Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Damage",
                "value": "10/s",
                "unit": ""
              },
              {
                "label": "Healing Amount",
                "value": "15/s",
                "unit": ""
              },
              {
                "label": "Slow Rate",
                "value": "20% for 2s",
                "unit": ""
              },
              {
                "label": "Movement Boost",
                "value": "20% for 2s",
                "unit": ""
              },
              {
                "label": "Passive Energy Recover",
                "value": "1",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0jhzg2kej6tzh-03kacngf2fr99/base_fe8a54fc.png",
            "description": "Base Effect: White Fox receives an Orb of Life from Black Cat. Upon use, it recovers Spirit Tail energy and converts life energy into Nine-Tailed Aura that shoots out in all directions. This automatically tracks nearby allies and enemies, granting Speed and Healing to allies while damaging and Slowing enemies.\nnhanced Effect: When teaming up with Black Cat, using the Orb triggers a state where Spirit Tail Energy is no longer consumed for a duration, allowing free use of Spectral Surge and Fox Form Awakening.",
            "stats": [
              {
                "label": "Duration",
                "value": "6s",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Psionic Fox",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-0jhzg2kej6tzh/avatar_ff61eed9.png",
        "anchorIds": [
          "psylocke"
        ],
        "memberIds": [
          "psylocke",
          "white-fox"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-0jhzg2kej6tzh/base_ad8a37b3.png",
            "description": "Base Effect: Activating Fox Form Awakening no longer consumes Spirit Tail energy, and grants the maximum possible duration immediately upon use.\nEnhanced Effect: When teaming up with Psylocke, the cooldown for Fox Form Awakening is drastically reduced.",
            "stats": [
              {
                "label": "Fox Form Awakening Cd",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Duration",
                "value": "12s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0igyncbe3223v-0jhzg2kej6tzh/base_ad8a37b3.png",
            "description": "Base Effect: Activating Fox Form Awakening no longer consumes Spirit Tail energy, and grants the maximum possible duration immediately upon use.\nEnhanced Effect: When teaming up with Psylocke, the cooldown for Fox Form Awakening is drastically reduced.",
            "stats": [
              {
                "label": "Fox Form Awakening Cd",
                "value": "9s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "winter-soldier": {
    "id": "winter-soldier",
    "pageId": "29jechwuy3hum",
    "pageUrl": "https://www.marvelrivals.com/heroes/29jechwuy3hum/",
    "variants": [
      {
        "index": 0,
        "label": "Winter Soldier",
        "role": "Duelist",
        "health": "275",
        "moveSpeed": "6 m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Roterstern",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/29jechwuy3hum/skills/duelist-01_53647a44.png",
        "description": "Fire explosive rounds with his blaster, Roterstern, damaging the target hit and enemies behind them.",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "180 m/s",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "80",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Cone-shaped spell field with a 5m radius and an apex angle of 90°",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "40",
            "unit": ""
          },
          {
            "label": "Damage Falloff",
            "value": "Falloff begins at 20m, decreasing to 65% at 30m",
            "unit": ""
          },
          {
            "label": "Fire Rate",
            "value": "2.5 rounds per second",
            "unit": ""
          },
          {
            "label": "Ammo",
            "value": "3",
            "unit": ""
          },
          {
            "label": "Critical Hit",
            "value": "Projectile: Yes; Spell Field: No",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Enemies that take damage from the projectile will no longer receive damage from the spell field",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Kraken Impact",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/29jechwuy3hum/skills/duelist-02_fa5c7b24.png",
        "description": "Leap high, then dash forward and slam down with the bionic arm, dealing damage to enemies in range, marking them for Culling. Marked enemies will perish instantly if their health falls below a certain threshold, recharging the bionic arm for another Kraken Impact within a short period",
        "stats": [
          {
            "label": "Casting",
            "value": "Spherical Spell Field",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "5m spherical radius",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "70",
            "unit": ""
          },
          {
            "label": "Culling Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Culling Threshold",
            "value": "20% Health",
            "unit": ""
          },
          {
            "label": "Next Kraken Impact After a Culling",
            "value": "8s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "3100",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Trooper's Fist",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/29jechwuy3hum/skills/duelist-03_614547e9.png",
        "description": "Dash forward, seizing enemies along the path and launching up enemies at the end of the dash",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "30 m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "9m",
            "unit": ""
          },
          {
            "label": "Seize Damage",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Length: 4.5m, Width: 4.5m, Height: 2m",
            "unit": ""
          },
          {
            "label": "Knockback Damage",
            "value": "65",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "10s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Tainted Voltage",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/29jechwuy3hum/skills/duelist-04_1afb4b77.png",
        "description": "Charge up and launch a powerful electrical punch with the bionic arm in the target direction, dealing damage to enemies within range and Slowing them. This ability can Knock Down flying heroes",
        "stats": [
          {
            "label": "Casting",
            "value": "Projectile that fires in a straight trajectory",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "100 m/s",
            "unit": ""
          },
          {
            "label": "Damage",
            "value": "55",
            "unit": ""
          },
          {
            "label": "Slow Rate",
            "value": "-25%",
            "unit": ""
          },
          {
            "label": "Slow Duration",
            "value": "2s",
            "unit": ""
          },
          {
            "label": "Special Mechanic",
            "value": "Projectiles pierce through enemies",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "6s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Bionic Hook",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/29jechwuy3hum/skills/duelist-05_e65c2814.png",
        "description": "Charge up and launch a hook with his bionic arm, reeling in the first target hit and enemies lurking behind",
        "stats": [
          {
            "label": "Casting",
            "value": "Straight-line projectile that generates a spell field upon impact",
            "unit": ""
          },
          {
            "label": "Projectile Speed",
            "value": "80 m/s",
            "unit": ""
          },
          {
            "label": "Charge Time",
            "value": "0.5s - 4s",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "The projectile can travel up to 10m with a 0.5s charge. As the charge time increases, it can reach a maximum distance of 20m with a 1s charge",
            "unit": ""
          },
          {
            "label": "Projectile Damage",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "Cone-shaped spell field with a 4.5m radius and an apex angle of 80°",
            "unit": ""
          },
          {
            "label": "Spell Field Damage",
            "value": "20",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Ceaseless Charge",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/29jechwuy3hum/skills/duelist-06_70bb49e9.png",
        "description": "Roterstern reloads automatically while the bionic arm is in action, granting Bonus Health to the Winter Soldier",
        "stats": [
          {
            "label": "Bonus Health (self)",
            "value": "40 (Bionic Hook & Tainted Voltage), 50 (Trooper's Fist, Kraken Impact)",
            "unit": ""
          },
          {
            "label": "Max Bonus Health",
            "value": "100",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Timeless Veterans",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-1udf35cfda1w5/avatar_22397d21.png",
        "anchorIds": [
          "the-punisher"
        ],
        "memberIds": [
          "the-punisher",
          "devil-dinosaur",
          "winter-soldier"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-29jechwuy3hum/base_1cca2fee.png",
            "description": "Base Effect: Unlocks the Burst Spike ability. Using the bionic arm emits forward electricity, dealing damage and Knocking Back enemies.\nEnhanced Effect: When teaming up with The Punisher, the electric burst applies a Grounded effect and Knocks Back enemies even further.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Burst Spike Max Attack Range",
                "value": "15.25m",
                "unit": ""
              },
              {
                "label": "Burst Spike Damage",
                "value": "85",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/004fazux9pvyb-29jechwuy3hum/base_1cca2fee.png",
            "description": "Base Effect: Unlocks the Burst Spike ability. Using the bionic arm emits forward electricity, dealing damage and Knocking Back enemies.\nEnhanced Effect: When teaming up with The Punisher, the electric burst applies a Grounded effect and Knocks Back enemies even further.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Burst Spike applies a Grounded effect and knocks back enemies even further",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Expert Instinct",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/0n19dqb03eafq-1a68bjjit9agr/avatar_ab8bf532.png",
        "anchorIds": [
          "moon-knight",
          "winter-soldier",
          "elsa-bloodstone"
        ],
        "memberIds": [
          "moon-knight",
          "winter-soldier",
          "elsa-bloodstone"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/29jechwuy3hum-1a68bjjit9agr/base_b230077c.png",
            "description": "Base Effect: Securing or participating in a KO grants a stack of Culling Instinct. Each stack reduces the cooldowns of Winter Soldier's other abilities. All stacks are lost upon defeat.\nEnhanced Effect: When teaming up with Elsa Bloodstone, the Bonus Health generated by Ceaseless Charge is increased.",
            "stats": [
              {
                "label": "Other Ability Cd Reduction Per Culling Instinct Stack",
                "value": "1.5s",
                "unit": ""
              },
              {
                "label": "Culling Instinct Max Stacks",
                "value": "2",
                "unit": ""
              },
              {
                "label": "Culling Instinct Stacks for Death Damage Reduction",
                "value": "1",
                "unit": ""
              },
              {
                "label": "Direct Damage Required Per Energy Stack",
                "value": "500",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "Passive",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/29jechwuy3hum-1a68bjjit9agr/base_b230077c.png",
            "description": "Base Effect: Securing or participating in a KO grants a stack of Culling Instinct. Each stack reduces the cooldowns of Winter Soldier's other abilities. All stacks are lost upon defeat.\nEnhanced Effect: When teaming up with Elsa Bloodstone, the Bonus Health generated by Ceaseless Charge is increased.",
            "stats": [
              {
                "label": "Bonus Health",
                "value": "55",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  },
  "wolverine": {
    "id": "wolverine",
    "pageId": "09hxm7p0c7nmn",
    "pageUrl": "https://www.marvelrivals.com/heroes/09hxm7p0c7nmn/",
    "variants": [
      {
        "index": 0,
        "label": "Wolverine",
        "role": "Duelist",
        "health": "350",
        "moveSpeed": "7m/s"
      }
    ],
    "skills": [
      {
        "variantIndex": 0,
        "type": "normal",
        "name": "Savage Claw",
        "key": "LMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/09hxm7p0c7nmn/skills/duelist-01_3e3dbe9b.png",
        "description": "Slash with Adamantium claws for a Claw Strike. Unleashing Feral Leap will enhance it to Berserk Claw Strike for a brief period",
        "stats": [
          {
            "label": "Casting",
            "value": "Melee",
            "unit": ""
          },
          {
            "label": "Base Damage",
            "value": "18 damage per strike",
            "unit": ""
          },
          {
            "label": "Percentage Damage",
            "value": "Deal damage equal to 1.5% of the target's Max Health, with an extra 0.062% damage for each point of Rage",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "3.5m",
            "unit": ""
          },
          {
            "label": "Attack Interval",
            "value": "The first three strikes have an interval of 0.27s between them, while the fourth strike has a 0.84s interval from the third strike",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Last Stand",
        "key": "Q",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/09hxm7p0c7nmn/skills/duelist-02_2150fbb2.png",
        "description": "Knock enemies ahead airborne and spiral through the air, sweeping up enemies along the path and delivering a devastating impact at the landing point",
        "stats": [
          {
            "label": "Knockback Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Knockback Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Snatching Damage Over Time",
            "value": "20/s",
            "unit": ""
          },
          {
            "label": "Impact Range",
            "value": "8m spherical radius",
            "unit": ""
          },
          {
            "label": "Impact Base Damage",
            "value": "50",
            "unit": ""
          },
          {
            "label": "Impact Percentage Damage",
            "value": "Deal damage equal to 10% of the target's Max Health, with an extra 0.2% damage for each point of Rage",
            "unit": ""
          },
          {
            "label": "Knockdown Time",
            "value": "0.75s",
            "unit": ""
          },
          {
            "label": "Energy Cost",
            "value": "2800",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Feral Leap",
        "key": "Shift",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/09hxm7p0c7nmn/skills/duelist-03_1aea0acb.png",
        "description": "Leap like an animal to snatch the first enemy upon impact and Smash them to the ground. Unleashing this ability will enhance his normal attack to Berserk Claw Strike for a brief period",
        "stats": [
          {
            "label": "Snatch Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Smash Damage",
            "value": "35",
            "unit": ""
          },
          {
            "label": "Knockdown Duration",
            "value": "0.75s",
            "unit": ""
          },
          {
            "label": "Berserk Claw Strike Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Berserk Claw Strike Base Damage",
            "value": "8 damage per strike",
            "unit": ""
          },
          {
            "label": "Berserk Claw Strike Percentage Damage",
            "value": "Deal damage equal to 1% of the target's Max Health, with an extra 0.025% damage for each point of Rage",
            "unit": ""
          },
          {
            "label": "Berserk Claw Strike Maximum Distance",
            "value": "3.5m",
            "unit": ""
          },
          {
            "label": "Berserk Claw Strike Attack Interval",
            "value": "5.88 strikes per second",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "15s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Undying Animal",
        "key": "E",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/09hxm7p0c7nmn/skills/duelist-04_e563a842.png",
        "description": "Unleash a fierce howl to briefly reduce incoming damage",
        "stats": [
          {
            "label": "Duration",
            "value": "5s",
            "unit": ""
          },
          {
            "label": "Damage Reduction",
            "value": "40%",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "16s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Vicious Rampage",
        "key": "RMB",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/09hxm7p0c7nmn/skills/duelist-05_b1fd837c.png",
        "description": "Dash forward and unleash a Claw Strike",
        "stats": [
          {
            "label": "Casting",
            "value": "Movement-based damage ability",
            "unit": ""
          },
          {
            "label": "Average Speed",
            "value": "44m/s",
            "unit": ""
          },
          {
            "label": "Maximum Distance",
            "value": "7.5m",
            "unit": ""
          },
          {
            "label": "Range",
            "value": "3m",
            "unit": ""
          },
          {
            "label": "Base Damage",
            "value": "15 damage per strike",
            "unit": ""
          },
          {
            "label": "Percentage Damage",
            "value": "Deal damage equal to 1.5% of the target's Max Health, with an extra 0.057% damage for each point of Rage",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "3s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Regenerative Healing Factor",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/09hxm7p0c7nmn/skills/duelist-06_f97fd7cc.png",
        "description": "Begin to heal and rise with a hefty Bonus Health, shaking off all debuffs. After a brief moment, any remaining Bonus Health morphs into a one-off heal, zeroing out his Rage. Assists in KOs reduce this cooldown",
        "stats": [
          {
            "label": "Bonus Health",
            "value": "300",
            "unit": ""
          },
          {
            "label": "Bonus Health Duration",
            "value": "3s",
            "unit": ""
          },
          {
            "label": "Bonus Health/healing Conversion",
            "value": "1",
            "unit": ""
          },
          {
            "label": "Cooldown Reduction Per Ko Engaged",
            "value": "10s",
            "unit": ""
          },
          {
            "label": "Cooldown",
            "value": "90s",
            "unit": ""
          }
        ]
      },
      {
        "variantIndex": 0,
        "type": "ability",
        "name": "Berserker Rage",
        "key": "Passive",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/heroes/09hxm7p0c7nmn/skills/duelist-07_a5d38561.png",
        "description": "Rage builds when Wolverine attacks or takes hits, boosting the damage of his Claw Strikes and the Bonus Health from his regenerative healing factor",
        "stats": [
          {
            "label": "Max Rage",
            "value": "100",
            "unit": ""
          },
          {
            "label": "Rage Per Savage Claw Hit",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Rage Per Vicious Rampage Hit",
            "value": "15",
            "unit": ""
          },
          {
            "label": "Rage Per Feral Leap Snatch",
            "value": "10",
            "unit": ""
          },
          {
            "label": "Rage Per Berserk Claw Strike Hit",
            "value": "5",
            "unit": ""
          },
          {
            "label": "Rage Per Last Stand Knockback",
            "value": "25",
            "unit": ""
          },
          {
            "label": "Rage Per Hit Taken",
            "value": "8",
            "unit": ""
          },
          {
            "label": "Rage Gain from Taking Hits",
            "value": "2 per second",
            "unit": ""
          }
        ]
      }
    ],
    "teamups": [
      {
        "name": "Blast Slash",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/09hxm7p0c7nmn-0fiivwpc3axbz/avatar_c034c114.png",
        "anchorIds": [
          "wolverine",
          "cyclops"
        ],
        "memberIds": [
          "wolverine",
          "cyclops"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/09hxm7p0c7nmn-0fiivwpc3axbz/base_40b5553d.png",
            "description": "Base Effect: Activation extends the attack range of Savage Claw and Berserk Claw Strike. Vicious Rampage is replaced with Kinetic Claws, granting a brief forward lunge that unleashes a flurry of slashes around.\nEnhanced Effect: When teaming up with Cyclops, Blast Slash is permanently active.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "20",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "8s",
                "unit": ""
              },
              {
                "label": "Attack Range Increase",
                "value": "1m",
                "unit": ""
              },
              {
                "label": "Kinetic Claws Cooldown",
                "value": "3s",
                "unit": ""
              },
              {
                "label": "Kinetic Claws Damage",
                "value": "5 + 0.012% of Max Health as damage per Rage point",
                "unit": ""
              },
              {
                "label": "Kinetic Claws Duration",
                "value": "1s",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/09hxm7p0c7nmn-0fiivwpc3axbz/base_40b5553d.png",
            "description": "Base Effect: Activation extends the attack range of Savage Claw and Berserk Claw Strike. Vicious Rampage is replaced with Kinetic Claws, granting a brief forward lunge that unleashes a flurry of slashes around.\nEnhanced Effect: When teaming up with Cyclops, Blast Slash is permanently active.",
            "stats": [
              {
                "label": "Special Effect",
                "value": "Blast Slash is permanently active.",
                "unit": ""
              }
            ]
          }
        ]
      },
      {
        "name": "Pair of Threes",
        "key": "C",
        "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/1e3akq165rqt0-0fiivwpc3axbz/avatar_03a7f8ee.png",
        "anchorIds": [
          "gambit",
          "wolverine"
        ],
        "memberIds": [
          "gambit",
          "wolverine",
          "cyclops"
        ],
        "tiers": [
          {
            "tier": "base",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/09hxm7p0c7nmn-1e3akq165rqt0/base_4872001c.png",
            "description": "Base Effect: Upon activation, Wolverine receives Kinetic Enhancement, gaining increased Movement Speed and a Jump Boost. Attacking enemies applies Kinetic Particles that detonate after a short delay for bonus damage. The effect lasts for duration.\nEnhanced Effect: When teaming up with Gambit, Wolverine receives Continuous Healing for the entire duration of the ability.",
            "stats": [
              {
                "label": "Cooldown",
                "value": "12s",
                "unit": ""
              },
              {
                "label": "Ability Duration",
                "value": "5s",
                "unit": ""
              },
              {
                "label": "Movement Boost",
                "value": "35%",
                "unit": ""
              },
              {
                "label": "Bonus Jump Height",
                "value": "350",
                "unit": ""
              },
              {
                "label": "Bonus Damage Tick Interval",
                "value": "0.5",
                "unit": ""
              },
              {
                "label": "Bonus Damage",
                "value": "15%",
                "unit": ""
              }
            ]
          },
          {
            "tier": "enhanced",
            "key": "C",
            "icon": "https://www.marvelrivals.com/pc/gw/20261012144108/img/teamups/09hxm7p0c7nmn-1e3akq165rqt0/base_4872001c.png",
            "description": "Base Effect: Upon activation, Wolverine receives Kinetic Enhancement, gaining increased Movement Speed and a Jump Boost. Attacking enemies applies Kinetic Particles that detonate after a short delay for bonus damage. The effect lasts for duration.\nEnhanced Effect: When teaming up with Gambit, Wolverine receives Continuous Healing for the entire duration of the ability.",
            "stats": [
              {
                "label": "Healing Amount",
                "value": "25/s",
                "unit": ""
              }
            ]
          }
        ]
      }
    ]
  }
};
