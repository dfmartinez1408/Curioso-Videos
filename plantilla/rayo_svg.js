const O = '#2b2238';
const C = null;
// Base cool rabbit: cocky half-lidded eyes, one ear folded, smirk; variants add outfit.
const V = {
  rocko: { fur:'#b9b4c9', fur2:'#9d97b0', inner:'#f4a6b8', bg:['#7b2ff7','#c08cff'] },
  rayo:  { fur:'#c98d5a', fur2:'#a8703f', inner:'#f6b0a0', bg:['#d62839','#ff7b7b'] },
  bass:  { fur:'#f1eee8', fur2:'#d6d0c6', inner:'#f7a8c0', bg:['#0f9d76','#62e0b8'] },
};
function rabbit(v, m, blink) {
  const c = V[v];
  const eye = (x, flip) => blink
    ? `<path d="M${x-19} 224 Q${x} 232 ${x+19} 224" fill="none" stroke-width="6"/>`
    : `<ellipse cx="${x}" cy="226" rx="20" ry="21" fill="#fff"/>
       <circle cx="${x+4}" cy="230" r="11" fill="${O}" stroke="none"/><circle cx="${x+8}" cy="226" r="4" fill="#fff" stroke="none"/>
       <path d="M${x-24} ${flip?214:210} Q${x} ${flip?206:216} ${x+24} ${flip?212:210} L${x+24} 200 L${x-24} 200 Z" fill="${c.fur}" stroke="none"/>
       <path d="M${x-22} ${flip?214:211} Q${x} ${flip?206:216} ${x+22} ${flip?212:211}" fill="none" stroke-width="6"/>`;
  const brows = `<path d="M136 ${v==='rayo'?'188':'196'} Q158 184 182 196" fill="none" stroke="${O}" stroke-width="7"/>
                 <path d="M218 192 Q242 176 266 186" fill="none" stroke="${O}" stroke-width="7"/>`;
  const mouth = m === 0
    ? `<path d="M200 266 L200 276 M182 282 Q202 290 226 274" fill="none" stroke-width="5"/>`
    : `<path d="M200 264 L200 272" fill="none" stroke-width="5"/>
       <path d="M178 274 Q202 ${280} 226 270 Q224 ${290+m*10} 202 ${294+m*10} Q182 ${292+m*9} 178 274 Z" fill="#7a2335" stroke-width="5"/>
       <path d="M190 277 L190 ${287} L201 ${287} L201 278 M201 278 L201 287 L212 286 L212 276" fill="#fff" stroke-width="3"/>
       <ellipse cx="203" cy="${290+m*7}" rx="11" ry="${3+m*2}" fill="#ff7a8a" stroke="none"/>`;
  // outfits
  const body = {
    rocko: `<path d="M20 420 Q34 318 200 316 Q366 318 380 420 Z" fill="#23202e"/>
      <path d="M150 318 Q200 360 250 318" fill="none" stroke="#3b3650" stroke-width="10"/>
      <path d="M168 330 L160 380 M232 330 L240 380" fill="none" stroke="#e8e4f0" stroke-width="5"/>
      <path d="M128 326 Q200 400 272 326" fill="none" stroke="#f5c542" stroke-width="9" stroke-dasharray="2 12"/>
      <path d="M128 326 Q200 400 272 326" fill="none" stroke="#c99a1e" stroke-width="3"/>
      <circle cx="200" cy="372" r="18" fill="#f5c542" stroke="#8a6510" stroke-width="4"/>
      <text x="200" y="379" font-family="DejaVu Sans" font-weight="bold" font-size="18" text-anchor="middle" fill="#8a6510" stroke="none">C</text>`,
    rayo: `<path d="M20 420 Q34 318 200 316 Q366 318 380 420 Z" fill="#2a2a30"/>
      <path d="M200 318 L150 420 M200 318 L250 420" fill="none" stroke="#111" stroke-width="5"/>
      <path d="M200 318 L120 330 L150 380 Z M200 318 L280 330 L250 380 Z" fill="#3a3a44"/>
      <path d="M176 318 L200 344 L224 318" fill="#f3f0e8"/>
      <circle cx="270" cy="372" r="7" fill="#c8c8d0"/><circle cx="130" cy="372" r="7" fill="#c8c8d0"/>`,
    bass: `<path d="M20 420 Q34 318 200 316 Q366 318 380 420 Z" fill="#ff7a1a"/>
      <path d="M160 318 Q200 344 240 318" fill="none" stroke="#c4560a" stroke-width="8"/>
      <path d="M118 330 Q200 300 282 330" fill="none" stroke="#2b2238" stroke-width="16"/>
      <rect x="92" y="316" width="44" height="54" rx="16" fill="#2b2238"/><rect x="264" y="316" width="44" height="54" rx="16" fill="#2b2238"/>
      <rect x="100" y="326" width="28" height="34" rx="10" fill="#18e2b0" stroke="none"/><rect x="272" y="326" width="28" height="34" rx="10" fill="#18e2b0" stroke="none"/>`,
  }[v];
  const head_extra = {
    rocko: `<path d="M256 150 Q300 120 338 128 Q344 142 318 152 Q290 160 262 166 Z" fill="#b8202d"/>
      <path d="M122 180 Q118 112 200 106 Q282 112 278 180 Q200 162 122 180 Z" fill="#e63946"/>
      <path d="M200 106 L200 168 M160 112 Q150 140 150 170 M240 112 Q250 140 250 170" fill="none" stroke="#b8202d" stroke-width="4"/>
      <circle cx="200" cy="108" r="8" fill="#b8202d"/>
      <path d="M124 176 Q200 158 276 176" fill="none" stroke="#2b2238" stroke-width="6"/>
      <path d="M178 140 L222 140 L214 156 L186 156 Z" fill="#fff" stroke="none"/>
      <text x="200" y="153" font-family="DejaVu Sans" font-weight="bold" font-size="14" text-anchor="middle" fill="#e63946" stroke="none">CN</text>`,
    rayo: `<path d="M128 176 Q136 150 172 152 Q196 154 196 176 Q194 196 166 196 Q132 196 128 176 Z" fill="#59c3ff" fill-opacity="0.85"/>
      <path d="M204 176 Q204 154 228 152 Q264 150 272 176 Q268 196 234 196 Q206 196 204 176 Z" fill="#59c3ff" fill-opacity="0.85"/>
      <path d="M196 168 Q200 162 204 168" fill="none"/>
      <path d="M140 166 Q156 160 168 164" fill="none" stroke="#fff" stroke-width="4" opacity="0.7"/>
`,
    bass: `<path d="M120 168 Q120 130 150 128 M280 168 Q280 130 250 128" fill="none" stroke="#2b2238" stroke-width="0"/>`,
  }[v];
  const ears = v === 'rocko'
    ? `<path d="M140 160 Q96 70 120 22 Q150 30 172 150 Z" fill="${c.fur}"/><path d="M146 146 Q118 80 128 44 Q146 56 160 142 Z" fill="${c.inner}" stroke="none"/>
       <path d="M228 152 Q250 40 290 40 Q300 70 262 164 Z" fill="${c.fur}"/><path d="M240 142 Q258 66 282 58 Q286 84 260 150 Z" fill="${c.inner}" stroke="none"/>`
    : `<path d="M142 160 Q110 70 140 20 Q170 30 176 150 Z" fill="${c.fur}"/><path d="M148 146 Q128 80 144 42 Q160 56 164 142 Z" fill="${c.inner}" stroke="none"/>
       <path d="M224 150 Q228 70 262 54 L318 88 Q312 104 290 98 L262 78 Q250 100 256 162 Z" fill="${c.fur}"/>
       <path d="M238 144 Q238 92 256 76 L270 84 Q252 100 250 148 Z" fill="${c.inner}" stroke="none"/>`;
  return `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" width="800" height="800">
<defs><radialGradient id="bg" cx="50%" cy="38%" r="65%"><stop offset="0" stop-color="${c.bg[1]}"/><stop offset="1" stop-color="${c.bg[0]}"/></radialGradient>
<clipPath id="c"><circle cx="200" cy="200" r="184"/></clipPath></defs>
<circle cx="200" cy="203" r="192" fill="${O}" opacity="0.35"/><circle cx="200" cy="200" r="190" fill="#fff"/>
<circle cx="200" cy="200" r="184" fill="url(#bg)"/>
<g clip-path="url(#c)" stroke="${O}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round">
  ${body}
  <rect x="176" y="296" width="48" height="30" fill="${c.fur2}"/>
  ${ears}
  <path d="M104 236 Q100 156 200 150 Q300 156 296 236 Q300 270 280 296 Q250 322 200 324 Q150 322 120 296 Q100 270 104 236 Z" fill="${c.fur}"/>
  <path d="M104 252 L88 262 L108 268 M296 252 L312 262 L292 268" fill="${c.fur}" stroke-width="5"/>
  <ellipse cx="200" cy="276" rx="50" ry="36" fill="#fbf8f2" stroke="none"/>
  ${head_extra}
  ${eye(160,false)}${eye(240,true)}
  ${v==='rayo' ? '' : brows}
  <path d="M188 252 Q200 246 212 252 Q206 264 200 266 Q194 264 188 252 Z" fill="#f06a8a" stroke-width="4"/>
  <path d="M150 268 L118 262 M150 278 L120 284 M250 268 L282 262 M250 278 L280 284" fill="none" stroke="${O}" stroke-width="3" opacity="0.6"/>
  ${mouth}
</g>
<circle cx="200" cy="200" r="184" fill="none" stroke="${O}" stroke-width="5"/>
</svg>`;
}
module.exports = { rabbit, V };
if (require.main === module) (async () => {
  const { chromium } = require('playwright');
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 800, height: 800 } });
  for (const v of Object.keys(V)) for (const m of [0,1,2]) for (const bl of [0,1]) {
    await p.setContent(`<html><body style="margin:0;background:transparent">${rabbit(v, m, !!bl)}</body></html>`);
    await p.locator('svg').screenshot({ path: `png/${v}_m${m}_b${bl}.png`, omitBackground: true });
  }
  await b.close();
})();
