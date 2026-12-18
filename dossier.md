# EMBERFALL — A Card Duel

An original, fully offline card battler in a single static HTML file. No network
requests, no external assets, no build step: open `index.html` in a desktop
browser and play.

## The game

You are the Ember Knight. Across the arena stands the Ashen Warden, keeper of
the last ember. Reduce the Warden to 0 HP before it reduces you.

- **Turn structure** — Each turn you gain 3 Energy and draw 5 cards from a
  20-card deck. Unplayed cards are discarded; the discard pile reshuffles when
  the draw pile runs out.
- **Telegraphed intent** — The Warden always shows its next move (attack,
  multi-strike, block, strength buff, or enrage), so every turn is a decision:
  race it, block the big hit, or set up.
- **12 distinct cards** — direct attacks (Ember Strike, Falling Star), a
  two-hit Twin Fangs, Block cards (Stone Guard, Bulwark), Strength scaling
  (Rally, Aegis Oath), card draw and energy (Insight, Surge), healing (Mend),
  poison-over-time (Venom Dart), and Shatter, which strips all enemy Block.
- **Two phases** — Below half health the Warden enrages (+3 Strength) and the
  fight turns into a damage race.
- **Score** — Damage dealt, remaining HP, and speed all feed a final score,
  shown live and on the victory/defeat screen.
- **Three difficulties** — Ember / Flame / Inferno change enemy HP, enemy
  damage, and your starting HP.
- **Controls** — Mouse, or keys 1–7 to play cards and Space to end the turn.

## Presentation

Dark ember-lit arena with rising ember particles, gradient card frames with
cost orbs and type-tinted art panels, animated HP bars, floating damage /
heal / block numbers, hit-shake portraits, a scrolling combat log, and
full-screen victory/defeat panels. Everything is CSS and Unicode glyphs —
zero image files.

## Files

- `game/index.html` — the whole game (markup, styles, logic), with a title screen and the Warden's hand shown (its intent card face-up, the rest face-down).
- `main.ts` — Node 22 entry that copies the game into the output folder
  (`$MAKEFUN_OUTPUT_DIR` or `./out`) for the make.fun program harness.
- `screenshots/` — captures of the title screen, a hand mid-duel with both
  hands visible, the victory screen, and the defeat screen.
- `dossier.md` — this file.

## Run it

```sh
# play: open game/index.html in any desktop browser
# harness: node main.ts   (writes out/index.html)
```
