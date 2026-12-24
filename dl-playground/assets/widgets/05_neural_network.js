(() => {
  const data = P.select("資料", [["circles", "同心圓"], ["xor", "XOR"], ["line", "直線可分"]], () => reset());
  const hidden = P.slider("每層神經元", 1, 12, 1, 3, () => reset()), depth = P.slider("隱藏層", 1, 3, 1, 1, () => reset());
  const lr = P.slider("學習率", 0.01, 1, 0.01, 0.1), act = P.select("激活函數", [["relu", "ReLU"], ["tanh", "tanh"]], () => reset());
  let points, net, losses, seed = 1, running = false;
  const go = P.button("開始訓練", () => { running = !running; if (running) loop(); });
  P.button("重新初始化", () => { seed++; reset(); });
  const s = P.stage({ title: "決策邊界", x: [-2.2, 2.2], y: [-2.2, 2.2] }), c = P.stage({ title: "損失", x: [0, 100], y: [0, 1], pad: 1 });
  s.legend([["類別 0", "s1"], ["類別 1", "s2"]]);
  const phi = (v) => (act.v === "relu" ? Math.max(0, v) : Math.tanh(v)), slope = (v, h) => (act.v === "relu" ? +(v > 0) : 1 - h * h);
  function reset() {
    const d = P.random(7), r = P.random(100 + seed);
    points = P.range(120, (i) => {
      const y = i % 2;
      if (data.v === "circles") { const t = 2 * Math.PI * d.u(), q = (y ? 1.6 : 0.6) + 0.12 * d.n(); return [q * Math.cos(t), q * Math.sin(t), y]; }
      if (data.v === "xor") { const g = d.u() < 0.5 ? 1 : -1; return [g + 0.28 * d.n(), (y ? -g : g) + 0.28 * d.n(), y]; }
      return [(y ? 1 : -1) + 0.35 * d.n(), (y ? 0.6 : -0.6) + 0.5 * d.n(), y];
    });
    const sizes = [2, ...P.range(depth.v, () => hidden.v), 1];
    net = sizes.slice(1).map((n, l) => P.range(n, () => ({ w: P.range(sizes[l], () => r.n() * Math.sqrt(2 / sizes[l])), b: 0 })));
    losses = [];
  }
  const forward = (x) => {
    const H = [x], S = [];
    net.forEach((layer, l) => { const z = layer.map((n) => n.w.reduce((a, w, j) => a + w * H[l][j], n.b)); S.push(z); H.push(l === net.length - 1 ? z : z.map(phi)); });
    return [H, S];
  };
  function step() {
    const G = net.map((L) => L.map((n) => ({ w: n.w.map(() => 0), b: 0 }))); let loss = 0;
    points.forEach(([x, y, t]) => {
      const [H, S] = forward([x, y]), z = H.at(-1)[0], p = 1 / (1 + Math.exp(-z));
      loss += Math.max(z, 0) - z * t + Math.log1p(Math.exp(-Math.abs(z)));
      let d = [p - t];
      for (let l = net.length - 1; l >= 0; l--) {
        net[l].forEach((n, i) => { G[l][i].b += d[i]; H[l].forEach((h, j) => { G[l][i].w[j] += d[i] * h; }); });
        if (l) d = H[l].map((h, j) => net[l].reduce((a, n, i) => a + n.w[j] * d[i], 0) * slope(S[l - 1][j], h));
      }
    });
    net.forEach((L, l) => L.forEach((n, i) => { n.b -= lr.v * G[l][i].b / 120; n.w = n.w.map((w, j) => w - lr.v * G[l][i].w[j] / 120); }));
    losses.push(loss / 120);
  }
  function loop() {
    if (!running) return;
    for (let i = 0; i < 15; i++) step();
    if (losses.length >= 6000) running = false;
    P.redraw(); requestAnimationFrame(loop);
  }
  reset();
  P.start(() => {
    go.textContent = running ? "暫停" : "開始訓練";
    const n = 44, size = 4.4 / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const x = -2.2 + (i + 0.5) * size, y = -2.2 + (j + 0.5) * size, p = 1 / (1 + Math.exp(-forward([x, y])[0].at(-1)[0]));
      s.fill([[x - size / 2, y - size / 2], [x + size / 2, y - size / 2], [x + size / 2, y + size / 2], [x - size / 2, y + size / 2]], P.color(p > 0.5 ? "s2" : "s1"), 0.08 + 0.55 * Math.abs(p - 0.5));
    }
    points.forEach(([x, y, t]) => s.dot(x, y, P.color(t ? "s2" : "s1"), 4.5));
    c.x = [0, Math.max(100, losses.length)]; c.y = [0, Math.max(0.8, Math.min(3, ...[Math.max(0, ...losses.slice(0, 3))]))];
    c.axes([0, c.x[1] / 2, c.x[1]], [0, c.y[1] / 2, c.y[1]], "步數", (v) => v.toFixed(1), (v) => Math.round(v));
    const k = Math.ceil(losses.length / 400) || 1; c.line(losses.map((v, i) => [i, Math.min(v, c.y[1])]).filter((_, i) => i % k === 0), P.color("s1"));
    const right = points.filter(([x, y, t]) => (forward([x, y])[0].at(-1)[0] > 0) === !!t).length;
    P.say(`步數 ${losses.length}，損失 ${losses.length ? P.f(losses.at(-1), 3) : "尚未計算"}，準確率 ${P.f(right / 1.2, 1)}%。`);
  });
})();
