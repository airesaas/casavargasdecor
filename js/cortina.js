/* Cortina 3D adaptada de MengTo/Skills 3d-cloth-material (MIT, (c) 2026 Meng To). */
import * as THREE from './three.module.min.js';

/* ============================================================ *
 *  Renderer — the workshop's setup: PCFSoft sun shadows, sRGB out, a
 *  dark warm room. The workshop tone-maps by hand in a final pass; this
 *  demo has no post chain, so it uses three's ACES instead.
 * ============================================================ */
const canvas = document.getElementById('gl'); const host = canvas.parentElement;
const WEAK = (()=>{try{const g=document.createElement('canvas').getContext('webgl');const d=g.getExtension('WEBGL_debug_renderer_info');const s=d?g.getParameter(d.UNMASKED_RENDERER_WEBGL):'';return /Intel.*HD Graphics( [2-5]\d{3}|$| Family)|Mali-[4T]|Adreno \(TM\) [3-5]|PowerVR|SwiftShader|llvmpipe/i.test(s)||(navigator.hardwareConcurrency||4)<=2}catch(e){return false}})();
const renderer = new THREE.WebGLRenderer({canvas, antialias:true, powerPreference:'high-performance'});
THREE.ColorManagement.enabled = true;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
renderer.setClearColor(0x0a0806, 1);
const MAXANISO = Math.min(16, renderer.capabilities.getMaxAnisotropy());

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0806);
const camera = new THREE.PerspectiveCamera(34, 1, 0.03, 60);

const RM = false;

/* ------------------------------------------------------------ */
const smooth = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a)/(b - a))); return u*u*(3 - 2*u); };
const mulberry = s => () => { s = (s + 0x6D2B79F5)|0; let t = Math.imul(s ^ s>>>15, 1|s);
  t = t + Math.imul(t ^ t>>>7, 61|t) ^ t; return ((t ^ t>>>14)>>>0)/4294967296; };

/* ============================================================ *
 *  Fabrics. Everything that changes between linen, silk and wool is
 *  in this table: yarn pitch, weave, dye, sheen, transmission, and the
 *  fold curve the cloth is hung in.
 *  pitch  metres per thread      lam   fold wavelength (m)
 *  amax   peak fold angle (rad)  wp    how uneven the pleat spacing is
 *  hem    turned-under radius rc (m), 0 = raw cut edge with fray F
 * ============================================================ */
const FAB = {
  linen:{ weave:'plain', NT:32, pitch:0.0016, twist:0.10, slub:0.55, S:2.6, ns:1.15,
    dye0:0xe9e2d4, dye1:0xe2d9c8, shot:0.0, dvar:0.45, wearK:0.0, wearCol:0xf0eadf,
    rough:0.90, sheen:0.55, sheenR:0.55, sheenC:0xe0d4bc, aniso:0.0,
    trans:0.85, crease:0.8, lam:0.17, amax:1.22, wp:0.12, rc:0.0022, hemH:0.05, F:0.0,
    stW:0.0011, stP:0.0085, stCol:0xa08c66, seam:0, wind:0.9, mass:1.0, room:0.42 },
  voil:{ weave:'plain', NT:22, pitch:0.0012, twist:0.0, slub:0.15, S:1.2, ns:0.5,
    dye0:0xf4f1ea, dye1:0xffffff, shot:0.0, dvar:0.15, wearK:0.0, wearCol:0xffffff,
    rough:0.6, sheen:0.4, sheenR:0.4, sheenC:0xffffff, aniso:0.0,
    trans:2.4, crease:0.25, lam:0.16, amax:1.2, wp:0.12, rc:0.0011, hemH:0.035, F:0.0,
    stW:0.0005, stP:0.0030, stCol:0xe8e2d6, seam:0, wind:1.9, mass:0.4, room:0.9 },
  black:{ weave:'twill', NT:24, pitch:0.0026, twist:0.14, slub:0.5, S:2.6, ns:1.3,
    dye0:0xe6dccb, dye1:0xece3d4, shot:0.0, dvar:0.3, wearK:0.0, wearCol:0xf0e8dc,
    rough:0.94, sheen:0.7, sheenR:0.7, sheenC:0xeee4d4, aniso:0.0,
    trans:0.0, crease:0.9, lam:0.18, amax:1.2, wp:0.12, rc:0.0046, hemH:0.05, F:0.0,
    stW:0.0016, stP:0.011, stCol:0xcfc3b0, seam:0, wind:0.5, mass:1.6, room:0.35 }
};
const col = h => new THREE.Color(h);

/* ============================================================ *
 *  The weave — baked once per fabric into a tiling normal map and an
 *  info map (r height, g thread tone, b weft-on-top). Each thread has
 *  its own width, tone and a slub; warp and weft alternate over/under
 *  by the weave's own interlacement, so a twill runs diagonally and a
 *  satin floats. Ported from the workshop's canvas, generalised.
 * ============================================================ */
const NW = 512;
function bakeWeave(f, seed){
  const r = mulberry(seed), NT = f.NT, px = NW/NT;
  const over = (A, B) => {           /* is the warp over the weft here? */
    A = (A + NT)%NT; B = (B + NT)%NT;
    if (f.weave === 'plain') return ((A + B) & 1) === 0 ? 1 : 0;
    if (f.weave === 'twill') return ((A + B)%3) < 2 ? 1 : 0;
    return ((2*A + B)%5) === 0 ? 0 : 1;      /* 5-harness satin, warp-faced */
  };
  const th = [];
  for (let i = 0; i < 2*NT; i++) th.push({w:0.80 + 0.17*r(), t:r(), s:r(), a:r()*0.34*f.slub});
  const slub = (T, u) => { const d = (u - T.s + 1.5)%1 - 0.5; return 1 + T.a*Math.exp(-d*d/0.0081); };
  const H = new Float32Array(NW*NW), N8 = new Uint8Array(NW*NW*4), I8 = new Uint8Array(NW*NW*4);
  const sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a)/(b - a))); return u*u*(3 - 2*u); };
  for (let y = 0; y < NW; y++) for (let x = 0; x < NW; x++){
    const a = (x + 0.5)/px, b = (y + 0.5)/px, A = Math.floor(a), B = Math.floor(b);
    const fa = a - A - 0.5, fb = b - B - 0.5, TA = th[A], TB = th[NT + B];
    const ca = fa/(0.5*Math.min(0.98, TA.w*slub(TA, b/NT))), cb = fb/(0.5*Math.min(0.98, TB.w*slub(TB, a/NT)));
    const o0 = over(A, B);
    /* warp runs down b: rises over a crossing, dips under, blended across the cell border */
    const ow = o0 + (over(A, fb < 0 ? B - 1 : B + 1) - o0)*0.5*sm(0.05, 0.5, Math.abs(fb));
    const wf = 1 - o0, of = wf + ((1 - over(fa < 0 ? A - 1 : A + 1, B)) - wf)*0.5*sm(0.05, 0.5, Math.abs(fa));
    let hw = Math.sqrt(Math.max(0, 1 - ca*ca))*(0.30 + 0.70*ow);
    let hf = Math.sqrt(Math.max(0, 1 - cb*cb))*(0.30 + 0.70*of);
    if (f.twist){                       /* spun yarn: a slow diagonal twist along each thread */
      hw += f.twist*0.22*Math.sin(6.2832*(b*5 + fa*1.3))*Math.sqrt(Math.max(0, 1 - ca*ca));
      hf += f.twist*0.22*Math.sin(6.2832*(a*5 + fb*1.3))*Math.sqrt(Math.max(0, 1 - cb*cb));
    }
    const i = y*NW + x, top = hw >= hf;
    H[i] = Math.max(hw, hf);
    I8[i*4] = Math.round(Math.min(1, H[i])*255); I8[i*4 + 1] = Math.round((top ? TA.t : TB.t)*255);
    I8[i*4 + 2] = top ? 0 : 255; I8[i*4 + 3] = 255;
  }
  for (let y = 0; y < NW; y++) for (let x = 0; x < NW; x++){
    const i = y*NW + x;
    const gx = (H[y*NW + (x + 1)%NW] - H[y*NW + (x + NW - 1)%NW])*0.5*f.S;
    const gy = (H[((y + 1)%NW)*NW + x] - H[((y + NW - 1)%NW)*NW + x])*0.5*f.S;
    const l = Math.hypot(gx, gy, 1);
    N8[i*4] = Math.round((-gx/l*0.5 + 0.5)*255); N8[i*4 + 1] = Math.round((-gy/l*0.5 + 0.5)*255);
    N8[i*4 + 2] = Math.round((1/l*0.5 + 0.5)*255); N8[i*4 + 3] = 255;
  }
  const tex = d => { const t = new THREE.DataTexture(d, NW, NW, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
    t.anisotropy = MAXANISO; const rep = 1/(NT*f.pitch); t.repeat.set(rep, rep); t.needsUpdate = true; return t; };
  return {normal:tex(N8), info:tex(I8)};
}

/* ============================================================ *
 *  The cloth material: MeshPhysicalMaterial (sheen, anisotropy) with a
 *  small onBeforeCompile for what the standard model lacks — two-tone
 *  warp/weft dye, per-thread tone, wear on thread tops, drawn stitches
 *  and a seam, wrinkle bump, raw-edge fray, fold AO and light that
 *  passes through the gaps between threads.
 * ============================================================ */
const NOISE = /* glsl */`
  float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7)))*43758.5453123); }
  float gn(vec2 x){
    vec2 p = floor(x), w = fract(x), u = w*w*w*(w*(w*6.0 - 15.0) + 10.0);
    return mix(mix(h21(p), h21(p + vec2(1,0)), u.x), mix(h21(p + vec2(0,1)), h21(p + vec2(1,1)), u.x), u.y);
  }
  float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a*gn(p); p = p*2.03 + 7.1; a *= 0.5; } return s/0.9375; }`;
const STITCH = /* glsl */`
  uniform float uSP, uStW, uHemY, uSideIn, uSeam, uW;
  float stLine(float d, float a, inout float th, inout float gr){
    float ph = fract(a/uSP), x = ph/0.74, w2 = uStW*uStW;
    float arch = x < 1.0 ? 1.0 - (2.0*x - 1.0)*(2.0*x - 1.0) : 0.0;
    th = max(th, sqrt(max(0.0, 1.0 - d*d/w2)*arch));
    gr = max(gr, exp(-d*d/(7.7*w2)));
    return cos(6.2832*a/uSP)*exp(-d*d/(19.0*w2));
  }
  /* x: thread coverage, y: height (m) for the normal, z: needle groove */
  vec3 stitchAt(vec2 c){
    float th = 0.0, gr = 0.0, pk = 0.0, reach = uStW*9.0, rd = 0.0;
    if (uHemY > 0.0 && abs(c.y - uHemY) < reach) pk += stLine(abs(c.y - uHemY), c.x, th, gr);
    if (abs(c.x - uSideIn) < reach) pk += stLine(abs(c.x - uSideIn), c.y, th, gr);
    if (abs(c.x - (uW - uSideIn)) < reach) pk += stLine(abs(c.x - (uW - uSideIn)), c.y, th, gr);
    if (uSeam > 0.5){
      float dx = c.x - 0.5*uW;
      if (abs(dx) < 0.03){
        if (abs(abs(dx) - 0.007) < reach) pk += stLine(abs(abs(dx) - 0.007), c.y, th, gr);
        /* the felled seam stands a little proud and puckers between stitches */
        rd = exp(-dx*dx/9.0e-5)*(0.55 + 0.45*cos(6.2832*c.y/(uSP*4.0)));
      }
    }
    float k = uStW/0.00125;
    return vec3(th, (th*0.0011 - gr*0.0006 + pk*0.0002)*k + rd*0.00075, gr);
  }`;

function makeMaterial(){
  const m = new THREE.MeshPhysicalMaterial({color:0xffffff, roughness:0.9, sheen:1, sheenRoughness:0.5,
    sheenColor:new THREE.Color(0x555555), normalScale:new THREE.Vector2(1, 1), side:THREE.DoubleSide,
    anisotropy:0.0});
  const U = m.userData.u = {
    uWeave:{value:null}, uDye0:{value:new THREE.Color()}, uDye1:{value:new THREE.Color()}, uWearCol:{value:new THREE.Color()},
    uStitchCol:{value:new THREE.Color()}, uShot:{value:0}, uVar:{value:0.5}, uWearK:{value:0.5}, uCrease:{value:1},
    uTrans:{value:0.5}, uPitch:{value:0.0016}, uFray:{value:0}, uH:{value:2}, uW:{value:2},
    uSP:{value:0.0085}, uStW:{value:0.0011}, uHemY:{value:-1}, uSideIn:{value:0.022}, uSeam:{value:1},
    uWeaveOn:{value:1}, uBackDir:{value:new THREE.Vector3(0.05, 0.25, -0.97).normalize()},
    uBackCol:{value:new THREE.Color(1, 0.72, 0.4)}, uBack:{value:0.75}
  };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute float aWear;\nattribute float aAO;\nattribute float aKind;\nvarying float vWear;\nvarying float vAO;\nvarying float vKind;\nvarying vec2 vCl;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvWear = aWear; vAO = aAO; vKind = aKind; vCl = uv;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        uniform sampler2D uWeave;
        uniform vec3 uDye0, uDye1, uWearCol, uStitchCol, uBackCol, uBackDir;
        uniform float uShot, uVar, uWearK, uCrease, uTrans, uPitch, uFray, uH, uWeaveOn, uBack;
        varying float vWear; varying float vAO; varying float vKind; varying vec2 vCl;
        ${NOISE}${STITCH}`)
      .replace('#include <color_fragment>', `
        #include <color_fragment>
        vec4 wv = mix(vec4(0.55, 0.5, 0.0, 1.0), texture2D(uWeave, vNormalMapUv), uWeaveOn);
        if (uFray > 0.0 && vCl.y > uH && vKind < 0.5){
          /* a cut edge: the weft is drawn out, the warp threads hang, each a different length */
          float colIdx = floor(vCl.x/uPitch), wpos = fract(vCl.x/uPitch);
          if (vCl.y - uH > uFray*(0.3 + 0.7*h21(vec2(colIdx, 3.7))) || abs(wpos - 0.5) > 0.36) discard;
        }
        vec3 st = vKind < 0.5 ? stitchAt(vCl) : vec3(0.0);
        float blot = fbm(vCl*vec2(2.3, 1.9) + 1.7);
        float strk = gn(vec2(vCl.x/uPitch*0.5, vCl.y*1.4));
        vec3 dye = mix(uDye0, uDye1, wv.b*uShot);
        dye *= 1.0 + uVar*((blot - 0.5)*0.62 + (strk - 0.5)*0.22);
        float tone = mix(0.86, 1.14, wv.g);
        float cav = mix(0.5, 1.0, smoothstep(0.05, 0.85, wv.r));
        /* dye lets go first on the tops of the threads, on hems and on fold crests */
        float wear = clamp(vWear*(0.25 + wv.r) + (fbm(vCl*5.0 + 3.1) - 0.5)*0.3, 0.0, 1.0)*uWearK;
        dye = mix(dye, uWearCol, wear*wv.r);
        float thread = smoothstep(0.04, 0.30, st.x);
        vec3 cloth = dye*tone*mix(1.0, cav, uWeaveOn)*(1.0 - 0.32*st.z);
        diffuseColor.rgb *= mix(cloth, uStitchCol*(0.55 + 0.45*st.x), thread);
      `)
      .replace('#include <roughnessmap_fragment>', `
        #include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor*mix(1.04, 0.90, wv.r)*(1.0 - 0.10*thread), 0.05, 1.0);
      `)
      .replace('#include <normal_fragment_maps>', `
        #include <normal_fragment_maps>
        if (vKind < 0.5){
          if (uHemY > 0.0 || uSeam > 0.5 || uSideIn > 0.0){
            float e = uStW*0.18;
            vec2 g = vec2(stitchAt(vCl + vec2(e, 0.0)).y - st.y, stitchAt(vCl + vec2(0.0, e)).y - st.y)/e;
            g *= 1.0 - smoothstep(uStW, uStW*3.2, length(fwidth(vCl)));
            normal = normalize(normal - g.x*tbn[0] - g.y*tbn[1]);
          }
          /* wrinkle bump: creases run along the yarn, not isotropically */
          float hC = fbm(vec2(vCl.x*7.0, vCl.y*2.6) + 11.0)*0.8 + gn(vec2(vCl.x*17.0, vCl.y*4.5))*0.2;
          vec2 dh = vec2(dFdx(hC), dFdy(hC))*uCrease*0.016;
          vec3 sx = normalize(dFdx(-vViewPosition)), sy = normalize(dFdy(-vViewPosition));
          vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
          float fd = dot(sx, r1)*faceDirection;
          vec3 vg = sign(fd)*(dh.x*r1 + dh.y*r2);
          normal = normalize(abs(fd)*normal - vg);
        }
      `)
      .replace('#include <aomap_fragment>', `
        #include <aomap_fragment>
        reflectedLight.indirectDiffuse *= vAO;
        reflectedLight.indirectSpecular *= mix(1.0, vAO, 0.85);
      `)
      .replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        {
          /* light through the cloth: a fold turned away from the window glows, the gaps
             between threads pass more than the thread cores, dye warms it */
          vec3 Lb = normalize((viewMatrix*vec4(uBackDir, 0.0)).xyz);
          float tr = max(0.0, -dot(normal, Lb));
          float gap = mix(1.0, 0.42, smoothstep(0.25, 0.9, wv.r)*uWeaveOn);
          float thin = 0.72 + 0.56*fbm(vCl*vec2(3.1, 2.4) + 5.0);
          vec3 tc = dye*vec3(1.7, 1.2, 0.85);
          totalEmissiveRadiance += uTrans*uBack*uBackCol*tc*pow(tr, 1.15)*gap*thin*(1.0 - 0.6*st.x*thread);
        }
      `);
  };
  m.customProgramCacheKey = () => 'cloth-v1';
  return m;
}
const clothMat = makeMaterial();
const U = clothMat.userData.u;

/* ============================================================ *
 *  The cloth geometry.
 *  Each row is a curve whose TANGENT ANGLE is α(s) = a·(sinθ + 0.28 sin(2θ+0.8)).
 *  Integrating cosα, sinα gives x, z — the arc length is s by
 *  construction, so uv = (s, v) in metres never stretches on a fold
 *  and the weave keeps its pitch on every slope. Hems turn under on a
 *  half circle (thickness), the bottom hem returns up the back.
 * ============================================================ */
const W = 2.0, H = 1.95, NU = 120, NV = 84, M = 5;
const ROD_Y = 1.16, ROD_R = 0.028, TOP_Y = ROD_Y - 0.052;
const N_TAB = 9, TAB_W = 0.10;

const cloth = new THREE.Mesh(new THREE.BufferGeometry(), clothMat);
cloth.castShadow = true; cloth.receiveShadow = true; cloth.frustumCulled = false;
scene.add(cloth);
const tabs = new THREE.Mesh(new THREE.BufferGeometry(), clothMat);
tabs.castShadow = true; tabs.receiveShadow = true; tabs.frustumCulled = false;
scene.add(tabs);
const fringe = new THREE.LineSegments(new THREE.BufferGeometry(),
  new THREE.LineBasicMaterial({vertexColors:true, transparent:true, opacity:0.9}));
fringe.frustumCulled = false; scene.add(fringe);
const drape = new THREE.Group(), drapeR = new THREE.Group(); scene.remove(cloth); scene.remove(tabs); scene.remove(fringe); tabs.visible = false; drape.add(cloth, tabs, fringe);
const cloth2 = new THREE.Mesh(cloth.geometry, clothMat); cloth2.castShadow = cloth2.receiveShadow = true; cloth2.frustumCulled = false; drapeR.add(cloth2); scene.add(drape, drapeR);

const CL = { strips:[], nv:0, pos:null, nrm:null, ao:null, cfg:null, dv:0, Hb:H, zf:null, ready:false };
const cur = {};           /* tweened numbers the fold curve and material read */
let curFab = 'linen';

function configureCloth(f){
  const hem = f.rc > 0 && f.hemH > 0, F = f.F, Hb = H + F, dv = Hb/NV;
  const RR = hem ? Math.max(2, Math.round(f.hemH/dv)) : 0;
  const S = [];
  let n = 0;
  const add = (kind, n1, n2) => { const s = {kind, n1, n2, base:n}; n += n1*n2; S.push(s); return s; };
  add('plain', NV + 1, NU + 1);
  add('left', NV + 1, M + 1); add('right', NV + 1, M + 1);
  if (hem){ add('bottom', NU + 1, M + 1); add('ret', NU + 1, RR + 1); }
  CL.strips = S; CL.nv = n; CL.cfg = {hem, F, Hb, dv, RR};
  CL.pos = new Float32Array(n*3); CL.nrm = new Float32Array(n*3);
  CL.zf = new Float32Array((NU + 1)*(NV + 1));
  const uv = new Float32Array(n*2), wear = new Float32Array(n), ao = new Float32Array(n), kind = new Float32Array(n);
  CL.ao = ao;
  const ds = W/NU;
  const rc = f.rc;
  for (const s of S){
    for (let k = 0; k < s.n1; k++) for (let m = 0; m < s.n2; m++){
      const i = s.base + k*s.n2 + m; let u, v, w = 0;
      if (s.kind === 'plain'){ u = m*ds; v = k*dv; }
      else if (s.kind === 'left'){ u = -rc*(m/M*0.94*Math.PI); v = k*dv; w = 0.4; }
      else if (s.kind === 'right'){ u = W + rc*(m/M*0.94*Math.PI); v = k*dv; w = 0.4; }
      else if (s.kind === 'bottom'){ u = k*ds; v = Hb + rc*(m/M*0.94*Math.PI); w = 0.45; }
      else { u = k*ds; v = Hb + rc*Math.PI + m*dv; w = 0.35; }
      uv[i*2] = u; uv[i*2 + 1] = v;
      /* hems and the cut-off margins are worn first */
      wear[i] = w + 0.35*smooth(0.05, 0, u) + 0.35*smooth(W - 0.05, W, u) + (hem ? 0.4*smooth(Hb - 0.07, Hb, v) : 0);
      kind[i] = 0;
      ao[i] = 1;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(CL.pos, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('normal', new THREE.BufferAttribute(CL.nrm, 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('aWear', new THREE.BufferAttribute(wear, 1));
  g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('aKind', new THREE.BufferAttribute(kind, 1));
  const old = cloth.geometry; cloth.geometry = g; old.dispose();
  CL.geo = g; CL.idxBuilt = false;
  CL.wearAttr = g.getAttribute('aWear');
  /* fringe strands along the raw bottom edge */
  buildFringe(f);
}

function buildIndex(){
  /* pick each strip's winding from its own normals, once, after the first update */
  const idx = [], P = CL.pos, N = CL.nrm;
  for (const s of CL.strips){
    const a0 = s.base, b0 = s.base + 1, c0 = s.base + s.n2;
    const ax = P[b0*3] - P[a0*3], ay = P[b0*3+1] - P[a0*3+1], az = P[b0*3+2] - P[a0*3+2];
    const bx = P[c0*3] - P[a0*3], by = P[c0*3+1] - P[a0*3+1], bz = P[c0*3+2] - P[a0*3+2];
    const cx = ay*bz - az*by, cy = az*bx - ax*bz, cz = ax*by - ay*bx;
    const flip = (cx*N[a0*3] + cy*N[a0*3+1] + cz*N[a0*3+2]) < 0;
    for (let k = 0; k < s.n1 - 1; k++) for (let m = 0; m < s.n2 - 1; m++){
      const a = s.base + k*s.n2 + m, b = a + 1, c = a + s.n2, d = c + 1;
      if (flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
    }
  }
  CL.geo.setIndex(idx);
  CL.idxBuilt = true;
}

const gust = t => 0.55 + 0.45*Math.sin(t*0.37 + 0.9*Math.sin(t*0.11)) ;

const xs = new Float32Array(NU + 1), zs = new Float32Array(NU + 1), al = new Float32Array(NU + 1);
function updateCloth(t, wind, full){
  const c = cur, k = 2*Math.PI/c.lam, ds = W/NU, dv = CL.cfg.dv, Hb = CL.cfg.Hb;
  const g = gust(t), pos = CL.pos, nrm = CL.nrm, nu1 = NU + 1, zf = CL.zf;
  const ww = wind*c.wind;
  for (let j = 0; j <= NV; j++){
    const v = j*dv, vn = Math.min(1, v/H);
    const av = c.amax*full;
    for (let i = 0; i <= NU; i++){
      const s = i*ds;
      const th = k*s + c.wp*Math.sin(0.43*k*s + 1.7 + 0.8*vn) + 0.12*Math.sin(0.19*k*s + 4.0*vn) + 0.25*vn
        + ww*0.42*vn*Math.sin(1.1*t - 1.4*s + 2*vn);
      /* pleat depth wanders across the width; a second, shorter train rides on top */
      const env = 0.92 + 0.08*Math.sin(0.37*k*s + 2.1 + 1.7*vn);
      let a = av*env*(Math.sin(th) + 0.16*Math.sin(2*th + 0.8)) + 0.06*av*Math.sin(2.7*th + 3.0*vn + 0.6) + 0.03*av*Math.sin(5.4*th + 9.0*vn + 1.3);
      al[i] = a > 1.45 ? 1.45 : (a < -1.45 ? -1.45 : a);
    }
    let x = 0, z = 0, zm = 0; xs[0] = 0; zs[0] = 0;
    for (let i = 0; i < NU; i++){
      const am = 0.5*(al[i] + al[i + 1]);
      x += ds*Math.cos(am); z += ds*Math.sin(am); xs[i + 1] = x; zs[i + 1] = z; zm += z;
    }
    zm /= NU; const x0 = 0.5*x;
    const vv = vn*vn, v3 = vn*vn*vn;
    const swing = ww*0.05*Math.sin(0.55*t + 0.4)*Math.pow(vn, 1.5)*(0.5 + g);
    for (let i = 0; i <= NU; i++){
      const s = i*ds, f = zs[i] - zm;
      const bulge = ww*(0.045 + 0.10*g)*Math.sin(Math.PI*s/W)*Math.pow(vn, 1.4);
      const rip = ww*0.012*Math.sin(6.5*s - 2.4*t + 2.1*vn)*vv;
      const o = (j*nu1 + i)*3;
      pos[o] = xs[i] - x0;
      pos[o + 1] = TOP_Y - v + 0.42*f*v3;
      pos[o + 2] = f + bulge + rip + swing;
      zf[j*nu1 + i] = f;
    }
  }
  /* normals: dP/dj × dP/di */
  for (let j = 0; j <= NV; j++){
    const j0 = Math.max(0, j - 1), j1 = Math.min(NV, j + 1);
    for (let i = 0; i <= NU; i++){
      const i0 = Math.max(0, i - 1), i1 = Math.min(NU, i + 1);
      const a = (j*nu1 + i0)*3, b = (j*nu1 + i1)*3, c = (j0*nu1 + i)*3, d = (j1*nu1 + i)*3;
      const ux = pos[b] - pos[a], uy = pos[b+1] - pos[a+1], uz = pos[b+2] - pos[a+2];
      const vx = pos[d] - pos[c], vy = pos[d+1] - pos[c+1], vz = pos[d+2] - pos[c+2];
      let nx = vy*uz - vz*uy, ny = vz*ux - vx*uz, nz = vx*uy - vy*ux;
      const l = Math.hypot(nx, ny, nz) || 1; const o = (j*nu1 + i)*3;
      nrm[o] = nx/l; nrm[o+1] = ny/l; nrm[o+2] = nz/l;
      /* fold AO: valleys (behind the mean) hold darkness, crests stay open; hem gathers a little */
      CL.ao[j*nu1 + i] = 0.62 + 0.38*smooth(-0.075, 0.035, zf[j*nu1 + i])*(1 - 0.15*Math.min(1, vn_(j)));
    }
  }
  /* turned-under edges and the hem's return strip */
  const f = FAB[curFab], rc = f.rc;
  const S = CL.strips;
  const edge = (s, k, m, pi, oi, ni) => {         /* pi: edge vertex, oi: inward neighbour */
    const phi = m/M*0.94*Math.PI, sn = Math.sin(phi), cs = Math.cos(phi);
    let ox = pos[pi*3] - pos[oi*3], oy = pos[pi*3+1] - pos[oi*3+1], oz = pos[pi*3+2] - pos[oi*3+2];
    const ol = Math.hypot(ox, oy, oz) || 1; ox /= ol; oy /= ol; oz /= ol;
    const nx = nrm[ni*3], ny = nrm[ni*3+1], nz = nrm[ni*3+2];
    const i = (s.base + k*s.n2 + m)*3, r = rc*sn, dn = rc*(1 - cs);
    pos[i] = pos[pi*3] + ox*r - nx*dn; pos[i+1] = pos[pi*3+1] + oy*r - ny*dn; pos[i+2] = pos[pi*3+2] + oz*r - nz*dn;
    nrm[i] = nx*cs + ox*sn; nrm[i+1] = ny*cs + oy*sn; nrm[i+2] = nz*cs + oz*sn;
  };
  for (const s of S){
    if (s.kind === 'left') for (let k = 0; k <= NV; k++) for (let m = 0; m <= M; m++) edge(s, k, m, k*nu1, k*nu1 + 1, k*nu1);
    else if (s.kind === 'right') for (let k = 0; k <= NV; k++) for (let m = 0; m <= M; m++) edge(s, k, m, k*nu1 + NU, k*nu1 + NU - 1, k*nu1 + NU);
    else if (s.kind === 'bottom') for (let k = 0; k <= NU; k++) for (let m = 0; m <= M; m++) edge(s, k, m, NV*nu1 + k, (NV - 1)*nu1 + k, NV*nu1 + k);
    else if (s.kind === 'ret') for (let k = 0; k <= NU; k++) for (let m = 0; m <= CL.cfg.RR; m++){
      const src = (NV - m)*nu1 + k, i = (s.base + k*s.n2 + m)*3, off = 2*rc + 0.0002;
      pos[i] = pos[src*3] - nrm[src*3]*off; pos[i+1] = pos[src*3+1] - nrm[src*3+1]*off; pos[i+2] = pos[src*3+2] - nrm[src*3+2]*off;
      nrm[i] = -nrm[src*3]; nrm[i+1] = -nrm[src*3+1]; nrm[i+2] = -nrm[src*3+2];
    }
  }
  /* ao for the strips: copy from their edge row */
  for (const s of S){
    if (s.kind === 'plain') continue;
    for (let kk = 0; kk < s.n1; kk++) for (let m = 0; m < s.n2; m++){
      let src;
      if (s.kind === 'left') src = kk*nu1; else if (s.kind === 'right') src = kk*nu1 + NU;
      else src = NV*nu1 + kk;
      CL.ao[s.base + kk*s.n2 + m] = s.kind === 'ret' ? 0.55*CL.ao[src] : CL.ao[src];
    }
  }
  CL.geo.attributes.position.needsUpdate = true; CL.geo.attributes.normal.needsUpdate = true;
  CL.geo.attributes.aAO.needsUpdate = true;
  if (!CL.idxBuilt) buildIndex();
}
const vn_ = j => Math.min(1, j*CL.cfg.dv/H);

/* ---- fabric tabs over the rod: the top of the cloth is sewn to loops ---- */
const TAB_ACROSS = 6, TAB_ALONG = 16;
{
  const n = N_TAB*TAB_ACROSS*(TAB_ALONG + 1);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n*3), 3).setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n*3), 3).setUsage(THREE.DynamicDrawUsage));
  const uv = new Float32Array(n*2), wear = new Float32Array(n).fill(0.25), ao = new Float32Array(n).fill(0.9), kind = new Float32Array(n).fill(1);
  let q = 0;
  for (let t = 0; t < N_TAB; t++) for (let a = 0; a < TAB_ACROSS; a++) for (let l = 0; l <= TAB_ALONG; l++){
    uv[q*2] = 0.3 + t*0.7 + a*TAB_W/(TAB_ACROSS - 1); uv[q*2 + 1] = 0.02 + l*0.0135; q++;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('aWear', new THREE.BufferAttribute(wear, 1)); g.setAttribute('aAO', new THREE.BufferAttribute(ao, 1));
  g.setAttribute('aKind', new THREE.BufferAttribute(kind, 1));
  const idx = [];
  for (let t = 0; t < N_TAB; t++){
    const b = t*TAB_ACROSS*(TAB_ALONG + 1);
    for (let a = 0; a < TAB_ACROSS - 1; a++) for (let l = 0; l < TAB_ALONG; l++){
      const p = b + a*(TAB_ALONG + 1) + l, q2 = p + 1, r = p + TAB_ALONG + 1, s2 = r + 1;
      idx.push(p, q2, r, q2, s2, r);
    }
  }
  g.setIndex(idx); tabs.geometry = g;
}
function updateTabs(){
  const pos = CL.pos, tp = tabs.geometry.attributes.position.array, nu1 = NU + 1, R = ROD_R + 0.005;
  let q = 0;
  for (let t = 0; t < N_TAB; t++){
    const ic = Math.round(((t + 0.5)/N_TAB)*NU);
    for (let a = 0; a < TAB_ACROSS; a++){
      const i = Math.min(NU, Math.max(0, ic + Math.round((a - (TAB_ACROSS - 1)/2)*TAB_W/(TAB_ACROSS - 1)/(W/NU))));
      const px = pos[i*3], py = pos[i*3+1], pz = pos[i*3+2];
      for (let l = 0; l <= TAB_ALONG; l++){
        const tau = l/TAB_ALONG, beta = -0.30*Math.PI + tau*1.32*Math.PI;
        const cx = px, cy = ROD_Y + R*Math.sin(beta), cz = R*Math.cos(beta);
        const w = smooth(0, 0.34, tau);
        tp[q*3] = px + (cx - px)*w; tp[q*3 + 1] = py + (cy - py)*w; tp[q*3 + 2] = pz + (cz - pz)*w; q++;
      }
    }
  }
  tabs.geometry.attributes.position.needsUpdate = true;
  tabs.geometry.computeVertexNormals();
  /* tabs face outward from the rod; flip normals if the winding pointed in */
  const n = tabs.geometry.attributes.normal.array, mid = ((TAB_ALONG/2)|0), i0 = mid*3;
  if (n[i0 + 1] < 0){ for (let k = 0; k < n.length; k++) n[k] = -n[k]; }
  tabs.geometry.attributes.normal.needsUpdate = true;
}

/* ---- loose warp ends along a raw edge (linen only) ---- */
const FR = { n:520, seeds:null, col:null };
function buildFringe(f){
  const on = f.F > 0;
  fringe.visible = on;
  if (!on) return;
  const r = mulberry(4471), n = FR.n, segs = 3;
  FR.seeds = new Float32Array(n*4);
  for (let i = 0; i < n; i++){ FR.seeds[i*4] = (i + r()*0.8)/n; FR.seeds[i*4 + 1] = 0.014 + 0.028*r();
    FR.seeds[i*4 + 2] = (r() - 0.5); FR.seeds[i*4 + 3] = r()*6.28; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n*segs*2*3), 3).setUsage(THREE.DynamicDrawUsage));
  const c = new Float32Array(n*segs*2*3), base = new THREE.Color(f.dye0).multiplyScalar(0.7);
  for (let i = 0; i < n; i++) for (let s = 0; s < segs; s++) for (let e = 0; e < 2; e++){
    const k = (i*segs + s)*2 + e, fade = 1 - 0.55*((s + e)/segs), tint = 0.75 + 0.5*((i*7919)%13)/13;
    c[k*3] = base.r*fade*tint; c[k*3+1] = base.g*fade*tint; c[k*3+2] = base.b*fade*tint;
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
  const old = fringe.geometry; fringe.geometry = g; old.dispose();
}
function updateFringe(t, wind){
  if (!fringe.visible) return;
  const pos = CL.pos, nrm = CL.nrm, nu1 = NU + 1, a = fringe.geometry.attributes.position.array, segs = 3;
  const Hb = CL.cfg.Hb;
  for (let i = 0; i < FR.n; i++){
    const sd = FR.seeds, u = sd[i*4]*NU, i0 = Math.min(NU - 1, Math.floor(u)), fr = u - i0;
    const A = ((NV)*nu1 + i0)*3, B = A + 3, Cc = ((NV - 2)*nu1 + i0)*3;
    let px = pos[A] + (pos[B] - pos[A])*fr, py = pos[A+1] + (pos[B+1] - pos[A+1])*fr, pz = pos[A+2] + (pos[B+2] - pos[A+2])*fr;
    let dx = pos[A] - pos[Cc], dy = pos[A+1] - pos[Cc+1], dz = pos[A+2] - pos[Cc+2];
    const dl = Math.hypot(dx, dy, dz) || 1; dx /= dl; dy /= dl; dz /= dl;
    const L = sd[i*4 + 1]/segs, ph = sd[i*4 + 3], ws = wind*0.006*Math.sin(t*2.0 + ph);
    for (let s = 0; s < segs; s++){
      const o = (i*segs + s)*6;
      a[o] = px; a[o+1] = py; a[o+2] = pz;
      const kx = sd[i*4 + 2]*0.012*(s + 1)/segs;
      dx += kx*0.5 + ws; dz += ws*0.7 + 0.03; dy -= 0.05;
      const l2 = Math.hypot(dx, dy, dz) || 1; dx /= l2; dy /= l2; dz /= l2;
      px += dx*L; py += dy*L; pz += dz*L;
      a[o+3] = px; a[o+4] = py; a[o+5] = pz;
    }
  }
  fringe.geometry.attributes.position.needsUpdate = true;
}

/* ============================================================ *
 *  The room: rod, wall, floor, paper window, lights, small studio env
 * ============================================================ */
function noiseCanvas(sz, base, amp, freq, seed){
  const c = document.createElement('canvas'); c.width = c.height = sz; const g = c.getContext('2d');
  const img = g.createImageData(sz, sz), r = mulberry(seed), G = 128, gr = new Float32Array(G*G);
  for (let i = 0; i < gr.length; i++) gr[i] = r();
  /* period P = the octave's frequency, so the tile wraps without a seam */
  const sample = (x, y, P) => { const X = Math.floor(x), Y = Math.floor(y), fx = x - X, fy = y - Y;
    const u = fx*fx*(3 - 2*fx), v = fy*fy*(3 - 2*fy), X1 = (X + 1)%P, Y1 = (Y + 1)%P, X0 = X%P, Y0 = Y%P,
      a = gr[Y0*G + X0], b = gr[Y0*G + X1], c2 = gr[Y1*G + X0], d = gr[Y1*G + X1];
    return (a + (b - a)*u) + ((c2 + (d - c2)*u) - (a + (b - a)*u))*v; };
  for (let y = 0; y < sz; y++) for (let x = 0; x < sz; x++){
    let n = 0, a = 0.5, fq = freq; for (let o = 0; o < 4; o++){ n += a*sample(x/sz*fq, y/sz*fq, fq); a *= 0.5; fq *= 2; }
    const v = Math.max(0, Math.min(255, base + (n - 0.47)*amp)), i = (y*sz + x)*4;
    img.data[i] = v*1.0; img.data[i+1] = v*0.92; img.data[i+2] = v*0.80; img.data[i+3] = 255;
  }
  g.putImageData(img, 0, 0); return c;
}
const plaster = new THREE.CanvasTexture(noiseCanvas(512, 200, 30, 3, 91));
plaster.colorSpace = THREE.SRGBColorSpace; plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(3, 2); plaster.anisotropy = 4;
const wall = new THREE.Mesh(new THREE.PlaneGeometry(10, 6),
  new THREE.MeshStandardMaterial({map:plaster, roughness:0.92, color:0xffffff}));
wall.position.set(0, 0.6, -0.78); wall.receiveShadow = true; scene.add(wall);
const floorTex = new THREE.CanvasTexture(noiseCanvas(512, 30, 55, 2, 17));
floorTex.colorSpace = THREE.SRGBColorSpace; floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping; floorTex.repeat.set(4, 2);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshStandardMaterial({map:floorTex, roughness:0.6, color:0xc89a6a}));
floor.rotation.x = -Math.PI/2; floor.position.set(0, TOP_Y - H - 0.012, 2.2); floor.receiveShadow = true; scene.add(floor);

const woodTex = new THREE.CanvasTexture(noiseCanvas(256, 60, 90, 2, 5));
woodTex.colorSpace = THREE.SRGBColorSpace; woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping; woodTex.repeat.set(6, 1);
/* trilho varão suíço: perfil de alumínio branco preso no teto, dentro de uma sanca com LED */
const rodMat = new THREE.MeshStandardMaterial({color:0xeeeeea, roughness:0.35, metalness:0.25});
const CEIL_Y = ROD_Y + 0.035;
const rod = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.03, 0.045), rodMat);
rod.position.set(0, ROD_Y + 0.02, 0); rod.castShadow = rod.receiveShadow = true; scene.add(rod);
const ceilMat = new THREE.MeshStandardMaterial({map:plaster, color:0xf3eee6, roughness:0.95});
const ceil = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), ceilMat);
ceil.rotation.x = Math.PI/2; ceil.position.set(0, CEIL_Y + 0.14, 2.75); ceil.receiveShadow = true; scene.add(ceil);
const cove = new THREE.Mesh(new THREE.PlaneGeometry(10, 0.53), ceilMat);
cove.rotation.x = Math.PI/2; cove.position.set(0, CEIL_Y, -0.515); scene.add(cove);
const lip = new THREE.Mesh(new THREE.BoxGeometry(10, 0.14, 0.02), ceilMat);
lip.position.set(0, CEIL_Y + 0.07, -0.25); lip.receiveShadow = true; scene.add(lip);
const led = new THREE.Mesh(new THREE.BoxGeometry(10, 0.012, 0.012), new THREE.MeshBasicMaterial({color:0xffd9a0}));
led.position.set(0, CEIL_Y - 0.004, -0.27); scene.add(led);
const ledGlow = new THREE.PointLight(0xffc98a, 0.9, 3.2, 1.6); ledGlow.position.set(0, CEIL_Y - 0.05, -0.2); scene.add(ledGlow);

/* the paper window: warm glow, kumiko bars, the source of the backlight */
const winGroup = new THREE.Group(); winGroup.position.set(0, 0.12, -0.765); scene.add(winGroup);
const paperCv = noiseCanvas(256, 235, 40, 6, 33);
const paperTex = new THREE.CanvasTexture(paperCv); paperTex.colorSpace = THREE.SRGBColorSpace;
const skyCv=document.createElement('canvas');skyCv.width=64;skyCv.height=256;{const g=skyCv.getContext('2d'),gr=g.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#8cc2f0');gr.addColorStop(.7,'#e9f3fb');gr.addColorStop(1,'#fff4dc');g.fillStyle=gr;g.fillRect(0,0,64,256);}
const paperTex2=new THREE.CanvasTexture(skyCv);paperTex2.colorSpace=THREE.SRGBColorSpace;
const winMat = new THREE.MeshBasicMaterial({map:paperTex2, color:0xffffff});
const win = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.85), winMat); winGroup.add(win);
const barMat = new THREE.MeshStandardMaterial({color:0xf4efe6, roughness:0.7});
{const b=new THREE.Mesh(new THREE.BoxGeometry(0.03,1.85,0.03),barMat);b.position.set(0,0,0.012);winGroup.add(b);}
{const b=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.03,0.03),barMat);b.position.set(0,0.2,0.012);winGroup.add(b);}
for (const sx of [-1, 1]){ const b = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.95, 0.05), barMat); b.position.set(sx*1.12, 0, 0.02); winGroup.add(b); }
for (const sy of [-1, 1]){ const b = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.06, 0.05), barMat); b.position.set(0, sy*0.95, 0.02); winGroup.add(b); }

/* lights: warm key with shadows, cool low fill, the window as a warm back light */
/* a spot, not a sun: the pool of light falls off into a dark room, like the workshop */
const key = new THREE.SpotLight(0xffd0a0, 3.0, 0, 0.44, 0.9, 0);
key.position.set(0.8, 1.6, 5.2); key.target.position.set(0.1, 0.05, 0);
key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.near = 3; key.shadow.camera.far = 11;
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.012; key.shadow.radius = 3;
scene.add(key, key.target);
const fill = new THREE.DirectionalLight(0x8fa4cc, 1.0); fill.position.set(3.2, 0.4, 3.4); scene.add(fill);
const back = new THREE.DirectionalLight(0xffb070, 1.2); back.position.copy(U.uBackDir.value).multiplyScalar(5); scene.add(back);

{ /* a small studio for reflections: warm softbox left, dim cool right, dark room */
  const env = new THREE.Scene();
  const room = new THREE.Mesh(new THREE.BoxGeometry(14, 10, 14), new THREE.MeshBasicMaterial({color:0x0c0907, side:THREE.BackSide})); env.add(room);
  const card = (w, h, p, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color:new THREE.Color(c[0], c[1], c[2]), side:THREE.DoubleSide}));
    m.position.set(...p); m.lookAt(0, 0, 0); env.add(m); };
  card(4, 5, [-5, 2, 4], [1.5, 1.1, 0.7]); card(2, 4, [5, 1, 3], [0.26, 0.33, 0.45]);
  card(6, 2, [0, 5.5, 0], [0.4, 0.36, 0.3]); card(6, 6, [0, -4, 0], [0.1, 0.07, 0.04]);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(env, 0.03, 0.1, 40).texture; pm.dispose();
  scene.environmentIntensity = 0.42;
  scene.add(new THREE.HemisphereLight(0x9aa6c0, 0x3a2a1c, 0.3));
}

/* ============================================================ *
 *  State, controls, camera
 * ============================================================ */
let gustP = 0, lastX = null;
const state = { model:'wave', fab:'linen', wind:0.18, full:1, back:0.85, layer:'full', macro:false, open:0 };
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
const MODEL = { wave:{}, prega:{lam:0.30, wp:0.9, amax:0.95} };
function stepCur(f0, dt){ const f = Object.assign({}, f0, MODEL[state.model] || {});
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
  const sx = 0.8*(1 - 0.55*k); const isCloth = state.model === 'wave' || state.model === 'prega'; drape.visible = drapeR.visible = isCloth; if (typeof updBlind === 'function') updBlind(k, isCloth);
  drape.scale.x = sx; drapeR.scale.x = -sx; drape.position.x = -0.66 - 0.62*k + (0.66 - sx)*0; const off = 0.56 + 0.72*k; drape.position.x = -off; drapeR.position.x = off; drapeR.position.z = 0.045;
  const g = document.getElementById('cxLight'); const tv = Math.round(room*100) + '%'; if (g && g.__v !== tv){ g.__v = tv; g.textContent = tv; }
}
const $ = id => document.getElementById(id);
function pick(btn){ const grp = btn.parentElement; [].forEach.call(grp.children, b => b.setAttribute('aria-pressed', b === btn)); }
document.querySelectorAll('[data-fab]').forEach(el => el.addEventListener('click', () => {
  pick(el); state.fab = el.dataset.fab; applyFabricTarget(el.dataset.fab); dirty = true;
  const n = $('cxNote'); if (n) n.textContent = el.dataset.note || '';
  if (RM) snapCur(FAB[el.dataset.fab]);
}));
host.addEventListener('pointermove', e => { if (lastX !== null) gustP = Math.min(1.8, gustP + Math.abs(e.clientX - lastX)*0.012); lastX = e.clientX; });
host.addEventListener('pointerleave', () => { lastX = null; });
const ob = $('cxOpen'); if (ob) ob.addEventListener('click', () => { frame.kick = performance.now(); state.open = state.open > 0.5 ? 0 : 1; ob.textContent = state.open ? 'Fechar a cortina' : 'Abrir a cortina'; ob.setAttribute('aria-pressed', !!state.open); if (RM) openK = state.open; dirty = true; });
let dirty = true, macroK = 0, aspect = 1, dpr = 1;
function resize(){
  const w = Math.max(1, host.clientWidth || 1200), h = Math.max(1, host.clientHeight || 800);
  aspect = w/h;
  renderer.setPixelRatio(dpr); renderer.setSize(w, h, false);
  camera.aspect = aspect; camera.updateProjectionMatrix(); dirty = true;
}
new ResizeObserver(resize).observe(host); addEventListener('resize', resize);

const macroPos = new THREE.Vector3(), rake = new THREE.Vector3(0.20, 0.10, 0), camW = new THREE.Vector3(), camL = new THREE.Vector3(), tgt = new THREE.Vector3(), mp = new THREE.Vector3(), mn = new THREE.Vector3();
function placeCamera(t){
  const half = Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
  const dist = Math.max(5.6, 1.95/(half*aspect));
  const portrait = aspect < 0.9;
  const sway = RM ? 0 : Math.sin(t*0.12)*0.07;
  camW.set(Math.sin(sway + 0.05)*dist, 0.02 + (portrait ? -0.05 : 0.0), Math.cos(sway + 0.05)*dist);
  camL.set(0, -0.02 + (portrait ? 0.16 : 0), 0);
  /* macro: hover 0.34 m off a fold crest, raked so the sheen runs across the threads */
  const i = Math.round(NU*0.58), j = Math.round(NV*0.5), o = (j*(NU + 1) + i)*3;
  mp.set(CL.pos[o], CL.pos[o + 1], CL.pos[o + 2]); mn.set(CL.nrm[o], CL.nrm[o + 1], CL.nrm[o + 2]);
  const k = macroK*macroK*(3 - 2*macroK);
  macroPos.copy(mp).addScaledVector(mn, 0.36).add(rake);
  camera.position.lerpVectors(camW, macroPos, k);
  tgt.lerpVectors(camL, mp, k);
  camera.lookAt(tgt);
}

/* ============================================================ */

let tSim = RM ? 7.3 : 0, last = 0, clothMs = 0, frames = 0, acc = 0, fpsAvg = 60, running = true;
function frame(now){
  if (!running) return;
  requestAnimationFrame(frame);
  if (RM && !dirty) return;
  if (now - last < 14) return;
  const busy = Math.abs(state.open - openK) > 0.001 || gustP > 0.02 || dirty || true;
  if (!busy) { last = now; return; }
  let dt = Math.min(0.05, (now - last)/1000 || 0.016); last = now;
  if (!RM) tSim += dt;
  step(dt, now);
}
function step(dt, now){
  const f = FAB[state.fab];
  if (RM) snapCur(f); else stepCur(f, dt);
  if (!RM) { const tn = performance.now(), rdt = Math.min(0.25, (tn - (step.lt || tn))/1000); step.lt = tn; const d = state.open - openK, sp = 0.4*rdt; openK += Math.abs(d) < sp ? d : Math.sign(d)*sp; } else openK = state.open;
  if (!RM) macroK += ((state.macro ? 1 : 0) - macroK)*(1 - Math.exp(-dt*2.6));
  else macroK = state.macro ? 1 : 0;
  const c0 = performance.now();
  const wnd = state.wind + gustP, fl = state.full + 0.5*openK*openK*(3 - 2*openK); gustP *= Math.exp(-dt*1.2);
  if (drape.visible) updateCloth(tSim, wnd, fl); if ((step.n = (step.n||0) + 1) % 10 === 0) renderer.shadowMap.needsUpdate = true; cloth2.geometry = cloth.geometry; updateTabs(); updateFringe(tSim, wnd);
  clothMs += (performance.now() - c0 - clothMs)*0.05;
  pushMaterial(); placeCamera(tSim);
  renderer.render(scene, camera); dirty = false;
  /* resolution governor: sustained slow frames give back device pixels, never below 1 */
  if (!RM){ acc += dt; frames++;
    if (frames === 60){ const ms = acc/frames*1000; fpsAvg = 1000/ms; acc = 0; frames = 0;
      /* governor off for recording */
    } }
}
new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !running){ running = true; last = performance.now(); requestAnimationFrame(frame); } else if (!v) running = false; }).observe(host);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) running = false; else { running = true; last = performance.now(); requestAnimationFrame(frame); }
});

/* boot: bake the weaves off the first frame, then show */
resize();
snapCur(FAB.linen);
for (const n of ['voil', 'black']) WEAVES[n] = bakeWeave(FAB[n], {voil:2202, black:3303}[n]);
applyFabricTarget('linen');
step(0.016, performance.now());
step(0.016, performance.now());
document.documentElement.classList.add('gl-on');
requestAnimationFrame(t => { last = t; requestAnimationFrame(frame); });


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
  if (!BL.rods){ BL.rods=[]; scene.traverse(o => { if (o.material === rodMat) BL.rods.push(o); }); }
  BL.rods.forEach(o => o.visible = isCloth);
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

canvas.style.cursor = 'pointer'; canvas.addEventListener('click', () => { const o = $('cxOpen'); if (o) o.click(); });
frame.kick = performance.now();
document.getElementById('cx').addEventListener('click', () => { frame.kick = performance.now(); }, true);
host.addEventListener('pointermove', () => { frame.kick = Math.max(frame.kick, performance.now() - 1500); });
