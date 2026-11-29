"""tts_kokoro.py <model_dir> <script.txt> <out_prefix> <voices,comma> <speed>
Offline TTS (Kokoro). Voices: am_michael, am_adam, bm_george (male), af_heart, af_bella, bf_emma (female). Writes <out_prefix>_<voice>.wav"""
import sys, soundfile as sf
from kokoro_onnx import Kokoro
k = Kokoro(sys.argv[1] + "/kokoro-v1.0.int8.onnx", sys.argv[1] + "/voices-v1.0.bin")
text = open(sys.argv[2]).read().strip()
for v in sys.argv[4].split(","):
    s, sr = k.create(text, voice=v, speed=float(sys.argv[5]), lang="en-us")
    sf.write(f"{sys.argv[3]}_{v}.wav", s, sr); print(v, round(len(s)/sr, 2), "s")
