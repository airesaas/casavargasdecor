const fs=require('fs');let s=fs.readFileSync('js/cortina.js','utf8');
function R(a,b){if(!s.includes(a))throw new Error('MISS '+a.slice(0,60));s=s.split(a).join(b)}
// modelos de tecido alteram dobras
R("function stepCur(f, dt){","const MODEL = { wave:{}, prega:{lam:0.30, wp:0.9, amax:0.95} };\nfunction stepCur(f0, dt){ const f = Object.assign({}, f0, MODEL[state.model] || {});");
R("const state = { fab:'linen',","const state = { model:'wave', fab:'linen',");
// botão: abre devagar, sincroniza slider
R("state.open = state.open ? 0 : 1; ob.textContent","state.open = state.open > 0.5 ? 0 : 1; const rg = $('cxRange'); if (rg) rg.value = state.open*100; ob.textContent");
R("if (!RM) openK += (state.open - openK)*(1 - Math.exp(-dt*2.2));","if (!RM) { const d = state.open - openK, sp = 0.55*dt; openK += Math.abs(d) < sp ? d : Math.sign(d)*sp; }");
// luz e visibilidade dos modelos
R(" drape.scale.x = sx;"," const isCloth = state.model === 'wave' || state.model === 'prega'; drape.visible = drapeR.visible = isCloth; if (typeof updBlind === 'function') updBlind(k, isCloth);\n  drape.scale.x = sx;");
s=s.replace("const sx = 0.8*(1 - 0.55*k);","const sx = 0.8*(1 - 0.55*k);");
s+=`
/* ---- persianas: rolô, romana e horizontal ---- */
var BL = null;
function buildBlinds(){
  const W2 = 2.4, H2 = 2.0, top = 1.1;
  const g = new THREE.Group(); g.position.set(0, 0, -0.62); scene.add(g);
  const mat = new THREE.MeshStandardMaterial({color:0xe9e2d4, roughness:0.85, side:THREE.DoubleSide, transparent:true});
  const rail = new THREE.Mesh(new THREE.BoxGeometry(W2 + 0.08, 0.08, 0.08), new THREE.MeshStandardMaterial({color:0xf2f2f2, roughness:0.5})); rail.position.y = top + 0.04; g.add(rail);
  const rolo = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), mat); g.add(rolo);
  const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, W2, 24), mat); tube.rotation.z = Math.PI/2; tube.position.y = top - 0.02; g.add(tube);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(W2, 0.03, 0.03), new THREE.MeshStandardMaterial({color:0xdddddd})); g.add(bar);
  const rom = []; for (let i = 0; i < 7; i++){ const m = new THREE.Mesh(new THREE.BoxGeometry(W2, H2/7, 0.012), mat); g.add(m); rom.push(m); }
  const sl = []; const N = 36; for (let i = 0; i < N; i++){ const m = new THREE.Mesh(new THREE.BoxGeometry(W2, H2/N*1.15, 0.006), mat); g.add(m); sl.push(m); }
  BL = { g, mat, rolo, tube, bar, rom, sl, W2, H2, top };
}
function updBlind(k, isCloth){
  if (!BL) buildBlinds();
  const m = state.model, b = BL, H2 = b.H2, top = b.top;
  b.g.visible = !isCloth;
  b.rolo.visible = b.tube.visible = m === 'rolo'; b.bar.visible = m === 'rolo';
  b.rom.forEach(x => x.visible = m === 'romana'); b.sl.forEach(x => x.visible = m === 'horiz');
  if (isCloth) return;
  b.mat.color.copy(cur.dye0); b.mat.opacity = state.fab === 'voil' ? 0.55 : 1;
  const e = k*k*(3 - 2*k);
  if (m === 'rolo'){ const h = H2*(1 - 0.94*e); b.rolo.scale.y = Math.max(0.001, h/H2); b.rolo.position.y = top - h/2; b.bar.position.y = top - h; b.tube.scale.set(1 + 1.2*e, 1, 1 + 1.2*e); }
  if (m === 'romana'){ const n = b.rom.length, seg = H2/n; let y = top;
    b.rom.forEach((x, i) => { const c = Math.min(1, Math.max(0, e*1.25 - (n - 1 - i)*0.04)); const hh = seg*(1 - 0.86*c); x.scale.y = Math.max(0.05, hh/seg); x.position.y = y - hh/2; x.position.z = 0.04*c*(i % 2 ? 1 : -1); x.rotation.x = 0.5*c*(i % 2 ? 1 : -1); y -= hh; }); }
  if (m === 'horiz'){ const n = b.sl.length, seg = H2/n; b.sl.forEach((x, i) => { x.position.y = top - seg*(i + 0.5); x.rotation.x = e*Math.PI*0.44; }); }
}
document.querySelectorAll('[data-model]').forEach(el => el.addEventListener('click', () => {
  pick(el); state.model = el.dataset.model; dirty = true;
  const n = $('cxNote'); if (n && el.dataset.note) n.textContent = el.dataset.note;
}));
const rg = $('cxRange'); if (rg) rg.addEventListener('input', () => { state.open = rg.value/100; const o = $('cxOpen'); if (o) o.textContent = state.open > 0.5 ? 'Fechar' : 'Abrir'; dirty = true; });
`;
// a luz de blinds (horizontal fechada ainda filtra um pouco: igual tecido)
fs.writeFileSync('js/cortina.js',s);
let h=fs.readFileSync('index.html','utf8');
function H(a,b){if(!h.includes(a))throw new Error('MISSH '+a.slice(0,60));h=h.split(a).join(b)}
H('<div class="ctrl" role="group" aria-label="Tecido">','<div class="ctrl2"><div class="ctrl m" role="group" aria-label="Modelo">\n  <button data-model="wave" aria-pressed="true" data-note="Cortina wave: ondas regulares e caimento elegante.">Wave</button>\n  <button data-model="prega" aria-pressed="false" data-note="Cortina com prega: dobras mais soltas e clássicas.">Prega</button>\n  <button data-model="rolo" aria-pressed="false" data-note="Persiana rolô: enrola no tubo e some no alto.">Rolô</button>\n  <button data-model="romana" aria-pressed="false" data-note="Persiana romana: sobe em gomos dobrados.">Romana</button>\n  <button data-model="horiz" aria-pressed="false" data-note="Persiana horizontal: gire as lâminas para deixar a luz entrar.">Horizontal</button>\n </div>\n <div class="ctrl" role="group" aria-label="Tecido">');
H('<button id="cxOpen" aria-pressed="false">Abrir a cortina</button>\n </div>','<button id="cxOpen" aria-pressed="false">Abrir</button>\n </div>\n <label class="rng">Fechada<input id="cxRange" type="range" min="0" max="100" value="0" aria-label="Abrir e fechar">Aberta</label></div>');
const css=`
.ctrl2{position:absolute;left:50%;bottom:clamp(14px,3vh,30px);transform:translateX(-50%);z-index:2;display:flex;flex-direction:column;align-items:center;gap:10px;width:max-content;max-width:96vw}
.ctrl2 .ctrl{position:static;transform:none}
.ctrl.m button{padding:10px 16px;font-size:14px}
.rng{display:flex;align-items:center;gap:12px;font-size:13px;color:#cfcfcf;background:rgba(20,20,20,.75);backdrop-filter:blur(12px);padding:10px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.1)}
.rng input{-webkit-appearance:none;appearance:none;width:min(320px,50vw);height:4px;border-radius:4px;background:linear-gradient(90deg,var(--o),#555);cursor:pointer}
.rng input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#fff;border:3px solid var(--o);transition:transform .3s var(--e)}.rng input:active::-webkit-slider-thumb{transform:scale(1.25)}
.rng input::-moz-range-thumb{width:18px;height:18px;border-radius:50%;background:#fff;border:3px solid var(--o)}
@media(max-width:640px){.ctrl.m button{padding:9px 10px;font-size:13px}.lux{bottom:200px}}
.fx{opacity:0;transform:translateY(70px) scale(.96);filter:blur(10px);transition:opacity 1.1s var(--e),transform 1.3s var(--e),filter 1.1s var(--e)}
.fx.in{opacity:1;transform:none;filter:none}
`;
const i=h.lastIndexOf('</style>');h=h.slice(0,i)+css+h.slice(i);
H("e.style.transitionDelay=((i%4)*0.08)+'s'","e.style.transitionDelay=((i%4)*0.12)+'s'");
fs.writeFileSync('index.html',h);console.log('ok');
