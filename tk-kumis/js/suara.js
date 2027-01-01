// Suara: rekaman mp3 di folder suara/. Jika kalimat belum direkam, pakai pembaca teks perangkat.
const polos = t => t.replace(/<[^>]+>/g, ' ').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}“”]/gu, ' ').replace(/−/g, ' dikurangi ').replace(/\+/g, ' ditambah ').replace(/\s+/g, ' ').trim();
const pecah = t => polos(t).split(/(?<=[.!?…:])\s+/).map(s => s.trim()).filter(s => /[\p{L}\d]/u.test(s));
const kunciSuara = (s, l = 'id') => (l === 'en' ? 'en:' : '') + s.toLowerCase();
// Ucapan boleh berupa teks, atau daftar [bahasa, teks].
const bagian = u => (Array.isArray(u) ? u : [['id', u]]).flatMap(([l, t]) => pecah(t).map(s => [l, s]));
const Suara = (() => {
  if (typeof document === 'undefined') return;
  const HENING = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  const el = new Audio(); let nomor = 0, terbuka = 0, tunda = null, url, indeks; const berkas = {};
  const ambilIndeks = () => indeks ||= fetch('suara/indeks.json', { cache: 'no-cache' }).then(r => r.ok ? r.json() : Promise.reject()).catch(() => { indeks = null; return null; });
  const ambil = g => berkas[g] ||= fetch(`suara/${g}.mp3`, { cache: 'no-cache' }).then(r => r.ok ? r.arrayBuffer() : Promise.reject()).catch(e => { delete berkas[g]; throw e; });
  const perangkat = b => { try { speechSynthesis.cancel(); for (const [l, s] of b) { const u = new SpeechSynthesisUtterance(s), v = speechSynthesis.getVoices().find(v => v.lang.toLowerCase().startsWith(l)); u.lang = l === 'en' ? 'en-US' : 'id-ID'; u.rate = .9; if (v) u.voice = v; speechSynthesis.speak(u); } } catch {} };
  const putar = src => { el.src = src; return el.play().then(() => { terbuka = 1; tunda = null; dispatchEvent(new CustomEvent('suara', { detail: 1 })); }); };
  // Browser HP hanya mengizinkan suara setelah ada ketukan, jadi pemutar dibuka pada ketukan pertama.
  addEventListener('click', () => { if (terbuka) return; const t = tunda; if (t) putar(t).catch(() => {}); else if (el.paused) { el.src = HENING; el.play().then(() => terbuka = 1, () => {}); } }, true);
  const diam = () => { nomor++; tunda = null; el.pause(); try { speechSynthesis.cancel(); } catch {} };
  async function ucap(u) {
    diam(); const n = nomor, b = bagian(u); if (!b.length) return;
    const ix = await ambilIndeks(); if (n !== nomor) return;
    const k = b.map(([l, s]) => ix?.[kunciSuara(s, l)]);
    if (k.some(x => !x)) { (window.suaraHilang ||= []).push(...b.filter((_, i) => !k[i]).map(x => x[1])); return perangkat(b); }
    try {
      const isi = await Promise.all(k.map(async ([g, a, p]) => (await ambil(g)).slice(a, a + p))); if (n !== nomor) return;
      if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(isi, { type: 'audio/mpeg' }));
      await putar(url);
    } catch (e) { if (n !== nomor) return; if (e?.name === 'NotAllowedError') { tunda = url; dispatchEvent(new CustomEvent('suara', { detail: 0 })); } else if (e?.name !== 'AbortError') perangkat(b); }
  }
  return { ucap, diam, siap: g => { ambilIndeks(); if (g) ambil(g).catch(() => {}); }, el };
})();
