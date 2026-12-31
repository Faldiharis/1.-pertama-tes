// Cerita asli Kampung Kumis. Halaman: [latar, [[kucing, x, ukuran, mood]], [[gambar, x, y, ukuran]], teks]
const TOKOH = { oyen: { bulu: '#f59a3a', gelap: '#d8741c', perut: '#fff0d8' }, onde: { bulu: '#a9714b', gelap: '#7b4a2b', perut: '#f3dfc8', acc: 'pita' }, tahu: { bulu: '#f7f3ea', gelap: '#d2c6b2', perut: '#ffffff', acc: 'syal', belang: 0 }, kecap: { bulu: '#46525a', gelap: '#262f34', perut: '#93a2a9', acc: 'dasi', belang: 0 }, kumis: { bulu: '#9fb0b8', gelap: '#6f838d', perut: '#eef4f5', acc: 'kacamata' }, koki: { bulu: '#f2d3a0', gelap: '#d6a864', perut: '#fff8ea', acc: 'koki', belang: 0 } };
const awan = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".9"><ellipse cx="50" cy="30" rx="50" ry="20"/><circle cx="38" cy="18" r="20"/><circle cx="66" cy="14" r="24"/></g>`;
const pohon = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-9 0l4-70h12l4 70z" fill="#8a5a36"/><circle cx="0" cy="-96" r="46" fill="#3f9a57"/><circle cx="-32" cy="-72" r="30" fill="#3f9a57"/><circle cx="32" cy="-72" r="30" fill="#2f8148"/><circle cx="-14" cy="-110" r="22" fill="#5cb673"/></g>`;
const rumah = (x, y, s, w = '#fff3d6', a = '#d63f26') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-70 0v-86H70V0z" fill="${w}"/><path d="M20 0v-86h50V0z" fill="#17343a" opacity=".1"/><path d="M-90-80 0-150 90-80z" fill="${a}"/><path d="M0-150 90-80H40z" fill="#17343a" opacity=".16"/><path d="M-16 0v-46q16-18 32 0V0z" fill="#0d7c7a"/><path d="M-54-62h26v26h-26zM30-62h26v26H30z" fill="#bfeaf2"/></g>`;
const bukit = (c, d) => `<path d="M0 330q140-90 320-20t480-40v190H0z" fill="${c}"/><path d="M0 380q260-60 800 0v80H0z" fill="${d}"/>`;
const LATAR = {
  taman: () => `<rect width="800" height="460" fill="url(#pagi)"/><circle cx="690" cy="80" r="44" fill="#ffd23f"/>${awan(90, 50)}${awan(400, 30, .8)}${bukit('#8fd18a', '#5fb468')}${pohon(90, 370, 1.1)}${pohon(730, 360, .9)}`,
  kampung: () => `<rect width="800" height="460" fill="url(#pagi)"/>${awan(300, 40)}${bukit('#9ed79a', '#6cbd72')}${rumah(130, 350, 1.1)}${rumah(640, 345, 1.2, '#ffe39a', '#0d7c7a')}${pohon(420, 330, .7)}`,
  rumah: () => `<rect width="800" height="460" fill="#ffe08a"/><path d="M0 340h800v120H0z" fill="#c98850"/><path d="M0 340h800v12H0z" fill="#a86a38"/><rect x="300" y="60" width="200" height="150" rx="10" fill="#a6e3f0" stroke="#fff" stroke-width="14"/><path d="M400 60v150M300 135h200" stroke="#fff" stroke-width="8"/><ellipse cx="400" cy="420" rx="280" ry="30" fill="#e8553a" opacity=".8"/>`,
  dapur: () => `<rect width="800" height="460" fill="#bfeadf"/><path d="M0 0h800v24H0z" fill="#8fd0c0"/><path d="M0 330h800v130H0z" fill="#e6a868"/><rect y="250" width="800" height="26" fill="#fff"/><rect y="276" width="800" height="74" fill="#0d7c7a"/><g fill="#0a6462"><rect x="60" y="292" width="140" height="44" rx="6"/><rect x="230" y="292" width="140" height="44" rx="6"/><rect x="430" y="292" width="140" height="44" rx="6"/><rect x="600" y="292" width="140" height="44" rx="6"/></g>`,
  malam: () => `<rect width="800" height="460" fill="url(#mlm)"/><circle cx="650" cy="90" r="46" fill="#fff3c4"/><circle cx="632" cy="80" r="40" fill="#1d3f66"/><g fill="#fff3c4">${[[80, 60], [180, 120], [290, 50], [380, 140], [480, 70], [560, 160], [730, 190], [120, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g><g opacity=".9">${bukit('#2c6358', '#1f4d47')}</g>${rumah(140, 360, 1, '#e8c98a', '#8c3a2c')}`,
  hujan: () => `<rect width="800" height="460" fill="#8fb4c4"/><g opacity=".75">${awan(60, 30, 1.6)}${awan(330, 20, 1.8)}${awan(590, 40, 1.5)}</g>${bukit('#6fa87a', '#4d8c60')}<g stroke="#e6f6fb" stroke-width="4" stroke-linecap="round">${Array.from({ length: 30 }, (_, i) => `<path d="M${(i * 83) % 790} ${120 + (i * 47) % 250}l-8 24"/>`).join('')}</g>`,
  pantai: () => `<rect width="800" height="460" fill="url(#pagi)"/><circle cx="120" cy="80" r="46" fill="#ffd23f"/>${awan(480, 40)}<path d="M0 220h800v130H0z" fill="#2aa3b8"/><path d="M0 262q50-14 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" fill="none" stroke="#a8e6ee" stroke-width="6"/><path d="M0 340q200-44 420-10t380-20v150H0z" fill="#f6d793"/>`,
  sekolah: () => `<rect width="800" height="460" fill="url(#pagi)"/>${awan(60, 40)}${awan(620, 50, .9)}${bukit('#9ed79a', '#6cbd72')}<path d="M190 350V190h420v160z" fill="#fff3d6"/><path d="M400 350V190h210v160z" fill="#17343a" opacity=".06"/><path d="M160 196l60-72h360l60 72z" fill="#d63f26"/><path d="M320 130l80-66 80 66z" fill="#b93820"/><circle cx="400" cy="112" r="16" fill="#ffd23f"/><path d="M365 350v-86q35-34 70 0v86z" fill="#0d7c7a"/><g fill="#a6e3f0"><path d="M222 226h52v52h-52zM296 226h52v52h-52zM452 226h52v52h-52zM526 226h52v52h-52z"/></g>`,
};
function adegan([l, kc, ob = []], kelas = '') {
  return `<svg class="adegan ${kelas}" viewBox="0 0 800 460" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="pagi" x2="0" y2="1"><stop stop-color="#74cfe0"/><stop offset="1" stop-color="#d9f4e6"/></linearGradient><linearGradient id="mlm" x2="0" y2="1"><stop stop-color="#12294a"/><stop offset="1" stop-color="#2d6480"/></linearGradient></defs>${LATAR[l]()}${kc.map(([n, x, u, m]) => kucing({ ...TOKOH[n], mood: m }).replace('<svg ', `<svg x="${x - u / 2}" y="${444 - u * 1.15}" width="${u}" height="${u * 1.15}" `)).join('')}${ob.map(([e, x, y, u]) => e === '☂️' ? payung(x, y, u) : `<text x="${x}" y="${y}" font-size="${u}" text-anchor="middle">${e}</text>`).join('')}</svg>`;
}
const payung = (x, y, u) => `<g transform="translate(${x} ${y}) scale(${u / 100})"><path d="M0-70V-4q0 14 14 10" fill="none" stroke="#6b3f22" stroke-width="6" stroke-linecap="round"/><path d="M-62-32Q-54-86 0-90 54-86 62-32 48-46 32-34 16-46 0-34-16-46-32-34-48-46-62-32z" fill="#e23b2e"/><path d="M0-90Q54-86 62-32 48-46 32-34 26-74 0-90z" fill="#b3261c"/></g>`;
const CERITA = [
  { n: 'Oyen Takut Gelap', e: 'Keberanian', h: [
    ['malam', [['oyen', 420, 210, 'bingung']], [], 'Malam tiba di Kampung Kumis. Lampu padam. Oyen gemetar.'],
    ['malam', [['oyen', 480, 210, 'bingung']], [['🌳', 700, 380, 110]], 'Srek, srek! Ada suara dari balik pohon. Suara apa itu?'],
    ['malam', [['oyen', 330, 190, 'bingung'], ['kumis', 540, 220, 'senang']], [['🔦', 640, 370, 60]], 'Bu Kumis datang membawa senter. “Kita lihat bersama, yuk.”'],
    ['malam', [['oyen', 330, 200, 'senang'], ['kumis', 530, 220, 'senang']], [['🍂', 670, 400, 60], ['🍂', 740, 360, 44]], 'Ternyata hanya daun kering yang ditiup angin!'],
    ['malam', [['oyen', 400, 220, 'girang']], [['✨', 280, 160, 50], ['✨', 520, 130, 50]], 'Oyen menengadah. “Wah, kalau gelap, bintangnya kelihatan!”'],
    ['malam', [['oyen', 400, 220, 'tidur']], [['💤', 530, 200, 60]], 'Oyen tidur nyenyak. Gelap tidak seseram yang ia kira.']],
    q: [['Suara srek srek itu apa?', ['🍂 Daun kering', '👻 Hantu', '🐘 Gajah'], 'Suara itu dari daun yang ditiup angin.'], ['Kalau takut, kita sebaiknya…', ['Bercerita kepada orang dewasa', 'Diam sendirian', 'Memukul teman'], 'Orang dewasa bisa menemani dan membantu.']] },
  { n: 'Ikan untuk Berempat', e: 'Berbagi', h: [
    ['pantai', [['oyen', 400, 220, 'girang']], [['🐟', 540, 400, 50], ['🐟', 590, 420, 50], ['🐟', 640, 395, 50], ['🐟', 690, 420, 50]], 'Oyen mendapat empat ikan. “Semua untukku!”'],
    ['pantai', [['onde', 150, 170, 'bingung'], ['tahu', 300, 170, 'bingung'], ['kecap', 450, 170, 'bingung'], ['oyen', 640, 210, 'senang']], [], 'Onde, Tahu, dan Kecap datang. Perut mereka berbunyi: kruyuk!'],
    ['pantai', [['oyen', 400, 230, 'bingung']], [['🐟', 560, 400, 60], ['💭', 540, 200, 80]], 'Oyen berpikir. Kalau dimakan sendiri, teman-teman tetap lapar.'],
    ['pantai', [['oyen', 200, 190, 'girang'], ['onde', 380, 170, 'senang'], ['tahu', 540, 170, 'senang'], ['kecap', 690, 170, 'senang']], [['🐟', 290, 420, 40]], '“Empat ikan, empat kucing. Satu-satu, ya!” kata Oyen.'],
    ['pantai', [['oyen', 130, 170, 'girang'], ['onde', 310, 170, 'girang'], ['tahu', 490, 170, 'girang'], ['kecap', 670, 170, 'girang']], [], 'Nyam, nyam! Makan bersama rasanya lebih enak.'],
    ['pantai', [['oyen', 300, 200, 'girang'], ['onde', 500, 190, 'girang']], [['🥥', 610, 420, 60]], 'Besoknya Onde membawa kelapa. “Sekarang giliranku berbagi!”']],
    q: [['Ada berapa ikan Oyen?', ['4', '2', '6'], 'Empat ikan untuk empat kucing.'], ['Apa yang dilakukan Oyen?', ['Berbagi ikan', 'Menyembunyikan ikan', 'Membuang ikan'], 'Setiap kucing mendapat satu ikan.']] },
  { n: 'Onde dan Payung Merah', e: 'Menolong', h: [
    ['kampung', [['onde', 400, 210, 'girang']], [['☂️', 540, 340, 90]], 'Onde punya payung baru. Warnanya merah cerah.'],
    ['hujan', [['onde', 400, 210, 'senang']], [['☂️', 400, 190, 160]], 'Tik, tik, tik! Hujan turun. Onde membuka payungnya.'],
    ['hujan', [['onde', 220, 200, 'bingung'], ['tahu', 600, 180, 'bingung']], [['☂️', 220, 200, 150]], 'Di pinggir jalan ada Tahu. Bulunya basah kuyup.'],
    ['hujan', [['onde', 330, 190, 'senang'], ['tahu', 480, 180, 'senang']], [['☂️', 405, 210, 230]], '“Sini, payungnya cukup untuk berdua!” kata Onde.'],
    ['hujan', [['onde', 330, 190, 'girang'], ['tahu', 480, 180, 'girang']], [['☂️', 405, 210, 230], ['💦', 620, 430, 60]], 'Mereka berjalan pulang sambil menghindari genangan air.'],
    ['rumah', [['onde', 300, 200, 'girang'], ['tahu', 500, 200, 'girang']], [['🍵', 400, 420, 60]], 'Di rumah, mereka minum teh hangat. Hangat di badan, hangat di hati.']],
    q: [['Apa warna payung Onde?', ['Merah', 'Biru', 'Hijau'], 'Payung Onde merah cerah.'], ['Mengapa Tahu basah?', ['Tidak membawa payung', 'Habis berenang', 'Disiram Onde'], 'Tahu kehujanan karena tidak membawa payung.']] },
  { n: 'Kecap Tidak Mau Mandi', e: 'Kebersihan', h: [
    ['taman', [['kecap', 400, 220, 'girang']], [['🟤', 560, 420, 60]], 'Kecap bermain lumpur seharian. Seru sekali!'],
    ['rumah', [['kumis', 260, 220, 'senang'], ['kecap', 540, 200, 'bingung']], [['🛁', 700, 430, 90]], '“Waktunya mandi,” kata Bu Kumis. “Tidak mau!” kata Kecap.'],
    ['rumah', [['kecap', 400, 220, 'bingung']], [['❗', 280, 230, 50], ['❗', 520, 230, 50]], 'Malamnya, Kecap garuk-garuk. Gatal di sini, gatal di sana.'],
    ['taman', [['kecap', 200, 190, 'bingung'], ['oyen', 520, 190, 'bingung'], ['onde', 680, 180, 'bingung']], [], 'Teman-teman menutup hidung. “Kecap, kamu bau!”'],
    ['rumah', [['kecap', 400, 210, 'girang']], [['🛁', 400, 440, 190], ['⚪', 290, 330, 40], ['⚪', 510, 300, 50], ['⚪', 550, 370, 30]], 'Byur! Kecap mandi dengan sabun. Busanya banyak seperti awan.'],
    ['rumah', [['kecap', 300, 220, 'girang'], ['oyen', 520, 200, 'girang']], [['✨', 420, 180, 60]], 'Badan bersih, tidak gatal lagi. Kecap tidur dengan nyaman.']],
    q: [['Mengapa Kecap gatal?', ['Belum mandi', 'Terlalu kenyang', 'Kurang tidur'], 'Kotoran yang menempel membuat kulit gatal.'], ['Kita mandi memakai…', ['🧼 Sabun', '🍞 Roti', '🖍️ Krayon'], 'Sabun membersihkan kotoran dan kuman.']] },
  { n: 'Biji Kecil Milik Tahu', e: 'Kesabaran', h: [
    ['taman', [['tahu', 400, 210, 'senang']], [['🌰', 540, 420, 40]], 'Tahu menanam sebuah biji. “Cepat tumbuh, ya!”'],
    ['taman', [['tahu', 400, 210, 'bingung']], [], 'Keesokan harinya, Tahu melihat tanahnya. Belum ada apa-apa.'],
    ['taman', [['tahu', 330, 200, 'bingung'], ['kumis', 560, 220, 'senang']], [['💧', 450, 330, 50]], '“Siram setiap hari dan tunggu dengan sabar,” kata Bu Kumis.'],
    ['taman', [['tahu', 400, 210, 'girang']], [['🌱', 560, 425, 70]], 'Hari kelima, muncul daun kecil! Tahu melompat gembira.'],
    ['taman', [['tahu', 360, 210, 'senang']], [['🌿', 560, 425, 110], ['☀️', 690, 95, 90]], 'Setiap hari Tahu menyiram. Matahari ikut membantu.'],
    ['taman', [['tahu', 330, 210, 'girang'], ['oyen', 180, 180, 'girang']], [['🌻', 560, 425, 190]], 'Akhirnya mekar bunga matahari yang besar. Sabar itu berbuah indah!']],
    q: [['Apa yang ditanam Tahu?', ['🌰 Biji', '🐟 Ikan', '⚽ Bola'], 'Tahu menanam biji bunga matahari.'], ['Tanaman butuh…', ['Air dan sinar matahari', 'Permen', 'Mainan'], 'Air dan sinar matahari membuat tanaman tumbuh.']] },
  { n: 'Kue Koki Krem', e: 'Jujur', h: [
    ['dapur', [['koki', 400, 230, 'girang']], [['🎂', 600, 262, 100]], 'Koki Krem membuat kue ulang tahun untuk Bu Kumis.'],
    ['dapur', [['oyen', 400, 210, 'bingung']], [['🎂', 600, 262, 100]], 'Oyen lewat. Harumnya! Ia mencolek krimnya sedikit.'],
    ['dapur', [['oyen', 300, 210, 'bingung']], [['🎂', 560, 420, 100], ['💥', 560, 330, 70]], 'Bruk! Kuenya jatuh ke lantai. Jantung Oyen berdegup kencang.'],
    ['dapur', [['koki', 260, 220, 'bingung'], ['oyen', 540, 190, 'bingung']], [], '“Siapa yang menjatuhkan kue?” tanya Koki Krem.'],
    ['dapur', [['koki', 300, 220, 'senang'], ['oyen', 520, 190, 'senang']], [], '“Aku. Maaf, ya,” kata Oyen pelan. “Terima kasih sudah jujur,” jawab Koki.'],
    ['dapur', [['koki', 260, 210, 'girang'], ['oyen', 430, 190, 'girang'], ['kumis', 620, 200, 'girang']], [['🎂', 740, 262, 90]], 'Mereka membuat kue baru bersama-sama. Selamat ulang tahun, Bu Kumis!']],
    q: [['Siapa yang menjatuhkan kue?', ['Oyen', 'Koki Krem', 'Bu Kumis'], 'Oyen tidak sengaja menjatuhkannya.'], ['Apa yang dikatakan Oyen?', ['Maaf, ya', 'Bukan aku', 'Biar saja'], 'Oyen mengaku dan meminta maaf. Itu namanya jujur.']] },
  { n: 'Hari Pertama Sekolah', e: 'Teman baru', h: [
    ['kampung', [['oyen', 340, 200, 'bingung'], ['kumis', 540, 220, 'senang']], [['🎒', 230, 420, 60]], 'Hari ini Oyen mulai sekolah. Perutnya terasa aneh.'],
    ['sekolah', [['oyen', 400, 200, 'bingung']], [], 'Sekolahnya besar. Banyak kucing yang belum ia kenal.'],
    ['sekolah', [['oyen', 260, 190, 'bingung'], ['onde', 540, 190, 'senang']], [], '“Halo, namaku Onde. Namamu siapa?”'],
    ['sekolah', [['oyen', 300, 200, 'senang'], ['onde', 500, 190, 'girang']], [['🧱', 400, 430, 50], ['🧱', 400, 385, 50]], '“Namaku Oyen!” Mereka menyusun balok sampai tinggi.'],
    ['sekolah', [['oyen', 160, 180, 'girang'], ['onde', 330, 180, 'girang'], ['tahu', 500, 180, 'girang'], ['kecap', 670, 180, 'girang']], [], 'Tahu dan Kecap ikut bermain. Sekarang teman Oyen ada tiga.'],
    ['kampung', [['oyen', 330, 210, 'girang'], ['kumis', 540, 220, 'girang']], [['❤️', 430, 200, 60]], '“Bu Kumis, besok aku mau sekolah lagi!” kata Oyen.']],
    q: [['Siapa yang menyapa Oyen lebih dulu?', ['Onde', 'Kecap', 'Koki Krem'], 'Onde menyapa dan memperkenalkan diri.'], ['Saat bertemu teman baru, kita…', ['Menyapa dan menyebut nama', 'Lari menjauh', 'Merebut mainannya'], 'Menyapa adalah cara mudah untuk berteman.']] },
  { n: 'Lomba Lari Empat Kaki', e: 'Sportif', h: [
    ['taman', [['oyen', 140, 170, 'girang'], ['onde', 310, 170, 'girang'], ['tahu', 480, 170, 'girang'], ['kecap', 650, 170, 'girang']], [], 'Hari ini ada lomba lari. Satu, dua, tiga, mulai!'],
    ['taman', [['tahu', 200, 170, 'senang'], ['onde', 360, 170, 'senang'], ['oyen', 640, 200, 'girang']], [['💨', 520, 400, 60]], 'Oyen berlari paling depan. Garis akhir sudah dekat.'],
    ['taman', [['kecap', 250, 190, 'bingung'], ['oyen', 620, 190, 'bingung']], [['💫', 250, 190, 50]], 'Aduh! Di belakang, Kecap tersandung dan jatuh.'],
    ['taman', [['kecap', 340, 190, 'senang'], ['oyen', 500, 190, 'senang']], [], 'Oyen berbalik. Ia membantu Kecap berdiri.'],
    ['taman', [['tahu', 640, 200, 'girang'], ['oyen', 320, 180, 'girang'], ['kecap', 170, 180, 'girang']], [['🏆', 480, 400, 80]], 'Tahu sampai lebih dulu. “Selamat, Tahu!” seru Oyen.'],
    ['taman', [['oyen', 250, 200, 'girang'], ['kecap', 420, 190, 'girang'], ['tahu', 590, 190, 'girang']], [['🍉', 700, 420, 70]], 'Mereka makan semangka bersama. Hari yang menyenangkan!']],
    q: [['Siapa yang menang lomba?', ['Tahu', 'Oyen', 'Kecap'], 'Tahu sampai di garis akhir lebih dulu.'], ['Mengapa Oyen berbalik?', ['Menolong Kecap', 'Lupa jalan', 'Mau tidur'], 'Bagi Oyen, menolong teman lebih penting daripada menang.']] },
  { n: 'Di Mana Bola Benang?', e: 'Merapikan', h: [
    ['rumah', [['onde', 400, 210, 'bingung']], [['👕', 220, 430, 60], ['📚', 580, 430, 60], ['🧸', 680, 420, 60], ['🧦', 130, 410, 50]], 'Kamar Onde berantakan. Bola benangnya hilang!'],
    ['rumah', [['onde', 400, 200, 'bingung']], [['📚', 580, 430, 90]], 'Onde mencari di bawah buku. Tidak ada.'],
    ['rumah', [['onde', 300, 200, 'bingung'], ['oyen', 520, 200, 'senang']], [], '“Kita rapikan dulu, pasti ketemu,” ajak Oyen.'],
    ['rumah', [['onde', 280, 200, 'senang'], ['oyen', 540, 200, 'senang']], [['🧺', 410, 430, 100]], 'Baju masuk keranjang. Buku kembali ke rak. Boneka duduk manis.'],
    ['rumah', [['onde', 300, 210, 'girang'], ['oyen', 540, 200, 'girang']], [['🧶', 420, 420, 80]], 'Itu dia! Bola benang ada di balik boneka.'],
    ['rumah', [['onde', 400, 220, 'girang']], [['📦', 580, 430, 90], ['🧶', 580, 350, 50]], 'Sekarang setiap barang punya rumahnya sendiri.']],
    q: [['Apa yang dicari Onde?', ['🧶 Bola benang', '⚽ Bola kaki', '🎈 Balon'], 'Onde mencari bola benang.'], ['Bola benang ada di…', ['Balik boneka', 'Atas atap', 'Dalam kulkas'], 'Bola benang terlihat setelah kamar dirapikan.']] },
  { n: 'Antre di Pasar Ikan', e: 'Mengantre', h: [
    ['kampung', [['kecap', 400, 210, 'girang']], [['🟡', 530, 400, 36], ['🟡', 575, 400, 36], ['🟡', 620, 400, 36]], 'Kecap pergi ke pasar membawa tiga koin.'],
    ['kampung', [['tahu', 330, 180, 'senang'], ['onde', 470, 180, 'senang'], ['oyen', 610, 180, 'senang']], [['🐟', 730, 400, 70]], 'Antreannya panjang. Kecap ingin langsung ke depan.'],
    ['kampung', [['kecap', 560, 200, 'bingung'], ['onde', 330, 190, 'bingung']], [], '“Kami sudah menunggu lebih dulu,” kata Onde.'],
    ['kampung', [['kecap', 150, 180, 'senang'], ['tahu', 310, 180, 'senang'], ['onde', 470, 180, 'senang'], ['oyen', 630, 180, 'senang']], [], 'Kecap mengangguk dan berdiri paling belakang.'],
    ['kampung', [['kecap', 300, 190, 'girang'], ['tahu', 480, 190, 'girang']], [['🎵', 390, 200, 60]], 'Sambil menunggu, ia bersenandung bersama Tahu. Waktu terasa cepat.'],
    ['kampung', [['kecap', 400, 220, 'girang']], [['🐟', 560, 400, 70]], '“Giliranku!” Kecap membeli ikan segar dengan tiga koinnya.']],
    q: [['Berapa koin Kecap?', ['3', '1', '5'], 'Kecap membawa tiga koin.'], ['Kecap berdiri di mana?', ['Paling belakang', 'Paling depan', 'Di atas meja'], 'Yang datang terakhir berdiri paling belakang.']] },
];
