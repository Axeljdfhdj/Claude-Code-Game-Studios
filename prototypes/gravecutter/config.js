// PROTOTYPE - NOT FOR PRODUCTION
// Question: is cutting through a zombie crowd with a 3-hit sword combo fun for one full stage?
// Date: 2026-12-16
// Every tuning value lives here, each with value, min, max and step. The game reads them live
// through tune.<name> (index.html); the tweak panel, an add-on, writes them back here.
window.CONFIG = {
  seed: 1, // every gameplay random call reads rng(), seeded from this (or ?seed= in the address)
  volume: { value: 0.5, min: 0, max: 1, step: 0.05 },

  // ---- Hero ----
  player_hp:        { value: 100, min: 20, max: 300, step: 5 },    // health per life
  player_lives:     { value: 3, min: 1, max: 9, step: 1 },         // lives in a run
  walk_speed:       { value: 92, min: 40, max: 200, step: 2 },     // px/s along the stage
  jump_speed:       { value: 230, min: 100, max: 400, step: 5 },   // px/s upward at take-off
  gravity:          { value: 720, min: 300, max: 1500, step: 10 }, // px/s^2
  // first person: the eye and how looking around feels
  fov:              { value: 72, min: 50, max: 100, step: 1 },          // degrees, top to bottom of the view
  eye_height:       { value: 0.92, min: 0.6, max: 1.3, step: 0.02 },    // units above the ground
  head_bob:         { value: 0.035, min: 0, max: 0.1, step: 0.005 },    // units the eye bobs while walking
  turn_speed:       { value: 2.6, min: 1, max: 5, step: 0.1 },          // radians/s for the turn keys
  mouse_sens:       { value: 2.2, min: 0.5, max: 6, step: 0.1 },        // turn per mouse pixel (thousandths of a radian)
  touch_look:       { value: 0.55, min: 0.1, max: 2, step: 0.05 },      // turn per screen pixel dragged (hundredths of a radian)
  hurt_invuln:      { value: 0.6, min: 0, max: 2, step: 0.05 },    // s of mercy after a hit
  respawn_invuln:   { value: 2.5, min: 0.5, max: 5, step: 0.1 },   // s of mercy after losing a life

  // ---- Sword ----
  slash_time:       { value: 0.22, min: 0.1, max: 0.5, step: 0.01 },  // s per light cut (hits 1 and 2)
  finisher_time:    { value: 0.36, min: 0.15, max: 0.7, step: 0.01 }, // s for the heavy third cut
  slash_damage:     { value: 1, min: 1, max: 10, step: 1 },            // hp per light cut
  finisher_damage:  { value: 2, min: 1, max: 10, step: 1 },            // hp per heavy cut
  slash_reach:      { value: 32, min: 16, max: 60, step: 1 },          // px in front of the hero
  depth_reach:      { value: 11, min: 4, max: 24, step: 1 },           // px up or down a cut still lands
  aim_assist:       { value: 0.3, min: 0, max: 0.8, step: 0.05 },      // radians a cut turns you toward a zombie near your aim
  combo_window:     { value: 0.32, min: 0.1, max: 0.8, step: 0.02 },   // s after a cut to keep the combo
  knock_speed:      { value: 175, min: 60, max: 400, step: 5 },        // px/s a finisher throws a zombie
  chain_damage:     { value: 2, min: 0, max: 10, step: 1 },            // hp a thrown zombie deals to those it hits
  spin_cost:        { value: 7, min: 0, max: 40, step: 1 },            // hp the spin slash costs you
  spin_damage:      { value: 2, min: 1, max: 10, step: 1 },            // hp to every zombie around you
  spin_radius:      { value: 42, min: 20, max: 90, step: 1 },          // px around you
  spin_cooldown:    { value: 0.7, min: 0, max: 3, step: 0.05 },        // s between spins
  hitstop:          { value: 0.05, min: 0, max: 0.15, step: 0.01 },    // s the action freezes on a hit

  // ---- Zombies ----
  max_attackers:    { value: 2, min: 1, max: 6, step: 1 },          // zombies allowed to swing at once
  attack_cooldown:  { value: 1.2, min: 0.3, max: 4, step: 0.1 },    // s average rest between a zombie's attacks
  shambler_hp:      { value: 4, min: 1, max: 20, step: 1 },
  shambler_speed:   { value: 24, min: 5, max: 80, step: 1 },         // px/s
  shambler_damage:  { value: 8, min: 1, max: 40, step: 1 },
  shambler_windup:  { value: 0.5, min: 0.1, max: 1.5, step: 0.05 },  // s of raised arms before the claw
  runner_hp:        { value: 3, min: 1, max: 20, step: 1 },
  runner_speed:     { value: 66, min: 20, max: 160, step: 2 },
  runner_lunge:     { value: 230, min: 80, max: 400, step: 5 },      // px/s of the lunge
  runner_range:     { value: 80, min: 30, max: 160, step: 2 },       // px away it starts a lunge
  runner_damage:    { value: 10, min: 1, max: 40, step: 1 },
  runner_windup:    { value: 0.4, min: 0.1, max: 1.5, step: 0.05 },
  bloater_hp:       { value: 6, min: 1, max: 30, step: 1 },
  bloater_speed:    { value: 15, min: 5, max: 60, step: 1 },
  bloater_damage:   { value: 10, min: 1, max: 40, step: 1 },
  poison_dps:       { value: 14, min: 0, max: 60, step: 1 },         // hp/s inside a burst cloud (hits zombies too)
  poison_time:      { value: 2.6, min: 0.5, max: 8, step: 0.1 },     // s a cloud lasts
  poison_radius:    { value: 34, min: 10, max: 80, step: 1 },        // px
  crawler_hp:       { value: 2, min: 1, max: 10, step: 1 },
  crawler_speed:    { value: 34, min: 5, max: 100, step: 1 },
  crawler_damage:   { value: 7, min: 1, max: 40, step: 1 },
  crawler_windup:   { value: 0.3, min: 0.1, max: 1.5, step: 0.05 },

  // ---- The Gravekeeper ----
  boss_hp:          { value: 60, min: 10, max: 200, step: 2 },
  boss_speed:       { value: 28, min: 5, max: 80, step: 1 },
  boss_slam_damage: { value: 20, min: 1, max: 60, step: 1 },
  boss_slam_windup: { value: 0.8, min: 0.3, max: 2, step: 0.05 },   // s the shovel hangs overhead
  boss_charge_damage: { value: 18, min: 1, max: 60, step: 1 },
  boss_charge_speed:  { value: 250, min: 80, max: 450, step: 5 },
  boss_stagger:     { value: 8, min: 2, max: 40, step: 1 },         // damage taken before he flinches

  // ---- Pickups ----
  bread_heal:       { value: 30, min: 0, max: 100, step: 5 },
  meat_heal:        { value: 60, min: 0, max: 100, step: 5 },
  coin_points:      { value: 500, min: 0, max: 5000, step: 50 },
};
