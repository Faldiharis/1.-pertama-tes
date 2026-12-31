// Karakter kucing Sekolah Kumis: digambar sepenuhnya dengan SVG.
const AKSESORI = {
  '': '',
  kacamata: '<g fill="#ffffff55" stroke="#17343a" stroke-width="4"><circle cx="72" cy="88" r="20"/><circle cx="128" cy="88" r="20"/><path d="M92 86q8-6 16 0" fill="none"/></g>',
  toga: '<path d="M62 42v16q38 16 76 0V42z" fill="#0d5c63"/><path d="M100 14 32 38l68 22 68-22z" fill="#17343a"/><path d="M100 37l50 8v22" fill="none" stroke="#ffd23f" stroke-width="4"/><circle cx="150" cy="70" r="6" fill="#ffd23f"/>',
  pita: '<path d="M138 40l-24-12v26zM138 40l24-12v26z" fill="#e8553a"/><circle cx="138" cy="40" r="7" fill="#b93820"/>',
  syal: '<path d="M52 132q48 26 96 0v15q-48 26-96 0z" fill="#0d7c7a"/><path d="M122 148l20-5 6 38-19 4z" fill="#0a6462"/>',
  mahkota: '<path d="M66 46 60 14l22 15 18-23 18 23 22-15-6 32q-34 12-68 0z" fill="#ffd23f"/><circle cx="100" cy="36" r="5" fill="#e8553a"/>',
  koki: '<path d="M68 46V32q-20-4-12-20 10-14 24-6 20-14 38 0 18-6 24 8 4 16-12 18v14q-32 12-62 0z" fill="#fff" stroke="#c5d8d8" stroke-width="3"/>',
  dasi: '<path d="M100 146l-24-12v24zM100 146l24-12v24z" fill="#7a3fa0"/><circle cx="100" cy="146" r="6" fill="#552678"/>',
  bunga: '<g fill="#ff8fab"><circle cx="146" cy="36" r="8"/><circle cx="158" cy="45" r="8"/><circle cx="153" cy="59" r="8"/><circle cx="139" cy="59" r="8"/><circle cx="134" cy="45" r="8"/></g><circle cx="146" cy="49" r="7" fill="#ffd23f"/>',
  helm: '<ellipse cx="100" cy="86" rx="82" ry="74" fill="#c9f0ff44" stroke="#eef6f8" stroke-width="8"/><path d="M46 56q14-24 38-30" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>',
  pensil: '<g transform="rotate(24 158 150)"><path d="M150 108h16v66h-16z" fill="#ffd23f"/><path d="M158 108h8v66h-8z" fill="#e5b21d"/><path d="M150 174h16l-8 18z" fill="#f6d9b5"/><path d="M150 98h16v10h-16z" fill="#e8553a"/></g>',
};
function kucing(o = {}) {
  const { bulu = '#f59a3a', gelap = '#d8741c', perut = '#fff0d8', mood = 'senang', acc = '', belang = 1, kelas = '' } = o;
  const mata = {
    senang: '<g class="mata"><ellipse cx="72" cy="88" rx="11" ry="13" fill="#17343a"/><ellipse cx="128" cy="88" rx="11" ry="13" fill="#17343a"/><g class="kilau" fill="#fff"><circle cx="76" cy="83" r="4.5"/><circle cx="132" cy="83" r="4.5"/><circle cx="69" cy="93" r="2"/><circle cx="125" cy="93" r="2"/></g></g>',
    girang: '<g fill="none" stroke="#17343a" stroke-width="6" stroke-linecap="round"><path d="M60 92q12-17 24 0M116 92q12-17 24 0"/></g>',
    bingung: '<g fill="#17343a"><circle cx="72" cy="88" r="12"/><circle cx="128" cy="90" r="8"/></g><circle cx="76" cy="83" r="4.5" fill="#fff"/><path d="M58 68q12-10 24-4M118 72l20-5" stroke="#17343a" stroke-width="4" fill="none" stroke-linecap="round"/>',
    tidur: '<g fill="none" stroke="#17343a" stroke-width="5" stroke-linecap="round"><path d="M60 88q12 11 24 0M116 88q12 11 24 0"/></g>',
  }[mood];
  const mulut = mood === 'girang'
    ? '<path d="M84 108q16 7 32 0-2 21-16 21t-16-21z" fill="#8c2f2a"/><path d="M91 122q9-7 18 0-4 7-9 7t-9-7z" fill="#ff8f8f"/>'
    : mood === 'bingung' ? '<path d="M90 116q10-8 20 0" fill="none" stroke="#17343a" stroke-width="4" stroke-linecap="round"/>'
    : '<path d="M84 109q8 10 16 0 8 10 16 0" fill="none" stroke="#17343a" stroke-width="4" stroke-linecap="round"/>';
  return `<svg class="kucing ${kelas}" viewBox="0 0 200 230" aria-hidden="true">
<ellipse cx="100" cy="220" rx="66" ry="8" fill="#17343a" opacity=".16"/>
<path class="ekor" d="M146 204q46 0 40-40-4-24 8-34" fill="none" stroke="${gelap}" stroke-width="18" stroke-linecap="round"/>
<path d="M54 216q-10-84 46-84t46 84q-46 10-92 0z" fill="${bulu}"/>
<path d="M112 133q42 10 34 83-16 4-32 4 22-40-2-87z" fill="${gelap}" opacity=".45"/>
<ellipse cx="98" cy="180" rx="25" ry="33" fill="${perut}"/>
<ellipse cx="76" cy="213" rx="19" ry="11" fill="${perut}"/><ellipse cx="124" cy="213" rx="19" ry="11" fill="${perut}"/>
<path d="M30 66 34 12q2-8 10-3l36 28zM170 66l-4-54q-2-8-10-3l-36 28z" fill="${bulu}"/>
<path d="M42 46l3-23 20 16zM158 46l-3-23-20 16z" fill="#ff9fa8"/>
<path d="M100 30c48 0 78 24 78 60s-32 56-78 56-78-20-78-56 30-60 78-60z" fill="${bulu}"/>
<path d="M150 42c18 11 28 27 28 48 0 36-32 56-78 56 52-12 74-50 50-104z" fill="${gelap}" opacity=".4"/>
${belang ? `<g stroke="${gelap}" stroke-width="8" stroke-linecap="round" fill="none"><path d="M100 36v20M82 39l4 14M118 39l-4 14M27 84l14 3M28 102l13-2M173 84l-14 3M172 102l-13-2"/></g>` : ''}
<ellipse cx="100" cy="114" rx="33" ry="23" fill="${perut}"/>
<g fill="#ff7d6b" opacity=".45"><ellipse cx="48" cy="110" rx="11" ry="7"/><ellipse cx="152" cy="110" rx="11" ry="7"/></g>
${mata}<path d="M91 100h18q-2 9-9 10-7-1-9-10z" fill="#e5566a"/>${mulut}
<g stroke="#17343a" stroke-width="2.5" stroke-linecap="round" opacity=".6"><path d="M56 108l-38-7M56 116l-38 5M144 108l38-7M144 116l38 5"/></g>
${AKSESORI[acc] || ''}</svg>`;
}
const W = { oyen: ['#f59a3a', '#d8741c', '#fff0d8', 1], abu: ['#9fb0b8', '#6f838d', '#eef4f5', 1], hitam: ['#3a4348', '#20282c', '#7d8b91', 0], putih: ['#f7f3ea', '#d9d0bf', '#ffffff', 0], coklat: ['#a9714b', '#7b4a2b', '#f3dfc8', 1], krem: ['#f2d3a0', '#d6a864', '#fff8ea', 0], biru: ['#86a9c4', '#5b80a0', '#e6f1f8', 0] };
const ALBUM = [['Oyen', 'oyen', ''], ['Bu Kumis', 'abu', 'kacamata'], ['Onde', 'coklat', 'pita'], ['Tahu', 'putih', 'syal'], ['Kecap', 'hitam', 'dasi'], ['Lumpia', 'krem', 'koki'], ['Awan', 'biru', 'helm'], ['Raja Bakwan', 'oyen', 'mahkota'],
  ['Melati', 'putih', 'bunga'], ['Prof. Rempah', 'coklat', 'toga'], ['Petis', 'hitam', 'kacamata'], ['Gerimis', 'abu', 'syal'], ['Klepon', 'krem', 'pita'], ['Kapten Nila', 'biru', 'mahkota'], ['Serabi', 'coklat', 'koki'], ['Bintang', 'hitam', 'helm'],
  ['Kunyit', 'oyen', 'bunga'], ['Santan', 'putih', 'dasi'], ['Pak Abu', 'abu', 'toga'], ['Ombak', 'biru', 'syal'], ['Wajik', 'krem', 'kacamata'], ['Cilok', 'coklat', 'mahkota'], ['Malam', 'hitam', 'bunga'], ['Juragan Oyen', 'oyen', 'toga']];
function kucingAlbum(i, mood) { const [, w, acc] = ALBUM[i], [bulu, gelap, perut, belang] = W[w]; return kucing({ bulu, gelap, perut, belang, acc, mood }); }
