# Game Brief: Arcane Siege

## In your words
make a 3d game where you fight against monsters using different types of magic each with their own type of style of attack and it drains your mana and you can combine them to make an even stronger attack but drains even more mana(only 3 spells rn)

Answers: "Do the usual make sure it's smooth"

After play: Make it mobile friendly with arrows and buttons

**Pitch:** A battle-mage holds a ruined arena against waves of monsters with three spells that each fight differently, and fuses them into huge combo blasts that burn through mana.

**Genre:** first-person spell shooter, arena waves

**Controls:** WASD move, mouse look and aim, Space jump, Shift dash. Left click casts the selected spell; 1 / 2 / 3 (or scroll) pick a spell; hold one spell key and tap another to prime their fusion, then click to cast it. Esc pauses (mouse sensitivity in the pause screen). *(inferred (strong))* On a phone (sideways): an arrow pad on the left moves, dragging the right side aims, and buttons cast, jump, dash, pick a spell, fuse (FUSE then a spell, or hold one spell and tap another) and pause; aim speed in the pause screen.

**Question:** Is juggling three spells and choosing when a fusion is worth the mana fun while staying on the move? *(guessed)*

**Hooks:** three spells with their own attack style; fusing any two into a much stronger attack that drains much more mana.

**Intent:** payoff builds *(provisional)*

## Look and references
- Look: high-contrast retro like Dusk / ULTRAKILL: a ruined stone arena at night, dark blue-grey stone, cold moonlight and fog; spells are the brightest things on screen (fire orange-gold, frost ice-cyan, lightning violet-white); monsters sickly green and bone, each with its own chunky low-poly silhouette, flashing white when hit; shadows cool, spell light warm. Signature: the gauntleted hands always on screen, runes glowing in the colour of the held spell, both colours swirling when a fusion is primed. Every figure drawn, no emoji, no plain circles. *(provisional)*
- References: Dusk, ULTRAKILL (chunky low-poly, speed, glow in the dark). *(provisional)*
- View: 3D · Camera: first person, hands visible, no mouse smoothing *(provisional)*

## First minute
You stand in the arena as fog rolls off the walls. A rune on the floor reads "Click to cast": you fling a Fireball at a shambling ghoul and it bursts. Three more ghouls come; press 3 and Lightning arcs through all of them. A hint: "Hold 1, tap 3"; your hands glow gold and violet and a Plasma Storm wipes the next pack. The mana bar plunges, and blue orbs fly to you from the bodies.

## Challenge
Waves 1–2 teach the spells. By wave 3, ranged wisps and a heavy brute come together, and you can't fuse your way out without running dry. Health and mana orbs drop from monsters. Dying restarts the arena from wave 1. Wave 6 is the boss, the Hollow Warden, who needs every spell. *(provisional)*

## Core loop
- Move and dodge while casting the spell that fits the threat
- Kills drop mana orbs; spend them on fusions to clear big packs
- Clear a wave, short breather, a harder mix arrives
- Die and restart from wave 1; beat the boss to win

## Goal & fail state
- Survive 5 waves and defeat the Hollow Warden on wave 6. Health at zero ends the run. *(provisional)*

## Features
- [x] Fireball: slow orb, explodes in an area, medium mana
- [x] Frost Shards: fast spray that slows monsters, small mana per shard
- [x] Lightning: instant beam that jumps between up to 4 enemies, medium mana
- [x] Three fusions at much higher mana: Fire+Lightning = Plasma Storm (lingering, zaps all inside); Fire+Frost = Shatterflame (huge cone blast with knockback); Frost+Lightning = Glacial Arc (chain beam that freezes every enemy it hits)
- [x] Mana that regenerates slowly, plus blue mana orbs and red health orbs dropped by monsters
- [x] 4 enemy kinds, each attacking differently: rushing ghouls, ranged wisps, charging brutes, and the Hollow Warden boss
- [x] Phone controls: arrow pad, drag to aim, Cast / Jump / Dash / spell / Fuse / Pause buttons, HUD moved clear of the thumbs (not yet tried on a real phone)
- [ ] Smooth feel: steady 60 fps, raw mouse look, a quick dash, hit markers and kill sound, screen-edge hit direction, each spell with its own recoil, glow and sound

## Your systems
- spells with different attack styles · in the slice
- mana drain · in the slice
- combining spells · in the slice

## Keep
-

## Avoid
- Choppy or laggy controls ("make sure it's smooth")

## Out of scope
- A campaign of levels: grow it
- Spell upgrades and new spells: add it as a feature
- Online play: needs a server: not built yet

## Build order
1. The slice: one arena, 3 spells, 3 fusions, mana, 6 waves ending with the boss, death and restart.

---
**Kill condition:** if fusions are never worth the mana after two tuning rounds *(guessed)*

**Who it's for / what they feel:** fast-shooter fans who want to feel like a powerful mage *(guessed)*

**Games you love / don't:** Dusk, ULTRAKILL (the look and the speed) *(provisional)*
