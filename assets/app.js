/* C4 Creations draft site. Plain JS, no build step. */
{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- patch art (inline SVG) ---------------- */
const star = (cx, cy, R, r) => {
  let p = [];
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 * -1 + i * Math.PI / 5, rad = i % 2 ? r : R;
    p.push((cx + Math.cos(a) * rad).toFixed(1) + ',' + (cy + Math.sin(a) * rad).toFixed(1));
  }
  return p.join(' ');
};
const leaves = (side) => {
  let out = '';
  for (let i = 0; i < 7; i++) {
    const a = (side < 0 ? 205 - i * 14 : -25 + i * 14) * Math.PI / 180;
    const x = 100 + Math.cos(a) * 62, y = 108 + Math.sin(a) * 62;
    const rot = (a * 180 / Math.PI) + (side < 0 ? -60 : 60);
    out += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="11" ry="5" transform="rotate(${rot.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return out;
};
const T = (x, y, size, txt, fill, extra = '') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Kanit,sans-serif" font-style="italic" font-weight="900" font-size="${size}" fill="${fill}" ${extra}>${txt}</text>`;

const ART = {
  embroidered: () => `<g filter="url(#f-raise)">
    <circle cx="100" cy="100" r="94" fill="#f1f1f3"/><circle cx="100" cy="100" r="94" fill="url(#tex-stitch)"/>
    <circle cx="100" cy="100" r="84" fill="#121214"/><circle cx="100" cy="100" r="84" fill="url(#tex-stitch-l)"/>
    <circle cx="100" cy="100" r="77" fill="none" stroke="#e3141b" stroke-width="5"/>
    ${T(100, 96, 62, 'C4', 'url(#g-silver)')}
    <rect x="44" y="106" width="112" height="16" rx="3" fill="url(#g-red)"/><rect x="44" y="106" width="112" height="16" fill="url(#tex-stitch)"/>
    <text x="100" y="118.5" text-anchor="middle" font-family="Kanit,sans-serif" font-weight="700" font-size="11" fill="#fff">CREATIONS</text>
    <path d="M40 140h38l-5 6H45zM46 152h32l-5 6H51zM160 140h-38l5 6h28zM154 152h-32l5 6h22z" fill="url(#g-red)"/>
    <polygon points="${star(100, 150, 17, 7)}" fill="url(#g-silver)"/><polygon points="${star(100, 150, 17, 7)}" fill="url(#tex-stitch)"/>
  </g>`,
  woven: () => `<g filter="url(#f-raise)">
    <path d="M100 8L182 36V98C182 150 144 178 100 194C56 178 18 150 18 98V36Z" fill="#e7e7ea"/>
    <path d="M100 18L172 43V98C172 143 139 168 100 183C61 168 28 143 28 98V43Z" fill="#141416"/>
    <path d="M100 18L172 43V98C172 143 139 168 100 183C61 168 28 143 28 98V43Z" fill="url(#tex-weave)"/>
    <path d="M28 70H172" stroke="#e3141b" stroke-width="3"/>
    <text x="100" y="58" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#fff">PREMIUM WOVEN</text>
    ${T(100, 128, 56, 'C4', '#fff')}
    <text x="100" y="148" text-anchor="middle" font-family="Inter,sans-serif" font-weight="600" font-size="7.5" letter-spacing="1" fill="#d0d0d6">SHARP DETAIL</text>
    <polygon points="${star(100, 165, 7, 3)}" fill="#e3141b"/>
  </g>`,
  pvc: () => `<g filter="url(#f-raise)">
    <rect x="12" y="30" width="176" height="140" rx="36" fill="#b30a10"/>
    <rect x="12" y="26" width="176" height="140" rx="36" fill="url(#g-red)"/>
    <rect x="24" y="38" width="152" height="116" rx="26" fill="url(#g-pvc)"/>
    <g filter="url(#f-raise)">${T(100, 118, 70, 'C4', '#fff', 'stroke="#e3141b" stroke-width="5" paint-order="stroke"')}</g>
    <polygon points="${star(48, 60, 10, 4)}" fill="#fff"/><polygon points="${star(152, 60, 10, 4)}" fill="#fff"/>
    <rect x="58" y="128" width="84" height="12" rx="6" fill="#e3141b"/>
    <path d="M30 44C60 34 140 34 170 44V70C130 58 70 58 30 70Z" fill="url(#g-gloss)" opacity=".5"/>
  </g>`,
  chenille: () => `<g filter="url(#f-raise)">
    <circle cx="100" cy="100" r="92" fill="url(#g-felt)"/>
    <circle cx="100" cy="100" r="92" fill="none" stroke="#e3141b" stroke-width="7" stroke-dasharray="2 2"/>
    ${T(96, 168, 190, 'C', '#e3141b', 'stroke="#fff" stroke-width="10" paint-order="stroke"')}
    <g filter="url(#f-fuzz)">${T(96, 168, 190, 'C', '#ff2b31')}</g>
    ${T(140, 150, 54, '4', '#fff', 'stroke="#121214" stroke-width="5" paint-order="stroke"')}
  </g>`,
  leather: () => `<g filter="url(#f-raise)">
    <rect x="14" y="34" width="172" height="132" rx="22" fill="url(#g-leather)"/>
    <rect x="14" y="34" width="172" height="132" rx="22" fill="url(#tex-grain)"/>
    <rect x="24" y="44" width="152" height="112" rx="15" fill="none" stroke="#f1d1a3" stroke-width="2.2" stroke-dasharray="6 4"/>
    <g filter="url(#f-deboss)">${T(100, 108, 54, 'C4', '#5a3315')}
    <text x="100" y="130" text-anchor="middle" font-family="Kanit,sans-serif" font-weight="700" font-size="14" letter-spacing="3" fill="#5a3315">CREATIONS</text>
    <path d="M62 140h76" stroke="#5a3315" stroke-width="2"/></g>
  </g>`,
  printed: () => `<g filter="url(#f-raise)">
    <circle cx="100" cy="100" r="94" fill="#111"/>
    <clipPath id="cp-print"><circle cx="100" cy="100" r="86"/></clipPath>
    <g clip-path="url(#cp-print)">
      <rect width="200" height="200" fill="url(#g-sun)"/>
      <circle cx="100" cy="112" r="34" fill="#ffe08a" opacity=".95"/>
      <g fill="#2b0a3d" opacity=".55">${[0,1,2,3,4].map(i => `<rect x="0" y="${118 + i * 7}" width="200" height="3"/>`).join('')}</g>
      <path d="M0 150L40 112L66 134L100 96L138 138L160 120L200 152V200H0Z" fill="#1a0820"/>
      <path d="M0 170L50 140L90 162L130 136L200 170V200H0Z" fill="#0d0410"/>
    </g>
    <circle cx="100" cy="100" r="90" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="1.5 1.5"/>
    ${T(100, 64, 30, 'C4', '#fff')}
  </g>`,
  bullion: () => `<g filter="url(#f-raise)">
    <path d="M100 6L180 32V100C180 150 142 180 100 196C58 180 20 150 20 100V32Z" fill="#0f1020"/>
    <path d="M100 6L180 32V100C180 150 142 180 100 196C58 180 20 150 20 100V32Z" fill="none" stroke="url(#g-gold)" stroke-width="6"/>
    <g fill="url(#g-gold)">${leaves(-1)}${leaves(1)}</g>
    <g fill="url(#tex-wire)">${leaves(-1)}${leaves(1)}</g>
    <polygon points="${star(100, 82, 26, 10)}" fill="url(#g-gold)"/><polygon points="${star(100, 82, 26, 10)}" fill="url(#tex-wire)"/>
    <path d="M54 142Q100 160 146 142L140 160Q100 174 60 160Z" fill="#e3141b"/>
    <text x="100" y="159" text-anchor="middle" font-family="Kanit,sans-serif" font-weight="700" font-size="11" fill="url(#g-gold)">C4 CREATIONS</text>
  </g>`,
  puff: () => `<g filter="url(#f-raise)">
    <polygon points="100,8 182,54 182,146 100,192 18,146 18,54" fill="#efeff2"/>
    <polygon points="100,18 172,59 172,141 100,182 28,141 28,59" fill="#0f0f12"/>
    <polygon points="100,18 172,59 172,141 100,182 28,141 28,59" fill="url(#tex-stitch-l)"/>
    ${[6,5,4,3,2,1].map(i => T(100 + i * .8, 124 + i * 1.2, 76, 'C4', i > 3 ? '#4a0306' : '#8e0a10')).join('')}
    ${T(100, 124, 76, 'C4', 'url(#g-red)')}
    <g fill="url(#tex-stitch)">${T(100, 124, 76, 'C4', 'url(#tex-stitch)')}</g>
    <text x="100" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="10" letter-spacing="2" fill="#fff">3D PUFF</text>
  </g>`,
  rocker: () => `<g filter="url(#f-raise)">
    <path d="M10 120Q100 10 190 120L176 150Q100 60 24 150Z" fill="#f1f1f3"/>
    <path d="M20 122Q100 26 180 122L171 140Q100 66 29 140Z" fill="#121214"/>
    <path id="rk" d="M34 128Q100 52 166 128" fill="none"/>
    <text font-family="Kanit,sans-serif" font-style="italic" font-weight="900" font-size="20" fill="#e3141b" letter-spacing="1"><textPath href="#rk" startOffset="50%" text-anchor="middle">C4 CREATIONS</textPath></text>
    <polygon points="${star(100, 160, 22, 9)}" fill="url(#g-silver)"/>
  </g>`
};
/* keychain art: ring + link + body */
const KRING = `<circle cx="100" cy="24" r="17" fill="none" stroke="url(#g-silver)" stroke-width="5"/><circle cx="100" cy="24" r="17" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="1"/>
  <rect x="94" y="38" width="12" height="20" rx="6" fill="none" stroke="url(#g-silver)" stroke-width="4"/>`;
ART.kc_pvc = () => `${KRING}<g filter="url(#f-raise)">
    <rect x="46" y="56" width="108" height="132" rx="30" fill="#e3141b"/><rect x="46" y="56" width="108" height="132" rx="30" fill="url(#g-gloss)" opacity=".5"/>
    <rect x="54" y="64" width="92" height="116" rx="24" fill="url(#g-pvc)"/>
    <circle cx="100" cy="70" r="6" fill="#0b0b0d" stroke="url(#g-silver)" stroke-width="2"/>
    ${[3, 2, 1].map(i => T(100 + i * .7, 136 + i, 54, 'C4', '#5a0408')).join('')}${T(100, 136, 54, 'C4', 'url(#g-red)')}
    <text x="100" y="160" text-anchor="middle" font-family="Kanit,sans-serif" font-weight="700" font-size="11" letter-spacing="1" fill="#fff">CREATIONS</text>
  </g>`;
ART.kc_emb = () => `${KRING}<g filter="url(#f-raise)">
    <rect x="66" y="54" width="68" height="140" rx="6" fill="#f1f1f3"/><rect x="66" y="54" width="68" height="140" rx="6" fill="url(#tex-stitch)"/>
    <rect x="72" y="60" width="56" height="128" rx="3" fill="url(#g-red)"/><rect x="72" y="60" width="56" height="128" rx="3" fill="url(#tex-stitch)"/>
    <circle cx="100" cy="70" r="5" fill="#0b0b0d" stroke="#fff" stroke-width="2"/>
    <text transform="translate(105.5 132) rotate(-90)" text-anchor="middle" font-family="Kanit,sans-serif" font-style="italic" font-weight="900" font-size="14.5" fill="#fff">C4 CREATIONS</text>
  </g>`;
ART.kc_woven = () => `${KRING}<g filter="url(#f-raise)">
    <rect x="70" y="56" width="60" height="136" rx="4" fill="#121214"/><rect x="70" y="56" width="60" height="136" rx="4" fill="url(#tex-weave)"/>
    <rect x="74" y="60" width="52" height="128" rx="2" fill="none" stroke="#e3141b" stroke-width="2"/>
    <circle cx="100" cy="70" r="5" fill="#0b0b0d" stroke="url(#g-silver)" stroke-width="2"/>
    ${T(100, 106, 30, 'C4', 'url(#g-silver)')}
    <text transform="translate(103 144) rotate(-90)" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="7" letter-spacing="1.5" fill="#fff">CREATIONS</text>
    <path d="M80 176h40M80 182h40" stroke="#e3141b" stroke-width="2"/>
  </g>`;
ART.keychain = ART.kc_pvc;
const art = k => `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(String(k).startsWith('kc_') || k === 'keychain' ? 'keychain' : k + ' patch')} illustration">${(ART[k] || ART.embroidered)()}</svg>`;
const fillArt = (root = document) => $$('[data-patch]', root).forEach(el => { if (!el.dataset.done) { el.innerHTML = art(el.dataset.patch); el.dataset.done = 1; } });
window.__fillArt = () => fillArt();

/* ---------------- icons ---------------- */
const IC = {
  shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M12 8l1.2 2.5 2.8.4-2 1.9.5 2.7L12 14.2 9.5 15.5l.5-2.7-2-1.9 2.8-.4z"/>',
  badge: '<path d="M12 2l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 15.3 6.8 18.1l1-5.8L3.5 8.2l5.9-.9z"/>',
  ball: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.6 5.6c3 2.6 3 10.2 0 12.8M18.4 5.6c-3 2.6-3 10.2 0 12.8"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>',
  case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  shirt: '<path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3c-1 2-2.5 3-4 3s-3-1-4-3z"/>',
  wheel: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0 0-4V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path d="M14 4v16" stroke-dasharray="2 2"/>',
  plane: '<path d="M2 13l8-1 4-8h2l-1 8 6 1v2l-6 1 1 5h-2l-4-5-8-1z"/>',
  mountain: '<path d="M2 20l7-12 4 6 3-4 6 10z"/><circle cx="17" cy="5" r="2"/>',
  needle: '<path d="M4 20L18 6M15 3l6 6M14 8l2 2"/><path d="M4 20c4-1 6-3 7-6"/>',
  hand: '<path d="M7 11V5a1.5 1.5 0 0 1 3 0v5M10 10V4a1.5 1.5 0 0 1 3 0v6M13 10V5a1.5 1.5 0 0 1 3 0v6M16 11V8a1.5 1.5 0 0 1 3 0v6c0 4-3 7-7 7s-6-2-7-5l-2-4a1.5 1.5 0 0 1 2.5-1.5L7 13"/>',
  laser: '<path d="M12 2v6M12 16v6M2 12h6M16 12h6"/><circle cx="12" cy="12" r="3"/>',
  pen: '<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 6l3 3"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
  iron: '<path d="M3 18h16l2-6c0-3-2-5-5-5H9"/><path d="M3 18c0-4 3-7 7-7h10"/>',
  hook: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M6 10c1 2 2 2 3 0s2-2 3 0 2 2 3 0 2-2 3 0M6 14h12"/>',
  sticker: '<path d="M4 4h12l4 4v12H4z"/><path d="M16 4v4h4"/>',
  none: '<circle cx="12" cy="12" r="9"/><path d="M6 18L18 6"/>',
  circle: '<circle cx="12" cy="12" r="9"/>',
  square: '<rect x="4" y="5" width="16" height="14" rx="2"/>',
  cut: '<path d="M6 4c4 0 4 4 8 4s4-2 6-2v12c-3 0-4 2-7 2s-5-3-9-1z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  drop: '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>',
  star: '<path d="M12 3l2.5 6 6.5.5-5 4.3 1.5 6.2L12 16.7 6.5 20l1.5-6.2-5-4.3 6.5-.5z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  text: '<path d="M4 6h16M12 6v14M8 20h8"/>',
  photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>',
  hat: '<path d="M3 16c0-6 4-10 9-10s9 4 9 10z"/><path d="M3 16h18l-2 3H5z"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.5 7.2L4 21l1.8-5A8 8 0 1 1 21 12z"/>',
  money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
};
const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k] || IC.star}</svg>`;

/* ---------------- content ---------------- */
/* contact details: fill these in once and the whole site (contact page, footer, quote form, WhatsApp button) uses them */
const CONTACT = { whatsapp: '', email: '', location: 'Made in Pakistan, shipped worldwide' };
const CONTACT_SAMPLE = { whatsapp: '+92 300 0000000', email: 'hello@yourdomain.com' };
/* real patches made by C4 Creations, by type */
const WORK = {
  embroidered: [['c-bulldog', 'Bulldog pilot patch'], ['c-bigfoot', 'Bigfoot rider back patch'], ['c-tree', 'Tree of life patch'], ['c-lamb', 'Fine detail lamb patch'], ['c-eagle', 'Eagle crest patch'], ['c-sunvalley', 'Sun Valley, Idaho patch'], ['c-morelife', 'Script lettering patch'], ['c-flag', 'Flag patch'], ['c-callsign', 'Radio call sign patch'], ['c-hawkins', 'Fire department style patch'], ['c-pistons', 'Sports team patch'], ['c-lamb-machine', 'Fresh off the machine']],
  pvc: [['c-typhoon', 'Training course PVC patches'], ['c-warchisora', 'Boxing brand PVC patch'], ['c-pvc-mould', 'PVC poured into the mould']]
};
const lc = s => s.toLowerCase().replace(/\bpvc\b/g, 'PVC').replace(/\b3d\b/g, '3D');
const TYPES = [
  { k: 'embroidered', n: 'Embroidered patches', s: 'Embroidered', tag: 'Most popular', d: 'The classic. Thread stitched into twill for rich texture and a raised, premium feel that lasts for years.', best: 'Uniforms, clubs, teams, corporate', detail: 60, dur: 85, tex: 95, min: '4 to 5 mm text', finish: 'Textured, raised', pros: ['Timeless stitched look people trust', 'Tough enough for daily wear and washing'] },
  { k: 'woven', n: 'Woven patches', s: 'Woven', d: 'Fine threads woven tight for crisp small text and sharp detail in a thin, flat, lightweight finish.', best: 'Brand labels, fine logos, fashion', detail: 90, dur: 75, tex: 40, min: '2 to 3 mm text', finish: 'Flat, thin, smooth', pros: ['Captures fine lines and small lettering', 'Thin and flexible, comfortable on any garment'] },
  { k: 'pvc', n: 'PVC rubber patches', s: 'PVC rubber', tag: 'Waterproof', d: 'Soft, flexible rubber moulded in raised layers. Waterproof, rugged and bright for tactical gear and outdoor brands.', best: 'Tactical, outdoor, bags, merch', detail: 70, dur: 100, tex: 70, min: '3 mm details', finish: '3D, glossy or matte', pros: ['Waterproof and nearly indestructible', 'Bold 3D layers that pop from a distance'] },
  { k: 'chenille', n: 'Chenille patches', s: 'Chenille', d: 'Plush, looped yarn on a felt base. The varsity jacket classic for schools, sports and letterman jackets.', best: 'Varsity, schools, sports, streetwear', detail: 35, dur: 70, tex: 100, min: 'Bold shapes only', finish: 'Soft, fuzzy, raised', pros: ['Instantly recognisable varsity style', 'Big, bold and soft to the touch'] },
  { k: 'leather', n: 'Leather patches', s: 'Leather', d: 'Genuine or faux leather, debossed or laser-engraved. A premium finish for caps, denim, bags and gear.', best: 'Hats, denim, bags, premium merch', detail: 55, dur: 90, tex: 60, min: '3 mm engraving', finish: 'Natural, debossed', pros: ['Instant premium, heritage feel', 'Ages beautifully on caps and denim'] },
  { k: 'printed', n: 'Printed patches', s: 'Printed', d: 'Dye-sublimated full-colour artwork on twill, with photo detail and smooth gradients no thread can match.', best: 'Events, photos, gradient art', detail: 100, dur: 70, tex: 15, min: 'Photo quality', finish: 'Flat, full colour', pros: ['Unlimited colours, photos and gradients', 'Great value for large event runs'] },
  { k: 'bullion', n: 'Hand-made bullion patches', s: 'Bullion', tag: 'Hand-made', d: 'Metallic gold and silver wire, hand-embroidered by skilled artisans. Regal crests for blazers, regiments and ceremonies.', best: 'Blazers, regiments, ceremonies, crests', detail: 65, dur: 70, tex: 90, min: 'Medium detail', finish: 'Metallic, hand-raised', pros: ['Hand-crafted metallic wire with real depth', 'The most prestigious look for crests and ceremonies'] },
  { k: 'puff', n: '3D puff embroidery', s: '3D puff', d: 'Foam-backed stitching that rises off the garment. A bold, raised statement for caps and streetwear.', best: 'Caps, streetwear, fashion drops', detail: 40, dur: 80, tex: 100, min: 'Bold letters only', finish: 'Raised, sculpted', pros: ['Raised letters that stand out on caps', 'On-trend look for fashion and streetwear'] }
];
const TMAP = Object.fromEntries(TYPES.map(t => [t.k, t]));
/* photographic artwork per patch or keychain type; drawn art is the fallback */
const PHOTO = { embroidered: 'assets/real/c-bulldog.webp', pvc: 'assets/real/c-typhoon.webp', chenille: 'assets/ai/p-chenille.jpg', leather: 'assets/ai/p-leather.jpg', woven: 'assets/ai/p-woven.jpg', bullion: 'assets/ai/p-bullion.jpg', puff: 'assets/ai/p-puff.jpg', printed: 'assets/ai/p-printed.jpg', kc_pvc: 'assets/ai/kc-pvc.jpg', kc_emb: 'assets/ai/kc-emb.jpg', kc_woven: 'assets/ai/kc-woven.jpg' };
const pic = (k, label) => `<div class="art photo" data-fallback="${k}"><img src="${PHOTO[k]}" alt="${esc(label || '')}" loading="lazy" onerror="this.parentNode.classList.remove('photo');this.parentNode.dataset.patch=this.parentNode.dataset.fallback;this.remove();window.__fillArt&&window.__fillArt(this.parentNode)"></div>`;
const artOrPic = (k, label) => PHOTO[k] ? pic(k, label) : `<div class="art" data-patch="${k}"></div>`;
const KEYS = [
  { k: 'kc_pvc', n: 'PVC keychains', s: 'PVC', tag: 'Waterproof', d: 'Soft, flexible rubber moulded in raised 3D layers. Waterproof, bright and tough enough for daily keys, bags and gear.', best: 'Brand merch, giveaways, tactical, kids', pros: ['Raised 3D logo in your exact colours', 'Waterproof and nearly indestructible'] },
  { k: 'kc_emb', n: 'Embroidered keychains', s: 'Embroidered', tag: 'Classic', d: 'Stitched fabric tags with a clean wrapped edge, like the classic flight tag strap. Textured, light and made to last.', best: 'Aviation, clubs, teams, events', pros: ['Your design on one side or both', 'Textured stitched look people love to carry'] },
  { k: 'kc_woven', n: 'Woven keychains', s: 'Woven', d: 'Fine woven threads for small text and sharp logos on a thin, flat strap. Clean, light and premium.', best: 'Fashion labels, corporate gifts, fine logos', pros: ['Crisp small text and fine lines', 'Thin, soft and flexible strap'] }
];
TMAP.keychain = { k: 'keychain', n: 'Custom keychains', s: 'Keychain' };
const KUSES = [['case', 'Brand merch and giveaways'], ['plane', 'Aviation and flight crews'], ['ball', 'Sports teams and clubs'], ['ticket', 'Events and conventions'], ['star', 'Corporate and client gifts'], ['globe', 'Retail and souvenirs']];

const INDS = [
  { k: 'military', ic: 'shield', n: 'Military and defence', d: 'Unit insignia, rank, name tapes and morale patches built for field wear.', b: 'PVC, embroidered, bullion' },
  { k: 'emergency', ic: 'badge', n: 'Police, fire and EMS', d: 'Shoulder patches and badges made to your department colours and size rules.', b: 'Embroidered, woven' },
  { k: 'sports', ic: 'ball', n: 'Sports teams and clubs', d: 'Team crests, jersey numbers and championship patches for every season.', b: 'Chenille, embroidered, printed' },
  { k: 'schools', ic: 'cap', n: 'Schools and universities', d: 'Varsity letters, blazer crests and graduation patches with heritage detail.', b: 'Chenille, bullion, woven' },
  { k: 'corporate', ic: 'case', n: 'Corporate and workwear', d: 'Logo patches for uniforms, staff apparel and branded client gifts.', b: 'Embroidered, woven' },
  { k: 'fashion', ic: 'shirt', n: 'Fashion and streetwear', d: 'Labels and statement patches for drops and limited collections.', b: 'Woven, 3D puff, leather' },
  { k: 'biker', ic: 'wheel', n: 'Motorcycle clubs', d: 'Back patches, rockers and chapter patches made to last on leather.', b: 'Embroidered, chenille' },
  { k: 'events', ic: 'ticket', n: 'Events and nonprofits', d: 'Commemorative patches for runs, reunions, charities and conventions.', b: 'Printed, embroidered' },
  { k: 'aviation', ic: 'plane', n: 'Aviation and security', d: 'Flight suit, crew and security team patches with hook and loop backing.', b: 'PVC, embroidered' },
  { k: 'outdoor', ic: 'mountain', n: 'Scouts and outdoor brands', d: 'Merit badges and trail patches for packs, jackets and gear.', b: 'Embroidered, PVC, woven' }
];

const STEPS = [
  ['Share your idea', 'Upload a logo, a sketch or just describe it. No artwork? Our designers create it for you.'],
  ['Free digital proof', 'You get a detailed mockup showing size, colours, border and backing.'],
  ['Approve with confidence', 'Ask for changes until it is exactly right, then approve and pay.'],
  ['Made and inspected', 'Your patches are produced in-house and checked piece by piece.'],
  ['Delivered worldwide', 'Tracked express shipping to your door, wherever you are.']
];
const STATS = [[8, '', 'Patch styles we make'], [3, '', 'Keychain styles'], [100, '%', 'Made in our own facility'], [1, ':1', 'Your own patch specialist']];
const GALLERY = [['made-streetwear', 'Streetwear jacket patches'], ['made-clubs', 'Biker club back patches'], ['made-teams', 'Team crests and caps'], ['made-brands', 'Brand merch and hoodies'], ['made-small-business', 'Small business aprons'], ['hero-flatlay', 'Mixed patch styles'], ['eagle', 'Embroidered eagle detail'], ['heat-press', 'Heat-press application']];
const UGC = [['c4-stitch', 'Stitching a detailed patch', 'Tajima multi-head embroidery'], ['c4-lamb', 'Finished fine-detail patch', 'Embroidered'], ['c4-backpatch', 'Large back patch', 'Embroidered, made to order'], ['c4-keychains', 'Embroidered keychain tag', 'Keychains'], ['c4-factory', 'Our embroidery line', 'Made in-house']];
const REEL1 = [['real/c-bulldog-sq', 'Embroidered bulldog'], ['real/c-typhoon-sq', 'PVC course patches'], ['real/c-tree-sq', 'Tree of life'], ['real/c-lamb-sq', 'Fine detail lamb'], ['real/c-sunvalley-sq', 'Sun Valley, Idaho'], ['real/c-warchisora-sq', 'PVC boxing patch'], ['real/c-eagle-sq', 'Eagle crest'], ['real/c-morelife-sq', 'Script lettering'], ['real/c-flag-sq', 'Flag patch']];
const REEL2 = [['real/c-bigfoot-sq', 'Bigfoot rider'], ['art/real-backpatch', 'Large back patch'], ['real/c-callsign-sq', 'Call sign patch'], ['real/c-pvc-mould-sq', 'PVC in the mould'], ['real/c-hawkins-sq', 'Fire department style'], ['art/real-keychain', 'Embroidered keychain'], ['real/c-pistons-sq', 'Sports team patch'], ['real/c-lamb-machine-sq', 'Off the machine'], ['art/real-backpatch2', 'Back patch detail']];
const FLAG = {
  US: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#fff"/><g fill="#b22234">' + Array.from({ length: 7 }, (_, i) => `<rect y="${i * 4}" width="38" height="2"/>`).join('') + '</g><rect width="17" height="14" fill="#3c3b6e"/><g fill="#fff">' + Array.from({ length: 12 }, (_, i) => `<circle cx="${2.5 + (i % 4) * 4}" cy="${2.5 + Math.floor(i / 4) * 4.4}" r=".8"/>`).join('') + '</g></svg>',
  CA: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#fff"/><rect width="9.5" height="26" fill="#d52b1e"/><rect x="28.5" width="9.5" height="26" fill="#d52b1e"/><path d="M19 5l1.4 2.8 1.6-.6-.5 3.5 2.2-1.6.5 1.4 2.3-.4-.9 2.4 1 .6-3.6 2.8.4 1.4-3.5-.5V21h-1.2v-4.2l-3.5.5.4-1.4-3.6-2.8 1-.6-.9-2.4 2.3.4.5-1.4 2.2 1.6-.5-3.5 1.6.6z" fill="#d52b1e"/></svg>',
  UK: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#012169"/><path d="M0 0l38 26M38 0L0 26" stroke="#fff" stroke-width="5"/><path d="M0 0l38 26M38 0L0 26" stroke="#c8102e" stroke-width="2"/><path d="M19 0v26M0 13h38" stroke="#fff" stroke-width="8"/><path d="M19 0v26M0 13h38" stroke="#c8102e" stroke-width="4.5"/></svg>',
  EU: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#003399"/><g fill="#ffcc00">' + Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${(19 + Math.cos(a) * 8).toFixed(2)}" cy="${(13 + Math.sin(a) * 8).toFixed(2)}" r="1.1"/>`; }).join('') + '</g></svg>',
  AE: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#fff"/><rect width="38" height="8.7" fill="#00732f"/><rect y="17.3" width="38" height="8.7" fill="#000"/><rect width="10" height="26" fill="#ff0000"/></svg>',
  AU: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#012169"/><g transform="scale(.5)"><path d="M0 0l38 26M38 0L0 26" stroke="#fff" stroke-width="5"/><path d="M0 0l38 26M38 0L0 26" stroke="#c8102e" stroke-width="2"/><path d="M19 0v26M0 13h38" stroke="#fff" stroke-width="8"/><path d="M19 0v26M0 13h38" stroke="#c8102e" stroke-width="4.5"/></g><g fill="#fff"><circle cx="9.5" cy="20" r="2"/><circle cx="29" cy="6" r="1.1"/><circle cx="25" cy="12" r="1.1"/><circle cx="33" cy="11" r="1.1"/><circle cx="29" cy="21" r="1.2"/><circle cx="31" cy="15" r=".7"/></g></svg>',
  PK: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#01411c"/><rect width="9.5" height="26" fill="#fff"/><circle cx="24" cy="13" r="7" fill="#fff"/><circle cx="25.8" cy="11.6" r="6" fill="#01411c"/><path d="M28.6 7.4l.6 2.1 2.2-.1-1.8 1.3.8 2-1.8-1.3-1.7 1.3.7-2-1.8-1.3 2.2.1z" fill="#fff"/></svg>',
  WW: '<svg viewBox="0 0 38 26"><rect width="38" height="26" fill="#16161b"/><g fill="none" stroke="#ff3a3f" stroke-width="1.4"><circle cx="19" cy="13" r="9"/><path d="M10 13h18M19 4c4 3 4 15 0 18M19 4c-4 3-4 15 0 18"/></g></svg>'
};
const REGIONS = [['US', 'United States', 'Express door to door'], ['CA', 'Canada', 'Tracked delivery'], ['UK', 'United Kingdom', 'Express door to door'], ['EU', 'Europe', 'All EU countries'], ['AE', 'UAE and the Gulf', 'Fast regional delivery'], ['AU', 'Australia and NZ', 'Tracked delivery'], ['PK', 'Pakistan', 'Local orders and pickup'], ['WW', 'Rest of the world', 'Ask us for a quote']];
const WHYS = [
  ['In-house', 'Made in our own facility', 'No middlemen. Every order is digitised, stitched and finished under one roof in Pakistan.'],
  ['Free', 'Proofs and revisions', 'See your patch before you pay and ask for as many changes as you need.'],
  ['Low', 'Minimum orders', 'Start small with a first run, then scale to thousands with bulk pricing.'],
  ['100%', 'Piece-by-piece inspection', 'Every patch is checked for stitching, colour and edges before it ships.'],
  ['1:1', 'Your own patch specialist', 'One person handles your order from quote to delivery, on WhatsApp or email.'],
  ['Bulk', 'Wholesale and resellers', 'Special pricing and white-label packing for distributors and promo agencies.']
];
const FAQS = [
  ['What is the minimum order?', 'Most patch types start from a small first run. Tell us your quantity in the quote and your specialist confirms the best price for it.'],
  ['How long does production take?', 'Production starts as soon as you approve your proof. Rush options are available, and your specialist confirms exact dates in your quote.'],
  ['Do I see a proof before I pay?', 'Yes. Every order starts with a free digital proof, and you can ask for revisions until it is exactly right.'],
  ['Which patch type should I choose?', 'It depends on your design, where the patch will be used and the look you want. Try our AI patch picker for a recommendation in under a minute.'],
  ['Do you ship outside Pakistan?', 'Yes. We ship worldwide, door to door, with tracked express couriers.'],
  ['What files can I send?', 'AI, EPS, PDF, SVG, PNG or JPG all work. A hand sketch or a photo of an old patch is fine too.'],
  ['Can you match my brand colours?', 'Yes. Send us your Pantone references and we match thread, PVC and print colours to them.']
];
const FACILITY = [
  ['needle', 'Multi-head embroidery', 'Industrial embroidery lines for embroidered, 3D puff and chenille patches at any volume.'],
  ['hand', 'Hand bullion artisans', 'Skilled hands working metallic wire, a craft Pakistan is known for worldwide.'],
  ['laser', 'PVC moulding and laser cutting', 'Custom moulds and precise laser and heat cutting for clean edges and shapes.'],
  ['pen', 'Design and digitising studio', 'Designers turn your logo or sketch into a production-ready file.'],
  ['check', 'Quality control desk', 'Each patch is checked against the approved proof before packing.'],
  ['box', 'Export packing', 'Careful packing and express shipping to buyers around the world.']
];
const BACKINGS = [['needle', 'Sew-on', 'The most secure, permanent option. Standard for uniforms and jackets.'], ['iron', 'Iron-on', 'Heat-activated glue for quick application on cotton and polyester.'], ['hook', 'Hook and loop', 'Velcro-style backing to swap patches on tactical gear and bags.'], ['sticker', 'Peel and stick', 'Temporary adhesive for events, giveaways and packaging.']];
const BORDERS = [['circle', 'Merrow border', 'A thick wrapped edge for round, square and shield shapes. The classic finish.'], ['cut', 'Heat-cut edge', 'A clean sealed edge that follows any custom shape.'], ['laser', 'Laser-cut edge', 'Precise cuts for detailed shapes on woven, printed and leather patches.']];

/* ---------------- render static sections ---------------- */
const tile = (t, i) => `<a class="type reveal" href="#t-${t.k}" style="transition-delay:${(i % 4) * 70}ms">
  ${t.tag ? `<span class="tag">${t.tag}</span>` : ''}
  ${artOrPic(t.k, t.n)}
  <h3>${t.n}</h3><p>${t.d}</p><span class="more">Explore ${lc(t.s)}</span></a>`;
$('#typesGrid').innerHTML = TYPES.map(tile).join('');
$('#mq').innerHTML = [...TYPES, ...TYPES].map(t => `<span>${t.n}</span>`).join('');
const stepsHTML = STEPS.map((s, i) => `<li class="reveal" style="transition-delay:${i * 90}ms"><div class="n">${i + 1}</div><h3>${s[0]}</h3><p>${s[1]}</p></li>`).join('');
$('#stepsList').innerHTML = stepsHTML; $('#stepsList2').innerHTML = stepsHTML;
const statsHTML = STATS.map(s => `<div class="stat reveal"><b data-count="${s[0]}" data-suf="${s[1]}">0${s[1]}</b><span>${s[2]}</span></div>`).join('');
$('#stats').innerHTML = statsHTML; $('#stats2').innerHTML = statsHTML;
$('#gallery').innerHTML = GALLERY.map((g, i) => `<figure class="g-item photo reveal" style="transition-delay:${(i % 4) * 70}ms;margin:0"><img src="assets/art/${g[0]}.webp" alt="${g[1]}" loading="lazy"><figcaption>${g[1]}</figcaption></figure>`).join('');
const indHTML = (x, i) => `<article class="ind reveal" style="transition-delay:${(i % 4) * 70}ms"><div class="ind-img"><img src="assets/ai/ind-${x.k}.jpg" alt="${x.n}" loading="lazy" onerror="this.parentNode.remove()"></div><div class="ic">${icon(x.ic)}</div><h3>${x.n}</h3><p>${x.d}</p><span class="best">Best with: ${x.b}</span></article>`;
$('#indsHome').innerHTML = INDS.slice(0, 8).map(indHTML).join('');
$('#indsAll').innerHTML = INDS.map(indHTML).join('');
const vbg = ['linear-gradient(135deg,#3a0609,#e3141b,#0b0b0d)', 'linear-gradient(135deg,#0b0b0d,#5a0408,#ff3a3f)', 'linear-gradient(135deg,#1c1c22,#8e0a10,#0b0b0d)'];
$('#ugc').innerHTML = UGC.map((u, i) => `<button type="button" class="vid real" data-vid="${i}" aria-label="Watch: ${u[1]}">
  <video class="clip" src="assets/video/${u[0]}.mp4" poster="assets/video/${u[0]}.jpg" muted loop playsinline preload="none"></video>
  <span class="expand" aria-hidden="true"></span></button>`).join('');
const regHTML = REGIONS.map(r => `<div class="region"><span class="flag fl" title="${r[1]}">${FLAG[r[0]] || r[0]}</span><div><b>${r[1]}</b><span>${r[2]}</span></div></div>`).join('');
const reelHTML = a => [...a, ...a].map(x => `<figure class="rtile"><img src="assets/${x[0]}.webp" alt="" loading="lazy" width="220" height="220"><figcaption>${x[1]}</figcaption></figure>`).join('');
const workTiles = k => reelHTML(WORK[k].map(x => ['real/' + x[0] + '-sq', x[1]]));
$('#workEmb').innerHTML = workTiles('embroidered'); $('#workPvc').innerHTML = workTiles('pvc') + workTiles('pvc');
const ALLWORK = [...WORK.embroidered.slice(0, 11), ...WORK.pvc.slice(0, 2)];
$('#workGrid').innerHTML = ALLWORK.map((x, i) => `<button type="button" class="wtile reveal" style="transition-delay:${(i % 4) * 60}ms" data-lb="assets/real/${x[0]}.webp" data-cap="${esc(x[1])}"><img src="assets/real/${x[0]}.webp" alt="${esc(x[1])}" loading="lazy"><span>${x[1]}</span></button>`).join('');
$('#reel1').innerHTML = reelHTML(REEL1); $('#reel2').innerHTML = reelHTML(REEL2);
$('#regions').innerHTML = regHTML; $('#regions2').innerHTML = regHTML;
$('#whys').innerHTML = WHYS.map((w, i) => `<div class="whyc reveal" style="transition-delay:${(i % 3) * 80}ms"><div class="num">${w[0]}</div><h3>${w[1]}</h3><p>${w[2]}</p></div>`).join('');
$('#faq').innerHTML = FAQS.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('');
$('#facility').innerHTML = FACILITY.map(f => `<div class="mcard"><div class="ic">${icon(f[0])}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('');
$('#backings').innerHTML = BACKINGS.map(f => `<div class="mcard"><div class="ic">${icon(f[0])}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('');
$('#borders').innerHTML = BORDERS.map(f => `<div class="mcard"><div class="ic">${icon(f[0])}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('');
$('#sizes').innerHTML = [2, 3, 4, 5, 7, 10].map(s => `<div class="size"><i style="width:${s * 13}px;height:${s * 13}px"></i><b>${s}"</b><span>${{ 2: 'Caps, sleeves', 3: 'Chest, uniforms', 4: 'Shoulders, bags', 5: 'Jackets, gear', 7: 'Large front', 10: 'Jacket back' }[s]}</span></div>`).join('');
$('#typeJump').innerHTML = TYPES.map(t => `<a href="#t-${t.k}">${t.s}</a>`).join('');
$('#typeDetails').innerHTML = TYPES.map(t => `<article class="tdet" id="t-${t.k}">
  <div class="tdet-art${PHOTO[t.k] ? ' has-photo' : ''}">${artOrPic(t.k, t.n)}</div>
  <div><p class="eyebrow">${t.tag || 'Patch type'}</p><h2>${t.n}</h2><p>${t.d}</p>
    <div class="specs"><div class="spec"><small>Best for</small><b>${t.best}</b></div><div class="spec"><small>Finish</small><b>${t.finish}</b></div><div class="spec"><small>Smallest detail</small><b>${t.min}</b></div><div class="spec"><small>Backings</small><b>${t.k === 'pvc' ? 'Sew-on, hook and loop' : 'Sew-on, iron-on, hook and loop'}</b></div></div>
    <div class="meter"><span>Fine detail</span><i style="--w:${t.detail}%"></i></div>
    <div class="meter"><span>Durability</span><i style="--w:${t.dur}%"></i></div>
    <div class="meter"><span>Texture</span><i style="--w:${t.tex}%"></i></div>
    <p style="margin-top:22px"><a class="btn btn-red" href="#quote" data-settype="${t.k}">Quote ${lc(t.s)} patches</a></p>
  </div></article>${WORK[t.k] ? `<div class="twork"><p class="twork-h">Our recent ${lc(t.s)} work</p><div class="twork-row">${WORK[t.k].map(x => `<button type="button" class="twk" data-lb="assets/real/${x[0]}.webp" data-cap="${esc(x[1])}"><img src="assets/real/${x[0]}-sq.webp" alt="${esc(x[1])}" loading="lazy"><span>${x[1]}</span></button>`).join('')}</div></div>` : ''}`).join('');
$('#footTypes').innerHTML = TYPES.slice(0, 6).map(t => `<li><a href="#t-${t.k}">${t.n}</a></li>`).join('') + `<li><a href="#keychains">Custom keychains</a></li>`;
const kcard = (t, i) => `<article class="kcard reveal" id="${t.k}" style="transition-delay:${i * 90}ms">
  ${t.tag ? `<span class="tag">${t.tag}</span>` : ''}${artOrPic(t.k, t.n)}
  <h3>${t.n}</h3><p>${t.d}</p><ul class="pros">${t.pros.map(p => `<li>${p}</li>`).join('')}</ul>
  <span class="best">Best for: ${t.best}</span>
  <a href="#quote" class="btn btn-red" data-settype="keychain">Quote ${lc(t.s)} keychains</a></article>`;
$('#kcTypes').innerHTML = KEYS.map(kcard).join('');
$('#kcMini').innerHTML = KEYS.map(t => `<a class="kmini" href="#${t.k}">${artOrPic(t.k, t.n)}<b>${t.s}</b></a>`).join('');
$('#kcUses').innerHTML = KUSES.map((u, i) => `<div class="kuse reveal" style="transition-delay:${(i % 3) * 70}ms"><div class="ic">${icon(u[0])}</div><b>${u[1]}</b></div>`).join('');
$('#stepsList3').innerHTML = stepsHTML;
/* contact details */
const cWa = CONTACT.whatsapp || CONTACT_SAMPLE.whatsapp, cMail = CONTACT.email || CONTACT_SAMPLE.email, cSample = !CONTACT.whatsapp || !CONTACT.email;
const waLink = (text = '') => CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}${text ? '?text=' + encodeURIComponent(text) : ''}` : '#contact';
const mailLink = (subj = '', body = '') => CONTACT.email ? `mailto:${CONTACT.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}` : '#contact';
const sampleTag = cSample ? ' <span class="sample">Sample contact details</span>' : '';
$$('[data-contact]').forEach(el => el.innerHTML = `
  <a class="ccard wa-card reveal" href="${waLink('Hi C4 Creations, I would like a quote for custom patches.')}" target="_blank" rel="noopener"><span class="cic">${'<svg viewBox="0 0 32 32" width="26" height="26"><path fill="#fff" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.8 4.9 2.1 6.9L3.6 29l6.8-1.7c1.7.9 3.6 1.4 5.6 1.4 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23c-1.9 0-3.6-.5-5.2-1.4l-.4-.2-4 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.9 10.2 5.3 16 5.3s10.6 4.6 10.6 10.3S21.8 26 16 26z"/></svg>'}</span><small>WhatsApp</small><b>${esc(cWa)}</b><span class="go">Chat with a specialist →</span></a>
  <a class="ccard mail-card reveal" href="${mailLink('Custom patch quote')}"><span class="cic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span><small>Email</small><b>${esc(cMail)}</b><span class="go">Send your artwork →</span></a>
  <a class="ccard loc-card reveal" href="#quote"><span class="cic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg></span><small>Where we are</small><b>${esc(CONTACT.location)}</b><span class="go">Get a free quote →</span></a>
  ${cSample ? '<p class="csample"><span class="sample">Sample contact details</span></p>' : ''}`);
$$('[data-contact-mini]').forEach(el => el.innerHTML = `<p>Questions first?</p><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp ${esc(cWa)}</a><a href="${mailLink('Custom patch quote')}">${esc(cMail)}</a>${sampleTag}`);
$$('[data-contact-foot]').forEach(el => el.innerHTML = `WhatsApp: ${esc(cWa)}<br>Email: ${esc(cMail)}${cSample ? '<br><span class="sample">Sample contact details</span>' : ''}`);
if (CONTACT.whatsapp) { const w = $('#waFloat'); w.href = waLink('Hi C4 Creations, I would like a quote for custom patches.'); w.target = '_blank'; w.rel = 'noopener'; }
$('#cform').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target, via = (e.submitter && e.submitter.dataset.via) || 'wa';
  const el = f.elements, n = el.name.value.trim(), m = el.email.value.trim(), t = el.msg.value.trim();
  if (!n) { $('#cErr').textContent = 'Enter your name.'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) { $('#cErr').textContent = 'Enter a valid email.'; return; }
  const body = `Hi C4 Creations, I'm ${n} (${m}).\n\n${t || 'I would like a quote for custom patches.'}`;
  const url = via === 'mail' ? mailLink('Custom patch enquiry from ' + n, body) : waLink(body);
  if (url === '#contact') { $('#cErr').textContent = 'Our contact details are being set up. Please check back shortly.'; return; }
  $('#cErr').textContent = ''; window.open(url, '_blank', 'noopener');
});
/* lightbox for real work photos */
const lb = $('#lightbox');
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lb]');
  if (b) { $('#lbImg').src = b.dataset.lb; $('#lbImg').alt = b.dataset.cap; $('#lbCap').textContent = b.dataset.cap; lb.hidden = false; return; }
  if (e.target === lb || e.target.closest('#lbX')) lb.hidden = true;
});
addEventListener('keydown', e => { if (e.key === 'Escape') lb.hidden = true; });

/* branded clips: play only while on screen */
const clipIO = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting && !reduce) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); }), { threshold: .25 }) : null;
$$('video.clip').forEach(v => { v.muted = true; if (clipIO) clipIO.observe(v); });
$('#footInds').innerHTML = INDS.slice(0, 6).map(x => `<li><a href="#industries">${x.n}</a></li>`).join('');
$('#yr').textContent = new Date().getFullYear();

/* routes map */
{
  const hub = [392, 206], pts = [['USA', 78, 168], ['Canada', 96, 82], ['UK', 222, 96], ['Europe', 272, 132], ['UAE', 342, 236], ['Australia', 470, 352], ['Asia', 470, 150]];
  let s = `<circle class="hub" cx="${hub[0]}" cy="${hub[1]}" r="9"/><circle class="ring" cx="${hub[0]}" cy="${hub[1]}" r="9"/><text class="hubt" x="${hub[0] + 16}" y="${hub[1] + 30}">Pakistan</text>`;
  pts.forEach((p, i) => {
    const mx = (hub[0] + p[1]) / 2, my = Math.min(hub[1], p[2]) - 80 - Math.abs(hub[0] - p[1]) * .15;
    const d = `M${hub[0]} ${hub[1]} Q${mx.toFixed(0)} ${my.toFixed(0)} ${p[1]} ${p[2]}`;
    s += `<path class="arc" d="${d}"/><circle class="node" cx="${p[1]}" cy="${p[2]}" r="5"/><text x="${p[1]}" y="${p[2] + 22}" text-anchor="middle">${p[0]}</text>`;
    if (!reduce) s += `<circle class="plane" r="3.5"><animateMotion dur="${3 + i * .5}s" repeatCount="indefinite" path="${d}"/></circle>`;
  });
  $('#routesSvg').innerHTML = s;
}
fillArt();

/* ---------------- loader ---------------- */
{
  const ld = $('#loader'), fill = $('#ldFill'), pct = $('#ldPct');
  document.body.classList.add('loading');
  let p = 0, loaded = document.readyState === 'complete';
  addEventListener('load', () => loaded = true);
  const start = performance.now(), minT = reduce ? 300 : 1900;
  const tick = now => {
    const t = Math.min(1, (now - start) / minT);
    const target = loaded ? t * 100 : Math.min(90, t * 100);
    p += (target - p) * .18;
    fill.style.width = p + '%'; pct.textContent = Math.round(p) + '%';
    if (t >= 1 && loaded && p > 99) {
      fill.style.width = '100%'; pct.textContent = '100%';
      setTimeout(() => { ld.classList.add('done'); document.body.classList.remove('loading'); revealNow(); }, 200);
      setTimeout(() => ld.classList.add('gone'), 1300);
      return;
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  setTimeout(() => { loaded = true; }, 4000);
}

/* ---------------- reveal & counters ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); io.unobserve(e.target);
  $$('[data-count]', e.target).forEach(countUp);
  if (e.target.dataset.count) countUp(e.target);
}), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
const observeAll = () => $$('.reveal:not(.in)').forEach(el => io.observe(el));
const revealNow = () => $$('.view:not([hidden]) .hero .reveal').forEach(el => el.classList.add('in'));
function countUp(el) {
  if (el.dataset.ran) return; el.dataset.ran = 1;
  const end = +el.dataset.count, suf = el.dataset.suf, t0 = performance.now(), dur = reduce ? 1 : 1600;
  const f = now => { const k = Math.max(0, Math.min(1, (now - t0) / dur)), v = Math.round(end * (1 - (1 - k) ** 3)); el.textContent = v.toLocaleString('en-US') + suf; if (k < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
}
observeAll();

/* ---------------- nav ---------------- */
const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
const onScroll = () => nav.classList.toggle('scrolled', scrollY > 30);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
burger.addEventListener('click', () => {
  const open = !menu.classList.contains('open');
  menu.style.setProperty('--navb', nav.getBoundingClientRect().bottom + 'px');
  menu.style.top = nav.getBoundingClientRect().bottom + 'px';
  menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
});

/* tilt on type cards */
document.addEventListener('pointermove', e => {
  const c = e.target.closest && e.target.closest('.type');
  if (!c || reduce || e.pointerType !== 'mouse') return;
  const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
  c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%');
  c.style.transform = `perspective(800px) rotateY(${(x - .5) * 8}deg) rotateX(${(.5 - y) * 8}deg) translateY(-4px)`;
});
document.addEventListener('pointerout', e => { const c = e.target.closest && e.target.closest('.type'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });

/* carousel buttons */
$$('.car-btn').forEach(b => b.addEventListener('click', () => {
  const sc = $('#' + b.dataset.car); sc.scrollBy({ left: +b.dataset.dir * sc.clientWidth * .8, behavior: 'smooth' });
}));

/* video modal */
const modal = $('#modal');
const closeModal = () => { modal.hidden = true; const mv = $('#mVideo'); if (mv) mv.pause(); };
$('#ugc').addEventListener('click', e => {
  const v = e.target.closest('.vid'); if (!v) return;
  const u = UGC[+v.dataset.vid], mv = $('#mVideo');
  $('#mTitle').textContent = u[1];
  $('#mText').textContent = u[2];
  mv.src = `assets/video/${u[0]}.mp4`; mv.poster = `assets/video/${u[0]}.jpg`;
  modal.hidden = false; const p = mv.play(); if (p) p.catch(() => {}); $('#modalX').focus();
});
$('#modalX').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeModal(); menu.classList.remove('open'); burger.setAttribute('aria-expanded', false); }
  const sc = $('#ugc'), r = sc.getBoundingClientRect();
  if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && document.activeElement && sc.contains(document.activeElement) && r.top < innerHeight && r.bottom > 0)
    sc.scrollBy({ left: (e.key === 'ArrowRight' ? 1 : -1) * 280, behavior: 'smooth' });
});

/* ---------------- router ---------------- */
const VIEWS = ['home', 'patches', 'keychains', 'industries', 'picker', 'quote', 'about', 'contact'];
let curView = null;
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  let view = VIEWS.includes(h) ? h : null, target = null;
  if (!view && h) { target = document.getElementById(h); const v = target && target.closest('.view'); view = v ? v.dataset.view : 'home'; }
  view = view || 'home';
  const changed = view !== curView;
  $$('.view').forEach(v => v.hidden = v.dataset.view !== view);
  curView = view;
  $$('.menu a[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === view || (h === 'home-faq' && a.dataset.nav === 'faq')));
  menu.classList.remove('open'); burger.setAttribute('aria-expanded', false);
  fillArt(); observeAll();
  if (view === 'picker' && changed) pkRender();
  if (view === 'quote') fnRender();
  if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: changed ? 'auto' : 'smooth', block: 'start' }));
  else if (changed) scrollTo({ top: 0, behavior: 'auto' });
  if (!$('#loader').classList.contains('done') && !changed) return;
  setTimeout(revealNow, 60);
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-settype]');
  if (a) { if (Q.type !== a.dataset.settype) Q.backing = ''; Q.type = a.dataset.settype; if (Q.step === 0) Q.step = 1; }
});
addEventListener('hashchange', route);

/* ---------------- AI patch picker ---------------- */
const PQ = [
  { id: 'use', q: 'Where will your patch be used?', h: 'Pick the closest match.', o: [
    ['uniform', 'case', 'Uniforms and workwear', '', { embroidered: 3, woven: 2, pvc: 1 }],
    ['team', 'ball', 'Sports team or varsity', '', { chenille: 3, embroidered: 2, printed: 1 }],
    ['brand', 'shirt', 'Brand merch and apparel', '', { woven: 2, pvc: 2, puff: 2, leather: 1, embroidered: 1 }],
    ['tactical', 'shield', 'Military, police or tactical', '', { pvc: 3, embroidered: 2, bullion: 1 }],
    ['biker', 'wheel', 'Biker club or jacket back', '', { embroidered: 3, chenille: 1, leather: 1 }],
    ['hats', 'hat', 'Caps and hats', '', { leather: 3, puff: 3, pvc: 1, woven: 1 }],
    ['ceremonial', 'crown', 'Blazers, crests and ceremonies', '', { bullion: 4, embroidered: 1 }],
    ['event', 'ticket', 'Events and giveaways', '', { printed: 3, woven: 1, embroidered: 1 }]] },
  { id: 'env', q: 'How tough does it need to be?', h: 'Think about weather, washing and wear.', o: [
    ['outdoor', 'drop', 'Very tough', 'Rain, mud and heavy use', { pvc: 3, embroidered: 1 }],
    ['daily', 'sun', 'Everyday tough', 'Regular wear and washing', { embroidered: 2, woven: 2, printed: 1 }],
    ['display', 'star', 'Light use', 'Display, collectors or formal wear', { bullion: 2, chenille: 1, leather: 1 }]] },
  { id: 'detail', q: 'How detailed is your design?', h: 'Small text and gradients need the right craft.', o: [
    ['bold', 'layers', 'Bold and simple', 'Big shapes, a few colours', { embroidered: 2, chenille: 2, puff: 2, pvc: 1, leather: 1 }],
    ['fine', 'text', 'Fine detail', 'Small text, thin lines', { woven: 3, printed: 1, pvc: 1 }],
    ['photo', 'photo', 'Photo or gradients', 'Full colour, shading', { printed: 4 }]] },
  { id: 'look', q: 'What look do you want?', h: 'This matters most, so choose what you picture.', o: [
    ['classic', 'needle', 'Classic stitched', 'Textured thread', { embroidered: 3 }],
    ['flat', 'text', 'Flat and sharp', 'Thin and smooth', { woven: 3 }],
    ['rubber', 'layers', '3D rubber', 'Rugged and glossy', { pvc: 4 }],
    ['fuzzy', 'cap', 'Soft and fuzzy', 'Varsity style', { chenille: 4 }],
    ['luxe', 'hat', 'Natural leather', 'Debossed, premium', { leather: 4 }],
    ['metallic', 'crown', 'Metallic heritage', 'Hand-made gold wire', { bullion: 4 }],
    ['raised', 'star', 'Raised 3D stitching', 'Bold puff letters', { puff: 4 }],
    ['vivid', 'photo', 'Full-colour print', 'Bright and detailed', { printed: 3 }]] },
  { id: 'qty', q: 'How many patches do you need?', h: 'A rough number is fine.', o: [
    ['s', 'box', 'Under 50', 'A small first run', { bullion: 1, embroidered: 1, leather: 1 }],
    ['m', 'box', '50 to 300', 'Team or staff order', {}],
    ['l', 'box', '300 to 1,000', 'Brand or club run', { pvc: 1, woven: 1 }],
    ['xl', 'box', '1,000 or more', 'Bulk and wholesale', { woven: 2, pvc: 1, printed: 1 }]] },
  { id: 'attach', q: 'How should it attach?', h: 'Not sure? We will recommend one.', o: [
    ['sew', 'needle', 'Sew-on', 'Permanent', { embroidered: 1, bullion: 1, chenille: 1 }],
    ['iron', 'iron', 'Iron-on', 'Quick and easy', { embroidered: 1, woven: 1, printed: 1, pvc: -2 }],
    ['velcro', 'hook', 'Hook and loop', 'Removable', { pvc: 1, embroidered: 1 }],
    ['stick', 'sticker', 'Peel and stick', 'Temporary', { printed: 1, woven: 1 }],
    ['unsure', 'chat', 'Not sure', 'Recommend for me', {}]] }
];
const PK = { i: 0, a: {} };
const BACK = { sew: 'Sew-on', iron: 'Iron-on', velcro: 'Hook and loop', stick: 'Peel and stick' };
const USE_BACK = { uniform: 'sew', team: 'sew', brand: 'iron', tactical: 'velcro', biker: 'sew', hats: 'sew', ceremonial: 'sew', event: 'iron' };
const USE_SIZE = { uniform: '3 to 3.5 inches', team: '4 to 6 inches', brand: '2 to 3 inches', tactical: '3 x 2 inches', biker: '10 to 12 inch back, 4 inch front', hats: '2.5 x 2 inches', ceremonial: '3.5 inches', event: '3 inches' };
const BORDER = { embroidered: 'Merrow border', bullion: 'Hand-finished edge', woven: 'Heat-cut edge', printed: 'Merrow or heat-cut edge', pvc: 'Moulded edge', chenille: 'Felt edge', leather: 'Laser-cut, stitched edge', puff: 'Merrow border' };
const pkBody = $('#pkBody');
function pkRender() {
  $('#pkBar').style.width = (PK.i / PQ.length * 100) + '%';
  $('#pkCount').textContent = PK.i < PQ.length ? `Question ${PK.i + 1} of ${PQ.length}` : 'Your result';
  if (PK.i >= PQ.length) return pkThink();
  const q = PQ[PK.i];
  pkBody.innerHTML = `<div class="pk-q"><h2>${q.q}</h2><p class="hint">${q.h}</p><div class="pk-opts">${q.o.map(o => `<button type="button" class="pk-opt${PK.a[q.id] === o[0] ? ' on' : ''}" data-v="${o[0]}"><span class="ico">${icon(o[1])}</span><span>${o[2]}${o[3] ? `<small>${o[3]}</small>` : ''}</span></button>`).join('')}</div>
    <div class="pk-nav">${PK.i ? '<button type="button" class="btn btn-ghost" id="pkBack">Back</button>' : '<span></span>'}<span></span></div></div>`;
}
pkBody.addEventListener('click', e => {
  const o = e.target.closest('.pk-opt');
  if (o) { PK.a[PQ[PK.i].id] = o.dataset.v; o.classList.add('on'); setTimeout(() => { PK.i++; pkRender(); }, 220); return; }
  if (e.target.closest('#pkBack')) { PK.i--; pkRender(); return; }
  if (e.target.closest('#pkRestart')) { PK.i = 0; PK.a = {}; pkRender(); return; }
  const go = e.target.closest('[data-pkquote]');
  if (go) { const r = pkResult(); Q.type = go.dataset.pkquote; Q.backing = r.backing; Q.qty = { s: '50', m: '100', l: '500', xl: '1000' }[PK.a.qty] || ''; Q.step = 1; }
});
function pkResult() {
  const sc = Object.fromEntries(TYPES.map(t => [t.k, 0]));
  PQ.forEach(q => { const o = q.o.find(x => x[0] === PK.a[q.id]); if (o) Object.entries(o[4]).forEach(([k, v]) => sc[k] += v); });
  const rank = Object.entries(sc).sort((a, b) => b[1] - a[1]);
  const top = rank[0], gap = top[1] - rank[1][1];
  const pct = Math.min(98, 86 + gap * 3);
  let bk = PK.a.attach !== 'unsure' ? PK.a.attach : USE_BACK[PK.a.use] || 'sew';
  let note = '';
  if (top[0] === 'pvc' && bk === 'iron') { bk = 'sew'; note = 'PVC melts with an iron, so we switched you to sew-on. Hook and loop also works.'; }
  if (top[0] === 'chenille' && bk === 'velcro') note = 'Chenille is usually sewn on, but hook and loop is possible on request.';
  return { rank, pct, backing: BACK[bk], note, alts: rank.slice(1, 3).map(r => [r[0], Math.max(40, Math.round(pct * (r[1] / Math.max(1, top[1])) - 4))]) };
}
function pkThink() {
  const lines = ['Reading your answers', 'Comparing 8 patch crafts', 'Checking backing and border options', 'Building your recommendation'];
  pkBody.innerHTML = `<div class="pk-think"><div class="orb2"></div><h3>Finding your perfect patch</h3><p id="pkLine">${lines[0]}</p></div>`;
  let i = 0; const iv = setInterval(() => { i++; const el = $('#pkLine'); if (!el) return clearInterval(iv); if (i < lines.length) el.textContent = lines[i]; else { clearInterval(iv); pkShow(); } }, reduce ? 150 : 650);
}
function pkShow() {
  const r = pkResult(), t = TMAP[r.rank[0][0]];
  const lookO = PQ[3].o.find(o => o[0] === PK.a.look), useO = PQ[0].o.find(o => o[0] === PK.a.use);
  const why = [...t.pros, `Fits ${useO ? useO[2].toLowerCase() : 'your project'}${lookO ? ' with the ' + lookO[2].toLowerCase() + ' look you chose' : ''}`];
  pkBody.innerHTML = `<div class="pk-res">
    <div class="res-main"><div class="art" data-patch="${t.k}"></div><div>
      <span class="match">Best match ${r.pct}% <i style="--w:${r.pct}%"></i></span>
      <h2 style="margin-top:8px">${t.n}</h2><p style="color:#c9c9d1">${t.d}</p>
      <ul>${why.map(w => `<li>${w}</li>`).join('')}</ul>
      <div class="res-specs"><div class="spec"><small>Backing</small><b>${r.backing}</b></div><div class="spec"><small>Border</small><b>${BORDER[t.k]}</b></div><div class="spec"><small>Suggested size</small><b>${USE_SIZE[PK.a.use] || '3 inches'}</b></div></div>
      ${r.note ? `<p style="font-size:14px;color:#ffcf4a">${r.note}</p>` : ''}
      <div class="res-actions"><a href="#quote" class="btn btn-red" data-pkquote="${t.k}">Start my quote with this patch</a><button type="button" class="btn btn-ghost" id="pkRestart">Start over</button></div>
    </div></div>
    <h3 style="margin-top:34px">Also worth considering</h3>
    <div class="res-alts">${r.alts.map(a => `<div class="alt"><div class="art" data-patch="${a[0]}"></div><div><b>${TMAP[a[0]].n}</b><span>${a[1]}% match · ${TMAP[a[0]].best}</span></div></div>`).join('')}</div>
    <p class="pk-note">Draft version: recommendations come from a built-in scoring model and can later connect to a live AI assistant.</p></div>`;
  fillArt(pkBody);
  $('#pkBar').style.width = '100%';
}

/* ---------------- quote funnel ---------------- */
const Q = { step: 0, type: '', size: '', w: '', h: '', qty: '', qtyOther: '', backing: '', shape: '', border: '', colors: 6, deadline: '', date: '', files: [], design: false, notes: '', name: '', email: '', phone: '', company: '', country: '', done: false };
const FN = ['Patch type', 'Size', 'Quantity', 'Backing', 'Shape and colours', 'Deadline', 'Artwork', 'Contact'];
const SIZES = ['2"', '2.5"', '3"', '3.5"', '4"', '5"', '7"', '10" back', 'Custom'];
const QTYS = ['50', '100', '200', '300', '500', '1000', '2500', 'Other'];
const BACKS = [['Sew-on', 'needle'], ['Iron-on', 'iron'], ['Hook and loop', 'hook'], ['Peel and stick', 'sticker'], ['No backing', 'none']];
const KSIDES = [['PVC, one side', 'layers'], ['PVC, both sides', 'layers'], ['Embroidered, one side', 'needle'], ['Embroidered, both sides', 'needle'], ['Woven, one side', 'text'], ['Woven, both sides', 'text']];
const SHAPES = [['Circle', 'circle'], ['Rectangle', 'square'], ['Shield', 'shield'], ['Custom cut', 'cut']];
const DEADLINES = [['Standard', 'clock', 'Regular production'], ['Rush', 'bolt', 'Prioritised production'], ['By a date', 'cal', 'I have an event date']];
const COUNTRIES = ['United States', 'Canada', 'United Kingdom', 'Ireland', 'Germany', 'France', 'Netherlands', 'Italy', 'Spain', 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Australia', 'New Zealand', 'Pakistan', 'Other'];
const fnBody = $('#fnBody');
const choose = (key, arr, cls = '', withIcon = true, sub) => `<div class="tiles ${cls}">${arr.map(x => {
  const v = Array.isArray(x) ? x[0] : x;
  return `<button type="button" class="tile${withIcon ? '' : ' mini'}${Q[key] === v ? ' on' : ''}" data-k="${key}" data-v="${esc(v)}">${withIcon && Array.isArray(x) ? `<span class="ic">${icon(x[1])}</span>` : ''}${esc(v)}${sub && x[2] ? `<small>${x[2]}</small>` : ''}</button>`;
}).join('')}</div>`;
function fnStepHTML(s) {
  switch (s) {
    case 0: return `<h2>Which patch type?</h2><p class="hint">Not sure? <a href="#picker">Ask the AI patch picker</a>.</p>
      <div class="tiles">${[...TYPES, TMAP.keychain].map(t => `<button type="button" class="tile${Q.type === t.k ? ' on' : ''}" data-k="type" data-v="${t.k}"><span class="art" data-patch="${t.k}"></span>${t.s}</button>`).join('')}</div>`;
    case 1: return `<h2>What size?</h2><p class="hint">Size is the longest side, width or height. Most chest patches are 3 to 3.5 inches.</p>
      ${choose('size', SIZES, '', false)}
      ${Q.size === 'Custom' ? `<div class="row" style="margin-top:16px"><div class="field"><label for="qw">Width (inches)</label><input id="qw" inputmode="decimal" data-f="w" value="${esc(Q.w)}"></div><div class="field"><label for="qh">Height (inches)</label><input id="qh" inputmode="decimal" data-f="h" value="${esc(Q.h)}"></div></div>` : ''}`;
    case 2: return `<h2>How many patches?</h2><p class="hint">The more you order, the lower the price per patch.</p>
      ${choose('qty', QTYS, '', false)}
      ${Q.qty === 'Other' ? `<div class="field" style="margin-top:16px;max-width:260px"><label for="qo">Quantity</label><input id="qo" inputmode="numeric" data-f="qtyOther" value="${esc(Q.qtyOther)}"></div>` : ''}`;
    case 3: if (Q.type === 'keychain') return `<h2>Which keychain style?</h2><p class="hint">PVC, embroidered or woven, with your design on one side or both.</p>${choose('backing', KSIDES, 't3')}`;
      return `<h2>How will it attach?</h2><p class="hint">Sew-on is the most permanent. Hook and loop lets you swap patches.</p>${choose('backing', BACKS, 't3')}`;
    case 4: return `<h2>Shape, border and colours</h2><p class="hint">Pick the closest shape. We follow your artwork for custom cuts.</p>${choose('shape', SHAPES)}
      <p class="sublabel">Border</p>${choose('border', ['Merrow border', 'Heat-cut edge', 'Laser-cut edge', 'Recommend for me'], '', false)}
      <p class="sublabel">Number of colours</p><div class="range-wrap"><input type="range" min="1" max="12" value="${Q.colors}" data-f="colors" aria-label="Number of colours"><output id="colOut">${Q.colors}</output></div>`;
    case 5: return `<h2>When do you need them?</h2><p class="hint">Tell us your deadline and we'll plan production around it.</p>${choose('deadline', DEADLINES, 't3', true, true)}
      ${Q.deadline === 'By a date' ? `<div class="field" style="margin-top:16px;max-width:280px"><label for="qd">Needed by</label><input type="date" id="qd" data-f="date" value="${esc(Q.date)}"></div>` : ''}`;
    case 6: return `<h2>Upload your artwork</h2><p class="hint">A logo, sketch or photo of an old patch all work. PNG, JPG, PDF, AI, EPS or SVG.</p>
      <label class="drop" id="drop"><input type="file" id="fileIn" multiple accept=".png,.jpg,.jpeg,.pdf,.ai,.eps,.svg,image/*" hidden>
        <div class="up"><svg viewBox="0 0 24 24"><path d="M12 16V4M6 10l6-6 6 6M4 20h16"/></svg></div>
        <p><b>Drop files here</b> or tap to browse</p><p>Up to 20 MB each</p></label>
      <div class="files" id="files"></div>
      <label class="check"><input type="checkbox" data-f="design" ${Q.design ? 'checked' : ''}> I don't have artwork yet. Design it for me.</label>
      <div class="field"><label for="qn">Notes for our designers</label><textarea id="qn" data-f="notes" placeholder="Text on the patch, colours, references">${esc(Q.notes)}</textarea></div>`;
    case 7: return `<h2>Where should we send your quote?</h2><p class="hint">Your specialist replies with a price and free proof.</p>
      <div class="row"><div class="field"><label for="cn">Full name *</label><input id="cn" data-f="name" autocomplete="name" value="${esc(Q.name)}"></div>
      <div class="field"><label for="ce">Email *</label><input id="ce" type="email" data-f="email" autocomplete="email" value="${esc(Q.email)}"></div></div>
      <div class="row"><div class="field"><label for="cp">WhatsApp or phone</label><input id="cp" type="tel" data-f="phone" autocomplete="tel" value="${esc(Q.phone)}"></div>
      <div class="field"><label for="cc">Company or team</label><input id="cc" data-f="company" autocomplete="organization" value="${esc(Q.company)}"></div></div>
      <div class="field"><label for="co">Country</label><select id="co" data-f="country"><option value="">Choose your country</option>${COUNTRIES.map(c => `<option${Q.country === c ? ' selected' : ''}>${c}</option>`).join('')}</select></div>`;
  }
}
function fnValid(s) {
  if (s === 0 && !Q.type) return 'Choose a patch type to continue.';
  if (s === 1 && (!Q.size || (Q.size === 'Custom' && !(+Q.w > 0 && +Q.h > 0)))) return 'Choose a size or enter width and height.';
  if (s === 2 && (!Q.qty || (Q.qty === 'Other' && !(+Q.qtyOther > 0)))) return 'Choose a quantity.';
  if (s === 3 && !Q.backing) return Q.type === 'keychain' ? 'Choose a keychain style.' : 'Choose a backing.';
  if (s === 4 && !Q.shape) return 'Choose a shape.';
  if (s === 5 && (!Q.deadline || (Q.deadline === 'By a date' && !Q.date))) return 'Tell us when you need them.';
  if (s === 6 && !Q.files.length && !Q.design && !Q.notes.trim()) return 'Upload artwork, describe it, or tick design it for me.';
  if (s === 7) { if (!Q.name.trim()) return 'Enter your name.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Q.email)) return 'Enter a valid email.'; }
  return '';
}
function fnRender() {
  $('#fnSteps').innerHTML = FN.map(n => n === 'Backing' && Q.type === 'keychain' ? 'Style' : n).map((n, i) => `<button type="button" class="${i < Q.step || Q.done ? 'done' : ''}${i === Q.step && !Q.done ? ' cur' : ''}" data-go="${i}" ${i > Q.step || Q.done ? 'disabled' : ''}><i>${i < Q.step || Q.done ? '✓' : i + 1}</i>${n}</button>`).join('');
  $('#fnBar').style.width = (Q.done ? 100 : Q.step / FN.length * 100) + '%';
  $('#fnErr').textContent = '';
  const nav = $('.fn-nav');
  if (Q.done) {
    nav.hidden = true;
    fnBody.innerHTML = `<div class="done-box fn-step"><div class="tick"><svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg></div>
      <h2>Thanks, ${esc(Q.name.split(' ')[0])}. Your quote request is ready.</h2>
      <p>Send it to the C4 Creations team in one tap. A patch specialist replies with your price and free digital proof. If you added artwork files, attach them in the chat or email.</p>
      <div class="done-btns"><a class="btn btn-red" href="${waLink(fnText())}" target="_blank" rel="noopener">Send on WhatsApp</a><a class="btn btn-ghost" href="${mailLink('Patch quote request from ' + Q.name, fnText())}">Send by email</a></div>
      ${cSample ? '<p class="demo-note">Contact details are still being set up, so these buttons open the contact page for now.</p>' : ''}
      <button type="button" class="btn btn-ghost" id="fnAgain" style="margin-top:14px">Start another quote</button></div>`;
  } else {
    nav.hidden = false;
    fnBody.innerHTML = `<div class="fn-step">${fnStepHTML(Q.step)}</div>`;
    $('#fnBack').style.visibility = Q.step ? 'visible' : 'hidden';
    $('#fnNext').textContent = Q.step === FN.length - 1 ? 'Get my free quote' : 'Continue';
    if (Q.step === 6) fnFiles();
  }
  fillArt(fnBody); fnSummary();
}
function fnText() {
  const size = Q.size === 'Custom' ? `${Q.w}" x ${Q.h}"` : Q.size;
  return [`Hi C4 Creations, I'd like a quote.`, '', `Type: ${Q.type ? TMAP[Q.type].s : ''}`, `Size: ${size}`, `Quantity: ${Q.qty === 'Other' ? Q.qtyOther : Q.qty}`, `${Q.type === 'keychain' ? 'Style' : 'Backing'}: ${Q.backing}`, `Shape: ${Q.shape}`, Q.border ? `Border: ${Q.border}` : '', `Colours: ${Q.colors}`, `Deadline: ${Q.deadline === 'By a date' ? Q.date : Q.deadline}`, Q.files.length ? `Artwork: ${Q.files.length} file(s), attaching now` : Q.design ? 'Artwork: please design it for me' : '', Q.notes ? `Notes: ${Q.notes}` : '', '', `Name: ${Q.name}`, `Email: ${Q.email}`, Q.phone ? `Phone: ${Q.phone}` : '', Q.company ? `Company: ${Q.company}` : '', Q.country ? `Country: ${Q.country}` : ''].filter((l, i, a) => l !== '' || (a[i - 1] !== '' && i)).join('\n');
}
function fnSummary() {
  $('#sumArt').innerHTML = `<div class="art">${art(Q.type || 'embroidered')}</div>`;
  const size = Q.size === 'Custom' ? (Q.w && Q.h ? `${Q.w}" x ${Q.h}"` : 'Custom') : Q.size;
  const rows = [['Type', Q.type ? TMAP[Q.type].s : ''], ['Size', size], ['Quantity', Q.qty === 'Other' ? Q.qtyOther : Q.qty], [Q.type === 'keychain' ? 'Style' : 'Backing', Q.backing], ['Shape', Q.shape], ['Border', Q.border], ['Colours', Q.step > 4 || Q.shape ? String(Q.colors) : ''], ['Deadline', Q.deadline === 'By a date' ? Q.date : Q.deadline], ['Artwork', Q.files.length ? Q.files.length + ' file' + (Q.files.length > 1 ? 's' : '') : Q.design ? 'Design for me' : '']];
  $('#sumList').innerHTML = rows.map(r => `<dt>${r[0]}</dt><dd>${r[1] ? esc(r[1]) : '<span style="color:#55555f">Not set</span>'}</dd>`).join('');
}
function fnFiles() {
  const box = $('#files'); if (!box) return;
  box.innerHTML = '';
  Q.files.forEach((f, i) => {
    const d = document.createElement('div'); d.className = 'file';
    if (f.url) { const im = document.createElement('img'); im.src = f.url; im.alt = ''; d.append(im); }
    else { const ph = document.createElement('span'); ph.className = 'ph'; ph.textContent = (f.name.split('.').pop() || 'file').toUpperCase().slice(0, 4); d.append(ph); }
    const n = document.createElement('span'); n.textContent = f.name.length > 28 ? f.name.slice(0, 25) + '…' : f.name; d.append(n);
    const x = document.createElement('button'); x.type = 'button'; x.textContent = '×'; x.setAttribute('aria-label', 'Remove file'); x.dataset.rm = i; d.append(x);
    box.append(d);
  });
}
function addFiles(list) {
  [...list].forEach(f => {
    if (f.size > 20 * 1024 * 1024) { $('#fnErr').textContent = f.name + ' is larger than 20 MB.'; return; }
    Q.files.push({ name: f.name, url: /^image\/(png|jpe?g|gif|webp|svg\+xml)$/.test(f.type) ? URL.createObjectURL(f) : '' });
  });
  fnFiles(); fnSummary();
}
fnBody.addEventListener('click', e => {
  const t = e.target.closest('.tile');
  if (t) {
    if (t.dataset.k === 'type' && Q.type !== t.dataset.v) Q.backing = '';
    Q[t.dataset.k] = t.dataset.v;
    const rerender = ['size', 'qty', 'deadline'].includes(t.dataset.k);
    if (rerender) fnRender(); else { $$(`.tile[data-k="${t.dataset.k}"]`, fnBody).forEach(b => b.classList.toggle('on', b === t)); fnSummary(); }
    if (t.dataset.k === 'type' || t.dataset.k === 'backing') setTimeout(() => fnNext(), 260);
    return;
  }
  const rm = e.target.closest('[data-rm]');
  if (rm) { e.preventDefault(); Q.files.splice(+rm.dataset.rm, 1); fnFiles(); fnSummary(); return; }
  if (e.target.closest('#fnAgain')) { Object.assign(Q, { step: 0, done: false, files: [] }); fnRender(); }
});
fnBody.addEventListener('input', e => {
  const f = e.target.dataset.f; if (!f) return;
  Q[f] = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  if (f === 'colors') $('#colOut').textContent = e.target.value;
  fnSummary();
});
fnBody.addEventListener('change', e => { if (e.target.id === 'fileIn') { addFiles(e.target.files); e.target.value = ''; } });
['dragover', 'dragleave', 'drop'].forEach(ev => fnBody.addEventListener(ev, e => {
  const d = e.target.closest && e.target.closest('#drop'); if (!d) return;
  e.preventDefault(); d.classList.toggle('over', ev === 'dragover');
  if (ev === 'drop' && e.dataTransfer) addFiles(e.dataTransfer.files);
}));
function fnNext() {
  const err = fnValid(Q.step);
  if (err) { $('#fnErr').textContent = err; return; }
  if (Q.step === FN.length - 1) { Q.done = true; } else Q.step++;
  fnRender();
  const f = $('#funnel'); if (f.getBoundingClientRect().top < 0) f.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
$('#fnNext').addEventListener('click', fnNext);
$('#fnBack').addEventListener('click', () => { if (Q.step) { Q.step--; fnRender(); } });
$('#fnSteps').addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b && !b.disabled) { Q.step = +b.dataset.go; fnRender(); } });
$('#funnel').addEventListener('submit', e => { e.preventDefault(); fnNext(); });

route();
}
