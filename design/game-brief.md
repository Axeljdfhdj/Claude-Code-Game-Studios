# Game Brief: Gravecutter

## In your words
Can you make a game where you have to fight zombies and you have a sword make it 2d right now
1-8. You pick just do it
After play: Can you make it phone adapted pls with like buttons
After play: Make it so that it is 3d
After play: Now make it so that you can play it in first person make it smooth and make the animation also smooth

**Pitch:** A lone swordsman cuts a path through a moonlit graveyard full of shambling zombies, combo by combo, to the giant gravekeeper zombie at its gate. *(inferred (strong))*

**Genre:** beat-em-up (side-scrolling brawler) *(inferred (strong))*

**Controls:** W and S or Up and Down to walk forward and back, A and D to step sideways, the mouse (grabbed on a click) or Left and Right or Q and E to turn, J, Z or a left click to slash (tap for a 3-hit combo), K, X or Space to jump, L, C or a right click for a spin slash that clears all around you at a small health cost, Esc or P to pause. *(guessed)* On a phone: a thumb stick on the left to walk and step sideways, a drag on the screen to look around, SLASH, JUMP and SPIN buttons on the right, a pause button top right, and a tap to start.

**Question:** is cutting through a zombie crowd with a 3-hit sword combo fun for one full stage? *(guessed)*

**Hooks:** the sword's combo ends in a heavy third cut that knocks zombies down and back into the ones behind them, so a crowd falls in a chain. *(inferred (strong))*

**Intent:**

## Look and references
- Look: moonlit gothic low-poly 3D, seen through the hero's eyes, rendered sharp at full screen size with a pixel-art HUD on top; the hero's gauntlet and sword are in view and swing in eased arcs with a white trail. Mood: eerie but punchy, a hero cutting through the dead. Shapes: everyone built of boxes and low-poly balls, each with a dark outline hull; the hero upright with a long bright blade and a crimson scarf (seen whole on the title); zombies hunched, ragged and lopsided, turning to face you; tombstones, an iron fence, dead trees and chapels on both sides of the path. Palette: hero in steel and crimson (player), zombies in sickly green with glowing yellow-green eyes (threat), ground in cool slate and moss (ground), moonlight pale blue with a white sword trail (accent); warm light only from the lanterns. Signature: a big low moon and drifting ground fog that the sword's swing pushes aside. Every figure modelled, no emoji.
- References: none given; the genre's best side-scrolling brawlers (stop-and-go stages, a crowd that falls in a chain). *(guessed)*
- View: 3D · Camera: first person, at the hero's eye height, with an eased head bob, a lean into side steps, a dip on landing and a fall to the ground when knocked down; every frame draws between game steps so motion is smooth at any frame rate. Each fight holds you between two misty walls until the group is beaten; a GO arrow points down the path and arrows at the screen edge show zombies you cannot see. The title still shows the hero from the side. *(provisional)*

## First minute
The title shows the moon over the graveyard and the controls; Enter starts. The hero stands at the cemetery gate; a "Go" arrow points right. Two slow zombies shuffle out from behind tombstones: slashing teaches the combo, and the third cut knocks one into the other and both fall. The screen unlocks and the arrow says Go again. A crate breaks to show a loaf of bread that heals. At the second group, five zombies come from both sides, one of them a lunging runner: the hero is surrounded for the first time, and the spin slash clears the ring. That is the hook paying off.

## Challenge
The first real fight is the second group (about 40 seconds in): five zombies from both sides, including a fast runner. Later groups add a bloated zombie that bursts in a poison cloud and a crawler that grabs from the ground. The stage ends with the Gravekeeper, a huge zombie boss with an overhead slam and a charge. The hero has 3 lives; losing one respawns on the spot with brief invulnerability; losing all three ends the run with a game over and restart *(provisional)*.

## Core loop
- Walk right until a group of zombies locks the screen.
- Slash combos, knockdowns and the spin slash to clear the group while dodging hits.
- Break crates for food and score, then the screen unlocks: walk on to the next, harder group.
- Beat the Gravekeeper to win; lose all lives and restart the stage.

## Goal & fail state
- Win: reach the graveyard's end and beat the Gravekeeper boss; results show score, time and lives left. *(provisional)*
- Fail: lose all 3 lives; game over, restart from the start. *(provisional)*

## Features
- [x] Sword combat: a 3-hit slash combo whose last cut knocks zombies down and into others, a jump, and a spin slash that costs a little health
- [x] Side-scrolling stage with stop-and-go fights: the screen locks per group, then "Go" points on
- [x] Aim assist: a cut turns you a little toward the zombie nearest your aim, so a swing near one lands
- [x] 5 enemy kinds, each attacking differently: shambler (slow claw), runner (lunge), bloater (bursts in poison), crawler (bites low, jump it), and the Gravekeeper boss (slam and charge)
- [x] Breakable crates and gravestones with food that heals and points
- [x] Health bar, 3 lives with respawn on the spot, score, and the enemy bar showing the hit zombie's name and health
- [x] Title, pause, game over and restart, and results screens; sound effects through Web Audio with a mute
- [x] Phone controls: on-screen thumb stick and SLASH, JUMP, SPIN and pause buttons, in landscape or portrait

## Keep
-

## Avoid
-

## Out of scope
- Many stages, each ending on a boss: grow it
- Weapons picked up from the ground: change it after play
- Two players on one keyboard: change it after play
- Weapons that break after a few hits: change it after play

## Build order
1. One graveyard stage from the gate to the Gravekeeper: walking, sword combo, four zombie groups that ramp, crates, the boss, 3 lives, win and game over.
2. Tune feel and difficulty after play.

---
**Kill condition:** if the sword still feels floaty or the crowds feel like mush after two tuning rounds. *(guessed)*

**Who it's for / what they feel:** a player who wants a short, punchy fight and the power of a crowd falling to one sword. *(guessed)*

**Games you love / don't:**
