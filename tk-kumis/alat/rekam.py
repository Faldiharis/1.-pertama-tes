"""Merekam kalimat.json menjadi suara/*.mp3 dan suara/indeks.json.
Pakai: python alat/rekam.py kalimat.json MODEL_ID MODEL_EN  (perlu sherpa-onnx==1.12.26, numpy, lameenc)"""
import sys, json, glob, os, collections
from multiprocessing import Pool
import numpy as np, lameenc
KE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'suara')
def mesin(d):
    import sherpa_onnx as s
    m = s.OfflineTtsVitsModelConfig(model=glob.glob(d + '/*.onnx')[0], tokens=d + '/tokens.txt', data_dir=d + '/espeak-ng-data')
    return s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(vits=m, num_threads=1)))
def awal(a, b):
    global T; T = {'id': mesin(a), 'en': mesin(b)}
def rekam(x):
    g, k, l, s = x
    teks = s.replace('…', '.').replace('"', '')
    if teks[-1] not in '.!?': teks += '.'
    a = T[l].generate(teks, speed=.88); w = np.array(a.samples, dtype=np.float32)
    n = np.where(np.abs(w) > .004)[0]; w = w[max(0, n[0] - 2600):n[-1] + 2200] if len(n) else w
    w = w / max(.05, np.abs(w).max()) * .9
    w = np.concatenate([np.zeros(1800, np.float32), w, np.zeros(int(a.sample_rate * .22), np.float32)])
    e = lameenc.Encoder(); e.set_bit_rate(32); e.set_in_sample_rate(a.sample_rate); e.set_channels(1); e.set_quality(2); e.silence()
    return g, k, bytes(e.encode((w * 32767).astype(np.int16).tobytes()) + e.flush()), len(w) / a.sample_rate
if __name__ == '__main__':
    L = json.load(open(sys.argv[1])); G = collections.defaultdict(bytearray); ix = {}; c = {}; d = 0
    with Pool(4, awal, sys.argv[2:4]) as p:
        for g, k, b, t in p.imap(rekam, L, 8):
            # Berkas dibatasi sekitar 300 KB supaya ringan diunduh di HP.
            c[g] = c.get(g, 1) + (len(G[f'{g}.{c.get(g, 1)}']) > 300_000); g = f'{g}.{c[g]}'
            ix[k] = [g, len(G[g]), len(b)]; G[g] += b; d += t
    for f in glob.glob(KE + '/*.mp3'): os.remove(f)
    for g, b in G.items(): open(f'{KE}/{g}.mp3', 'wb').write(b)
    json.dump(ix, open(KE + '/indeks.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print(len(L), 'kalimat', round(d / 60), 'menit', sum(map(len, G.values())) // 1024, 'KB', len(G), 'berkas')
