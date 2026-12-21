# ICEWING — every millimeter of wing ice bends roll & raises stall speed: 18 Arctic sorties · 4 fronts · 4 bush airframes · 16 refits · live Climb/De-Ice/Divert dilemmas & flight investigator (built for make.fun)

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/mumuAP/icewing-flight/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/mumuAP/icewing-flight/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

## Polar Icing Bush Flight · v2

Your left wing is carrying more ice than your right. The serum drop is still ahead. Do you spend fuel heating the wings, climb through the cloud top, or turn for the short strip?

![Banking into Glass Sound under the aurora](screenshots/1-cover-aurora-fjord.jpg)

## Fly offline

Run `node serve.ts` with Node 22.18+ from the repository root and open [localhost](http://127.0.0.1:8080) in desktop Chrome with WebGL enabled. Any static HTTP server rooted at `game/` works. No install, build or internet connection is needed. The game keeps route bests in local browser storage.

**First flight**  Press Enter for Glass Sound. Start airborne with guidance and auto throttle. At the ice alert, press 2 for a five-second heat boost. Press E to switch off sustained heating when clear. Hold Space at the drop prompt. Watch the chute open, then press C for the cockpit and follow the diamond to the lit strip. Guidance handles flare and braking until you take the stick.

| Input | Action |
|---|---|
| ↑ / ↓ · A / D or ← / → | Nose down / up · bank left / right |
| Drag · Z / Q · [ / ] | Stick · rudder · pitch trim |
| W / S · T · G | Throttle · auto throttle · approach director |
| F · B · E | Cycle flaps · hold brakes · toggle heat |
| 1 / 2 / 3 or click | Climb · boost de-icing · divert |
| Space · C · X | Drop or hold to link / scan · camera · time scale |
| P / Esc · H · M | Pause · flight notes · mute |

## Four surfaces, one fuel gauge

A 60 Hz six-degree-of-freedom game model integrates air-relative lift, drag, thrust and gravity with quaternion attitude and damped roll, pitch and yaw rates. Wind and moisture build millimetres of ice on each wing, the tail and the windshield. The weaker half-wing sets the stall warning. Unequal lift drives roll, tail ice weakens elevator authority and heat trades thrust and fuel for visibility and lift. The model is tuned for short playable approaches.

![Heated windshield and cockpit instruments](screenshots/2-cockpit-frosted-approach.jpg)

**18 routes × 4 fronts × 4 airframes** give 288 combinations. Fit up to four of 16 kits to the Kestrel, Tern, Petrel or Albatross. Try heat recovery to conserve fuel or crossfeed to balance ice buildup. Fly aurora night, whiteout, freezing rain or katabatic winds. Each assignment has three routes.

| Mission | Objective |
|---|---|
| Medical drop / light station | Drop below 135 / 105 m |
| Beacon repair / rescue | Link for 2 s / scan for 3 s |
| Fuel relay / short field | Arrive with 12 L / stop within 240 m |

![Hangar, refits and route board](screenshots/3-hangar-refit-loadout.jpg)

Open **Flight Investigation** after landing to audit the score. Hand flying and a stable 300 m gate earn points. Delayed decisions, heavy icing, low fuel, stall exposure and rough arrivals cost points. Replay the recorded flight in either view. The graph scales each channel to its labelled peak.

**What if you left the heat off?** The recorder forks a second flight just before you first apply heat. It runs the same flight model and pilot commands without the wing heater. The report gives the first simulated wing stall or surface contact, or compares stall speeds if neither happens before touchdown. Times start at heater activation.

![A recorded gold landing and telemetry](screenshots/4-landing-and-investigator.jpg)

## Checks

Run `node tests/flight-envelope.mjs` for the full matrix and failure cases. Run `node tests/entry.mjs` to check local references, image bounds and the dossier. The competition entrypoint `main.ts` copies the static files and screenshots and uses the unchanged kit library. Set `MAKEFUN_OUTPUT_DIR` to a fresh directory for a local build.

MIT · Includes [Three.js r160](game/vendor/THREE-LICENSE.txt). All scenery, aircraft, instruments and synthesized audio are generated locally by the game.
