# say-it-show-it.mp4: source package

10 s, 1920x1080, 24 fps, 2D canvas animation timed to a voice clip.

## The request (excerpt)
> "...this is actually 26 seconds long. So I think you should just trim the audio file to 10 seconds,
> then generate a video with actual stuff on the screen relating to what's actually said..."

## Contents
| Path | What it is | Origin |
|---|---|---|
| film/TREATMENT.md | The short plan | original |
| film/index.html | All drawing, animation and captions | original |
| film/env.js | Loudness values driving mouth and waveform | original |
| film/clip10.wav | First 10 s of the voice sample | original |
| input/ | 26 s voice sample and a waveform picture | original |
| core/ | Lemo-Opuscar helpers and fonts (commit 439b98a) | third party |
| style-guide/ | Lemo-Opuscar Mid-century Cartoon guide | third party |
| output/say-it-show-it.mp4 | The video you received | original |
| output/original-checks/ | Silent master, stills and contact sheets | original |
| render.mjs, make_env.py, build.sh | Steps to rebuild | **rewritten afterwards** |

## Pipeline
1. Trim the audio: `ffmpeg -i input/voice-sample-26s.wav -t 10 film/clip10.wav` (matches sample for sample).
2. Measure loudness every 10 ms (`make_env.py`; reproduces env.js values exactly).
3. Write `index.html`. It exposes `window.DUR`, `window.render(t)` and `window.READY`,
   so any moment can be drawn on demand. Three scenes joined by colour wipes.
4. Render 240 frames in headless Chromium and encode them (`render.mjs`).
5. Add the voice, normalise loudness and encode the final MP4 (last command in `build.sh`).

Checking: stills and contact sheets were rendered and inspected. Clipping, and the fox landing
on the sleeping dog, were fixed before the final render.

## What is not original
The original render and final encode commands were not saved, and that session's command history
is no longer available. `build.sh` and `render.mjs` were rewritten, using encoder settings read
from the delivered files. A test rebuild closely matched the picture (SSIM about 0.99, where 1 is
identical) and matched the loudness (-16.4 LUFS). It is not byte-identical.

## Not recorded
The caption words and their start times are typed into the `CAPS` list in `index.html` (scene
timings are typed in too). How those times were obtained is not on record. No speech-to-text
package is installed in the workspace.

## Run it
Needs Node 20+, ffmpeg, Python with numpy, and a Chromium browser.

    npm install
    PLAYWRIGHT_CHROME=/path/to/chromium bash build.sh

The result is written to `out/`; the original in `output/` is left alone.
Original workspace: 2 CPU cores, Node 22, ffmpeg 6.1.1, playwright-core 1.63.0, software rendering.

## Comparing with another agent
Give both the same audio and request. Compare the plan, the number of look-and-fix rounds,
render time, caption timing and the final picture.

Lemo-Opuscar files remain under their own licences (LICENSE, LICENSES/, core/fonts/OFL.md).
