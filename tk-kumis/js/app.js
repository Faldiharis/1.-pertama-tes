// Aplikasi TK Kumis: halaman, suara, kemajuan belajar.
{
const app = document.getElementById('app'), KUNCI = 'tkKumis';
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const LV = { a: 'TK A', b: 'TK B' };
let D = { suara: 1, lv: 'a', aktif: 0, anak: [{ n: 'Anak hebat', c: {}, hari: [] }] };
try { const s = JSON.parse(localStorage.getItem(KUNCI)); if (s?.anak?.length) D = { ...D, ...s }; } catch {}
const simpan = () => { try { localStorage.setItem(KUNCI, JSON.stringify(D)); } catch {} };
const anak = () => D.anak[D.aktif] || D.anak[0];
const hariIni = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const bintangDari = p => p >= .9 ? 3 : p >= .6 ? 2 : 1;
const catat = (id, b) => { const a = anak(); a.c[id] = Math.max(a.c[id] || 0, b); const h = hariIni(); if (!a.hari.includes(h)) a.hari.push(h); simpan(); };
const beres = () => Object.keys(anak().c).length;
const kucingBuka = () => Math.min(ALBUM.length, 1 + Math.floor(beres() / 2));
const runtun = () => { let n = 0; const d = new Date(), h = anak().hari; if (!h.includes(hariIni(d))) d.setDate(d.getDate() - 1); while (h.includes(hariIni(d))) { n++; d.setDate(d.getDate() - 1); } return n; };
const btg = n => `<span class="btg" role="img" aria-label="${n || 0} dari 3 bintang">${[1, 2, 3].map(i => `<svg viewBox="0 0 24 24" class="${i <= n ? 'on' : ''}"><path d="M12 2l3 7 7 .6-5.400 4.800 1.700 7.100L12 17.600 5.700 21.500l1.700-7.100L2 9.600 9 9z"/></svg>`).join('')}</span>`;

// Suara: memakai pembaca teks bawaan perangkat.
const polos = t => t.replace(/<[^>]+>/g, ' ').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}“”]/gu, ' ').replace(/−/g, ' dikurangi ').replace(/\+/g, ' ditambah ').trim();
const suaraDari = l => { try { return speechSynthesis.getVoices().find(v => v.lang.replace('_', '-').toLowerCase().startsWith(l)); } catch {} };
function baca(t, en) { try { speechSynthesis.cancel(); if (!D.suara) return; const u = (x, l) => { const s = new SpeechSynthesisUtterance(polos(x)); s.lang = l; s.rate = .9; s.pitch = 1.15; const v = suaraDari(l.slice(0, 2)); if (v) s.voice = v; speechSynthesis.speak(s); }; if (polos(t)) u(t, 'id-ID'); if (en) u(en, 'en-US'); } catch {} }
const ikSuara = '<svg viewBox="0 0 24 24" class="ik" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path d="M16 8q3 4 0 8M19 5q5 7 0 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

let jam = [];
const nanti = (f, ms) => jam.push(setTimeout(f, ms));
const pita = () => `<div class="konfeti" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i style="left:${(i * 41) % 100}%;animation-delay:${(i % 6) * .08}s;background:${['#e8553a', '#ffd23f', '#0d7c7a', '#ff8fab'][i % 4]}"></i>`).join('')}</div>`;
const pulang = (h, t) => `<a class="balik" href="#${h}">← ${t}</a>`;
const tampil = (h, k = '') => { app.className = k; app.innerHTML = h; scrollTo(0, 0); };

const H = {
  awal() {
    tampil(`<section class="pentas">${adegan(['kampung', [['kecap', 90, 120, 'tidur'], ['onde', 285, 130, 'senang'], ['oyen', 400, 180, 'girang'], ['tahu', 525, 130, 'senang'], ['kumis', 712, 130, 'senang']]])}<div class="judul"><h1>TK Kumis</h1><p>Belajar, bercerita, dan bermain bersama kucing. Semua gratis.</p></div></section>
<section class="pita2 kuning"><h2>Kamu kelas apa?</h2><div class="pintu">${['a', 'b'].map(l => `<a href="#tk-${l}">${kucing(l === 'a' ? { ...TOKOH.onde } : { ...TOKOH.oyen, acc: 'toga' })}<b>${LV[l]}</b><span>${l === 'a' ? '4–5 tahun' : '5–6 tahun'}</span></a>`).join('')}</div></section>
<section class="pita2"><h2>Mau main apa?</h2><div class="pilihan"><a href="#simulasi" class="tosca"><i>🧪</i><b>Simulasi</b><span>${SIM.length} permainan coba sendiri</span></a><a href="#cerita" class="merah"><i>📚</i><b>Cerita</b><span>${CERITA.length} cerita bergambar</span></a><a href="#tantangan-${D.lv}" class="ungu"><i>🏅</i><b>Tantangan</b><span>15 soal campuran</span></a><a href="#cetak" class="biru"><i>🖨️</i><b>Lembar cetak</b><span>Belajar di kertas</span></a></div></section>
${contohHTML()}`, 'lebar');
    contoh();
  },
  tk(l) { if (!LV[l]) return H.awal(); D.lv = l; simpan();
    tampil(`<div class="kepala">${kucing(l === 'a' ? TOKOH.onde : { ...TOKOH.oyen, acc: 'toga' })}<div><h1>${LV[l]}</h1><div class="tab"><a href="#tk-a" ${l === 'a' ? 'aria-current="page"' : ''}>TK A</a><a href="#tk-b" ${l === 'b' ? 'aria-current="page"' : ''}>TK B</a></div></div></div>
${['Angka', 'Bahasa', 'Duniaku'].map(a => `<h2>${a}</h2><div class="kisi">${TOPIK.filter(t => t.a === a).map(t => `<a class="petak ${a}" href="#main-${l}-${t.id}"><i>${t.e}</i><b>${t.n}</b>${btg(anak().c[l + '-' + t.id])}</a>`).join('')}</div>`).join('')}
<a class="spanduk" href="#tantangan-${l}"><b>Tantangan ${LV[l]}${l === 'b' ? ': siap masuk SD' : ''}</b><span>15 soal campuran, hasilnya bisa dilihat Ayah Bunda</span></a>`); },
  main(l, id) { const t = TOPIK.find(x => x.id === id); if (!t || !LV[l]) return H.awal(); mulaiSoal({ l, n: 10, judul: t.n, balik: 'tk-' + l, soal: i => t.g[i % t.g.length](l), akhir: s => { const b = bintangDari(s.skor / 10); catat(l + '-' + id, b); hasil(b, `${s.skor} dari 10 langsung benar`, `#main-${l}-${id}`, 'tk-' + l, t.tip); } }); },
  tantangan(l) { if (!LV[l]) return H.awal(); const T = acak(['Angka', 'Bahasa', 'Duniaku'].flatMap(a => acak(TOPIK.filter(t => t.a === a)).slice(0, 5))), per = {};
    mulaiSoal({ l, n: 15, judul: `Tantangan ${LV[l]}`, balik: 'tk-' + l, soal: i => pilih(T[i].g)(l), tiap: (i, ok) => { const p = per[T[i].a] ||= [0, 0]; p[1]++; if (ok) p[0]++; }, akhir: s => { const b = bintangDari(s.skor / 15); catat('tantangan-' + l, b); anak()['u' + l] = { tgl: new Date().toLocaleDateString('id-ID'), per }; simpan(); hasil(b, `${s.skor} dari 15 langsung benar`, '#tantangan-' + l, 'tk-' + l, 'Rincian per bidang ada di halaman Orang tua.'); } }); },
  simulasi() { tampil(`<h1>Simulasi</h1><p class="ket">Coba sendiri. Salah boleh, ulang lagi.</p><div class="kisi lega">${SIM.map((s, i) => `<a class="petak w${i % 4}" href="#sim-${s.id}"><i>${s.e}</i><b>${s.n}</b><span>${s.ket}</span>${btg(anak().c['sim-' + s.id])}</a>`).join('')}</div>`); },
  sim(id) { const s = SIM.find(x => x.id === id); if (!s) return H.simulasi();
    tampil(`${pulang('simulasi', 'Simulasi')}<h1>${s.n}</h1><div class="pesan"><button data-ulang aria-label="Dengarkan lagi">${ikSuara}</button><p aria-live="polite"></p></div><div class="arena" id="arena"></div><div id="usai"></div>`);
    const p = app.querySelector('.pesan p'), el = document.getElementById('arena'); let sudah = 0;
    app.querySelector('[data-ulang]').onclick = () => baca(p.textContent);
    s.main(el, { nanti, pesan(t, diam) { p.textContent = t[0].toUpperCase() + t.slice(1); if (!diam) baca(t); }, selesai() { if (sudah) return; sudah = 1; catat('sim-' + id, 3); document.getElementById('usai').innerHTML = `${pita()}<div class="tombol"><button class="utama" data-lagi>Main lagi</button><a class="tbl" href="#simulasi">Simulasi lain</a></div>`; app.querySelector('[data-lagi]').onclick = rute; } }); },
  cerita(i) { const c = CERITA[i - 1]; if (!c) return void tampil(`<h1>Cerita Kampung Kumis</h1><p class="ket">Ketuk gambar, lalu dengarkan.</p><div class="rak">${CERITA.map((c, i) => `<a href="#cerita-${i + 1}">${adegan(c.h[0])}<b>${c.n}</b><span>Tentang ${c.e.toLowerCase()}</span>${btg(anak().c['cerita-' + (i + 1)])}</a>`).join('')}</div>`);
    let k = 0; const gb = () => { const h = c.h[k]; tampil(`${pulang('cerita', 'Semua cerita')}<h1>${c.n}</h1><div class="buku">${adegan(h)}<p aria-live="polite">${h[3]}</p></div><div class="tombol"><button data-s="-1" ${k ? '' : 'disabled'}>Sebelumnya</button><button data-u aria-label="Bacakan lagi">${ikSuara}</button><button class="utama" data-s="1">${k < c.h.length - 1 ? 'Lanjut' : 'Tebak cerita'}</button></div><div class="langkahan">${c.h.map((_, i) => `<i class="${i <= k ? 'on' : ''}"></i>`).join('')}</div>`); baca((k ? '' : c.n + '. ') + h[3]);
      app.querySelector('.tombol').onclick = e => { const d = e.target.closest('button')?.dataset; if (!d) return; if ('u' in d) return baca(h[3]); k += +d.s; k < c.h.length ? gb() : tanya(); }; };
    const tanya = () => mulaiSoal({ l: 'a', n: c.q.length, judul: c.n, balik: 'cerita', soal: i => { const [q, o, j] = c.q[i]; return { q, s: q, v: '', j, o: acak(o.map((t, z) => ({ e: '', t, ok: !z, why: 'Coba ingat lagi ceritanya, ya.' }))) }; }, akhir: s => { const b = s.skor === c.q.length ? 3 : 2; catat('cerita-' + i, b); hasil(b, 'Kamu menyimak ceritanya!', '#cerita-' + i, 'cerita', `Tanyakan: “Kalau kamu jadi tokohnya, apa yang kamu lakukan?”`); } });
    gb(); },
  album() { const n = kucingBuka(); tampil(`<h1>Album kucing</h1><p class="ket">${n} dari ${ALBUM.length} kucing sudah datang. ${n < ALBUM.length ? 'Selesaikan 2 kegiatan baru untuk mengundang satu kucing.' : 'Lengkap!'}</p><div class="album">${ALBUM.map((a, i) => `<figure class="${i < n ? '' : 'belum'}">${kucingAlbum(i, i < n ? 'girang' : 'tidur')}<figcaption>${i < n ? a[0] : '?'}</figcaption></figure>`).join('')}</div>`); },
  ortu() { const a = anak(), hit = (l, x) => TOPIK.filter(t => t.a === x).map(t => a.c[l + '-' + t.id] || 0);
    tampil(`<h1>Untuk Ayah Bunda</h1><div class="baris"><label for="nama">Nama anak</label><input id="nama" maxlength="20" autocomplete="off" value="${esc(a.n)}"><button data-o="nama" class="utama">Simpan</button></div>
<div class="tab">${D.anak.map((x, i) => `<button data-o="ganti" data-i="${i}" aria-pressed="${i === D.aktif}">${esc(x.n)}</button>`).join('')}<button data-o="tambah">Tambah anak</button></div>
<div class="angka3"><div><b>${beres()}</b>kegiatan selesai</div><div><b>${runtun()}</b>hari berturut-turut</div><div><b>${kucingBuka()}</b>kucing di album</div></div>
<h2>Rapor</h2>${['a', 'b'].map(l => `<h3>${LV[l]}</h3><div class="rapor">${['Angka', 'Bahasa', 'Duniaku'].map(x => { const h = hit(l, x), s = h.reduce((p, q) => p + q, 0), m = h.length * 3; return `<div><span>${x}</span><div class="bar"><i style="width:${s / m * 100}%"></i></div><b>${s}/${m}</b></div>`; }).join('')}</div>${(() => { const u = TOPIK.filter(t => a.c[l + '-' + t.id] === 1); return u.length ? `<p>Perlu diulang bersama: ${u.map(t => `<a href="#main-${l}-${t.id}">${t.n}</a>`).join(', ')}.</p>` : ''; })()}${a['u' + l] ? `<p>Tantangan terakhir (${a['u' + l].tgl}): ${Object.entries(a['u' + l].per).map(([k, v]) => `${k} ${v[0]}/${v[1]}`).join(', ')}.</p>` : ''}`).join('')}
<h2>Kegiatan tanpa layar</h2><ul class="tips">${TOPIK.map(t => `<li><b>${t.n}.</b> ${t.tip}</li>`).join('')}</ul>
<h2>Yang sering ditanyakan</h2><details open><summary>Apakah benar-benar gratis?</summary><p>Ya. Semua soal, simulasi, dan cerita terbuka. Tidak ada iklan, pembayaran, atau akun.</p></details><details><summary>Di mana nilai anak disimpan?</summary><p>Hanya di browser perangkat ini. Nilai hilang jika data browser dihapus, dan tidak pindah ke perangkat lain.</p></details><details><summary>Suaranya tidak terdengar?</summary><p>Naikkan volume dan pastikan tombol Suara menyala. Suara memakai pembaca teks perangkat. Jika logatnya asing, pasang suara Bahasa Indonesia di pengaturan text-to-speech.</p></details><details><summary>Berapa lama sebaiknya bermain?</summary><p>Singkat saja, satu atau dua kegiatan, lalu lanjutkan dengan kegiatan tanpa layar. Dampingi anak, terutama saat topik keselamatan.</p></details><details><summary>Apakah ini tes resmi masuk SD?</summary><p>Bukan. Tantangan hanya latihan untuk melihat topik yang perlu diulang.</p></details>
<div class="tombol kiri"><button data-o="reset">Hapus nilai ${esc(a.n)}</button></div>`);
    app.onclick = e => { const b = e.target.closest('[data-o]'); if (!b) return; const o = b.dataset.o;
      if (o === 'nama') a.n = document.getElementById('nama').value.trim() || a.n; if (o === 'ganti') D.aktif = +b.dataset.i; if (o === 'tambah' && D.anak.length < 5) { D.anak.push({ n: 'Anak ' + (D.anak.length + 1), c: {}, hari: [] }); D.aktif = D.anak.length - 1; }
      if (o === 'reset') { if (!b.dataset.yakin) { b.dataset.yakin = 1; b.textContent = 'Ketuk sekali lagi untuk menghapus'; return; } D.anak[D.aktif] = { n: a.n, c: {}, hari: [] }; } simpan(); H.ortu(); }; },
  cetak(j = 'angka') { let isi; const baris = s => `<svg class="tebal" viewBox="0 0 700 110" aria-hidden="true"><path d="M0 92h700M0 18h700" stroke="#b9cfd3" stroke-width="1.5"/>${Array.from({ length: 7 }, (_, i) => `<text x="${50 + i * 100}" y="91" text-anchor="middle">${s}</text>`).join('')}</svg>`;
    if (j === 'huruf') isi = '<h2>Tebalkan hurufnya</h2>' + acak('ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')).slice(0, 7).sort().map(x => baris(x)).join('');
    else if (j === 'hitung') isi = '<h2>Hitung, lalu tulis angkanya</h2>' + Array.from({ length: 7 }, () => { const n = r(1, D.lv === 'a' ? 6 : 10); return `<div class="hitungan">${deret(pilih(BENDA), n)}<span class="kotak"></span></div>`; }).join('');
    else if (j === 'mewarnai') isi = `<h2>Warnai kucingnya</h2><div class="garis">${kucing({ ...TOKOH.kumis, acc: '' })}</div>`;
    else { j = 'angka'; const s = r(0, 3); isi = '<h2>Tebalkan angkanya</h2>' + Array.from({ length: 7 }, (_, i) => baris(s + i)).join(''); }
    const bisa = window.self === window.top;
    tampil(`<div class="layar"><h1>Lembar cetak</h1><div class="tab">${[['angka', 'Angka'], ['huruf', 'Huruf'], ['hitung', 'Menghitung'], ['mewarnai', 'Mewarnai']].map(([k, n]) => `<a href="#cetak-${k}" ${k === j ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</div><div class="tombol kiri"><button data-baru>Acak lagi</button>${bisa ? '<button class="utama" data-cetak>Cetak atau simpan PDF</button>' : '<p>Untuk mencetak, buka TK Kumis langsung di browser.</p>'}</div></div><div class="kertas"><p>Nama: ______________________</p>${isi}</div>`);
    app.querySelector('[data-baru]').onclick = () => H.cetak(j); const c = app.querySelector('[data-cetak]'); if (c) c.onclick = () => print(); },
};

function mulaiSoal(o) { const s = { i: 0, skor: 0 }, lihat = new Set(); let q, coba;
  const lanjut = () => { let z = 0; do q = o.soal(s.i); while (lihat.has(q.q + q.v + q.o.find(x => x.ok).t + q.o.find(x => x.ok).e) && z++ < 40); lihat.add(q.q + q.v + q.o.find(x => x.ok).t + q.o.find(x => x.ok).e); coba = 0;
    tampil(`<div class="atas">${pulang(o.balik, 'Keluar')}<div class="maju" role="img" aria-label="Soal ${s.i + 1} dari ${o.n}">${Array.from({ length: o.n }, (_, i) => `<i class="${i < s.i ? 'on' : i === s.i ? 'kini' : ''}"></i>`).join('')}</div></div><div class="soal"><div class="tanya"><button data-ulang aria-label="Bacakan soal">${ikSuara}</button><h1 tabindex="-1">${q.q}</h1></div>${q.v ? `<div class="gambarsoal">${q.v}</div>` : ''}<div class="jawab ${q.o.some(x => x.e) ? 'bergambar' : q.o.every(x => x.t.length < 4) ? 'singkat' : q.o.every(x => x.t.length < 18) ? 'sedang' : ''}">${q.o.map((x, i) => `<button data-i="${i}">${x.e ? `<i>${x.e}</i>` : ''}${x.t ? `<b>${x.t}</b>` : ''}${!x.t ? `<span class="sr">Pilihan ${i + 1}</span>` : ''}</button>`).join('')}</div><div class="balas" aria-live="polite"></div></div>`, 'main');
    app.querySelector('h1').focus({ preventScroll: true }); const bunyi = () => baca(q.s, q.en); bunyi(); app.querySelector('[data-ulang]').onclick = bunyi;
    app.querySelector('.jawab').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const x = q.o[b.dataset.i], bl = app.querySelector('.balas');
      if (!x.ok) { coba++; b.disabled = true; b.classList.add('salah'); bl.innerHTML = `<div class="gelembung">${kucing({ mood: 'bingung' })}<p>${x.why} <b>Coba lagi!</b></p></div>`; return baca(x.why + ' Coba lagi!'); }
      if (!coba) s.skor++; o.tiap?.(s.i, !coba); app.querySelectorAll('.jawab button').forEach(y => y.disabled = true); b.classList.add('benar'); const p = pilih(['Betul!', 'Hebat!', 'Pintar!', 'Tepat!']);
      bl.innerHTML = `<div class="gelembung ok">${kucing({ mood: 'girang' })}<p><b>${p}</b> ${q.j}</p><button class="utama">Lanjut</button></div>`; baca(`${p} ${q.j}`); const n = bl.querySelector('button'); n.focus({ preventScroll: true }); bl.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); n.onclick = () => ++s.i < o.n ? lanjut() : o.akhir(s); }; };
  lanjut(); }
function hasil(b, t, lagi, balik, tip) { tampil(`${pita()}<div class="hasil">${kucing({ ...TOKOH.oyen, mood: 'girang', acc: 'mahkota' })}${btg(b)}<h1>Hore, selesai!</h1><p>${t}</p><div class="tombol"><button class="utama" data-lagi>Main lagi</button><a class="tbl" href="#${balik}">Pilih yang lain</a><a class="tbl" href="#album">Lihat album</a></div><p class="ket"><b>Untuk Ayah Bunda:</b> ${tip}</p></div>`); baca('Hore, selesai! ' + t); app.querySelector('[data-lagi]').onclick = rute; }

// Contoh soal di beranda: membandingkan dua piring.
const contohHTML = () => `<section class="pita2 tosca"><div class="coba"><div><h2>Coba satu, yuk</h2><p>Piring mana yang ikannya lebih banyak?</p><p class="balas2" aria-live="polite">Ketuk salah satu piring. Salah juga boleh.</p></div><div class="piring"><button data-p="0">${deret('🐟', 3)}<span class="sr">Piring kiri</span></button><button data-p="1">${deret('🐟', 5)}<span class="sr">Piring kanan</span></button></div></div></section>`;
function contoh() { app.querySelector('.piring').onclick = e => { const b = e.target.closest('button'); if (!b) return; const t = +b.dataset.p ? 'Betul! Lima ikan lebih banyak dari tiga ikan.' : 'Yang ini ada tiga. Coba hitung piring satunya, yuk.'; app.querySelector('.balas2').textContent = t; app.querySelectorAll('.piring button').forEach(x => x.classList.toggle('kena', x === b)); baca(t); }; }

function rute() { jam.forEach(clearTimeout); jam = []; app.onclick = null; try { speechSynthesis.cancel(); } catch {}
  const [h, ...p] = location.hash.slice(1).split('-'); (Object.hasOwn(H, h) ? H[h] : H.awal)(...p);
  const g = { tk: 'tk', main: 'tk', tantangan: 'tk', simulasi: 'simulasi', sim: 'simulasi', cerita: 'cerita', album: 'album', ortu: 'ortu' }[h]; document.querySelectorAll('nav a').forEach(a => { if (a.dataset.g === 'tk') a.href = '#tk-' + D.lv; a.dataset.g === g ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); }); }
const sb = document.getElementById('suara'), sSuara = () => { sb.setAttribute('aria-pressed', !!D.suara); sb.lastElementChild.textContent = D.suara ? 'Suara nyala' : 'Suara mati'; };
sb.insertAdjacentHTML('afterbegin', ikSuara); sSuara(); sb.onclick = () => { D.suara = D.suara ? 0 : 1; simpan(); sSuara(); baca('Halo! Suaraku terdengar, kan?'); };
document.querySelector('.merek').insertAdjacentHTML('afterbegin', kucing());
addEventListener('hashchange', rute); rute();
}
