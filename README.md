# 🥌 Aurora Curling — Northern Lights Cup

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/superaidon/aurora-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/superaidon/aurora-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)


An original, complete curling game that plays offline in a desktop (or mobile)
browser from static files. No build step, no network requests, no assets:
every visual is drawn on canvas and every sound is synthesized with WebAudio.

**Play:** open `game/index.html` in Chrome. That's it.

Entry for the make.fun bounty
[Make the best curling game](https://make.fun/bounty/best-curling-game-20261228-2125).

## The match

- 2 / 4 / 6 ends (your choice), 8 stones per team per end, alternating throws.
- The team without the **hammer** throws first; the hammer throws last.
- Only the team with the stone closest to the button scores — one point for
  each of its stones closer than the opponent's best.
- A blank end keeps the hammer; otherwise it passes to the team that did not
  score. A tied match plays an extra end.
- Live scoreboard with end, hammer, stones remaining and shot stone,
  end-by-end scorecard, and a running commentary line.

## Controls

| Action | Input |
| --- | --- |
| Aim | Move the mouse / drag on touch (or ← →) — the dotted line bends with the curl |
| Handle (spin) | Q / E, or click in-turn · straight · out-turn |
| Weight (power) | Hold mouse / SPACE to charge, release to deliver |
| Sweep | Hold mouse / SPACE while your stone slides |
| Pause / mute | P / M (or the corner buttons) |

## Physics — one simulation for everything

Fixed-substep integration shared by live play, the aim prediction and the AI:

- **Ice friction** decelerates every stone; a delivered stone that stops
  short of the far hog line, or leaves the sheet, is removed.
- **Curl:** handle makes the stone bend sideways, more as it slows — aim
  wide of the button and let it come in.
- **Sweeping** warms the ice in front of the stone: friction drops and the
  curl straightens, so a swept stone runs farther and straighter. The brush
  and its fading trail are drawn on the sheet.
- **Collisions** are equal-mass discs with restitution and spin transfer, so
  takeouts, raises, freezes, guards and buried stones all emerge naturally.

## The AI skip

The Aurora rink plans like a skip, not a dice roll. For every throw it
searches angle × weight × handle over candidate targets (button, wings,
guards, the shot stone, takeout lines), simulates each candidate with the
real physics on a cloned sheet, and evaluates the resulting position:
counting stones, shot-stone closeness, second-stone pressure, guards and
hammer value. Difficulty (Club / Pro / Champion) is execution noise on the
chosen throw. The AI also sweeps its own light stones.

## Presentation

Top-down pebbled sheet with the house, hog/back lines and hack; granite
stones with team handles and spin; stone trails, brush trail, impact
particles and screen shake; aurora sky over the rink; synthesized slide
rumble, stone clacks, sweep swish and scoring chimes; tutorial hints for
your first throws; fully playable with touch.

## Self-test

Open `game/index.html?autotest=1`: it asserts the physics (draw weight
stops on the button, sweeping extends a light stone, a takeout clears the
house) and plays a full AI-vs-AI match, printing the result on the page.
Screenshots are real renders of seeded scenes (`?shot=play|aim|start|end`).

## Layout

```
game/index.html   the whole game (HTML/CSS/JS, no dependencies)
screenshots/      4 real renders; first by name is the cover
main.ts           hand-in program: copies game/ + screenshots/, writes dossier.json
vendor/           make.fun kit library (unchanged) used by main.ts
LICENSE           MIT
```

## License

MIT — see `LICENSE`.
