# Loudness track that drives the mouth and waveform: one value per 10 ms.
# Rebuilt afterwards; it reproduces film/env.js exactly. Needs numpy.
import wave, json, numpy as np
w = wave.open('film/clip10.wav')
x = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
hop = w.getframerate() // 100
rms = np.array([np.sqrt((x[i*hop:(i+1)*hop] ** 2).mean()) for i in range(len(x) // hop)])
env = np.round(np.clip(rms / np.percentile(rms, 98), 0, 1), 3)
open('film/env.rebuilt.js', 'w').write('export const ENV=' + json.dumps(env.tolist()) + ';\n')
