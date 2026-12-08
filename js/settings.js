/**
 * Master settings: the knobs that get tuned once before the month starts.
 *
 * SCHEMA drives both the master panel (master.html) and the defaults in
 * the show. Values live in data/settings.json via the server; the show
 * polls them every few seconds so the panel can be used from another
 * machine on the network while the projector shows the result.
 */

export const SCHEMA = [
  { group: "Render" },
  { key: "pointsTex", label: "Points (texture side)", min: 128, max: 1024, step: 64, def: 384,
    note: "points = side squared: 256 = 65k, 512 = 262k, 1024 = 1M. Biggest cost on the Pi. With one picture across the projectors the side grows by root 2 (384 becomes 576) so the colours stay the same." },
  { key: "iters", label: "Iterations per frame", min: 1, max: 4, step: 1, def: 2,
    note: "More = denser image per frame, proportionally more GPU." },
  { key: "decay", label: "Trail decay", min: 0.5, max: 0.995, step: 0.005, def: 0.7,
    note: "How much of last frame survives. Higher = denser, slower to change." },
  { key: "exposure", label: "Exposure bias", min: 0.05, max: 20, step: 0.05, def: 10.45,
    note: "Multiplies the automatic exposure, which keeps sparse and dense designs in range." },
  { key: "gamma", label: "Gamma", min: 1, max: 4, step: 0.05, def: 2.2 },
  { key: "vibrancy", label: "Vibrancy", min: 0, max: 1, step: 0.05, def: 1,
    note: "0 = gamma on color (pastel), 1 = gamma on brightness only (saturated)." },
  { key: "bgMix", label: "Background mix", min: 0, max: 1, step: 0.05, def: 1,
    note: "1 = fractal covers the background where dense, 0 = pure additive." },
  { key: "bgGradient", label: "Background blobs", min: 0, max: 1, step: 0.05, def: 1,
    note: "0 = flat background color, 1 = full drifting color blobs behind the fractal." },
  { key: "bgSpeed", label: "Background motion", min: 0, max: 6, step: 0.1, def: 2.5,
    note: "How fast the background colors drift and flow. 0 = still. The toy speeds it up further." },
  { key: "bgWaves", label: "Background waves", min: 0, max: 1, step: 0.05, def: 0,
    note: "The 70s textile (board #124): the whole palette in hard bands along an axis that bends in slow waves. 0 = the blobs, 1 = the waves alone." },
  { key: "bgBands", label: "Wave bands", min: 3, max: 64, step: 1, def: 9,
    note: "How many colour steps the waves make across the frame." },
  { key: "bgWaveAmp", label: "Wave bend", min: 0, max: 1, step: 0.05, def: 0.5,
    note: "How far the bands bend. 0 = straight stripes." },
  { key: "bgWaveLen", label: "Wave length", min: 0.5, max: 4, step: 0.1, def: 1,
    note: "How long one wave is across the frame. 1 = as first drawn (about one wave per screen with ripples); 4 = a single slow wave fills the screen (Amanda, board #131)." },
  { key: "bgWaveZoom", label: "Wave zoom", min: 0, max: 2, step: 0.05, def: 0,
    note: "The bands breathe in and out from the middle line (board #131). 0 = still; at 1 a breath takes about 25 s at the resting background motion, at 2 about 13 s; the toy quickens it." },
  { key: "universes", label: "Universes kept", min: 0, max: 32, step: 1, def: 8,
    note: "The far galaxies around the flight (board #123): snapshots of designs passed, kept and drifting at depths. 0 = none." },
  { key: "universeSize", label: "Universes size", min: 0.05, max: 0.6, step: 0.01, def: 0.1,
    note: "A far galaxy's half-height at depth 1, in frame heights." },
  { key: "universeLight", label: "Universes light", min: 0, max: 1, step: 0.05, def: 0.3,
    note: "How bright a far galaxy may be, as a share of the live one." },
  { key: "universeTilt", label: "Universes tilt", min: 0, max: 1, step: 0.05, def: 0,
    note: "How far each one's plane may tilt from face-on; 1 = some near edge-on, like a real sky." },
  { key: "universeFar", label: "Universes start at depth", min: 1.2, max: 6, step: 0.1, def: 3.5,
    note: "How far ahead a new one appears (it drifts nearer from there). 3.5 is as it was; lower = they start closer and bigger." },
  { key: "universeEvery", label: "Universes snapshot every (s)", min: 0, max: 300, step: 5, def: 0,
    note: "Besides the one at each dwell, another snapshot of the live design this often along a leg, so the sky fills. 0 = only at dwells." },
  { key: "pointSize", label: "Point size", min: 1, max: 4, step: 1, def: 1 },
  { key: "grain", label: "Grain", min: 0, max: 0.2, step: 0.005, def: 0,
    note: "Multiplies the image, so it stays in the image's own colors." },
  { key: "stageGrain", label: "Grain over everything", min: 0, max: 0.3, step: 0.01, def: 0,
    note: "A very slight noise over the whole stage, rocks and all, like film grain (board #131). 0.05 is slight; 0 = off." },
  { key: "deBlur", label: "Density blur", min: 0, max: 3, step: 0.05, def: 0,
    note: "Blurs thin, speckly areas and leaves dense ones sharp (flame-style density estimation). Costs some GPU." },
  { key: "floor", label: "Noise floor (hits)", min: 0, max: 4, step: 0.1, def: 0,
    note: "Pixels with fewer accumulated hits than this fade out; cleans stray speckle." },
  { key: "black", label: "Black point", min: 0, max: 0.4, step: 0.01, def: 0,
    note: "Crushes the flame's darkest tones to black, so the floor goes black before the colours do. 0 = as it has been." },
  { key: "bgLevel", label: "Background level", min: 0, max: 1, step: 0.05, def: 1,
    note: "Scales the background colours towards black; 0 = the flame on black." },
  { key: "colorBoost", label: "Colour boost", min: 0.5, max: 2, step: 0.05, def: 1.3,
    note: "Saturation after the tone curve. 1.3 is how it has been; higher = hotter accents." },

  { group: "Motion" },
  { key: "colorMorph", label: "Colour change (s)", min: 0, max: 60, step: 1, def: 0,
    note: "When the colours change outside a morph (the toy's warp, a palette swap, the palettes page's replay) they glide over this many seconds instead of switching. 0 = on the spot, as before (board #133)." },
  { key: "morphMin", label: "Morph time min (s)", min: 5, max: 600, step: 5, def: 55,
    note: "Each morph picks a random length between min and max." },
  { key: "morphMax", label: "Morph time max (s)", min: 5, max: 600, step: 5, def: 400 },
  { key: "holdMin", label: "Hold time min (s)", min: 0, max: 600, step: 5, def: 90,
    note: "Time to breathe on a design before the next morph, random between min and max." },
  { key: "holdMax", label: "Hold time max (s)", min: 0, max: 600, step: 5, def: 225 },
  { key: "spanOutputs", label: "One picture across the projectors", type: "toggle", def: 1,
    note: "On: the fractal is drawn as wide as the stage and each projector shows its own part, one design across both walls. Off: each projector shows the same picture, the second mirrored. Costs about twice the drawing; the show restarts when this changes." },
  { key: "followCalibration", label: "The wall follows calibration from the Mac", type: "toggle", def: 1,
    note: "On: the show asks its server for a calibration being dragged on another machine (the show's address with ?remote) and moves its regions as they are dragged; saving is that page's. Off: it does not ask." },
  { key: "setChange", label: "Set looks change", min: 0, max: 12, step: 0.5, def: 4,
    note: "How many new looks each set of mapped spots takes in the time one design lasts (a morph and a hold). 0 = the looks stay as designed. Each set keeps its own pace, and the toy hurries them along with the morph." },
  { key: "wobble", label: "Wobble", min: 0, max: 2, step: 0.05, def: 1.6,
    note: "Constant breathing of the transforms, even while holding." },
  { key: "mutation", label: "Toy mutation", min: 0, max: 1, step: 0.05, def: 0.5,
    note: "How hard a toy spike bends the design in progress." },
  { key: "limitBounce", label: "Limit bounce", min: 0, max: 2, step: 0.05, def: 1,
    note: "Jello wobble of the camera when the toy has used up its mutation budget." },
  { key: "mashBoost", label: "Mash boost", min: 0, max: 1.5, step: 0.05, def: 0.8,
    note: "How much mashing the toy's buttons speeds the room up: about six presses in three seconds adds this much liveness." },
  { key: "autoFrame", label: "Auto-frame", min: 0, max: 1, step: 0.05, def: 0.95,
    note: "Camera drifts to keep the fractal centered and sized. 0 = off." },

  { group: "Heartbeat" },
  { key: "hbMin", label: "Resting heart rate (BPM)", min: 30, max: 200, step: 1, def: 34,
    note: "The pulse idles here and drifts a little." },
  { key: "hbMax", label: "Max heart rate (BPM)", min: 30, max: 220, step: 1, def: 207,
    note: "Toy energy pushes the pulse up toward this; it eases back down after." },
  { key: "hbAmount", label: "Pulse strength", min: 0, max: 2, step: 0.05, def: 1.65,
    note: "Lub-dub on zoom and brightness. 0 = off." },
  { key: "hbTempo", label: "Woodblock tempo follows the heartbeat", type: "toggle", def: 1 },

  { group: "Toy" },
  { key: "toyGain", label: "Toy sensitivity", min: 0, max: 3, step: 0.05, def: 2.3 },
  { key: "toyMorphBoost", label: "Toy speeds morph", min: 0, max: 10, step: 0.5, def: 4,
    note: "At full energy the morph runs this many times faster." },

  { key: "favoriteOdds", label: "Revisit favorites", min: 0, max: 1, step: 0.05, def: 0.2,
    note: "Chance that the next design is one of your saved favorites instead of a new random one." },

  { group: "Moon (the light on the spots and rocks shifts over a day, new to full and back; board #128)" },
  { key: "moonDayMin", label: "Moon day min (min)", min: 1, max: 720, step: 1, def: 20,
    note: "A day is one moon span, new to full to new. Its length is drawn at random between min and max when the show starts and at each new day." },
  { key: "moonDayMax", label: "Moon day max (min)", min: 1, max: 720, step: 1, def: 180 },
  { key: "moonDepth", label: "Moon depth", min: 0, max: 1, step: 0.05, def: 0.05,
    note: "How dark the spots and rocks go at new moon, as a share of their full-moon brightness. 1 = no change (off)." },
  { key: "moonColour", label: "Moon colour", min: 0, max: 1, step: 0.05, def: 1,
    note: "How far their colour goes warm (an ember) near new and cold (moonlight) near full. 0 = none." },
  { key: "moonHurry", label: "Wheel hurries the moon", min: 0, max: 3, step: 0.1, def: 2,
    note: "The toy bends time: at full wheel the day runs 1 + 7 x this times as fast (1 = eight times). 0 = the wheel leaves the moon alone." },

  { group: "The number (a press that is not the wheel puts a number from 1 to 100 on a bright rock; board #188)" },
  { key: "numberOn", label: "The number", type: "toggle", def: 1,
    note: "On: a toy press (not the wheel) shows one rock whole, as its scan at full strength, picked at random, with a pink number from 1 to 100 on it. It eases in over a second and away over two." },
  { key: "numberShow", label: "Number shows (s)", min: 5, max: 120, step: 1, def: 8,
    note: "How long from the press until it is gone, the fade included." },
  { key: "numberCool", label: "Number cool-down (s)", min: 10, max: 600, step: 5, def: 60,
    note: "Counted from the press that started a number: until it is over, presses start no new one. Never shorter than the show time plus 5 s, so the rock cannot pulse." },
  { key: "numberSize", label: "Number size", min: 0.1, max: 0.9, step: 0.01, def: 0.32,
    note: "The digits' height as a share of the rock's height. Three digits shrink to fit a narrow rock." },

  { group: "The video moons (now and then a moon swells to fill the room, you stand on it, and a clip plays; board #183)" },
  { key: "visitOn", label: "Moon visits", type: "toggle", def: 1,
    note: "On: after each rest one moon grows out of its spot to fill everything, slides down underfoot, a silent clip rises out of its ground and plays, then the moon flies off and the moons zoom back. Off: none of it; a visit under way finishes gently." },
  { key: "visitRocks", label: "Spots rest as rock moons", type: "toggle", def: 1,
    note: "On: every spot shows one of the rock scans as a moon between visits, changing rocks with its set as the rock regions do. Off: the spots keep their designed looks; a visit still starts from one." },
  { key: "visitRestMin", label: "Moons rest at least (s)", min: 10, max: 600, step: 5, def: 30,
    note: "The rest between visits is a random time from this to the next knob." },
  { key: "visitRestMax", label: "Moons rest at most (s)", min: 10, max: 900, step: 5, def: 180 },
  { key: "visitCover", label: "Clip covers", min: 0.2, max: 1, step: 0.05, def: 0.8,
    note: "How much of each projector's picture the clip covers when it is up. 0.8 = 80%." },
  { key: "visitBlack", label: "Clip's blacks are solid", min: 0, max: 1, step: 0.05, def: 0.8,
    note: "How solid the dark parts of the clip are over the fractal. 0.8 = the fractal glows through the blacks at a fifth; 1 = not at all; 0 = fully. The bright parts of the clip always cover it." },
  { key: "visitPlay", label: "Clip plays at least (s)", min: 3, max: 120, step: 1, def: 20,
    note: "A shorter clip comes round again, whole plays of it, until this long has passed." },
  { key: "visitHurry", label: "A press hurries the moon to (s)", min: 1, max: 30, step: 1, def: 3,
    note: "When a press hurries the next moon, it swells this many seconds later (if it was going to be longer)." },

  { group: "The puppet astronauts (on a moon's surface while you stand on it; board #184)" },
  { key: "puppetsOn", label: "Puppets", type: "toggle", def: 1,
    note: "On: while you stand on a moon, puppets come forward from the horizon, shuffle-walk about its surface and stop to look, each cut straight across at its ground line. Their pictures are the files in the show's puppets/ folder; with none, a plain rectangle stands in. Off: none." },
  { key: "puppetCount", label: "Puppets on a moon", min: 0, max: 4, step: 1, def: 2,
    note: "How many walk the surface on each visit. They come one after another." },
  { key: "puppetSize", label: "Puppet size", min: 0.1, max: 0.8, step: 0.02, def: 0.34,
    note: "A puppet's height at your feet, as a share of the picture's height. On the horizon it is about a quarter of that." },
  { key: "puppetLaunch", label: "A press may launch a puppet", type: "toggle", def: 0,
    note: "Off (as agreed on #183): a press that does something shows a number or hurries a moon. On: it may also launch a puppet, which zooms forward into view: one more walker on a moon, or one flying through the space between moons. The p key launches one either way, for trying it." },

  { group: "Design pool (the random worlds generator draws from these ranges)" },
  { key: "xformsMin", label: "Transforms min", min: 2, max: 6, step: 1, def: 3,
    note: "More transforms = busier, more layered designs." },
  { key: "xformsMax", label: "Transforms max", min: 2, max: 6, step: 1, def: 6 },
  { key: "varsMin", label: "Variations per transform min", min: 1, max: 4, step: 1, def: 2,
    note: "1 = clean single-flavor transforms, 3-4 = wilder mixtures." },
  { key: "varsMax", label: "Variations per transform max", min: 1, max: 4, step: 1, def: 3 },
  { key: "scaleMin", label: "Camera zoom min", min: 0.15, max: 1.5, step: 0.05, def: 0.35,
    note: "Starting zoom of a new design; auto-frame adjusts from there." },
  { key: "scaleMax", label: "Camera zoom max", min: 0.15, max: 1.5, step: 0.05, def: 0.6 },
  { key: "streakOdds", label: "Streaky (axis-aligned) design odds", min: 0, max: 1, step: 0.05, def: 0.2 },
  { key: "curatedOdds", label: "Curated palette odds", min: 0, max: 1, step: 0.05, def: 0.75,
    note: "Use a hand-picked palette (js/palettes.js) instead of a random one." },
  { key: "twoHueOdds", label: "Two-hue palette odds (when random)", min: 0, max: 1, step: 0.05, def: 0.75 },
  { key: "bgColored", label: "Colored background odds", min: 0, max: 1, step: 0.05, def: 0.95 },
  { key: "bgAvoidMuddy", label: "Backgrounds avoid blocked hues", type: "toggle", def: 1 },
  { key: "bgBlockedHues", label: "Blocked background hues", type: "hueset",
    def: [0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    note: "Click a swatch to block or allow that hue as a background. Blocked hues are routed to the nearest allowed one." },
  { group: "Design mix" },
  { key: "mixWisps", label: "Wisps", min: 0, max: 2, step: 0.1, def: 1,
    note: "How often each design family is picked (board #130, #132). 0 = never. Wisps: thin spherical and spiral threads." },
  { key: "mixBubbles", label: "Bubbles", min: 0, max: 2, step: 0.1, def: 1, note: "Round: bubbles, fisheye, discs." },
  { key: "mixStreaks", label: "Streaks", min: 0, max: 2, step: 0.1, def: 0.9, note: "Linear rays, blades, arches: the light streaks." },
  { key: "mixTiles", label: "Tiles", min: 0, max: 2, step: 0.1, def: 0.7, note: "Angular: polygons, rectangles, fans." },
  { key: "mixMandala", label: "Mandala", min: 0, max: 2, step: 0.1, def: 0.8, note: "Round and symmetric, 3 to 6 fold." },
  { key: "mixStorm", label: "Storm", min: 0, max: 2, step: 0.1, def: 0.8, note: "Many transforms, waves and blur: the heaviest, lumpiest masses." },
  { key: "mixBold", label: "Bold", min: 0, max: 2, step: 0.1, def: 0.7, note: "One dominant transform: a single big object." },
  { key: "mixWarp", label: "Warp", min: 0, max: 2, step: 0.1, def: 0.6, note: "Bent and post-warped forms." },
  { group: "Variations" },
  { key: "famSmooth", label: "Smooth variations", type: "toggle", def: 1 },
  { key: "famBlur", label: "Blur variations", type: "toggle", def: 1 },
  { key: "famSpiky", label: "Spiky variations", type: "toggle", def: 1 },
  { key: "famGeometric", label: "Geometric variations (tiles, blocks)", type: "toggle", def: 1 },

  { group: "FM-1 (Amanda's synth on AM-2, the sound in the room; the show steers it over USB MIDI)" },
  { key: "fm1On", label: "Steer the FM-1", min: 0, max: 1, step: 1, def: 1,
    note: "1 = the toy pushes AM-2's eight AUTO settings over MIDI when an FM-1 is plugged in. 0 = leave the FM-1 alone." },
  { key: "fm1Push", label: "Toy pushes AUTO", min: 0, max: 1, step: 0.05, def: 0.7,
    note: "How far a hard-worked wheel pushes the music from AM-2's own settings: faster, wider, more restless, new targets and saves more often. 0 = not at all." },
  { key: "fm1Level", label: "AM-1 volume", min: 0, max: 1, step: 0.05, def: 1,
    note: "How loud the AM-1 plays, sent to it each time it comes on. 1 = as loud as its own MASTER knob allows; 0 = silent. Needs the AM-1.2 build with the level message; an older build ignores it." },
  { key: "fm1Follow", label: "Room follows the FM-1", min: 0, max: 1, step: 0.05, def: 0.6,
    note: "How much the picture answers what AM-2 plays: the pulse lifts the energy, the bells flash the spots and nudge a parameter, the bass rocks the picture, the pad bends the design a little. 0 = the picture ignores the music." },
];
// The browser's own synth (woodblocks over a drone) and the toy pass-through were cut on
// 2026-10-19: the AM-1 is the only sound in the room. A backup sound is an open item in
// TODO.md.

export function defaults() {
  const d = {};
  for (const s of SCHEMA) if (s.key) d[s.key] = Array.isArray(s.def) ? [...s.def] : s.def;
  return d;
}

const RANGE_PAIRS = [
  ["morphMin", "morphMax"], ["holdMin", "holdMax"], ["xformsMin", "xformsMax"],
  ["varsMin", "varsMax"], ["scaleMin", "scaleMax"], ["hbMin", "hbMax"],
];

/** Merge a loaded object onto defaults, dropping anything out of range. */
export function sanitize(obj) {
  const out = defaults();
  if (!obj || typeof obj !== "object") return out;
  for (const s of SCHEMA) {
    if (!s.key) continue;
    const v = obj[s.key];
    if (s.type === "select") {
      if (typeof v === "string" && s.options.includes(v)) out[s.key] = v;
      continue;
    }
    if (s.type === "hueset") {
      if (Array.isArray(v) && v.length === 24) out[s.key] = v.map((x) => (x ? 1 : 0));
      continue;
    }
    if (typeof v !== "number" || Number.isNaN(v)) continue;
    if (s.type === "toggle") out[s.key] = v ? 1 : 0;
    else out[s.key] = Math.min(s.max, Math.max(s.min, v));
  }
  for (const [lo, hi] of RANGE_PAIRS) {
    if (out[lo] > out[hi]) out[hi] = out[lo];
  }
  if (obj.command && typeof obj.command === "object") out.command = obj.command;
  return out;
}

/**
 * Polls /api/settings. onChange(settings) is called with the sanitized
 * object whenever it changes; onCommand(cmd) whenever a new command id
 * shows up (the panel's "new design" and "reseed" buttons).
 */
export class SettingsPoller {
  constructor(onChange, onCommand, intervalMs = 3000) {
    this.onChange = onChange;
    this.onCommand = onCommand;
    this.interval = intervalMs;
    this.lastJson = "";
    this.lastCommandId = null;
    this.current = defaults();
  }

  start() {
    this.poll();
    setInterval(() => this.poll(), this.interval);
  }

  async poll() {
    try {
      const r = await fetch("/api/settings", { cache: "no-store" });
      if (!r.ok) return;
      const raw = await r.json();
      const s = sanitize(raw);
      const cmd = s.command;
      delete s.command;
      const json = JSON.stringify(s);
      if (json !== this.lastJson) {
        this.lastJson = json;
        this.current = s;
        this.onChange(s);
      }
      if (cmd && cmd.id && cmd.id !== this.lastCommandId) {
        // Ignore commands from before this page loaded.
        const fresh = this.lastCommandId !== null || Date.now() - cmd.id < 15000;
        this.lastCommandId = cmd.id;
        if (fresh) this.onCommand(cmd);
      }
    } catch (_) {
      /* server absent: keep current settings */
    }
  }
}
