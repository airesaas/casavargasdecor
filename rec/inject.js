(function () {
  // virtual clock: the curtain advances exactly 1/60 s per recorded frame, whatever the machine speed
  let vt = 1000; const q = [];
  const realNow = performance.now.bind(performance);
  performance.now = () => vt;
  window.requestAnimationFrame = cb => { q.push(cb); return q.length; };
  window.__tick = () => { vt += 1000 / 60; const c = q.splice(0); c.forEach(f => f(vt)); };
  const W = 1920, H = 840, FPS = 60, HALF = 210; // 3.5 s open + 3.5 s close
  const css = document.createElement('style');
  css.textContent = `#cx{position:fixed!important;left:0!important;top:0!important;width:${W}px!important;height:${H}px!important;z-index:99999!important;margin:0!important}#cx>*:not(canvas){display:none!important}html,body{overflow:hidden!important}`;
  document.documentElement.appendChild(css);
  const log = m => fetch('/log', { method: 'POST', body: String(m) });
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function ticks(n) { for (let i = 0; i < n; i++) { __tick(); if (i % 20 === 0) await wait(0); } }
  async function clip(model, fab) {
    document.querySelector(`[data-model="${model}"]`).click();
    document.querySelector(`[data-fab="${fab}"]`).click();
    const ob = document.getElementById('cxOpen');
    if (ob.getAttribute('aria-pressed') === 'true') ob.click();
    await ticks(420); // settle closed
    const canvas = document.querySelector('#cx canvas');
    const muxer = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: W, height: H, frameRate: FPS }, fastStart: 'in-memory' });
    const enc = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: e => log('ENC ' + e) });
    enc.configure({ codec: 'avc1.640028', width: W, height: H, bitrate: 12_000_000, framerate: FPS, latencyMode: 'quality' });
    const light = document.getElementById('cxLight');
    const closedLight = light ? light.textContent : '';
    for (let i = 0; i < HALF * 2; i++) {
      if (i === 0 || i === HALF) ob.click();
      __tick();
      const vf = new VideoFrame(canvas, { timestamp: Math.round(i * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
      enc.encode(vf, { keyFrame: i % 15 === 0 }); vf.close();
      while (enc.encodeQueueSize > 8) await wait(5);
      if (i % 20 === 0) await wait(0);
    }
    await enc.flush(); muxer.finalize();
    await fetch('/save?n=' + model + '-' + fab, { method: 'POST', body: muxer.target.buffer });
    return closedLight;
  }
  window.addEventListener('load', async () => {
    try {
      const sup = await VideoEncoder.isConfigSupported({ codec: 'avc1.640028', width: W, height: H, bitrate: 12_000_000 });
      log('avc supported ' + sup.supported);
      document.getElementById('cx').scrollIntoView();
      for (let k = 0; k < 400 && !document.querySelector('#cx canvas'); k++) await wait(50);
      await wait(1500);
      const only = new URLSearchParams(location.search).get('only');
      const meta = {};
      for (const m of ['wave', 'prega', 'rolo', 'romana', 'horiz']) for (const f of ['linen', 'voil', 'black']) {
        if (only && only !== m + '-' + f) continue; if (new URLSearchParams(location.search).get('skip') === '1' && m + '-' + f === 'wave-linen') continue; const LIST=(new URLSearchParams(location.search).get('list')||'').split(',').filter(Boolean); if (LIST.length && !LIST.includes(m + '-' + f)) continue;
        const t0 = realNow(); meta[m + '-' + f] = await clip(m, f); log(m + '-' + f + ' ' + Math.round(realNow() - t0) + 'ms');
      }
      await fetch('/done', { method: 'POST', body: JSON.stringify(meta) });
    } catch (e) { log('ERR ' + e.stack); }
  });
})();
