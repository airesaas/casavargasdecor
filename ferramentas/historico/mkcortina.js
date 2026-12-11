const fs=require('fs');
const src=fs.readFileSync('_ref2/MengTo_Skills/agent-skills/3d/3d-cloth-material/demo.html','utf8');
let s=src.slice(src.indexOf("import * as THREE from 'three';"),src.indexOf('/* a small inspection API'));
function R(a,b){if(!s.includes(a))throw new Error('MISSING: '+a.slice(0,80));s=s.split(a).join(b)}
s=s.replace("import * as THREE from 'three';","/* Cortina 3D adaptada de MengTo/Skills 3d-cloth-material (MIT, (c) 2026 Meng To). */\nimport * as THREE from './three.module.min.js';");
// tecidos da loja
let a=s.indexOf('const FAB = {'),b=s.indexOf('};',a)+2;
s=s.slice(0,a)+`const FAB = {
  linen:{ weave:'plain', NT:32, pitch:0.0016, twist:0.10, slub:0.55, S:2.6, ns:1.15,
    dye0:0xcbbb9c, dye1:0xbfae8d, shot:0.0, dvar:0.45, wearK:0.0, wearCol:0xdccfb4,
    rough:0.90, sheen:0.55, sheenR:0.55, sheenC:0xe0d4bc, aniso:0.0,
    trans:0.85, crease:0.8, lam:0.30, amax:1.0, wp:1.0, rc:0.0022, hemH:0.05, F:0.0,
    stW:0.0011, stP:0.0085, stCol:0xa08c66, seam:0, wind:0.9, mass:1.0, room:0.42 },
  voil:{ weave:'plain', NT:22, pitch:0.0012, twist:0.0, slub:0.15, S:1.2, ns:0.5,
    dye0:0xf4f1ea, dye1:0xffffff, shot:0.0, dvar:0.15, wearK:0.0, wearCol:0xffffff,
    rough:0.6, sheen:0.4, sheenR:0.4, sheenC:0xffffff, aniso:0.0,
    trans:2.4, crease:0.25, lam:0.26, amax:1.05, wp:0.8, rc:0.0011, hemH:0.035, F:0.0,
    stW:0.0005, stP:0.0030, stCol:0xe8e2d6, seam:0, wind:1.9, mass:0.4, room:0.9 },
  black:{ weave:'twill', NT:24, pitch:0.0026, twist:0.14, slub:0.5, S:2.6, ns:1.3,
    dye0:0x34302e, dye1:0x3a3532, shot:0.0, dvar:0.3, wearK:0.0, wearCol:0x4a4440,
    rough:0.96, sheen:0.9, sheenR:0.8, sheenC:0x6b625a, aniso:0.0,
    trans:0.0, crease:0.9, lam:0.34, amax:0.86, wp:0.9, rc:0.0046, hemH:0.05, F:0.0,
    stW:0.0016, stP:0.011, stCol:0x2a2624, seam:0, wind:0.5, mass:1.6, room:0.05 }
};`+s.slice(b);
R("{linen:1201, silk:2202, wool:3303}[name]","{linen:1201, voil:2202, black:3303}[name]");
R("for (const n of ['silk', 'wool']) WEAVES[n] = bakeWeave(FAB[n], {silk:2202, wool:3303}[n]);","for (const n of ['voil', 'black']) WEAVES[n] = bakeWeave(FAB[n], {voil:2202, black:3303}[n]);");
// janela atrás da cortina (céu de dia)
R("const winGroup = new THREE.Group(); winGroup.position.set(2.05, 0.05, -0.765);","const winGroup = new THREE.Group(); winGroup.position.set(0, 0.12, -0.765);");
R("const winMat = new THREE.MeshBasicMaterial({map:paperTex, color:0xffb670});\nconst win = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 1.75), winMat); winGroup.add(win);",
 "const skyCv=document.createElement('canvas');skyCv.width=64;skyCv.height=256;{const g=skyCv.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#8cc2f0');gr.addColorStop(.7,'#e9f3fb');gr.addColorStop(1,'#fff4dc');g.fillStyle=gr;g.fillRect(0,0,64,256);}\nconst paperTex2=new THREE.CanvasTexture(skyCv);paperTex2.colorSpace=THREE.SRGBColorSpace;\nconst winMat = new THREE.MeshBasicMaterial({map:paperTex2, color:0xffffff});\nconst win = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.9), winMat); winGroup.add(win);");
R("for (let i = 0; i <= 3; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.78, 0.03), barMat); b.position.set(-0.475 + i*0.3167, 0, 0.012); winGroup.add(b); }\nfor (let i = 0; i <= 5; i++){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.018, 0.03), barMat); b.position.set(0, -0.875 + i*0.35, 0.012); winGroup.add(b); }\nfor (const sx of [-1, 1]){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.84, 0.045), barMat); b.position.set(sx*0.5, 0, 0.02); winGroup.add(b); }",
 "{const b=new THREE.Mesh(new THREE.BoxGeometry(0.03,1.92,0.03),barMat);b.position.set(0,0,0.012);winGroup.add(b);}\n{const b=new THREE.Mesh(new THREE.BoxGeometry(1.72,0.03,0.03),barMat);b.position.set(0,0.2,0.012);winGroup.add(b);}\nfor (const sx of [-1, 1]){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.98, 0.05), barMat); b.position.set(sx*0.87, 0, 0.02); winGroup.add(b); }\nfor (const sy of [-1, 1]){ const b = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.05), barMat); b.position.set(0, sy*0.97, 0.02); winGroup.add(b); }");
R("uBackDir:{value:new THREE.Vector3(0.55, 0.3, -0.78).normalize()}","uBackDir:{value:new THREE.Vector3(0.05, 0.25, -0.97).normalize()}");
// grupo da cortina para abrir/fechar
R("scene.add(fringe);","scene.add(fringe);\nconst drape = new THREE.Group(); scene.remove(cloth); scene.remove(tabs); scene.remove(fringe); drape.add(cloth, tabs, fringe); scene.add(drape);");
// estado e controles
let c1=s.indexOf("const state = {"),c2=s.indexOf("let dirty = true");
s=s.slice(0,c1)+`const state = { fab:'linen', wind:0.35, full:1, back:0.85, layer:'full', macro:false, open:0 };
let openK = 0;
const WEAVES = {};
const live = { textContent:'' };
const say = s => {};
const tmpC = new THREE.Color();
function applyFabricTarget(name){
  const f = FAB[name]; curFab = name;
  if (!WEAVES[name]) WEAVES[name] = bakeWeave(f, {linen:1201, voil:2202, black:3303}[name]);
  const w = WEAVES[name];
  clothMat.normalMap = w.normal; U.uWeave.value = w.info; U.uPitch.value = f.pitch;
  U.uStW.value = f.stW; U.uSP.value = f.stP; U.uSeam.value = f.seam;
  U.uStitchCol.value.set(f.stCol); U.uFray.value = f.F; U.uH.value = H;
  U.uHemY.value = f.rc > 0 && f.hemH > 0 ? H - 0.03 : -1;
  clothMat.anisotropy = Math.max(0.0001, f.aniso);
  configureCloth(f);
}
const tween = { lam:0, amax:0, wp:0, wind:0, rough:0, sheen:0, sheenR:0, ns:0, trans:0, crease:0, dvar:0, wearK:0, shot:0, room:0 };
function snapCur(f){ for (const k in tween) cur[k] = f[k]; cur.dye0 = col(f.dye0); cur.dye1 = col(f.dye1); cur.wearCol = col(f.wearCol); cur.sheenC = col(f.sheenC); }
function stepCur(f, dt){
  const a = 1 - Math.exp(-dt*5);
  for (const k in tween) cur[k] += (f[k] - cur[k])*a;
  cur.dye0.lerp(tmpC.set(f.dye0), a); cur.dye1.lerp(tmpC.set(f.dye1), a);
  cur.wearCol.lerp(tmpC.set(f.wearCol), a); cur.sheenC.lerp(tmpC.set(f.sheenC), a);
}
function pushMaterial(){
  clothMat.roughness = cur.rough;
  clothMat.sheen = Math.max(0.0001, cur.sheen);
  clothMat.sheenRoughness = cur.sheenR;
  clothMat.sheenColor.copy(cur.sheenC).multiplyScalar(0.62);
  clothMat.normalScale.set(cur.ns, cur.ns);
  U.uWeaveOn.value = 1;
  U.uDye0.value.copy(cur.dye0); U.uDye1.value.copy(cur.dye1); U.uWearCol.value.copy(cur.wearCol);
  U.uShot.value = cur.shot; U.uVar.value = cur.dvar; U.uWearK.value = cur.wearK;
  U.uCrease.value = cur.crease; U.uTrans.value = cur.trans;
  U.uBack.value = state.back;
  /* a luz da sala vem da janela: o tecido decide quanto passa */
  const k = openK*openK*(3 - 2*openK), room = cur.room + (1 - cur.room)*k;
  key.intensity = 0.15 + 3.0*room; fill.intensity = 0.04 + 0.9*room; scene.environmentIntensity = 0.04 + 0.4*room;
  back.intensity = 0.2 + 1.6*state.back;
  winMat.color.setRGB(1, 1, 1).multiplyScalar(0.5 + 0.5*room);
  drape.scale.x = 1 - 0.68*k; drape.position.x = -1.05*k*0.6;
  const g = document.getElementById('cxLight'); if (g) g.textContent = Math.round(room*100) + '%';
}
const $ = id => document.getElementById(id);
function pick(btn){ const grp = btn.parentElement; [].forEach.call(grp.children, b => b.setAttribute('aria-pressed', b === btn)); }
document.querySelectorAll('[data-fab]').forEach(el => el.addEventListener('click', () => {
  pick(el); state.fab = el.dataset.fab; applyFabricTarget(el.dataset.fab); dirty = true;
  const n = $('cxNote'); if (n) n.textContent = el.dataset.note || '';
  if (RM) snapCur(FAB[el.dataset.fab]);
}));
const ob = $('cxOpen'); if (ob) ob.addEventListener('click', () => { state.open = state.open ? 0 : 1; ob.textContent = state.open ? 'Fechar a cortina' : 'Abrir a cortina'; ob.setAttribute('aria-pressed', !!state.open); if (RM) openK = state.open; dirty = true; });
`+s.slice(c2);
// canvas no container, não na janela inteira
R("const canvas = document.getElementById('gl');","const canvas = document.getElementById('gl'); const host = canvas.parentElement;");
R("const w = Math.max(1, innerWidth || document.documentElement.clientWidth || 1200), h = Math.max(1, innerHeight || document.documentElement.clientHeight || 800);","const w = Math.max(1, host.clientWidth || 1200), h = Math.max(1, host.clientHeight || 800);");
R("new ResizeObserver(resize).observe(document.documentElement);","new ResizeObserver(resize).observe(host);");
R("if (!RM) macroK += ((state.macro ? 1 : 0) - macroK)*(1 - Math.exp(-dt*2.6));","if (!RM) openK += (state.open - openK)*(1 - Math.exp(-dt*2.2)); else openK = state.open;\n  if (!RM) macroK += ((state.macro ? 1 : 0) - macroK)*(1 - Math.exp(-dt*2.6));");
R("if (RM && !dirty && macroK === (state.macro ? 1 : 0)) return;","if (RM && !dirty) return;");
R("      statEl.textContent = `${fpsAvg.toFixed(0)} fps · cloth ${clothMs.toFixed(1)} ms · ${CL.nv.toLocaleString()} verts · ${dpr.toFixed(2)}x`; } }","    } }");
R("const statEl = $('stat');","");
R("$('boot').classList.add('gone');","document.documentElement.classList.add('gl-on');");
// pausa fora da tela
R("document.addEventListener('visibilitychange', () => {","new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !running){ running = true; last = performance.now(); requestAnimationFrame(frame); } else if (!v) running = false; }).observe(host);\ndocument.addEventListener('visibilitychange', () => {");
fs.writeFileSync('js/cortina.js',s);
console.log('ok',s.length);
// ---- v2: cortina de verdade: duas folhas wave, até o chão, trilho no teto
s=fs.readFileSync('js/cortina.js','utf8');
R("const drape = new THREE.Group(); scene.remove(cloth); scene.remove(tabs); scene.remove(fringe); drape.add(cloth, tabs, fringe); scene.add(drape);",
"const drape = new THREE.Group(), drapeR = new THREE.Group(); scene.remove(cloth); scene.remove(tabs); scene.remove(fringe); tabs.visible = false; drape.add(cloth, tabs, fringe);\nconst cloth2 = new THREE.Mesh(cloth.geometry, clothMat); cloth2.castShadow = cloth2.receiveShadow = true; cloth2.frustumCulled = false; drapeR.add(cloth2); scene.add(drape, drapeR);");
R("drape.scale.x = 1 - 0.68*k; drape.position.x = -1.05*k*0.6;","const sx = 0.66*(1 - 0.72*k); drape.scale.x = sx; drapeR.scale.x = -sx; drape.position.x = -0.66 - 0.62*k + (0.66 - sx)*0; drape.position.x = -(1.32 - sx) ; drapeR.position.x = (1.32 - sx);");
R("updateCloth(tSim, wnd, fl);","updateCloth(tSim, wnd, fl); cloth2.geometry = cloth.geometry;");
R("const rod = new THREE.Mesh(new THREE.CylinderGeometry(ROD_R, ROD_R, 2.55, 32), rodMat);","const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 2.9, 24), rodMat);");
R("fin.scale.set(0.8, 1, 1); fin.position.set(sx*1.3, ROD_Y, 0);","fin.scale.set(0.5, 0.5, 0.5); fin.position.set(sx*1.45, ROD_Y, 0);");
R("br.rotation.x = Math.PI/2; br.position.set(sx*1.21, ROD_Y, -0.39);","br.rotation.x = Math.PI/2; br.position.set(sx*1.38, ROD_Y, -0.39);");
R("pl.rotation.x = Math.PI/2; pl.position.set(sx*1.21, ROD_Y, -0.77);","pl.rotation.x = Math.PI/2; pl.position.set(sx*1.38, ROD_Y, -0.77);");
R("floor.rotation.x = -Math.PI/2; floor.position.set(0, -1.12, 2.2);","floor.rotation.x = -Math.PI/2; floor.position.set(0, TOP_Y - H - 0.012, 2.2);");
R("const plaster = new THREE.CanvasTexture(noiseCanvas(512, 120, 70, 3, 91));","const plaster = new THREE.CanvasTexture(noiseCanvas(512, 200, 30, 3, 91));");
R("new THREE.MeshStandardMaterial({map:floorTex, roughness:0.86, color:0xffffff})","new THREE.MeshStandardMaterial({map:floorTex, roughness:0.6, color:0xc89a6a})");
R("const win = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.9), winMat);","const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.85), winMat);");
R("const dist = Math.max(5.0, 1.22/(half*aspect));","const dist = Math.max(5.6, 1.7/(half*aspect));");
fs.writeFileSync('js/cortina.js',s);console.log('v2 ok');
