"""Merekam kalimat.json menjadi suara/*.mp3 dan suara/indeks.json dengan suara anak.
Pakai: python alat/rekam.py kalimat.json FOLDER_MODEL  (perlu sherpa-onnx==1.13.8, numpy, lameenc)
Model: sherpa-onnx-supertonic-3-tts-int8-2026-05-11 (Supertone Inc., lisensi MIT)."""
import sys, json, glob, os, re, collections
from multiprocessing import Pool
import numpy as np, lameenc
KE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'suara')
SUARA, NAIK, TEMPO = 0, 1.28, .62  # nomor suara, kenaikan nada, tempo sebelum nada dinaikkan
SATU = 'nol satu dua tiga empat lima enam tujuh delapan sembilan sepuluh sebelas'.split()
HURUF = dict(zip('ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'a be ce de e ef ge ha i je ka el em en o pe ki er es te u fe we eks ye zet'.split()))
def kata(n): return SATU[n] if n < 12 else SATU[n - 10] + ' belas' if n < 20 else SATU[n // 10] + ' puluh' + (' ' + SATU[n % 10] if n % 10 else '')
def ucapan(s, l):
    s = s.replace('…', '.').replace('"', '').strip()
    if l == 'id':
        s = re.sub(r'\d+', lambda m: kata(int(m[0])), s)
        s = re.sub(r'\b[A-Z]\b', lambda m: HURUF[m[0]], s)
    s = s[0].upper() + s[1:]
    return s if s[-1] in '.!?' else s.rstrip(',:') + '.'
def awal(d):
    global T; import sherpa_onnx as s; f = lambda n: f'{d}/{n}'
    T = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(num_threads=1, supertonic=s.OfflineTtsSupertonicModelConfig(
        duration_predictor=f('duration_predictor.int8.onnx'), text_encoder=f('text_encoder.int8.onnx'), vector_estimator=f('vector_estimator.int8.onnx'),
        vocoder=f('vocoder.int8.onnx'), tts_json=f('tts.json'), unicode_indexer=f('unicode_indexer.bin'), voice_style=f('voice.bin')))))
def rekam(x):
    import sherpa_onnx as s
    g, k, l, t = x; c = s.GenerationConfig(); c.sid, c.num_steps, c.speed = SUARA, 8, TEMPO; c.extra['lang'] = l
    a = T.generate(ucapan(t, l), c); w = np.array(a.samples, np.float32); sr = a.sample_rate
    w = np.interp(np.arange(0, len(w) - 1, NAIK), np.arange(len(w)), w).astype(np.float32)
    n = np.where(np.abs(w) > .006)[0]; w = w[max(0, n[0] - sr // 10):n[-1] + sr // 10]
    w = np.concatenate([np.zeros(sr // 20, np.float32), w / np.abs(w).max() * .9, np.zeros(sr // 5, np.float32)])
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(sr); e.set_channels(1); e.set_quality(2); e.silence()
    return g, k, bytes(e.encode((w * 32767).astype(np.int16).tobytes()) + e.flush()), len(w) / sr
if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); G = collections.defaultdict(bytearray); ix = {}; c = {}; d = 0
    try: lama = json.load(open(KE + '/indeks.json'))  # kalimat lama tetap di berkas yang sama
    except OSError: lama = {}
    with Pool(4, awal, sys.argv[2:3]) as p:
        for i, (g, k, b, t) in enumerate(p.imap(rekam, L, 8)):
            if k in lama: g = lama[k][0]
            else:
                # Berkas dibatasi sekitar 300 KB supaya ringan diunduh di HP.
                c[g] = c.get(g, 1) + (len(G[f'{g}.{c.get(g, 1)}']) > 300_000); g = f'{g}.{c[g]}'
            ix[k] = [g, len(G[g]), len(b)]; G[g] += b; d += t
            if i % 200 == 0: print(i, flush=True)
    for f in glob.glob(KE + '/*.mp3'): os.remove(f)
    for g, b in G.items():
        if b: open(f'{KE}/{g}.mp3', 'wb').write(b)
    json.dump(ix, open(KE + '/indeks.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print(len(L), 'kalimat', round(d / 60), 'menit', sum(map(len, G.values())) // 1024, 'KB', len(G), 'berkas')
