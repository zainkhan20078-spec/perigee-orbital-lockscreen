'use strict';

const HOUR = 3_600_000;
const RADIUS = 176;
const CENTER = 200;
const STORAGE_KEY = 'perigee';

const $ = (id) => document.getElementById(id);

/** Sample countdowns, placed around the moment the page loads. */
function createPresets(now) {
  return [
    {
      name: 'Lunar orbit insertion',
      start: now - 54 * HOUR,
      target: now + 38.5 * HOUR,
      milestones: [
        ['Propellant loaded', 0.2],
        ['Trans-lunar injection', 0.48],
        ['Navigation lock', 0.75],
        ['Insertion burn', 1],
      ],
    },
    {
      name: 'Spring release freeze',
      start: now - 11 * 24 * HOUR,
      target: now + 9 * 24 * HOUR + 4 * HOUR,
      milestones: [
        ['Feature complete', 0.3],
        ['Beta to customers', 0.52],
        ['Final regression pass', 0.8],
        ['Code freeze', 1],
      ],
    },
    {
      name: 'Chamonix ultra start',
      start: now - 40 * 24 * HOUR,
      target: now + 23 * 24 * HOUR + 7 * HOUR,
      milestones: [
        ['Longest training run', 0.45],
        ['Taper begins', 0.7],
        ['Travel to Chamonix', 0.95],
        ['Start line', 1],
      ],
    },
  ];
}

function createCustom({ name, start, target }) {
  return {
    name,
    start,
    target,
    milestones: [['A quarter of the way', 0.25], ['Halfway', 0.5], ['Three quarters', 0.75], [name, 1]],
  };
}

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
}

function save(changes) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...loadSaved(), ...changes }));
  } catch {
    // Storage can be blocked. The countdown still works for this visit.
  }
}

/** Point on the orbit for a progress ratio, starting at twelve o'clock. */
function pointAt(ratio, radius = RADIUS) {
  const angle = ratio * Math.PI * 2 - Math.PI / 2;
  return [CENTER + radius * Math.cos(angle), CENTER + radius * Math.sin(angle)];
}

function svg(name, attributes) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', name);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
  return node;
}

/** "in 3 days", "in 5 h", "in 12 min" or "Done". */
function describe(ms) {
  if (ms <= 0) return 'Done';
  if (ms >= 48 * HOUR) return `in ${Math.round(ms / (24 * HOUR))} days`;
  if (ms >= HOUR) return `in ${Math.round(ms / HOUR)} h`;
  return `in ${Math.max(1, Math.round(ms / 60_000))} min`;
}

const formatTarget = new Intl.DateTimeFormat('en-GB', {
  weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit',
});
const formatDate = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const formatTime = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });
const pad = (value) => String(value).padStart(2, '0');

const saved = loadSaved();
const presets = createPresets(Date.now());
if (saved.custom) presets.push(createCustom(saved.custom));

let mission;
let rows = [];
let preview = null; // null follows the real clock, 0 to 1 previews that point.
let lastSecond = null;

function select(index) {
  mission = presets[index];
  $('mission-title').textContent = mission.name;
  $('mission-target').textContent = formatTarget.format(mission.target);
  $('preset').value = String(index);

  $('markers').replaceChildren();
  $('milestones').replaceChildren();
  rows = mission.milestones.map(([title, ratio]) => {
    const [cx, cy] = pointAt(ratio);
    const marker = svg('circle', { cx, cy, r: 6 });
    $('markers').append(marker);

    const button = document.createElement('button');
    const label = document.createElement('span');
    const when = document.createElement('span');
    button.type = 'button';
    label.textContent = title;
    button.append(label, when);
    button.addEventListener('click', () => setPreview(ratio));

    const item = document.createElement('li');
    item.append(button);
    $('milestones').append(item);
    return { ratio, marker, button, when };
  });
  setPreview(null);
}

function setPreview(ratio) {
  preview = ratio;
  $('live').disabled = ratio === null;
  lastSecond = null;
}

function render() {
  const span = mission.target - mission.start;
  const now = preview === null ? Date.now() : mission.start + span * preview;
  const progress = Math.min(1, Math.max(0, (now - mission.start) / span));

  $('progress').style.strokeDashoffset = 1 - progress;
  const [x, y] = pointAt(progress);
  $('craft').setAttribute('cx', x);
  $('craft').setAttribute('cy', y);

  const second = Math.floor(Math.max(0, mission.target - now) / 1000);
  if (second !== lastSecond) {
    lastSecond = second;
    renderText(second, now);
  }
  if (document.activeElement !== $('scrubber') || preview === null) {
    $('scrubber').value = Math.round(progress * 1000);
  }
  requestAnimationFrame(render);
}

function renderText(second, now) {
  const days = Math.floor(second / 86_400);
  $('days').textContent = days;
  $('days-unit').textContent = days === 1 ? 'day' : 'days';
  $('hms').textContent = [Math.floor(second / 3600) % 24, Math.floor(second / 60) % 60, second % 60].map(pad).join(':');

  let nextFound = false;
  for (const { ratio, marker, button, when } of rows) {
    const at = mission.start + (mission.target - mission.start) * ratio;
    const state = now >= at ? 'done' : nextFound ? 'later' : 'next';
    if (state === 'next') nextFound = true;
    marker.dataset.state = state;
    button.dataset.state = state;
    when.textContent = describe(at - now);
  }

  const clock = new Date();
  $('clock-date').textContent = formatDate.format(clock);
  $('clock-time').textContent = formatTime.format(clock);
}

function setTheme(name) {
  document.documentElement.dataset.theme = name;
  document.querySelector(`#themes [value="${name}"]`).checked = true;
  document.querySelector('meta[name="theme-color"]').content =
    getComputedStyle(document.documentElement).getPropertyValue('--sky').trim();
}

function fillPresetMenu() {
  $('preset').replaceChildren(...presets.map(({ name }, index) => new Option(name, index)));
}

for (let i = 0; i < 60; i++) {
  const [x1, y1] = pointAt(i / 60, 190);
  const [x2, y2] = pointAt(i / 60, i % 5 ? 194 : 199);
  $('ticks').append(svg('line', { x1, y1, x2, y2 }));
}

$('preset').addEventListener('change', (event) => {
  select(Number(event.target.value));
  save({ preset: Number(event.target.value) });
});
$('scrubber').addEventListener('input', (event) => setPreview(event.target.value / 1000));
$('live').addEventListener('click', () => setPreview(null));
$('themes').addEventListener('change', (event) => {
  setTheme(event.target.value);
  save({ theme: event.target.value });
});

$('customize').addEventListener('click', () => {
  const soon = new Date(Date.now() - new Date().getTimezoneOffset() * 60_000 + 7 * 24 * HOUR);
  $('form').reset();
  $('field-target').value = soon.toISOString().slice(0, 16);
  $('field-target').setCustomValidity('');
  $('dialog').showModal();
});
$('cancel').addEventListener('click', () => $('dialog').close());
$('field-target').addEventListener('input', (event) => event.target.setCustomValidity(''));
$('form').addEventListener('submit', (event) => {
  const target = new Date($('field-target').value).getTime();
  if (!(target > Date.now())) {
    event.preventDefault();
    $('field-target').setCustomValidity('Choose a time in the future.');
    $('field-target').reportValidity();
    return;
  }
  const custom = { name: $('field-title').value.trim() || 'My deadline', start: Date.now(), target };
  presets.splice(3, 1, createCustom(custom));
  fillPresetMenu();
  select(3);
  save({ custom, preset: 3 });
});

fillPresetMenu();
setTheme(['night', 'dawn', 'eclipse'].includes(saved.theme) ? saved.theme : 'night');
select(presets[saved.preset] ? saved.preset : 0);
render();
