/* Regalos 5 al 9 */
(function(){
const st = document.createElement("style");
st.textContent = `
.fx{display:block;width:min(100%,52vh);aspect-ratio:3/4;margin:0 auto;border-radius:6px;touch-action:manipulation;
  background:radial-gradient(1px 1px at 20% 15%,#fff,transparent),radial-gradient(1px 1px at 70% 25%,#fff,transparent),radial-gradient(1.5px 1.5px at 45% 8%,#fff,transparent),radial-gradient(1px 1px at 85% 60%,#fff8,transparent),radial-gradient(ellipse at 50% 100%,#2a1b4d,#080c26 75%)}
.hint{font-size:.9rem;text-align:center;opacity:.8;margin:8px 0 0}
.xt{text-align:center;font-size:1rem;margin:6px 4px 10px;line-height:1.35}
.xt.big{font-family:var(--fest);font-weight:700;font-size:1.5rem;color:var(--gold);line-height:1.2}
.sbox{position:relative;margin:8px auto;border:8px solid #8a5a2b;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.5),inset 0 0 0 2px #5b3a1a;overflow:hidden;background:#a47c48;touch-action:none}
.sbox .em{position:absolute;font-size:24px;line-height:1;transform:translate(-50%,-50%)}
.sbox .ph{position:absolute;background:#fff;padding:5px;box-shadow:0 3px 8px rgba(0,0,0,.5);line-height:0;transform:translate(-50%,-50%) rotate(var(--r))}
.paper .sbox .ph img{display:block;width:100%;height:auto;padding:0;margin:0;background:none;box-shadow:none;transform:none;user-select:none;-webkit-user-drag:none}
.sbox .ph.found{animation:pop .5s;box-shadow:0 0 0 2px var(--gold),0 0 16px 4px rgba(242,207,115,.85)}
@keyframes pop{50%{transform:translate(-50%,-50%) rotate(var(--r)) scale(1.18)}}
.sbox canvas{position:absolute;left:0;top:0;cursor:grab;touch-action:none}
.lb{position:fixed;inset:0;z-index:60;background:rgba(5,10,25,.93);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;cursor:pointer}
.lb img{max-width:94vw;max-height:80vh;border:6px solid #fff3d6;border-radius:6px;box-shadow:0 10px 40px #000}
.lb p{color:#fff3d6;font-size:.95rem;opacity:.8}
.gl{margin:10px 0}.gl span{display:block;font-size:.95rem;margin-bottom:4px}
.bar{position:relative;height:28px;border-radius:14px;background:rgba(255,255,255,.14);overflow:hidden}
.bar i{display:block;height:100%;width:0;border-radius:14px}
.bar.m i{background:linear-gradient(90deg,#ff8fb3,#d62128)}
.bar.u i{background:linear-gradient(90deg,#ffe08a,#ff6b9d)}
.bar b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.9rem;text-shadow:0 1px 2px #000}
.tapbtn{display:block;width:100%;height:150px;margin:14px 0 6px;border:0;border-radius:20px;background:var(--red);color:#fff;font-family:var(--fest);font-weight:700;font-size:1.7rem;
  box-shadow:0 6px 0 var(--red-d);touch-action:manipulation;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer}
.tapbtn:active{transform:translateY(4px);box-shadow:0 2px 0 var(--red-d)}
.tapbtn:disabled{opacity:.6}
.fl{display:block;width:100%;max-height:66vh;border-radius:8px}
.fl .tw{fill:#fff;animation:tw 2.6s infinite}
.fl .cl{fill:#fff;opacity:.17;animation:drift 20s linear infinite}
.fl .wd{stroke:#fff;stroke-opacity:.35;stroke-width:2;stroke-linecap:round;animation:wind 1.6s linear infinite}
.fl .fly{animation:bob 3.2s ease-in-out infinite;transform-origin:200px 250px}
.fl .lk{animation:flutter 1.3s ease-in-out infinite}
.fl .ht{animation:trail 2.6s ease-out infinite}
@keyframes tw{50%{opacity:.2}}
@keyframes drift{from{transform:translateX(470px)}to{transform:translateX(-170px)}}
@keyframes wind{from{transform:translateX(440px)}to{transform:translateX(-120px)}}
@keyframes bob{0%,100%{transform:translateY(0) rotate(-3deg)}50%{transform:translateY(-12px) rotate(2deg)}}
@keyframes flutter{0%,100%{transform:rotate(-5deg)}50%{transform:rotate(9deg)}}
@keyframes trail{from{transform:translate(0,0) scale(1);opacity:.95}to{transform:translate(-120px,16px) scale(.3);opacity:0}}
.dt{display:block;width:min(100%,56vh);aspect-ratio:1;margin:0 auto;border-radius:12px;touch-action:manipulation;cursor:crosshair;-webkit-tap-highlight-color:transparent;
  background:radial-gradient(ellipse at 50% 100%,#2a1b4d,#080c26 78%)}
.dtbtn{margin-top:10px}
@media(prefers-reduced-motion:reduce){.fl *{animation:none!important}}
`;
document.head.append(st);

const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
const R = Math.random;
window.EXTRAS = {};

/* ============ 5 · FUEGOS ARTIFICIALES ============ */
EXTRAS[5] = function(box){
  const WORDS = ["Te amo","Eres la mejor","Eres el amor de mi vida","Me gustas","Eres adorable","Me enorgulleces","Eres preciosa","Eres muy 67","Te amo mi vida hermosa"];
  if (matchMedia("(prefers-reduced-motion: reduce)").matches){
    WORDS.forEach(w => box.append(h("p", "xt big", w)));
    return () => {};
  }
  const W = 600, H = 800, cv = h("canvas", "fx");
  cv.width = W; cv.height = H;
  box.append(cv, h("p", "hint", "Toca el cielo para lanzar más fuegos ✨"));
  const cx = cv.getContext("2d");
  const off = document.createElement("canvas"); off.width = W; off.height = H;
  const oc = off.getContext("2d");
  const COLORS = ["#ffd24a","#ff6b9d","#ffffff","#7be0ff","#c9a2ff","#ff8a5c"];
  const pick = a => a[Math.floor(R() * a.length)];
  const FONT = s => `700 ${s}px "Mountains of Christmas",Georgia,serif`;

  function textPts(txt){
    const maxW = W * .86;
    let size = 110, lines;
    const wrap = () => {
      const out = []; let cur = "";
      txt.split(" ").forEach(w => {
        const t = cur ? cur + " " + w : w;
        if (cur && oc.measureText(t).width > maxW){ out.push(cur); cur = w; } else cur = t;
      });
      out.push(cur); return out;
    };
    do {
      oc.font = FONT(size); lines = wrap();
      if (lines.length <= 3 && lines.every(l => oc.measureText(l).width <= maxW)) break;
      size -= 4;
    } while (size > 28);
    oc.clearRect(0, 0, W, H); oc.fillStyle = "#fff"; oc.textAlign = "center"; oc.textBaseline = "middle"; oc.font = FONT(size);
    const lh = size * 1.12, y0 = H / 2 - lh * lines.length / 2 + lh / 2;
    lines.forEach((l, i) => oc.fillText(l, W / 2, y0 + i * lh));
    const d = oc.getImageData(0, 0, W, H).data, step = size > 70 ? 5 : size > 45 ? 4 : 3;
    let pts = [];
    for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (d[(y * W + x) * 4 + 3] > 140) pts.push([x - W / 2, y - H / 2]);
    if (pts.length > 1400){ const k = 1400 / pts.length; pts = pts.filter(() => R() < k); }
    return pts;
  }

  const SH = {
    corazon: () => { const a = []; for (let k = 0; k < 2; k++) for (let i = 0; i < 90; i++){ const t = i / 90 * 6.2832, s = k ? .55 : 1; a.push([s * 16 * Math.sin(t) ** 3 / 17, -s * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17]); } return a; },
    estrella: () => { const P = [], a = []; for (let i = 0; i < 10; i++){ const r = i % 2 ? .42 : 1, t = -Math.PI / 2 + i * Math.PI / 5; P.push([r * Math.cos(t), r * Math.sin(t)]); }
      for (let i = 0; i < 10; i++){ const p = P[i], q = P[(i + 1) % 10]; for (let j = 0; j < 12; j++) a.push([p[0] + (q[0] - p[0]) * j / 12, p[1] + (q[1] - p[1]) * j / 12]); } return a; },
    infinito: () => Array.from({length: 140}, (_, i) => { const t = i / 140 * 6.2832, d = 1 + Math.sin(t) ** 2; return [1.4 * Math.cos(t) / d, 1.4 * Math.sin(t) * Math.cos(t) / d]; }),
    anillo: () => { const a = []; for (let i = 0; i < 60; i++){ const t = i / 60 * 6.2832; a.push([Math.cos(t), Math.sin(t)]); if (i % 3 === 0) a.push([.6 * Math.cos(t), .6 * Math.sin(t)]); } return a; },
    peonia: () => Array.from({length: 160}, () => { const t = R() * 6.2832, r = Math.sqrt(R()); return [Math.cos(t) * r, Math.sin(t) * r]; })
  };
  const SHN = Object.keys(SH);

  let P = [], S = [], RK = [], T = 0, raf = 0;
  function burst(x, y, pts, scale, col, life, mix){
    pts.forEach(([dx, dy]) => P.push({sx: x, sy: y, tx: x + dx * scale, ty: y + dy * scale, d: R() * .15, life, c: mix && R() < .3 ? "#fff" : col, z: R() * 1.1 + .9, ph: R() * 6.3, t: 0}));
  }
  function launch(bx, by, cb){ RK.push({x0: bx + R() * 120 - 60, x: 0, y: H, bx, by, t: 0, dur: .7 + R() * .2, cb}); }
  function fire(k){
    if (k % 2 === 0){
      const pts = textPts(WORDS[(k / 2) % WORDS.length]), col = pick(COLORS.filter(c => c !== "#ffffff")), by = 300 + R() * 60;
      launch(W / 2, by, () => burst(W / 2, by, pts, 1, col, 4.4, true));
    } else {
      const n = R() < .4 ? 2 : 1;
      for (let i = 0; i < n; i++){
        const bx = n === 2 ? (i ? W * .74 : W * .26) : W * (.25 + R() * .5), by = 170 + R() * 200, sh = SH[pick(SHN)](), col = pick(COLORS), sc = 100 + R() * 40;
        launch(bx, by, () => burst(bx, by, sh, sc, col, 3.2, false));
      }
    }
  }
  let last = performance.now(), next = .4, k = 0;
  function frame(now){
    const dt = Math.min(.05, (now - last) / 1000); last = now; T += dt;
    if (T >= next){ next = T + 1.9 + R() * .5; fire(k++); }
    cx.globalCompositeOperation = "destination-out"; cx.fillStyle = "rgba(0,0,0,.22)"; cx.fillRect(0, 0, W, H);
    cx.globalCompositeOperation = "lighter";
    RK = RK.filter(r => {
      r.t += dt; const tt = Math.min(1, r.t / r.dur);
      r.x = r.x0 + (r.bx - r.x0) * tt; r.y = H + (r.by - H) * (1 - (1 - tt) ** 2);
      S.push({x: r.x, y: r.y, vx: R() * 30 - 15, vy: R() * 30, l: .5});
      cx.fillStyle = "#fff"; cx.beginPath(); cx.arc(r.x, r.y, 2.6, 0, 7); cx.fill();
      if (tt >= 1){ r.cb(); return false; } return true;
    });
    S = S.filter(s => { s.l -= dt; if (s.l <= 0) return false; s.x += s.vx * dt; s.y += s.vy * dt; cx.fillStyle = `rgba(255,220,150,${Math.min(1, s.l * 1.6)})`; cx.fillRect(s.x, s.y, 2, 2); return true; });
    P = P.filter(p => {
      p.t += dt; const a = p.t - p.d; if (a < 0) return true; if (a > p.life) return false;
      const tr = Math.min(1, a / .9), e = 1 - (1 - tr) ** 3;
      const x = p.sx + (p.tx - p.sx) * e; let y = p.sy + (p.ty - p.sy) * e, al = 1;
      const f = a - (p.life - 1.2); if (f > 0){ y += f * f * 70; al = 1 - f / 1.2; }
      al *= .7 + .3 * Math.sin(a * 9 + p.ph);
      cx.globalAlpha = Math.max(0, al); cx.fillStyle = p.c; cx.beginPath(); cx.arc(x, y, p.z, 0, 7); cx.fill();
      return true;
    });
    cx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  cv.addEventListener("pointerdown", e => {
    const r = cv.getBoundingClientRect(), bx = (e.clientX - r.left) * W / r.width, by = (e.clientY - r.top) * H / r.height;
    const sh = SH[pick(SHN)](), col = pick(COLORS);
    launch(bx, by, () => burst(bx, by, sh, 100 + R() * 40, col, 3.2, false));
  });
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
};

/* ============ 6 · CAJA DE ARENA ============ */
// w = ancho de la foto dentro de la caja (verticales 86, horizontales 118)
const MEM = [
  {s: "regalo-6-1.jpg", w: 86}, {s: "regalo-6-2.jpg", w: 86}, {s: "regalo-6-3.jpg", w: 86},
  {s: "regalo-6-4.jpg", w: 118}, {s: "regalo-6-5.jpg", w: 86}, {s: "regalo-6-6.jpg", w: 118}
];
EXTRAS[6] = function(box){
  const head = h("p", "xt"), wrap = h("div"), msg = h("p", "xt big"), again = h("button", "close", "↻ Enterrar de nuevo");
  wrap.style.cssText = "display:flex;justify-content:center";
  box.append(head, wrap, msg, again);
  let lb = null;
  const closeLB = () => { if (lb){ lb.remove(); lb = null; } };
  function openLB(src){
    closeLB(); lb = h("div", "lb");
    const im = new Image(); im.src = src; im.alt = "Un recuerdo nuestro";
    lb.append(im, h("p", "", "Toca para volver a la arena")); lb.onclick = closeLB; document.body.append(lb);
  }
  function build(){
    wrap.innerHTML = ""; msg.textContent = ""; again.style.display = "none"; closeLB();
    const W = Math.min(box.clientWidth, 460), iw = W - 16, ih = Math.round(Math.min(innerHeight * .62, iw * 1.5));
    const sb = h("div", "sbox"); sb.style.width = W + "px"; sb.style.height = (ih + 16) + "px"; wrap.append(sb);
    ["💖","🐚","⭐","🦀","🪙","💎","🐚","💖"].forEach(e => { const el = h("span", "em", e); el.style.left = (20 + R() * (iw - 40)) + "px"; el.style.top = (20 + R() * (ih - 40)) + "px"; sb.append(el); });
    const order = MEM.map((_, i) => i).sort(() => R() - .5), phs = [];
    order.forEach((idx, k) => {
      const el = h("div", "ph"), im = new Image(); im.src = MEM[idx].s; im.alt = "Un recuerdo nuestro"; im.draggable = false;
      el.style.left = ((k % 2 + .5) * iw / 2 + R() * 16 - 8) + "px"; el.style.top = ((Math.floor(k / 2) + .5) * ih / 3 + R() * 16 - 8) + "px";
      el.style.width = MEM[idx].w + "px"; el.style.setProperty("--r", (R() * 16 - 8) + "deg");
      el.append(im); sb.append(el); phs.push({el, src: MEM[idx].s, found: false});
    });
    const cv = h("canvas"); cv.width = iw; cv.height = ih; cv.style.width = iw + "px"; cv.style.height = ih + "px"; sb.append(cv);
    const c = cv.getContext("2d");
    c.fillStyle = "#d9b574"; c.fillRect(0, 0, iw, ih);
    for (let n = 0; n < iw * ih / 22; n++){ c.fillStyle = R() < .5 ? "rgba(255,238,190,.4)" : "rgba(110,78,36,.35)"; c.fillRect(R() * iw, R() * ih, 1.7, 1.7); }
    const BR = 22; let count = 0;
    const label = () => { head.textContent = `Cava con el dedo 🏖️ · Encontrados: ${count} de ${MEM.length}`; };
    label();
    function found(p, x, y, w, hh){
      c.save(); c.globalCompositeOperation = "destination-out"; c.fillStyle = "#000"; c.fillRect(x - 6, y - 6, w + 12, hh + 12); c.restore();
      p.found = true; p.el.classList.add("found"); count++; label();
      if (count === MEM.length){ msg.textContent = "¡Los encontraste todos! Y los que nos faltan por vivir ❤️"; again.style.display = "block"; }
    }
    function check(){
      const cr = cv.getBoundingClientRect();
      phs.forEach(p => {
        if (p.found) return;
        const r = p.el.getBoundingClientRect(), x = Math.max(0, Math.round(r.left - cr.left)), y = Math.max(0, Math.round(r.top - cr.top));
        const w = Math.min(iw - x, Math.round(r.width)), hh = Math.min(ih - y, Math.round(r.height));
        if (w < 4 || hh < 4) return;
        const d = c.getImageData(x, y, w, hh).data; let n = 0, clear = 0;
        for (let i = 3; i < d.length; i += 16){ n++; if (d[i] < 60) clear++; }
        if (clear / n > .5) found(p, x, y, w, hh);
      });
    }
    const dig = (x1, y1, x2, y2) => { c.globalCompositeOperation = "destination-out"; c.lineCap = "round"; c.lineWidth = BR * 2; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); };
    const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    let down = false, lx = 0, ly = 0, moved = 0, t0 = 0, lastChk = 0;
    cv.addEventListener("pointerdown", e => { down = true; cv.setPointerCapture(e.pointerId); [lx, ly] = pos(e); moved = 0; t0 = performance.now(); dig(lx, ly, lx, ly); });
    cv.addEventListener("pointermove", e => {
      if (!down) return; const [x, y] = pos(e); moved += Math.hypot(x - lx, y - ly); dig(lx, ly, x, y); lx = x; ly = y;
      const n = performance.now(); if (n - lastChk > 120){ lastChk = n; check(); }
    });
    cv.addEventListener("pointerup", e => {
      if (!down) return; down = false; check();
      if (moved < 8 && performance.now() - t0 < 500){
        const p = phs.find(p => { if (!p.found) return false; const r = p.el.getBoundingClientRect(); return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom; });
        if (p) openLB(p.src);
      }
    });
    cv.addEventListener("pointercancel", () => { down = false; });
  }
  again.onclick = build;
  build();
  return closeLB;
};

/* ============ 7 · JUEGO DEL AMOR ============ */
EXTRAS[7] = function(box){
  // Dificultad: gain = lo que sube tu barra por toque, base y ramp = cuánto se vacía, machine = segundos que tarda mi barra en llenarse
  const G = {gain: 2.4, base: 5, ramp: .5, machine: 20};
  const mk = (cls, label) => { const w = h("div", "gl"), b = h("div", "bar " + cls), f = h("i"), p = h("b", "", "0%"); w.append(h("span", "", label)); b.append(f, p); w.append(b); return {w, f, p}; };
  const M = mk("m", "💗 Mi amor por ti"), U = mk("u", "💖 Tu amor por mí");
  const t = h("p", "xt", "Pulsa la pantalla lo más rápido que puedas: ¡tu amor tiene que llegar al 100% antes que el mío!");
  const btn = h("button", "tapbtn"), res = h("p", "xt big"), again = h("button", "close", "Intentar de nuevo");
  box.append(t, M.w, U.w, btn, res, again);
  let m = 0, u = 0, time = 0, state = "idle", last = 0, raf = 0;
  const draw = () => { M.f.style.width = m + "%"; U.f.style.width = u + "%"; M.p.textContent = Math.floor(m) + "%"; U.p.textContent = Math.floor(u) + "%"; };
  function reset(){ cancelAnimationFrame(raf); m = u = time = 0; state = "idle"; res.textContent = ""; again.style.display = "none"; btn.disabled = false; btn.textContent = "¡Toca para empezar!"; draw(); }
  function end(win){
    state = "end"; cancelAnimationFrame(raf); draw(); btn.disabled = true; btn.textContent = win ? "💞" : "💔";
    res.textContent = win ? "¡Lo lograste! Tu amor llegó al 100%… y el mío ya te estaba esperando ahí. Te amo, Emily 💖" : "Mi amor por ti llegó primero… ¡pero casi me alcanzas! Inténtalo otra vez 💪";
    again.style.display = "block";
  }
  function tick(now){
    const dt = Math.min(.05, (now - last) / 1000); last = now; time += dt;
    m += dt * (100 / G.machine) * (1 + .25 * Math.sin(time * 1.7));
    u = Math.max(0, u - dt * (G.base + G.ramp * time));
    if (u >= 100){ u = 100; return end(true); }
    if (m >= 100){ m = 100; return end(false); }
    draw(); raf = requestAnimationFrame(tick);
  }
  btn.addEventListener("pointerdown", e => {
    e.preventDefault(); if (state === "end") return;
    if (state === "idle"){ state = "run"; last = performance.now(); raf = requestAnimationFrame(tick); btn.textContent = "¡Más rápido! 💗"; }
    u = Math.min(100, u + G.gain);
  });
  again.onclick = reset;
  reset();
  return () => cancelAnimationFrame(raf);
};

/* ============ 8 · VUELO EN ESCOBA (chibi) ============ */
EXTRAS[8] = function(box){
  const stars = Array.from({length: 30}, (_, i) => `<circle class="tw" cx="${(i * 97) % 400}" cy="${(i * 53) % 250}" r="${i % 3 ? 1 : 1.8}" style="animation-delay:${(i % 7) * .4}s"/>`).join("");
  const cloud = (y, dur, del, s) => `<g class="cl" style="animation-duration:${dur}s;animation-delay:${del}s"><g transform="translate(0 ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="34" ry="14"/><ellipse cx="26" cy="-10" rx="26" ry="16"/><ellipse cx="-24" cy="-6" rx="22" ry="12"/></g></g>`;
  const wind = [[170, 1.3, 0], [215, 1.7, -.6], [300, 1.5, -1], [335, 1.9, -.3]].map(([y, d, de]) => `<line class="wd" x1="0" y1="${y}" x2="48" y2="${y}" style="animation-duration:${d}s;animation-delay:${de}s"/>`).join("");
  const hearts = [0, .9, 1.8].map((d, i) => `<g transform="translate(66 ${262 + i * 6})"><g class="ht" style="animation-delay:${d}s"><path d="M0 -3C-6 -10 -14 0 0 9C14 0 6 -10 0 -3Z" fill="${i % 2 ? "#ffd24a" : "#ff6b9d"}"/></g></g>`).join("");

  // Rizos: grupos de círculos (x, y, radio) + espirales sutiles
  const curl = (pts, fill, hi) => pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`).join("") +
    `<g fill="none" stroke="${hi}" stroke-width="1" stroke-opacity=".7" stroke-linecap="round">` + pts.map(([x, y, r]) => `<path d="M${x - r * .4} ${y} a${r * .4} ${r * .4} 0 1 1 ${r * .6} ${r * .4}"/>`).join("") + `</g>`;
  const mir = (pts, cx) => pts.map(([x, y, r]) => [2 * cx - x, y, r]);
  // Emily: melena rizada y voluminosa a los lados + flequillo
  const eBackL = [[126, 176, 15], [120, 196, 15], [119, 218, 15], [124, 238, 14], [132, 252, 12]];
  const eBack = curl(eBackL.concat(mir(eBackL, 166)), "#1a1115", "#33242b");
  const eTop = [];
  for (let a = 0; a <= 8; a++){ const t = Math.PI * (1 + a / 8); eTop.push([Math.round(166 + 38 * Math.cos(t)), Math.round(166 + 34 * Math.sin(t)), 12]); }
  const eFringe = [[146, 160, 9], [156, 163, 9], [166, 164, 9], [176, 163, 9], [186, 160, 9]];
  const eSideL = [[131, 172, 11], [127, 190, 12], [126, 208, 12], [129, 226, 12], [134, 242, 11]];
  const eFront = `<path d="M130 180 C126 128 206 128 202 180 L197 170 Q166 154 135 170Z" fill="#241821"/>` + curl(eTop.concat(eFringe, eSideL, mir(eSideL, 166)), "#241821", "#3d2c35");
  // Marco: mod cut rizado (copete texturizado con flequillo, laterales cortos)
  const mTop = [];
  for (let a = 0; a <= 8; a++){ const t = Math.PI * (1 + a / 8); mTop.push([Math.round(243 + 31 * Math.cos(t)), Math.round(164 + 30 * Math.sin(t)), 11]); }
  const mFringe = [[222, 154, 9], [232, 157, 9], [243, 158, 9], [254, 157, 9], [264, 154, 9]];
  const mSideL = [[214, 168, 7.5], [213, 178, 5.5]];
  const mHair = `<path d="M209 178 C205 124 281 124 277 178 L272 168 Q243 152 214 168Z" fill="#2a1a14"/>` + curl(mTop.concat(mFringe, mSideL, mir(mSideL, 243)), "#2a1a14", "#47332a");
  box.innerHTML = `
<svg class="fl" viewBox="0 0 400 400" role="img" aria-label="Dos personajes chibi volando juntos en una escoba bajo la luna">
<defs><linearGradient id="sk8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1238"/><stop offset=".65" stop-color="#2d2a6e"/><stop offset="1" stop-color="#8a4a86"/></linearGradient></defs>
<rect width="400" height="400" fill="url(#sk8)"/>
${stars}
<circle cx="330" cy="70" r="46" fill="#fff6d6" opacity=".12"/><circle cx="330" cy="70" r="27" fill="#fff6d6"/><circle cx="322" cy="62" r="5" fill="#eadfb8"/><circle cx="338" cy="80" r="4" fill="#eadfb8"/>
${wind}${cloud(110, 22, -4, 1)}${cloud(330, 17, -11, 1.2)}${cloud(380, 26, -18, .9)}
${hearts}
<g class="fly">
  <path d="M34 236 L120 251 L120 267 L34 288 Q52 262 34 236Z" fill="#d9a441"/>
  <path d="M50 246 L118 255 M46 262 L118 259 M50 278 L118 263" stroke="#b5832a" stroke-width="2" fill="none"/>
  <rect x="116" y="248" width="196" height="15" rx="7.5" fill="#8b5a2b"/><rect x="116" y="250" width="196" height="4" rx="2" fill="#b07a3e"/><rect x="112" y="244" width="12" height="23" rx="3" fill="#5b3a1a"/>
  <!-- Emily (atrás) -->
  ${eBack}
  <rect x="154" y="248" width="12" height="32" rx="6" fill="#232328"/><rect x="170" y="250" width="12" height="30" rx="6" fill="#232328"/>
  <ellipse cx="161" cy="282" rx="9" ry="5" fill="#f2f2f2"/><ellipse cx="177" cy="281" rx="9" ry="5" fill="#f2f2f2"/>
  <rect x="147" y="208" width="38" height="44" rx="15" fill="#2f9fd6"/><path d="M158 208 L166 222 L174 208Z" fill="#1f7fb0"/>
  <circle cx="166" cy="182" r="33" fill="#e8b48c"/>
  <circle cx="159" cy="186" r="4.2" fill="#222"/><circle cx="178" cy="186" r="4.2" fill="#222"/><circle cx="160.5" cy="184.5" r="1.4" fill="#fff"/><circle cx="179.5" cy="184.5" r="1.4" fill="#fff"/>
  <ellipse cx="150" cy="197" rx="6" ry="3.5" fill="#ff8fa3" opacity=".6"/><ellipse cx="187" cy="197" rx="6" ry="3.5" fill="#ff8fa3" opacity=".6"/>
  <path d="M163 198 q5 5 10 0" stroke="#a5483c" stroke-width="2" fill="none" stroke-linecap="round"/>
  ${eFront}
  <rect x="141" y="160" width="14" height="5" rx="2.5" fill="#7be07b" transform="rotate(-25 148 162)"/>
  <!-- Marco (adelante, manejando) -->
  <rect x="230" y="248" width="12" height="32" rx="6" fill="#2b2b30"/><rect x="246" y="250" width="12" height="30" rx="6" fill="#2b2b30"/>
  <ellipse cx="238" cy="282" rx="9" ry="5" fill="#111"/><ellipse cx="254" cy="281" rx="9" ry="5" fill="#111"/>
  <rect x="225" y="208" width="38" height="44" rx="15" fill="#1d1d22"/>
  <circle cx="243" cy="180" r="34" fill="#f4cfae"/>
  ${mHair}
  <circle cx="237" cy="184" r="3.6" fill="#222"/><circle cx="257" cy="184" r="3.6" fill="#222"/><circle cx="238" cy="182.8" r="1.2" fill="#fff"/><circle cx="258" cy="182.8" r="1.2" fill="#fff"/>
  <path d="M231 177 q6 -3 11 0 M252 177 q6 -3 11 0" stroke="#2a1a14" stroke-width="2" fill="none" stroke-linecap="round"/>
  <ellipse cx="231" cy="197" rx="5" ry="3" fill="#ff8fa3" opacity=".55"/><ellipse cx="265" cy="197" rx="5" ry="3" fill="#ff8fa3" opacity=".55"/>
  <path d="M241 199 q6 5 12 0" stroke="#a5483c" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M180 222 Q208 238 238 232" stroke="#2f9fd6" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="239" cy="232" r="5" fill="#e8b48c"/>
  <path d="M258 222 Q282 232 292 250" stroke="#1d1d22" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="293" cy="252" r="5" fill="#f4cfae"/>
</g>
</svg>`;
  box.append(h("p", "xt big", "Contigo, volando hasta el cielo ✨"));
  return () => {};
};

/* ============ 9 · DARDOS ============ */
EXTRAS[9] = function(box){
  const W = 600, C = W / 2, cv = h("canvas", "dt");
  cv.width = W; cv.height = W;
  const info = h("p", "xt", "Mueve el dedo (o el mouse) para apuntar y suéltalo para lanzar 🎯 ¡Apunta al corazón del centro!");
  const res = h("p", "xt big"), cnt = h("p", "hint", "Dardos lanzados: 0");
  const go = h("button", "close dtbtn", "🎯 Lanzar en la mira");
  box.append(info, cv, cnt, res, go);
  const cx = cv.getContext("2d");
    const RINGS = [[270, "#d62128"], [225, "#fff3d6"], [175, "#2a9482"], [125, "#fff3d6"], [80, "#d62128"]];
  const BULL = 42;
  const MSG = [
    [BULL, "💋 ¡Diana! Te debo un beso, Emily 💋"],
    [80, "¡Uy, casi! Estuviste a un pelito del centro 😮"],
    [125, "¡Muy cerca! Sigue intentando 💪"],
    [175, "Buen tiro, pero el beso está más al centro 😘"],
    [225, "Algo lejos… ¡inténtalo otra vez! 🎯"],
    [270, "Ese dardo se fue de paseo 🙈"]
  ];
  let darts = [], flying = null, n = 0, raf = 0, t0 = performance.now(), aim = {x: C, y: C + 120}, wob = 0, hearts = [], won = 0;

  function heart(x, y, s, col){
    cx.fillStyle = col; cx.beginPath();
    cx.moveTo(x, y + s * .35);
    cx.bezierCurveTo(x - s, y - s * .35, x - s * .55, y - s, x, y - s * .45);
    cx.bezierCurveTo(x + s * .55, y - s, x + s, y - s * .35, x, y + s * .35);
    cx.fill();
  }
  function board(){
    RINGS.forEach(([r, c]) => { cx.fillStyle = c; cx.beginPath(); cx.arc(C, C, r, 0, 7); cx.fill(); });
    cx.strokeStyle = "rgba(0,0,0,.25)"; cx.lineWidth = 2;
    [270, 225, 175, 125, 80, BULL].forEach(r => { cx.beginPath(); cx.arc(C, C, r, 0, 7); cx.stroke(); });
    cx.fillStyle = "#f2cf73"; cx.beginPath(); cx.arc(C, C, BULL, 0, 7); cx.fill();
    heart(C, C + 3, 30, "#d62128");
  }
  function dart(x, y, k){
    cx.save(); cx.translate(x, y); cx.scale(k, k);
    cx.lineCap = "round";
    cx.strokeStyle = "#cfd6dd"; cx.lineWidth = 5; cx.beginPath(); cx.moveTo(0, 0); cx.lineTo(26, -36); cx.stroke();
    cx.strokeStyle = "#f2cf73"; cx.lineWidth = 7; cx.beginPath(); cx.moveTo(14, -19); cx.lineTo(32, -44); cx.stroke();
    cx.fillStyle = "#d62128"; cx.beginPath(); cx.moveTo(30, -41); cx.lineTo(54, -48); cx.lineTo(40, -56); cx.fill();
    cx.fillStyle = "#2a9482"; cx.beginPath(); cx.moveTo(30, -41); cx.lineTo(50, -28); cx.lineTo(38, -22); cx.fill();
    cx.restore();
  }
  function frame(now){
        wob = now / 1000;
    cx.clearRect(0, 0, W, W); board();
    darts.forEach(d => dart(d.x, d.y, 1));
    if (flying){
      const p = Math.min(1, (now - flying.t) / 260), k = 2.4 - 1.4 * p;
      cx.globalAlpha = .4 + .6 * p; dart(flying.x, flying.y, k); cx.globalAlpha = 1;
      if (p >= 1){ land(flying); flying = null; }
    } else {
      cx.strokeStyle = "rgba(255,243,214,.9)"; cx.lineWidth = 2.5;
      const ox = Math.sin(wob * 5) * 2, oy = Math.cos(wob * 6.3) * 2; aim.x += ox * .05; aim.y += oy * .05;
      cx.beginPath(); cx.arc(aim.x, aim.y, 20, 0, 7); cx.moveTo(aim.x - 30, aim.y); cx.lineTo(aim.x - 8, aim.y); cx.moveTo(aim.x + 8, aim.y); cx.lineTo(aim.x + 30, aim.y);
      cx.moveTo(aim.x, aim.y - 30); cx.lineTo(aim.x, aim.y - 8); cx.moveTo(aim.x, aim.y + 8); cx.lineTo(aim.x, aim.y + 30); cx.stroke();
    }
    hearts = hearts.filter(q => q.l > 0);
    hearts.forEach(q => { q.x += q.vx; q.y += q.vy; q.vy += .05; q.l -= .012; cx.globalAlpha = Math.max(0, q.l); heart(q.x, q.y, q.s, q.c); });
    cx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  function land(f){
    darts.push({x: f.x, y: f.y}); if (darts.length > 8) darts.shift();
    const d = Math.hypot(f.x - C, f.y - C), m = MSG.find(([r]) => d <= r);
    res.textContent = m ? m[1] : MSG[MSG.length - 1][1];
    if (d <= BULL){
      won++;
      for (let i = 0; i < 26; i++) hearts.push({x: f.x, y: f.y, vx: (R() - .5) * 6, vy: -R() * 5 - 1, s: 8 + R() * 12, l: 1, c: ["#ff6b9d", "#d62128", "#ffd24a", "#fff3d6"][i % 4]});
    }
    go.disabled = false;
  }
  function shoot(){
    if (flying) return;
    n++; cnt.textContent = "Dardos lanzados: " + n; go.disabled = true;
    const a = R() * 6.283, j = R() * 7;
    flying = {x: Math.max(12, Math.min(W - 12, aim.x + Math.cos(a) * j)), y: Math.max(12, Math.min(W - 12, aim.y + Math.sin(a) * j)), t: performance.now()};
  }
  // Apuntar: el dedo/mouse mueve la mira; al soltar se lanza. En pantalla táctil la mira queda arriba del dedo para verla.
  let aiming = false;
  const setAim = e => {
    const r = cv.getBoundingClientRect(), up = e.pointerType === "touch" ? 60 : 0;
    aim.x = Math.max(8, Math.min(W - 8, (e.clientX - r.left) * W / r.width));
    aim.y = Math.max(8, Math.min(W - 8, (e.clientY - r.top) * W / r.height - up));
  };
  cv.addEventListener("pointerdown", e => { e.preventDefault(); aiming = true; try { cv.setPointerCapture(e.pointerId); } catch (_) {} setAim(e); });
  cv.addEventListener("pointermove", e => { if (aiming || e.pointerType === "mouse") setAim(e); });
  cv.addEventListener("pointerup", e => { if (!aiming) return; aiming = false; setAim(e); shoot(); });
  cv.addEventListener("pointercancel", () => { aiming = false; });
  go.onclick = shoot;
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
};
})();
