// Generates placeholder SVG artwork for demo content into client/public/demo
const fs = require('fs'); const path = require('path');
const out = path.join(__dirname, '..', 'client', 'public', 'demo'); fs.mkdirSync(out, { recursive: true });
const palettes = [['#2563eb','#7c3aed'],['#0ea5e9','#2563eb'],['#111827','#2563eb'],['#7c3aed','#ec4899'],['#0891b2','#6366f1'],['#1d4ed8','#0f172a'],['#4f46e5','#06b6d4'],['#9333ea','#2563eb'],['#0f172a','#7c3aed']];
const names = ['nova-commerce','pulse-dashboard','lumen-landing','orbit-banking-app','atlas-brand','craft-studio','fitly-app','terra-travel','insight-analytics'];
names.forEach((n, i) => {
  const [a, b] = palettes[i];
  for (let v = 0; v < 3; v++) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><circle cx="${950-v*200}" cy="${150+v*120}" r="${220-v*30}" fill="#fff" opacity=".1"/><circle cx="${200+v*150}" cy="700" r="260" fill="#fff" opacity=".08"/><rect x="160" y="170" width="880" height="460" rx="28" fill="#fff" opacity=".92"/><rect x="160" y="170" width="880" height="56" rx="28" fill="#fff"/><circle cx="196" cy="198" r="7" fill="#f87171"/><circle cx="220" cy="198" r="7" fill="#fbbf24"/><circle cx="244" cy="198" r="7" fill="#34d399"/><rect x="200" y="270" width="${360+v*60}" height="34" rx="10" fill="${a}"/><rect x="200" y="326" width="460" height="14" rx="7" fill="#cbd5e1"/><rect x="200" y="352" width="400" height="14" rx="7" fill="#e2e8f0"/><rect x="200" y="410" width="150" height="46" rx="23" fill="${b}"/><rect x="700" y="270" width="300" height="${280-v*30}" rx="20" fill="${a}" opacity=".18"/><rect x="730" y="300" width="240" height="90" rx="14" fill="${b}" opacity=".5"/></svg>`;
    fs.writeFileSync(path.join(out, `${n}-${v + 1}.svg`), svg);
  }
});
const avatar = (file, bg, t) => fs.writeFileSync(path.join(out, file), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg[0]}"/><stop offset="1" stop-color="${bg[1]}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="200" cy="160" r="72" fill="#fff" opacity=".9"/><path d="M60 400c0-90 60-150 140-150s140 60 140 150z" fill="#fff" opacity=".9"/></svg>`);
avatar('profile.svg', ['#2563eb', '#7c3aed'], 'AM');
['c1','c2','c3','c4'].forEach((c, i) => avatar(`${c}.svg`, [['#0ea5e9','#2563eb'],['#7c3aed','#ec4899'],['#0891b2','#6366f1'],['#111827','#2563eb']][i]));
['blog-1','blog-2','blog-3','blog-4','blog-5','blog-6'].forEach((n, i) => {
  const [a, b] = palettes[(i + 2) % palettes.length];
  fs.writeFileSync(path.join(out, `${n}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="1200" height="630" fill="url(#g)"/><circle cx="${300+i*120}" cy="320" r="190" fill="#fff" opacity=".12"/><circle cx="${900-i*60}" cy="200" r="120" fill="#fff" opacity=".12"/><path d="M0 520 Q300 420 600 520 T1200 480 V630 H0Z" fill="#fff" opacity=".14"/></svg>`);
});
['cert-1','cert-2','cert-3'].forEach((n, i) => fs.writeFileSync(path.join(out, `${n}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560"><rect width="800" height="560" fill="#f8fafc"/><rect x="24" y="24" width="752" height="512" rx="16" fill="none" stroke="${palettes[i][0]}" stroke-width="6"/><circle cx="400" cy="400" r="46" fill="${palettes[i][1]}" opacity=".85"/><rect x="200" y="150" width="400" height="26" rx="8" fill="${palettes[i][0]}"/><rect x="250" y="210" width="300" height="14" rx="7" fill="#cbd5e1"/><rect x="280" y="244" width="240" height="14" rx="7" fill="#e2e8f0"/></svg>`));
console.log('demo art generated');
