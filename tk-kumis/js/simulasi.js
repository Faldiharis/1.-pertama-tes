// Simulasi main-coba. Tiap simulasi: main(el, api). api: pesan(teks), selesai(), nanti(fn, ms), kucing(mood)
const tb = (t, a = '', k = '') => `<button class="${k}" ${a}>${t}</button>`;
const SIKAT = '<svg viewBox="0 0 60 60" style="width:1em;height:1em;vertical-align:middle" aria-hidden="true"><path d="M10 14l36 36" stroke="#2f7fd1" stroke-width="9" stroke-linecap="round"/><path d="M14 6l14 14-6 6L8 12z" fill="#fff" stroke="#8fb4c4" stroke-width="2"/></svg>';
const SIM = [
  { id: 'nyebrang', n: 'Menyeberang jalan', e: '🚦', ket: 'Tunggu lampu, lalu menyeberang', main(el, api) {
    el.innerHTML = `<div class="jalan"><div class="lampu"><i></i><i></i></div><div class="mobil">🚗</div><div class="mobil dua">🚌</div><div class="zebra"></div><div class="si">${kucing()}</div></div><div class="tombol">${tb('Tengok kiri', 'data-x="kiri"')}${tb('Tengok kanan', 'data-x="kanan"')}${tb('Menyeberang', 'data-x="jalan"', 'utama')}</div>`;
    const j = el.firstElementChild; let hijau = 0, lihat = new Set(), beres = 0;
    api.pesan('Tunggu orang hijau. Tengok kiri dan kanan. Lalu menyeberang.');
    const ganti = () => { if (beres) return; hijau = !hijau; j.classList.toggle('hijau', hijau); api.nanti(ganti, hijau ? 9000 : 4000); };
    api.nanti(ganti, 4000);
    el.onclick = e => { const x = e.target.closest('button')?.dataset.x; if (!x || beres) return;
      if (x !== 'jalan') { lihat.add(x); j.dataset.lihat = x; e.target.classList.add('sip'); return api.pesan(`Sudah tengok ${x}.`); }
      if (!hijau) return api.pesan('Lampunya masih merah. Tunggu dulu, ya.');
      if (lihat.size < 2) return api.pesan('Tengok kiri dan kanan dulu.');
      beres = 1; j.classList.add('lewat'); api.nanti(() => { api.pesan('Hore! Sampai dengan selamat. Di jalan sungguhan, selalu gandeng tangan orang dewasa, ya.'); api.selesai(); }, 2000); }; } },
  { id: 'pasar', n: 'Belanja di pasar', e: '🛒', ket: 'Bayar dengan koin yang pas', main(el, api) {
    let ke = 0, harga, bayar, brg; const B = acak([['🐟', 'Ikan'], ['🍎', 'Apel'], ['🥕', 'Wortel'], ['🍞', 'Roti'], ['🥚', 'Telur']]);
    const mulai = () => { brg = B[ke]; harga = r(3, 6 + ke * 2); bayar = []; api.pesan(`${brg[1]} harganya ${harga} koin. Bayar dengan pas, ya.`); gb(); };
    const jml = () => bayar.reduce((a, b) => a + b, 0);
    const gb = () => { el.innerHTML = `<div class="kios"><div class="besar">${brg[0]}</div><div class="harga">${harga}</div></div><div class="baki" aria-label="Koin yang dibayar">${bayar.map((b, i) => `<button class="koin k${b}" data-lepas="${i}" aria-label="Ambil kembali koin ${b}">${b}</button>`).join('') || 'Ketuk koin untuk membayar'}</div><p class="jumlah">Sudah dibayar: <b>${jml()}</b></p><div class="tombol">${[1, 2, 5].map(b => tb(b, `data-k="${b}" aria-label="Koin ${b}"`, 'koin k' + b)).join('')}${tb('Bayar', 'data-b', 'utama')}</div>`; };
    el.onclick = e => { const d = e.target.closest('button')?.dataset; if (!d) return;
      if (d.k) { if (bayar.length < 12) bayar.push(+d.k); gb(); } else if (d.lepas) { bayar.splice(d.lepas, 1); gb(); }
      else if ('b' in d) { const s = jml(); if (s < harga) return api.pesan(`Baru ${s} koin. Masih kurang.`); if (s > harga) return api.pesan(`Itu ${s} koin, kebanyakan. Ketuk koin di baki untuk mengambilnya.`);
        if (++ke === 3) { el.innerHTML = `<div class="besar">🧺</div><div class="deret">${B.slice(0, 3).map(b => `<span>${b[0]}</span>`).join('')}</div>`; api.pesan('Pas! Belanjaannya sudah lengkap.'); api.selesai(); } else { api.pesan('Pas! Terima kasih.'); api.nanti(mulai, 1500); el.innerHTML = '<div class="besar">👍</div>'; } } };
    mulai(); } },
  { id: 'cuci', n: 'Cuci tangan', e: '🧼', ket: 'Urutkan langkahnya', main(el, api) { urutan(el, api, 'Ayo cuci tangan! Ketuk langkahnya sesuai urutan.', [['🚰', 'Basahi tangan'], ['🧼', 'Pakai sabun'], ['👐', 'Gosok semua jari'], ['💦', 'Bilas dengan air'], ['🧻', 'Keringkan']], 'Tangan bersih! Kumannya pergi.'); } },
  { id: 'pagi', n: 'Siap ke sekolah', e: '🎒', ket: 'Urutkan kegiatan pagi', main(el, api) { urutan(el, api, 'Selamat pagi! Ketuk kegiatannya dari bangun tidur sampai berangkat.', [['🛏️', 'Bangun tidur'], ['🚿', 'Mandi'], ['👕', 'Pakai seragam'], ['🍳', 'Sarapan'], [SIKAT, 'Sikat gigi'], ['🎒', 'Berangkat']], 'Siap! Semangat ke sekolah.'); } },
  { id: 'tanam', n: 'Menanam bunga', e: '🌻', ket: 'Beri air dan sinar matahari', main(el, api) {
    let air = 0, sinar = 0; const T = ['🌰', '🌱', '🌿', '🌷', '🌻'];
    const gb = () => { const s = Math.min(air, sinar); el.innerHTML = `<div class="kebun"><span class="langit">${'☀️'.repeat(Math.max(0, sinar - s)) + '💧'.repeat(Math.max(0, air - s))}</span><span class="tnm" style="font-size:${56 + s * 26}px">${T[s]}</span></div>${s < 4 ? `<div class="tombol">${tb('💧 Siram', 'data-a', 'utama')}${tb('☀️ Jemur', 'data-s', 'utama')}</div>` : ''}`; return s; };
    gb(); api.pesan('Biji butuh air dan sinar matahari. Berikan keduanya!');
    el.onclick = e => { const d = e.target.closest('button')?.dataset; if (!d) return; const s0 = Math.min(air, sinar);
      if ('a' in d) { if (air > s0) return api.pesan('Airnya sudah cukup. Sekarang butuh sinar matahari.'); air++; } else { if (sinar > s0) return api.pesan('Sudah hangat. Sekarang butuh air.'); sinar++; }
      const s = gb(); if (s === 4) { api.pesan('Bunganya mekar! Air dan matahari bekerja sama.'); api.selesai(); } else api.pesan(s > s0 ? ['', 'Tumbuh tunas!', 'Daunnya bertambah.', 'Ada kuncup bunga!'][s] : 'Bagus. Apa lagi yang dibutuhkan?'); }; } },
  { id: 'warna', n: 'Campur warna', e: '🎨', ket: 'Buat warna baru', main(el, api) {
    const C = { merah: '#e23b2e', kuning: '#ffd21f', biru: '#2f7fd1' }, H = { 'kuning+merah': ['oranye', '#f58a1f'], 'biru+kuning': ['hijau', '#35a04a'], 'biru+merah': ['ungu', '#8a4fbf'] }; let p = [], dapat = new Set();
    const gb = h => { el.innerHTML = `<div class="mangkuk" style="background:${h ? h[1] : p.length ? C[p[0]] : '#fff'}">${h ? h[0] : p[0] || ''}</div><div class="tombol">${Object.entries(C).map(([n, w]) => tb(n, `data-w="${n}" style="background:${w};color:${n === 'kuning' ? '#17343a' : '#fff'}"`)).join('')}</div><p class="jumlah">Warna baru: ${Object.values(H).map(x => `<span class="titik" style="background:${dapat.has(x[0]) ? x[1] : 'transparent'}"></span>`).join('')}</p>`; };
    gb(); api.pesan('Pilih dua warna untuk dicampur.');
    el.onclick = e => { const w = e.target.closest('button')?.dataset.w; if (!w) return; if (p.length === 2) p = []; if (p[0] === w) return api.pesan('Pilih warna yang lain untuk dicampur.'); p.push(w);
      if (p.length < 2) { gb(); return api.pesan(`${w}. Tambah satu warna lagi.`); } const h = H[[...p].sort().join('+')]; dapat.add(h[0]); gb(h);
      if (dapat.size === 3) { api.pesan(`${p[0]} dan ${p[1]} menjadi ${h[0]}. Semua warna baru sudah ketemu!`); api.selesai(); } else api.pesan(`${p[0]} dan ${p[1]} menjadi ${h[0]}! Coba campuran lain.`); }; } },
  { id: 'apung', n: 'Tenggelam atau terapung', e: '🛟', ket: 'Tebak, lalu masukkan ke air', main(el, api) {
    const B = acak([['🍎', 'Apel', 1], ['🧱', 'Batu bata', 0], ['🔑', 'Kunci', 0], ['🍃', 'Daun', 1], ['🦆', 'Bebek karet', 1], ['🥄', 'Sendok logam', 0], ['✂️', 'Gunting', 0], ['⚽', 'Bola', 1]]).slice(0, 5); let i = 0, sibuk = 0;
    const gb = () => { sibuk = 0; el.innerHTML = `<div class="kolam"><span class="jatuh">${B[i][0]}</span></div><div class="tombol">${tb('Terapung', 'data-j="1"', 'utama')}${tb('Tenggelam', 'data-j="0"', 'utama')}</div>`; api.pesan(`${B[i][1]}. Terapung atau tenggelam?`); };
    gb(); el.onclick = e => { const j = e.target.closest('button')?.dataset.j; if (!j || sibuk) return; sibuk = 1; const b = B[i]; el.querySelector('.jatuh').classList.add(b[2] ? 'apung' : 'dasar');
      api.nanti(() => { api.pesan(`${+j === b[2] ? 'Tebakanmu tepat!' : 'Ternyata tidak.'} ${b[1]} ${b[2] ? 'terapung' : 'tenggelam'}.`); if (++i === B.length) api.selesai(); else api.nanti(gb, 3200); }, 1300); }; } },
  { id: 'makan', n: 'Memberi makan kucing', e: '🐟', ket: 'Beri ikan sesuai angka', main(el, api) {
    let ke = 0, n, ada;
    const mulai = () => { n = r(2 + ke, 4 + ke * 2); ada = 0; api.pesan(`Oyen mau ${n} ikan. Ketuk ikan untuk memberi.`); gb('bingung'); };
    const gb = m => { el.innerHTML = `<div class="minta"><div class="balon">${n}</div>${kucing({ mood: m })}</div><div class="baki">${ada ? deret('🐟', ada) : 'Piringnya masih kosong'}</div><div class="tombol">${tb('🐟 Tambah', 'data-t="1"')}${tb('Ambil satu', 'data-t="-1"')}${tb('Selesai', 'data-ok', 'utama')}</div>`; };
    el.onclick = e => { const d = e.target.closest('button')?.dataset; if (!d) return; if (d.t) { ada = Math.min(12, Math.max(0, ada + +d.t)); gb('bingung'); api.pesan(String(ada)); }
      else if ('ok' in d) { if (ada !== n) return api.pesan(ada < n ? `Baru ${ada}. Oyen masih lapar.` : `Ada ${ada}. Itu kebanyakan.`); gb('girang'); el.querySelector('.tombol').remove(); if (++ke === 3) { api.pesan('Kenyang! Terima kasih.'); api.selesai(); } else { api.pesan(`Pas ${n}! Nyam, nyam.`); api.nanti(mulai, 2200); } } };
    mulai(); } },
  { id: 'baju', n: 'Baju sesuai cuaca', e: '🌦️', ket: 'Pilih yang cocok dipakai', main(el, api) {
    const S = acak([['hujan', '🌧️', 'Hujan turun. Pakai apa?', '☂️', 'payung', ['🕶️', '👙', '🩴']], ['panas', '☀️', 'Mataharinya terik. Pakai apa?', '👒', 'topi', ['🧥', '🧤', '🧣']], ['dingin', '🥶', 'Udaranya dingin sekali. Pakai apa?', '🧥', 'jaket', ['🩳', '🩴', '👙']], ['tidur', '🌙', 'Waktunya tidur. Pakai apa?', '🛌', 'selimut', ['🎒', '👟', '☂️']]]); let i = 0;
    const gb = () => { const s = S[i]; el.innerHTML = `<div class="besar">${s[1]}</div>${kucing()}<div class="tombol gambar">${acak([s[3], ...s[5]]).map(x => tb(x, `data-p="${x}"`)).join('')}</div>`; api.pesan(s[2]); };
    gb(); el.onclick = e => { const p = e.target.closest('button')?.dataset.p; if (!p) return; const s = S[i]; if (p !== s[3]) { e.target.disabled = true; return api.pesan('Kurang cocok. Coba yang lain.'); } el.querySelector('.tombol').remove(); if (++i === S.length) { api.pesan(`Betul, ${s[4]}! Oyen siap untuk semua cuaca.`); api.selesai(); } else { api.pesan(`Betul, ${s[4]}!`); api.nanti(gb, 1800); } }; } },
  { id: 'sampah', n: 'Memilah sampah', e: '♻️', ket: 'Masukkan ke tempat yang benar', main(el, api) {
    pilah(el, api, 'Sisa makanan dan daun ke tempat hijau. Plastik, kertas, dan kaleng ke tempat kuning.', [['🟢', 'Sisa makanan dan daun'], ['🟡', 'Plastik, kertas, kaleng']], [['🍌', 'Kulit pisang', 0], ['🍂', 'Daun kering', 0], ['🦴', 'Tulang ikan', 0], ['🍎', 'Sisa apel', 0], ['📦', 'Kardus', 1], ['🥫', 'Kaleng', 1], ['📰', 'Koran', 1], ['🧴', 'Botol plastik', 1]], 'Lingkungan jadi bersih!'); } },
  { id: 'sehat', n: 'Bekal sehat', e: '🍱', ket: 'Sering dimakan atau sesekali saja', main(el, api) {
    pilah(el, api, 'Mana yang baik dimakan setiap hari, dan mana yang sesekali saja?', [['🥗', 'Setiap hari'], ['🍬', 'Sesekali saja']], [['🥕', 'Wortel', 0], ['🍚', 'Nasi', 0], ['🥚', 'Telur', 0], ['🍊', 'Jeruk', 0], ['🥦', 'Brokoli', 0], ['🍭', 'Permen', 1], ['🍩', 'Donat', 1], ['🥤', 'Minuman manis', 1], ['🍟', 'Kentang goreng', 1]], 'Bekalnya siap. Badan jadi kuat!'); } },
  { id: 'tebal', n: 'Menebalkan huruf dan angka', e: '✏️', ket: 'Ikuti garisnya dengan jari', main(el, api) {
    let jenis = 0, i = 0, n = 0; const D = ['0123456789', 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'abcdefghijklmnopqrstuvwxyz'];
    el.innerHTML = `<div class="tombol">${['Angka', 'Huruf besar', 'Huruf kecil'].map((x, k) => tb(x, `data-j="${k}" aria-pressed="${!k}"`)).join('')}</div><canvas class="papan" width="640" height="640" aria-label="Papan untuk menebalkan"></canvas><div class="tombol">${tb('Hapus', 'data-h')}${tb('Berikutnya', 'data-n', 'utama')}</div>`;
    const c = el.querySelector('canvas'), x = c.getContext('2d'), m = document.createElement('canvas'), t = document.createElement('canvas'); m.width = m.height = t.width = t.height = 160; const mx = m.getContext('2d', { willReadFrequently: true }), tx = t.getContext('2d', { willReadFrequently: true });
    let garis = [], k = null, beres = 0;
    const huruf = (g, s, w) => { g.fillStyle = w; g.font = `700 ${s * .82}px "Baloo 2",Nunito,sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(D[jenis][i], s / 2, s * .54); };
    const cat = (g, s, w, l) => { g.strokeStyle = w; g.lineWidth = l; g.lineCap = g.lineJoin = 'round'; for (const a of garis) { g.beginPath(); a.forEach(([p, q], z) => g[z ? 'lineTo' : 'moveTo'](p * s, q * s)); if (a.length === 1) g.lineTo(a[0][0] * s + .1, a[0][1] * s); g.stroke(); } };
    const gb = () => { x.fillStyle = '#fff'; x.fillRect(0, 0, 640, 640); x.strokeStyle = '#d5e6e8'; x.lineWidth = 3; for (const y of [150, 510]) { x.beginPath(); x.moveTo(20, y); x.lineTo(620, y); x.stroke(); } huruf(x, 640, '#cfe3e6'); cat(x, 640, '#e8553a', 46); };
    const baru = () => { garis = []; beres = 0; gb(); api.pesan(`Tebalkan ${jenis ? 'huruf' : 'angka'} ${D[jenis][i]}.`); };
    const cek = () => { mx.clearRect(0, 0, 160, 160); huruf(mx, 160, '#000'); tx.clearRect(0, 0, 160, 160); cat(tx, 160, '#000', 15); const a = mx.getImageData(0, 0, 160, 160).data, b = tx.getImageData(0, 0, 160, 160).data; let h = 0, kena = 0, luar = 0; for (let z = 3; z < a.length; z += 4) { if (a[z] > 99) { h++; if (b[z] > 99) kena++; } else if (b[z] > 99) luar++; }
      if (luar > h * 1.1) return api.pesan('Keluar garis. Tekan Hapus, lalu coba pelan-pelan.'); if (kena / h > .78) { beres = 1; n++; api.pesan(`Bagus! Ini ${jenis ? 'huruf' : 'angka'} ${D[jenis][i]}.`); if (n === 3) api.selesai(); } };
    const pos = e => { const b = c.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
    c.onpointerdown = e => { if (beres) return; try { c.setPointerCapture(e.pointerId); } catch {} k = [pos(e)]; garis.push(k); gb(); }; c.onpointermove = e => { if (k) { k.push(pos(e)); gb(); } }; c.onpointerup = c.onpointercancel = () => { if (k) { k = null; cek(); } };
    el.onclick = e => { const d = e.target.closest('button')?.dataset; if (!d) return; if (d.j) { jenis = +d.j; i = 0; el.querySelectorAll('[data-j]').forEach(b => b.setAttribute('aria-pressed', b.dataset.j === d.j)); } else if ('n' in d) i = (i + 1) % D[jenis].length; baru(); };
    baru(); document.fonts?.ready.then(() => c.isConnected && !garis.length && gb()); } },
  { id: 'kartu', n: 'Kartu kembar', e: '🃏', ket: 'Ingat letaknya, cari pasangannya', main(el, api) {
    const id = acak(ALBUM.map((_, i) => i).slice(0, 12)).slice(0, 6), K = acak([...id, ...id]); let buka = [], jadi = 0, kunci = 0;
    el.innerHTML = `<div class="kartu2">${K.map((k, i) => `<button data-i="${i}" aria-label="Kartu ${i + 1}, tertutup"><span>${kucingAlbum(k)}</span></button>`).join('')}</div>`; api.pesan('Buka dua kartu. Cari kucing yang sama.');
    el.onclick = e => { const b = e.target.closest('button'); if (!b || kunci || b.classList.contains('buka')) return; b.classList.add('buka'); b.setAttribute('aria-label', ALBUM[K[b.dataset.i]][0]); buka.push(b); if (buka.length < 2) return; const [p, q] = buka; buka = [];
      if (K[p.dataset.i] === K[q.dataset.i]) { if (++jadi === 6) { api.pesan('Semua kembar sudah ketemu! Ingatanmu hebat.'); api.selesai(); } else api.pesan(`Sama! Ini ${ALBUM[K[p.dataset.i]][0]}.`); }
      else { kunci = 1; api.nanti(() => { for (const z of [p, q]) { z.classList.remove('buka'); z.setAttribute('aria-label', `Kartu ${+z.dataset.i + 1}, tertutup`); } kunci = 0; }, 1100); } }; } },
  { id: 'piano', n: 'Piano meong', e: '🎹', ket: 'Main bebas atau tirukan nada', main(el, api) {
    const N7 = [['do', 262, '#e23b2e'], ['re', 294, '#f58a1f'], ['mi', 330, '#ffd21f'], ['fa', 349, '#35a04a'], ['sol', 392, '#2aa3b8'], ['la', 440, '#2f7fd1'], ['si', 494, '#8a4fbf'], ['do', 523, '#e0559a']]; let pola = [], masuk = [], putar = 0, menang = 0, ac;
    el.innerHTML = `<div class="piano">${N7.map((n, i) => `<button data-n="${i}" style="background:${n[2]}">${n[0]}</button>`).join('')}</div><div class="tombol">${tb('Tirukan nadaku', 'data-m', 'utama')}</div>`; api.pesan('Tekan tutsnya. Mau tantangan? Tekan “Tirukan nadaku”.');
    const bunyi = i => { const b = el.querySelector(`[data-n="${i}"]`); b.classList.add('tekan'); api.nanti(() => b.classList.remove('tekan'), 260); try { ac ||= new (window.AudioContext || webkitAudioContext)(); ac.resume(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime, f = N7[i][1]; o.type = 'triangle'; o.frequency.setValueAtTime(f * .86, t); o.frequency.linearRampToValueAtTime(f, t + .06); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.3, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .55); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .6); } catch {} };
    const contoh = () => { putar = 1; masuk = []; pola.forEach((n, i) => api.nanti(() => bunyi(n), 900 + i * 650)); api.nanti(() => { putar = 0; api.pesan('Sekarang giliranmu.', 1); }, 1000 + pola.length * 650); };
    el.onclick = e => { const d = e.target.closest('button')?.dataset; if (!d || putar) return; if ('m' in d) { pola = [r(0, 7), r(0, 7)]; menang = 0; api.pesan('Lihat dan dengarkan.', 1); return contoh(); } bunyi(+d.n); if (!pola.length) return; masuk.push(+d.n);
      if (pola[masuk.length - 1] !== +d.n) { api.pesan('Belum sama. Lihat sekali lagi.', 1); return contoh(); } if (masuk.length === pola.length) { if (++menang === 3) { pola = []; api.pesan('Hebat, semua nada benar!'); return api.selesai(); } pola.push(r(0, 7)); api.pesan('Benar! Tambah satu nada lagi.', 1); contoh(); } }; } },
  { id: 'mewarnai', n: 'Mewarnai kucing', e: '🖍️', ket: 'Pilih warna, ketuk gambarnya', main(el, api) {
    const P = ['#f59a3a', '#e23b2e', '#ffd21f', '#35a04a', '#2f7fd1', '#8a4fbf', '#ff8fab', '#8a5a36', '#9fb0b8', '#ffffff']; let w = P[0], n = 0; const S = 'stroke="#17343a" stroke-width="4" stroke-linejoin="round" fill="#fff" class="isi"';
    el.innerHTML = `<svg class="warnai" viewBox="0 0 300 300" role="img" aria-label="Gambar kucing untuk diwarnai"><rect x="2" y="2" width="296" height="296" rx="16" ${S}/><circle cx="250" cy="50" r="28" ${S}/><path d="M2 230q148-40 296 0v52a16 16 0 0 1-16 16H18a16 16 0 0 1-16-16z" ${S}/><path d="M196 246q60 4 50-60 24-10 26 10 4 84-76 76z" ${S}/><path d="M92 272q-12-104 58-104t58 104z" ${S}/><ellipse cx="150" cy="238" rx="30" ry="34" ${S}/><path d="M72 108 76 38l54 34zM228 108l-4-70-54 34z" ${S}/><path d="M150 60c58 0 90 26 90 66s-38 62-90 62-90-22-90-62 32-66 90-66z" ${S}/><path d="M104 176q46 22 92 0v18q-46 20-92 0z" ${S}/><ellipse cx="150" cy="150" rx="36" ry="24" ${S}/><g fill="#17343a" pointer-events="none"><ellipse cx="116" cy="122" rx="10" ry="13"/><ellipse cx="184" cy="122" rx="10" ry="13"/><path d="M140 138h20l-10 11z"/></g><path d="M134 154q8 9 16 0 8 9 16 0" fill="none" stroke="#17343a" stroke-width="4" pointer-events="none"/></svg><div class="palet">${P.map((p, i) => `<button data-w="${p}" style="background:${p}" aria-label="Warna ${i + 1}" aria-pressed="${!i}"></button>`).join('')}</div>`;
    api.pesan('Pilih warna, lalu ketuk bagian gambar.');
    el.onclick = e => { const b = e.target.closest('[data-w]'); if (b) { w = b.dataset.w; el.querySelectorAll('[data-w]').forEach(x => x.setAttribute('aria-pressed', x === b)); } else if (e.target.matches('.isi')) { e.target.setAttribute('fill', w); if (++n === 8) { api.pesan('Cantik sekali! Boleh diteruskan.'); api.selesai(); } } }; } },
  { id: 'gigi', n: 'Sikat gigi', e: SIKAT, ket: 'Gosok sampai kumannya hilang', main(el, api) {
    const K = Array.from({ length: 10 }, (_, i) => ({ x: 14 + (i % 5) * 18, y: i < 5 ? 34 : 66, h: 5 }));
    el.innerHTML = `<div class="mulut"><div class="gg">${'<i></i>'.repeat(6)}</div><div class="gg">${'<i></i>'.repeat(6)}</div>${K.map((k, i) => `<span class="kuman" data-i="${i}" style="left:${k.x}%;top:${k.y}%">🦠</span>`).join('')}<span class="sikat">${SIKAT}</span></div>`; api.pesan('Geser sikatnya. Gosok semua kuman sampai hilang!');
    const m = el.firstElementChild, s = m.querySelector('.sikat'); let sisa = 10, lx = 0, ly = 0;
    m.onpointermove = m.onpointerdown = e => { const b = m.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * 100, y = (e.clientY - b.top) / b.height * 100; s.style.left = x + '%'; s.style.top = y + '%'; if (Math.hypot(x - lx, y - ly) < 2) return; lx = x; ly = y; if (!sisa) return;
      K.forEach((k, i) => { if (k.h > 0 && Math.abs(k.x - x) < 9 && Math.abs(k.y - y) < 14) { const q = m.querySelector(`[data-i="${i}"]`); k.h--; q.style.opacity = k.h / 5; if (!k.h && !--sisa) { m.classList.add('kinclong'); api.pesan('Gigi bersih dan kinclong! Sikat gigi pagi dan malam, ya.'); api.selesai(); } } }); }; } },
];
function urutan(el, api, buka, L, tutup) {
  const A = acak(L.map((_, i) => i)); let k = 0;
  el.innerHTML = `<ol class="langkah">${L.map((_, i) => `<li>${i + 1}</li>`).join('')}</ol><div class="tombol gambar">${A.map(i => tb(`<b>${L[i][0]}</b>${L[i][1]}`, `data-i="${i}"`)).join('')}</div>`; api.pesan(buka);
  el.onclick = e => { const b = e.target.closest('button'); if (!b) return; const i = +b.dataset.i; if (i !== k) return api.pesan(`${L[i][1]} belum sekarang. ${k ? `Setelah ${L[k - 1][1].toLowerCase()}, apa?` : 'Apa yang paling pertama?'}`); b.disabled = true; el.querySelectorAll('.langkah li')[k].innerHTML = L[i][0]; if (++k === L.length) { api.pesan(tutup); api.selesai(); } else api.pesan(`Betul, ${L[i][1].toLowerCase()}.`); };
}
function pilah(el, api, buka, W2, B, tutup) {
  B = acak(B).slice(0, 7); let i = 0;
  const gb = () => { el.innerHTML = `<div class="besar">${B[i][0]}</div><p class="jumlah">${B[i][1]}</p><div class="tombol gambar dua">${W2.map((w, k) => tb(`<b>${w[0]}</b>${w[1]}`, `data-k="${k}"`)).join('')}</div>`; };
  gb(); api.pesan(buka);
  el.onclick = e => { const k = e.target.closest('button')?.dataset.k; if (k == null) return; const b = B[i]; if (+k !== b[2]) return api.pesan(`${b[1]} masuk ke tempat yang satunya.`); if (++i === B.length) { el.innerHTML = '<div class="besar">🎉</div>'; api.pesan(tutup); api.selesai(); } else { gb(); api.pesan(`Betul! Sekarang ${B[i][1].toLowerCase()}.`); } };
}
