(() => {
  const dens = P.slider("密度", 0, 10, 0.1, 5), n = P.slider("取樣數", 4, 128, 1, 64), pix = P.slider("光線方向", -20, 20, 1, 0);
  const s = P.stage({ title: "俯視圖。拖曳兩個物體", x: [0, 8], y: [-3, 3], ratio: 0.75 }), c = P.stage({ title: "沿著光線", x: [0, 8], y: [0, 1.05], ratio: 0.75, pad: 1 });
  const A = { x: 3, y: 0.2 }, B = { x: 5.5, y: -0.1 }, R = 0.7, near = 0.5, far = 8; s.drag([A, B]);
  s.legend([["物體 A", "s1"], ["物體 B", "s2"], ["光線", "ink"]]); c.legend([["穿透率 T", "muted"], ["A 的權重", "s1"], ["B 的權重", "s2"]]);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  P.start(() => {
    const t = (pix.v * Math.PI) / 180, d = [Math.cos(t), Math.sin(t)], step = (far - near) / n.v;
    s.grid(); [[A, "s1", "A"], [B, "s2", "B"]].forEach(([o, col, name]) => { s.fill(P.range(49, (i) => [o.x + R * Math.cos(i * Math.PI / 24), o.y + R * Math.sin(i * Math.PI / 24)]), P.color(col), 0.15 + 0.08 * dens.v); s.text(name, o.x, o.y, { align: "center" }); });
    s.line([[0, 0], [far * d[0], far * d[1]]], P.color("ink")); s.text("相機", 0, 0, { dx: 8, dy: 18 });
    let T = 1; const Ts = [[near, 1]], w = [];
    for (let i = 0; i < n.v; i++) { const m = near + (i + 0.5) * step, p = [m * d[0], m * d[1]], inA = Math.hypot(p[0] - A.x, p[1] - A.y) < R, inB = Math.hypot(p[0] - B.x, p[1] - B.y) < R, sa = inA ? dens.v : 0, sb = inB ? dens.v : 0, al = 1 - Math.exp(-(sa + sb) * step); w.push([m, T * al, sa + sb ? sa / (sa + sb) : 0, inA || inB]); T *= 1 - al; Ts.push([near + (i + 1) * step, T]); if (n.v <= 64) s.dot(...p, P.color(inA ? "s1" : inB ? "s2" : "muted"), 3); }
    c.axes([0, 2, 4, 6, 8], [0, 0.5, 1], "距離");
    w.forEach(([m, v, a]) => { const bw = Math.max(1, (c.X(step) - c.X(0)) - 1); [[v * a, "s1", 0], [v * (1 - a), "s2", v * a]].forEach(([h, col, base]) => { if (h > 0) { c.ctx.fillStyle = P.color(col); c.ctx.fillRect(c.X(m - step / 2), c.Y(base + h), bw, c.Y(0) - c.Y(h)); } }); });
    c.line(Ts, P.color("muted"));
    const wa = w.reduce((q, v) => q + v[1] * v[2], 0), wb = w.reduce((q, v) => q + v[1] * (1 - v[2]), 0), ca = hex(P.color("s1")), cb = hex(P.color("s2")), rgb = ca.map((v, i) => Math.round(v * wa + cb[i] * wb));
    P.say(`<span style="display:inline-block;width:44px;height:28px;border-radius:5px;border:1px solid var(--line);vertical-align:middle;background:rgb(${rgb})"></span>　像素顏色（背景為黑色）<br>A 的權重 ${P.f(wa, 3)}，B 的權重 ${P.f(wb, 3)}，穿過場景的光 ${P.f(T, 3)}，總和 ${P.f(wa + wb + T, 3)}。落在物體內的取樣點有 ${w.filter((v) => v[3]).length} 個。`);
  });
})();
