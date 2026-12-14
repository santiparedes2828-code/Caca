"""Fábrica viral · arma voz + subtítulos cuando el video sale de UNA sola toma (gancho y cuerpo juntos).

Entrada (produccion/<slug>/): full_<toma>.mp3, words_<toma>.json (de alinear_dp.py) y config.json (tempo, numeros).
Salida: public/audio/voz_<slug>_1.wav y src/data/captions-<slug>-1.json (variante 1 del motor).
Uso: python3 -I produccion/fabrica/armar_simple.py <slug>
"""
import json
import subprocess
import sys

SLUG = sys.argv[1]
D = f"produccion/{SLUG}"
CFG = json.load(open(f"{D}/config.json", encoding="utf-8"))
TOMA = CFG.get("toma", "a")
TEMPO = float(CFG.get("tempo", 1.08))
CORTAR = ".claude/skills/copiar-estilo/scripts/cortar_silencios.py"


def sh(*a):
    subprocess.run(a, check=True, capture_output=True)


sh("python3", "-I", CORTAR, f"{D}/full_{TOMA}.mp3", f"{D}/words_{TOMA}.json", f"{D}/tmp_full.wav", f"{D}/tmp_caps.json", "--max", "0.26", "--pausa", "0.2")
caps = json.load(open(f"{D}/tmp_caps.json"))
for c in caps:
    for k in ("startMs", "endMs", "timestampMs"):
        if k in c and c[k] is not None:
            c[k] = round(c[k] / TEMPO)
json.dump(caps, open(f"src/data/captions-{SLUG}-1.json", "w"), ensure_ascii=False, indent=1)
sh("ffmpeg", "-y", "-loglevel", "error", "-i", f"{D}/tmp_full.wav", "-af", f"atempo={TEMPO}", f"public/audio/voz_{SLUG}_1.wav")
subprocess.run(f"rm -f {D}/tmp_*", shell=True)
print(f"{SLUG}: {caps[-1]['endMs'] / 1000:.2f}s · {len(caps)} palabras")
