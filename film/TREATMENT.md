# Film Treatment — 10s code-animated video

## Audio source
`~/film/voice.wav` (clip10.wav, 10.00 s, 44100 Hz mono)

## Timestamped transcript
- [00:00 – 00:05] "Hi there, this is a sample voice recording created for speech synthesis testing."
- [00:05 – 00:08] "The quick brown fox jumps over the lazy dog."
- [00:08 – 00:10] "Just a fun way..."

## Style
Simple 2D midcentury-toon: flat geometric shapes, bold limited palette (mustard yellow, teal, coral, cream), rounded rectangles, soft edges, no gradients, no heavy blur. Characters are minimal (circle head, pill body). Font: Fredoka (rounded, friendly).

## Scenes

| Start | End | What appears | Matches words | Transition |
|-------|-----|--------------|---------------|------------|
| 0.0 | 1.5 | Cream bg, mustard circle (speaker head) fades in at center-left | "Hi there," | fade-in |
| 1.5 | 3.0 | Teal speech bubble appears next to head, small pill body below | "this is a sample voice recording" | slide-up |
| 3.0 | 5.0 | Speech bubble text types out, waveform bar pulses under bubble | "created for speech synthesis testing." | hold |
| 5.0 | 6.5 | Brown fox (small triangle+ears) leaps from left edge across center | "The quick brown fox jumps" | cut |
| 6.5 | 8.0 | Lazy dog (oval, sleeping) appears bottom-right, fox lands beside it | "over the lazy dog." | hold |
| 8.0 | 10.0 | All elements fade out, mustard circle returns with tiny "..." text | "Just a fun way..." | fade-out |

## Transitions
- 0.0–0.5: bg cream fades in from black
- 4.8–5.2: cross-dissolve between bubble scene and fox scene
- 9.5–10.0: all elements fade to cream, then to black at exactly 10.0

## ENV
`~/film/env.js` — loudness array (1000 samples, 10 ms each, scaled 0–1) drives the mouth-open amount and waveform bar height.

## Technical
- Duration: 10 s, canvas scaled 1920×1080 internally, rendered at 640×360
- Deterministic: no Math.random(), Date, or CSS animation; everything derived from `t`
- Fonts loaded before `window.READY = true`
