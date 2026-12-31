// Mendata semua kalimat yang dibacakan. Pakai: node alat/daftar-kalimat.js > kalimat.json
const fs = require('fs'), path = require('path');
const baca = f => fs.readFileSync(path.join(__dirname, '../js', f + '.js'), 'utf8');
eval(['suara', 'kucing', 'soal', 'cerita', 'simulasi'].map(baca).join('\n') + ';globalThis.X={TOPIK,CERITA,ALBUM,bagian,kunciSuara}');
const { bagian, kunciSuara } = X, ada = {}, out = [];
const add = (g, u) => bagian(u).forEach(([l, s]) => { const k = kunciSuara(s, l); if (!ada[k]) { ada[k] = 1; out.push([g, k, l, s]); } });
['Betul!', 'Hebat!', 'Pintar!', 'Tepat!', 'Coba lagi!', 'Hore, selesai!', 'Kamu menyimak ceritanya!', 'Halo! Suaraku terdengar, kan?', 'Betul! Lima ikan lebih banyak dari tiga ikan.', 'Yang ini ada tiga. Coba hitung piring satunya, yuk.', 'Coba ingat lagi ceritanya, ya.'].forEach(t => add('umum', t));
for (const n of [10, 15]) for (let i = 0; i <= n; i++) add('umum', `${i} dari ${n} langsung benar`);
for (const t of X.TOPIK) for (const l of 'ab') for (const g of t.g) for (let i = 0; i < 12000; i++) { const q = g(l); add(t.id, q.s); if (q.en) add(t.id, [['en', q.en]]); add(t.id, q.jb || q.j); q.o.forEach(o => o.why && add(t.id, o.why)); }
X.CERITA.forEach((c, i) => { const g = 'cerita-' + (i + 1); add(g, c.n + '.'); c.h.forEach(h => add(g, h[3])); c.q.forEach(q => { add(g, q[0]); add(g, q[2]); }); });
// Simulasi: kalimat tetap diambil dari kode, kalimat berisi angka atau nama disusun di sini.
const S = t => add('simulasi', t), src = baca('simulasi');
for (const m of src.matchAll(/'((?:[^'\\]|\\.)*)'/g)) if (/[.!?]$/.test(m[1]) && /\s|^\p{Lu}/u.test(m[1]) && !/[<=]/.test(m[1])) S(m[1]);
['kiri', 'kanan'].forEach(x => S(`Sudah tengok ${x}.`));
for (const b of ['Ikan', 'Apel', 'Wortel', 'Roti', 'Telur']) for (let n = 3; n <= 10; n++) S(`${b} harganya ${n} koin.`);
for (let n = 0; n <= 60; n++) { S(`Baru ${n} koin.`); S(`Itu ${n} koin, kebanyakan.`); } S('Masih kurang. Ketuk koin di baki untuk mengambilnya. Bayar dengan pas, ya.');
const urut = [['Basahi tangan', 'Pakai sabun', 'Gosok semua jari', 'Bilas dengan air', 'Keringkan'], ['Bangun tidur', 'Mandi', 'Pakai seragam', 'Sarapan', 'Sikat gigi', 'Berangkat']];
for (const L of urut) for (const x of L) { S(`${x} belum sekarang.`); S(`Setelah ${x.toLowerCase()}, apa?`); S(`Betul, ${x.toLowerCase()}.`); } S('Apa yang paling pertama?');
for (const a of ['merah', 'kuning', 'biru']) { S(`${a}.`); for (const b of ['merah', 'kuning', 'biru']) if (a !== b) { const h = [a, b].includes('merah') ? ([a, b].includes('kuning') ? 'oranye' : 'ungu') : 'hijau'; S(`${a} dan ${b} menjadi ${h}.`); S(`${a} dan ${b} menjadi ${h}!`); } } S('Tambah satu warna lagi. Semua warna baru sudah ketemu! Coba campuran lain.');
S('Terapung atau tenggelam? Tebakanmu tepat! Ternyata tidak.'); for (const b of ['Apel', 'Batu bata', 'Kunci', 'Daun', 'Bebek karet', 'Sendok logam', 'Gunting', 'Bola']) { S(b + '.'); S(`${b} terapung.`); S(`${b} tenggelam.`); }
for (let n = 0; n <= 12; n++) { S(String(n)); S(`Baru ${n}.`); S(`Ada ${n}.`); S(`Oyen mau ${n} ikan.`); S(`Pas ${n}!`); } S('Ketuk ikan untuk memberi. Oyen masih lapar. Itu kebanyakan. Nyam, nyam.');
['payung', 'topi', 'jaket', 'selimut'].forEach(x => S(`Betul, ${x}!`)); S('Oyen siap untuk semua cuaca.');
const barang = src.match(/pilah\(el, api, .*?\);/g).slice(0, 2).flatMap(t => [...t.matchAll(/'([^']+)', [01]\]/g)].map(m => m[1])); S('Betul!'); for (const b of barang) { S(`Sekarang ${b.toLowerCase()}.`); S(`${b} masuk ke tempat yang satunya.`); }
for (const x of '0123456789') { S(`Tebalkan angka ${x}.`); S(`Ini angka ${x}.`); } for (const x of 'ABCDEFGHIJKLMNOPQRSTUVWXYZ') { S(`Tebalkan huruf ${x}.`); S(`Ini huruf ${x}.`); } S('Bagus!');
S('Sama!'); X.ALBUM.slice(0, 12).forEach(a => S(`Ini ${a[0]}.`));
console.log(JSON.stringify(out));
