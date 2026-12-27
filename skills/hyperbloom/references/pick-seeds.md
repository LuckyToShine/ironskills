# Pick presets and seeds for a film

Choose two or three presets for the film. Save this as `seams.mjs` in the root of the HyperFrames project, next to the copied `lib/`, and run `node seams.mjs`. It prints one line per seam to copy into the markup. The same `FILM_SEED` always prints the same list, and two seams in a row never share a preset or a seed.

```js
// seams.mjs
import "./lib/manifest.js";
import "./lib/core.js";

const { manifest, mulberry32, seedForSeam } = globalThis.HyperbloomFX;
const FILM_SEED = 7;
const POOL = ["radial-ink-bloom", "whip-ink-slash", "curved-brush-slash"]; // two ids or more
const STARTS = [2]; // when each incoming scene starts, in seconds

const random = mulberry32(FILM_SEED);
let last = -1;
STARTS.forEach((start, i) => {
  // Draw from the presets other than the previous one.
  let pick = Math.floor(random() * (POOL.length - (last < 0 ? 0 : 1)));
  if (last >= 0 && pick >= last) pick++;
  last = pick;
  const frames = manifest.presets.find((preset) => preset.id === POOL[pick]).defaultFrames60fps;
  console.log(`${POOL[pick]}  start=${start}  duration=${+(frames / 60).toFixed(4)}  seed=${seedForSeam(FILM_SEED, i)}`);
});
```
