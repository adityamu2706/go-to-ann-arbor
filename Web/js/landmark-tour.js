// One quest, owned by the primary player. All arrival and persistence rules live here.
export const TOUR_STOPS = [
  { id: 'kerrytown', name: 'Kerrytown' },
  { id: 'burton', name: 'Burton Memorial Tower' },
  { id: 'stadium', name: 'Michigan Stadium' },
];

export function createLandmarkTour({ saved, save, destinations, groundHeight, map, notify, panel, tracker }) {
  let completed = saved?.version === 1 && Number.isInteger(saved.completed)
    && saved.completed >= 0 && saved.completed <= TOUR_STOPS.length ? saved.completed : null;
  let route = null;
  let lastText = '';
  const status = panel.querySelector('[data-tour-status]');
  const start = panel.querySelector('[data-tour-start]');
  const cancel = panel.querySelector('[data-tour-cancel]');
  const routeButton = panel.querySelector('[data-tour-route]');
  const active = () => completed !== null && completed < TOUR_STOPS.length;
  const persist = () => save(completed === null ? null : { version: 1, completed });

  function clearRoute() {
    if (map.waypoint === route) map.waypoint = null;
    route = null;
  }

  function showRoute() {
    if (!active()) return;
    const stop = TOUR_STOPS[completed];
    route = { ...destinations[stop.id], name: stop.name };
    map.waypoint = route;
  }

  function render(position) {
    let text = 'Visit Kerrytown, Burton Memorial Tower, and Michigan Stadium. Travel any way you like. Get within 40 m of each stop at ground level.';
    if (active()) {
      const stop = TOUR_STOPS[completed];
      const target = destinations[stop.id];
      const distance = position ? ` · ${Math.round(Math.hypot(position.x - target.x, position.z - target.z))} m away` : '';
      text = `${completed} of 3 visited · Next: ${stop.name}${distance}. Follow the gold map route. Arrive within 40 m at ground level.`;
    } else if (completed === TOUR_STOPS.length) {
      text = 'Tour complete! You visited all three Ann Arbor landmarks.';
    }
    if (text === lastText) return;
    status.textContent = text;
    lastText = text;
    if (tracker) {
      tracker.hidden = !active();
      if (active()) tracker.textContent = `Tour · ${completed}/3 visited · ${TOUR_STOPS[completed].name}`;
    }
    start.hidden = active();
    start.textContent = completed === TOUR_STOPS.length ? 'Replay tour' : 'Start tour';
    cancel.hidden = !active();
    routeButton.hidden = !active();
  }

  function reset() {
    clearRoute();
    completed = null;
    persist();
    render();
  }

  start.onclick = () => {
    completed = 0;
    persist();
    showRoute();
    render();
    notify('Tour started · First stop: Kerrytown', 3);
  };
  cancel.onclick = () => { reset(); notify('Tour cancelled', 2); };
  routeButton.onclick = showRoute;
  showRoute();
  render();

  return {
    reset,
    update(position) {
      if (!active()) return;
      const stop = TOUR_STOPS[completed];
      const target = destinations[stop.id];
      if (Math.hypot(position.x - target.x, position.z - target.z) <= 40
        && Math.abs(position.y - groundHeight(target.x, target.z)) <= 20) {
        clearRoute();
        completed++;
        persist();
        showRoute();
        notify(completed === TOUR_STOPS.length ? 'Tour complete · All 3 landmarks visited!' : `${stop.name} visited · Next: ${TOUR_STOPS[completed].name}`, 4);
      }
      render(position);
    },
  };
}
