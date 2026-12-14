/* Cortina em vídeo: cada combinação modelo+tecido é um vídeo pré-gravado do 3D.
   0 – 2,5 s abre, 2,5 – 5 s fecha. Dois <video> se alternam para trocar sem piscar. */
(function () {
  var host = document.getElementById('cx'); if (!host) return;
  var HALF = 3.5, END = 6.98;
  var LIGHT = window.CX_LIGHT || {};
  var old = document.getElementById('gl'); if (old) old.remove();
  var stage = document.createElement('div'); stage.className = 'cxstage'; var tx = host.querySelector('.txt'); (tx ? tx.parentNode : host).insertBefore(stage, tx ? tx.nextSibling : host.firstChild);
  function mk() {
    var v = document.createElement('video');
    v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto';
    v.addEventListener('timeupdate', function () { if (v !== cur || v.paused) return; var s = st.open ? HALF : END; if (v.currentTime >= s - 0.02) { v.pause(); if (v.currentTime > s) v.currentTime = s - 0.01; setLight(st.open ? 1 : 0); } });
    v.className = 'cxv'; stage.appendChild(v); return v;
  }
  var A = mk(), B = mk(), cur = A;
  var st = { model: 'wave', fab: 'linen', open: true };
  var lightEl = document.getElementById('cxLight'), note = document.getElementById('cxNote'), ob = document.getElementById('cxOpen');
  function src(m, f) { return 'vid/c/' + m + '-' + f + '.mp4'; }
  function closedLight() { var s = LIGHT[st.model + '-' + st.fab]; return s ? parseInt(s, 10) : (st.fab === 'black' ? 4 : st.fab === 'voil' ? 78 : 42); }
  function setLight(k) { if (lightEl) { var v = Math.round(closedLight() + (100 - closedLight()) * k) + '%'; if (lightEl.textContent !== v) lightEl.textContent = v; } }
  function prog() { var t = cur.currentTime; var p = Math.min(1, (t <= HALF ? t : t - HALF) / (HALF * 0.714)); var k = t <= HALF ? p : 1 - p; return k * k * (3 - 2 * k); }
  var raf = 0;
  function watch() {
    setLight(prog());
    var stopAt = st.open ? HALF : END;
    if (cur.currentTime >= stopAt - 0.02) { cur.pause(); raf = 0; return; }
    raf = requestAnimationFrame(watch);
  }
  function play() {
    var p = cur.play(); if (p && p.catch) p.catch(function () {});
    if (!raf) raf = requestAnimationFrame(watch);
  }
  function toggle() {
    st.open = !st.open;
    ob.textContent = st.open ? 'Fechar a cortina' : 'Abrir a cortina'; ob.setAttribute('aria-pressed', st.open);
    cur.currentTime = st.open ? 0.001 : HALF + 0.001;   // cada clique faz o movimento inteiro
    play();
  }
  function swap() {
    var nxt = cur === A ? B : A;
    var t = st.open ? HALF - 0.04 : 0.001;
    nxt.src = src(st.model, st.fab);
    var done = false;
    function show() { if (done) return; done = true; nxt.classList.add('on'); cur.classList.remove('on'); cur.pause(); cur = nxt; setLight(st.open ? 1 : 0); }
    nxt.addEventListener('loadeddata', function () { nxt.currentTime = t; }, { once: true });
    nxt.addEventListener('seeked', show, { once: true });
    nxt.load();
  }
  function pick(el) { host.querySelectorAll('[data-model]').forEach(function (b) { if (b !== ob) b.setAttribute('aria-pressed', b === el); }); if (note && el.dataset.note) note.textContent = el.dataset.note; }
  host.querySelectorAll('[data-model]').forEach(function (el) { el.addEventListener('click', function () { pick(el); st.model = el.dataset.model; st.fab = el.dataset.f || 'linen'; swap(); }); });
  host.querySelectorAll('[data-fab]').forEach(function (el) { el.addEventListener('click', function () { pick(el); st.fab = el.dataset.fab; swap(); }); });
  ob.addEventListener('click', toggle);
  A.addEventListener('click', toggle); B.addEventListener('click', toggle);
  // primeiro vídeo
  A.src = src(st.model, st.fab); A.classList.add('on');
  A.addEventListener('loadeddata', function () { A.currentTime = HALF - 0.04; setLight(1); }, { once: true });
  document.documentElement.classList.add('gl-on');
  // pré-carrega os outros tecidos do modelo atual quando a seção aparece
  new IntersectionObserver(function (es, io) { if (!es[0].isIntersecting) return; io.disconnect();
    ['voil', 'black'].forEach(function (f) { var l = document.createElement('link'); l.rel = 'preload'; l.as = 'video'; l.href = src('wave', f); document.head.appendChild(l); });
  }).observe(host);
})();
