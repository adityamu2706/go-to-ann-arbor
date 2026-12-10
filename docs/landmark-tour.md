# Ann Arbor landmark tour

## Player experience

A Tour button opens a small panel offering a three-stop quest through Kerrytown, Burton Memorial Tower, and Michigan Stadium. Start sets the first destination on the existing map and minimap route. The panel names the next stop and shows completed stops and distance. Reaching within 40 metres horizontally and 20 metres vertically of the destination completes that stop. Any travel mode and teleporting are allowed. The primary player owns the quest in split screen.

Arrival produces a notice and advances the route. After the third stop the panel confirms completion and offers replay. Cancel ends the active tour. An active or completed tour survives reloading. Reset game clears tour progress. A Route button restores the current objective if the player changes or clears the map waypoint.

## Implementation

A small landmark-tour module owns versioned state, start/cancel/replay and arrival detection. It uses existing teleport viewpoints for accessible destination coordinates, Lamp save/load for persistence, and the existing map waypoint and notice UI. main.js wires the panel and primary player's position into this module. No new world geometry or data downloads are needed.

## Acceptance checks

- Start shows stop 1 of 3 and the map route to Kerrytown.
- Each destination advances once and updates the route and progress.
- Flying high above a destination does not complete it.
- Completing all three stops shows completion and replay starts fresh.
- Cancel and Reset game clear progress and the tour's own route.
- Reload restores active progress or completion. Invalid saved data starts idle.
- Travel mode changes and map navigation keep working. Route restores guidance.

## Submission

Draft PR to eecs498-aase/go-to-ann-arbor by December 10, 2026, 4:30 PM Eastern. Final PR ready for review and all development sessions uploaded to the Canvas Session Files assignment by December 17, 2026, 11:59 PM Eastern.
