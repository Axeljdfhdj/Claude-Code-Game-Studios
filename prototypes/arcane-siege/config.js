// PROTOTYPE - NOT FOR PRODUCTION
// Question: Is juggling three spells and choosing when a fusion is worth the mana fun while staying on the move?
// Date: 2026-12-16
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Feel: view and movement ----
  mouse_sens: { value: 2.2, min: 0.4, max: 6, step: 0.1 },      // milliradians of turn per mouse pixel
  key_turn: { value: 2.6, min: 1, max: 5, step: 0.1 },          // rad/s when aiming with the arrow keys
  touch_sens: { value: 5.5, min: 1, max: 15, step: 0.5 },      // milliradians of turn per screen pixel dragged on a phone
  touch_assist: { value: 0.16, min: 0, max: 0.4, step: 0.01 },  // radians: on a phone, Lightning snaps to a monster this near the crosshair
  fov: { value: 80, min: 60, max: 105, step: 1 },               // degrees, vertical
  render_scale: { value: 0.55, min: 0.3, max: 1, step: 0.05 },  // 3D resolution vs the window: chunky retro pixels, and fast
  move_speed: { value: 9, min: 4, max: 16, step: 0.5 },         // m/s on foot
  ground_accel: { value: 14, min: 4, max: 30, step: 1 },        // how fast the run reaches full speed (1/s)
  air_accel: { value: 3.5, min: 0, max: 12, step: 0.5 },        // steering in the air (1/s)
  jump_speed: { value: 8.2, min: 4, max: 14, step: 0.2 },       // m/s upward
  gravity: { value: 24, min: 10, max: 40, step: 1 },            // m/s²
  dash_speed: { value: 26, min: 12, max: 40, step: 1 },         // m/s during a dash
  dash_time: { value: 0.17, min: 0.08, max: 0.4, step: 0.01 },  // s; you cannot be hit while dashing
  dash_cooldown: { value: 0.8, min: 0.2, max: 3, step: 0.05 },  // s
  head_bob: { value: 1, min: 0, max: 2, step: 0.1 },            // hand sway while running, x normal
  shake: { value: 1, min: 0, max: 2, step: 0.1 },               // screen shake, x normal

  // ---- The mage ----
  player_hp: { value: 100, min: 20, max: 300, step: 5 },
  player_mana: { value: 100, min: 40, max: 300, step: 5 },
  mana_regen: { value: 8, min: 0, max: 30, step: 0.5 },         // mana per second, once you stop casting
  mana_regen_delay: { value: 0.7, min: 0, max: 3, step: 0.1 },  // s after a cast before mana comes back

  // ---- Spell 1: Fireball, a slow orb that explodes in an area ----
  fire_cost: { value: 15, min: 0, max: 60, step: 1 },
  fire_cooldown: { value: 0.5, min: 0.1, max: 2, step: 0.05 },  // s between throws
  fire_speed: { value: 30, min: 10, max: 60, step: 1 },         // m/s
  fire_damage: { value: 45, min: 5, max: 200, step: 1 },        // at the centre; half at the edge
  fire_radius: { value: 3.8, min: 1, max: 8, step: 0.1 },       // m

  // ---- Spell 2: Frost Shards, a fast spray that slows ----
  frost_cost: { value: 2, min: 0, max: 10, step: 0.5 },         // per shard
  frost_rate: { value: 11, min: 3, max: 25, step: 1 },          // shards per second while held
  frost_speed: { value: 60, min: 20, max: 100, step: 1 },       // m/s
  frost_damage: { value: 7, min: 1, max: 40, step: 1 },         // per shard
  frost_spread: { value: 0.035, min: 0, max: 0.15, step: 0.005 }, // radians of scatter
  frost_slow: { value: 0.45, min: 0.1, max: 1, step: 0.05 },    // a chilled monster moves at this x speed
  frost_slow_time: { value: 1.6, min: 0.2, max: 5, step: 0.1 }, // s

  // ---- Spell 3: Lightning, an instant beam that jumps ----
  bolt_cost: { value: 13, min: 0, max: 60, step: 1 },
  bolt_cooldown: { value: 0.42, min: 0.1, max: 2, step: 0.02 },
  bolt_damage: { value: 30, min: 5, max: 150, step: 1 },
  bolt_range: { value: 42, min: 10, max: 80, step: 1 },          // m
  bolt_chains: { value: 3, min: 0, max: 8, step: 1 },            // extra monsters it jumps to (4 in all)
  bolt_chain_range: { value: 7.5, min: 2, max: 16, step: 0.5 },  // m between jumps
  bolt_falloff: { value: 0.8, min: 0.3, max: 1, step: 0.05 },    // damage x per jump
  bolt_assist: { value: 0.09, min: 0, max: 0.3, step: 0.01 },    // radians: the bolt snaps to a monster this near the crosshair

  // ---- Fusions: much stronger, much more mana ----
  fusion_cooldown: { value: 0.9, min: 0.2, max: 3, step: 0.05 },
  plasma_cost: { value: 45, min: 10, max: 100, step: 1 },        // Fire + Lightning
  plasma_speed: { value: 20, min: 8, max: 40, step: 1 },
  plasma_blast: { value: 40, min: 0, max: 200, step: 1 },        // impact damage
  plasma_radius: { value: 6.5, min: 2, max: 12, step: 0.5 },     // m, the storm
  plasma_time: { value: 3, min: 1, max: 8, step: 0.25 },         // s the storm lasts
  plasma_tick: { value: 0.25, min: 0.1, max: 1, step: 0.05 },    // s between zaps
  plasma_tick_damage: { value: 14, min: 1, max: 60, step: 1 },   // per zap, to every monster inside
  plasma_pull: { value: 3, min: 0, max: 10, step: 0.5 },         // m/s pull toward the centre
  shatter_cost: { value: 40, min: 10, max: 100, step: 1 },       // Fire + Frost
  shatter_range: { value: 13, min: 4, max: 25, step: 0.5 },      // m
  shatter_angle: { value: 0.85, min: 0.3, max: 1.5, step: 0.05 },// radians each side of the aim
  shatter_damage: { value: 85, min: 10, max: 300, step: 5 },
  shatter_knock: { value: 16, min: 0, max: 40, step: 1 },        // m/s shove
  glacial_cost: { value: 40, min: 10, max: 100, step: 1 },       // Frost + Lightning
  glacial_damage: { value: 42, min: 5, max: 200, step: 1 },      // to every monster in the chain
  glacial_chains: { value: 7, min: 1, max: 15, step: 1 },
  glacial_chain_range: { value: 11, min: 3, max: 20, step: 0.5 },
  glacial_freeze: { value: 2.5, min: 0.5, max: 6, step: 0.1 },   // s frozen solid
  frozen_bonus: { value: 1.5, min: 1, max: 3, step: 0.1 },       // a frozen monster takes x damage

  // ---- Pickups ----
  mana_orb: { value: 11, min: 0, max: 50, step: 1 },             // mana per blue orb
  health_orb: { value: 15, min: 0, max: 60, step: 1 },           // health per red orb
  health_drop: { value: 0.22, min: 0, max: 1, step: 0.02 },      // chance a small monster drops one
  orb_magnet: { value: 7, min: 0, max: 20, step: 0.5 },          // m: orbs fly to you inside this
  orb_life: { value: 20, min: 5, max: 60, step: 1 },             // s

  // ---- Monsters ----
  ghoul_hp: { value: 42, min: 5, max: 200, step: 1 },
  ghoul_speed: { value: 5.4, min: 1, max: 10, step: 0.1 },
  ghoul_damage: { value: 9, min: 1, max: 40, step: 1 },
  ghoul_windup: { value: 0.42, min: 0.1, max: 1.5, step: 0.02 }, // s of raised claws before the hit
  wisp_hp: { value: 30, min: 5, max: 200, step: 1 },
  wisp_speed: { value: 6, min: 1, max: 12, step: 0.5 },
  wisp_range: { value: 15, min: 6, max: 30, step: 1 },           // m it tries to keep from you
  wisp_fire: { value: 2.4, min: 0.6, max: 6, step: 0.1 },        // s between curses
  wisp_shot_speed: { value: 13, min: 5, max: 30, step: 0.5 },
  wisp_damage: { value: 11, min: 1, max: 40, step: 1 },
  brute_hp: { value: 230, min: 30, max: 800, step: 10 },
  brute_speed: { value: 3.2, min: 1, max: 8, step: 0.1 },
  brute_charge_speed: { value: 17, min: 6, max: 30, step: 0.5 },
  brute_windup: { value: 0.85, min: 0.3, max: 2, step: 0.05 },   // s it paws the ground before charging
  brute_damage: { value: 24, min: 5, max: 60, step: 1 },         // charge hit
  brute_slam: { value: 15, min: 5, max: 60, step: 1 },           // close swipe
  brute_charge_cd: { value: 4, min: 1, max: 10, step: 0.5 },     // s between charges
  boss_hp: { value: 2400, min: 300, max: 8000, step: 100 },
  boss_speed: { value: 2.4, min: 0.5, max: 6, step: 0.1 },
  boss_cd: { value: 2.6, min: 0.8, max: 6, step: 0.1 },          // s between its attacks (faster below 40% health)
  boss_volley_damage: { value: 13, min: 1, max: 50, step: 1 },
  boss_slam_damage: { value: 22, min: 1, max: 60, step: 1 },     // the ground wave: jump it
  boss_wave_speed: { value: 11, min: 4, max: 25, step: 0.5 },    // m/s

  // ---- Waves (6 = the Hollow Warden) ----
  max_alive: { value: 12, min: 3, max: 30, step: 1 },
  spawn_gap: { value: 0.8, min: 0.1, max: 3, step: 0.05 },       // s between monsters at the gates
  wave_break: { value: 4, min: 1, max: 15, step: 0.5 },          // s of quiet between waves
  w1_ghoul: { value: 9, min: 1, max: 40, step: 1 },              // wave 1 comes as 1, then 3, then the rest
  w1_wisp: { value: 0, min: 0, max: 20, step: 1 },
  w1_brute: { value: 0, min: 0, max: 6, step: 1 },
  w2_ghoul: { value: 10, min: 0, max: 40, step: 1 },
  w2_wisp: { value: 3, min: 0, max: 20, step: 1 },
  w2_brute: { value: 0, min: 0, max: 6, step: 1 },
  w3_ghoul: { value: 9, min: 0, max: 40, step: 1 },
  w3_wisp: { value: 4, min: 0, max: 20, step: 1 },
  w3_brute: { value: 1, min: 0, max: 6, step: 1 },
  w4_ghoul: { value: 12, min: 0, max: 40, step: 1 },
  w4_wisp: { value: 5, min: 0, max: 20, step: 1 },
  w4_brute: { value: 2, min: 0, max: 6, step: 1 },
  w5_ghoul: { value: 15, min: 0, max: 40, step: 1 },
  w5_wisp: { value: 6, min: 0, max: 20, step: 1 },
  w5_brute: { value: 3, min: 0, max: 6, step: 1 },
  boss_adds: { value: 4, min: 0, max: 12, step: 1 },             // ghouls at most beside the Warden
  boss_add_gap: { value: 7, min: 2, max: 20, step: 0.5 },        // s between them
};
