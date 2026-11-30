// VR for The Every Body Exhibit (WebXR). First version, written 2026-11-29 and NOT yet tried in a headset.
// Shows the body life-size, standing on your floor about 1.3 m in front of you. You can walk around it.
//   Thumbstick left/right: turn the body.   Thumbstick forward/back: bring it closer or push it away.
//   Trigger: step through body-system views.   Grip: switch between Glow and Solid.
// The learning card is not drawn in VR yet.
(async () => {
  const bar = document.getElementById('top'); if (!bar) return;
  const b = document.createElement('button'); b.id = 'bVR'; bar.appendChild(b);
  let ok = false; try { ok = !!navigator.xr && await navigator.xr.isSessionSupported('immersive-vr') } catch (e) { }
  b.textContent = ok ? 'Enter VR' : 'VR: no headset found'; b.disabled = !ok; if (!ok) { b.style.opacity = .5; return }
  const PRESETS = [null, ['skin', 'skeletal'], ['skin', 'skeletal', 'cardiovascular'], ['skin', 'skeletal', 'digestive', 'respiratory', 'urinary', 'lymphoid'],
    ['skin', 'skeletal', 'nervous_central', 'nervous_peripheral'], ['skin', 'muscular', 'skeletal']];
  b.onclick = async () => {
    try {
      await gl.makeXRCompatible();
      const s = await navigator.xr.requestSession('immersive-vr', { optionalFeatures: ['local-floor'] });
      s.updateRenderState({ baseLayer: new XRWebGLLayer(s, gl) });
      let ref, fy = 0; try { ref = await s.requestReferenceSpace('local-floor') } catch (e) { ref = await s.requestReferenceSpace('local'); fy = -1.6 }
      let yaw = Math.PI, dz = -1.3, preset = 0; const was = {};
      window.XRV_ACTIVE = true;
      const setPreset = () => { const p = PRESETS[preset]; for (const k of ORDER) S.sysOn[k] = p ? p.includes(k) : true; S.select = null; S.isolate = false };
      const onFrame = (time, fr) => {
        s.requestAnimationFrame(onFrame);
        const pose = fr.getViewerPose(ref); if (!pose) return;
        for (const src of s.inputSources) { const gp = src.gamepad; if (!gp) continue; const h = src.handedness || 'x';
          const ax = gp.axes.length >= 4 ? gp.axes[2] : (gp.axes[0] || 0), ay = gp.axes.length >= 4 ? gp.axes[3] : (gp.axes[1] || 0);
          if (Math.abs(ax) > .25) yaw += ax * .03; if (Math.abs(ay) > .25) dz = Math.max(-3.5, Math.min(-.4, dz + ay * .02));
          const t0 = !!(gp.buttons[0] && gp.buttons[0].pressed), t1 = !!(gp.buttons[1] && gp.buttons[1].pressed), w = was[h] || {};
          if (t0 && !w.t0) { preset = (preset + 1) % PRESETS.length; setPreset() }
          if (t1 && !w.t1) S.mode = S.mode === 'glow' ? 'solid' : 'glow';
          was[h] = { t0, t1 } }
        const layer = s.renderState.baseLayer; gl.bindFramebuffer(gl.FRAMEBUFFER, layer.framebuffer);
        gl.clearColor(.02, .015, .035, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        const c = Math.cos(yaw), sn = Math.sin(yaw), M = [c, 0, -sn, 0, 0, 1, 0, 0, sn, 0, c, 0, 0, fy, dz, 1];
        for (const v of pose.views) { const vpt = layer.getViewport(v); gl.viewport(vpt.x, vpt.y, vpt.width, vpt.height);
          const e = v.transform.position, dx = e.x, dy = e.y - fy, dzz = e.z - dz;
          window.XRV = { vp: mul(mul(v.projectionMatrix, v.transform.inverse.matrix), M), eye: [c * dx - sn * dzz, dy, sn * dx + c * dzz] };
          draw(time / 1000, false) }
      };
      s.addEventListener('end', () => { window.XRV = null; window.XRV_ACTIVE = false; gl.bindFramebuffer(gl.FRAMEBUFFER, null); buildSystems(); buildList(); ui() });
      s.requestAnimationFrame(onFrame);
    } catch (e) { b.textContent = 'VR could not start: ' + e.message }
  };
})();
