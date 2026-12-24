(() => {
  const G = [{ x: -1, y: 0.4, sx: 1.4, sy: 0.4, angle: 30, o: 0.9, z: 2, c: "s1" }, { x: 0.8, y: -0.3, sx: 0.7, sy: 1.1, angle: 0, o: 0.8, z: 3, c: "s2" }, { x: 0.2, y: 1.6, sx: 0.5, sy: 0.5, angle: 0, o: 0.7, z: 4, c: "s3" }];
  const keys = [["sx", "第一軸標準差", 0.05, 2, 0.05], ["sy", "第二軸標準差", 0.05, 2, 0.05], ["angle", "旋轉（度）", -90, 90, 1], ["o", "不透明度", 0, 1, 0.05], ["z", "深度", 1, 5, 0.1]];
  let at = 0; const pick = P.select("調整", [["0", "Gaussian 1"], ["1", "Gaussian 2"], ["2", "Gaussian 3"]], (v) => { at = +v; sync(); });
  const sl = keys.map(([k, name, lo, hi, st]) => P.slider(name, lo, hi, st, G[0][k], (v) => { G[at][k] = v; })), sync = () => keys.forEach(([k], i) => { sl[i].v = G[at][k]; });
  P.button("交換 1 與 2 的深度", () => { [G[0].z, G[1].z] = [G[1].z, G[0].z]; sync(); });
  const s = P.stage({ title: "拖曳中心。橢圓框是 2 倍標準差", x: [-3.5, 3.5], y: [-2.6, 2.6], ratio: 0.743 }), b = P.stage({ title: "疊加後的畫面", x: [-3.5, 3.5], y: [-2.6, 2.6], ratio: 0.743 });
  s.drag(G, (p) => { at = G.indexOf(p); pick.v = String(at); sync(); }); s.legend([["Gaussian 1", "s1"], ["Gaussian 2", "s2"], ["Gaussian 3", "s3"]]);
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), off = document.createElement("canvas"); off.width = 210; off.height = 156;
  const cov = (g) => { const t = (g.angle * Math.PI) / 180, c = Math.cos(t), q = Math.sin(t), a = g.sx ** 2, d = g.sy ** 2; return [a * c * c + d * q * q, (a - d) * c * q, a * q * q + d * c * c]; };
  P.start(() => {
    s.grid();
    G.forEach((g, i) => { const t = (g.angle * Math.PI) / 180, e = (u, v) => [g.x + u * Math.cos(t) - v * Math.sin(t), g.y + u * Math.sin(t) + v * Math.cos(t)]; s.line(P.range(65, (k) => e(2 * g.sx * Math.cos(k * Math.PI / 32), 2 * g.sy * Math.sin(k * Math.PI / 32))), P.color(g.c), i === at ? 3.5 : 2); s.arrow(g.x, g.y, ...e(g.sx, 0), P.color(g.c), 2); s.arrow(g.x, g.y, ...e(0, g.sy), P.color(g.c), 2); s.dot(g.x, g.y, P.color(g.c), 6); s.text(String(i + 1), g.x, g.y, { dx: 10, dy: 12 }); });
    const sorted = [...G].sort((p, q) => p.z - q.z).map((g) => { const [a, m, d] = cov(g), D = a * d - m * m; return { ...g, i: [d / D, -m / D, a / D], rgb: hex(P.color(g.c)) }; });
    const ctx = off.getContext("2d"), im = ctx.createImageData(210, 156);
    for (let v = 0; v < 156; v++) for (let u = 0; u < 210; u++) {
      const x = -3.5 + ((u + 0.5) * 7) / 210, y = 2.6 - ((v + 0.5) * 5.2) / 156; let T = 1; const C = [0, 0, 0];
      for (const g of sorted) { const p = x - g.x, q = y - g.y, al = g.o * Math.exp(-0.5 * (p * p * g.i[0] + 2 * p * q * g.i[1] + q * q * g.i[2])); for (let k = 0; k < 3; k++) C[k] += T * al * g.rgb[k]; T *= 1 - al; }
      const k = 4 * (v * 210 + u); im.data[k] = C[0]; im.data[k + 1] = C[1]; im.data[k + 2] = C[2]; im.data[k + 3] = 255;
    }
    ctx.putImageData(im, 0, 0); b.ctx.drawImage(off, 0, 0, b.w, b.h);
    const g = G[at], [p, q, d] = cov(g), m = Math.hypot((p - d) / 2, q);
    P.say(`Gaussian ${at + 1} 的共變異數：[[${P.f(p, 3)}, ${P.f(q, 3)}], [${P.f(q, 3)}, ${P.f(d, 3)}]]，特徵值 ${P.f((p + d) / 2 + m, 3)} 與 ${P.f((p + d) / 2 - m, 3)}。<br>由近到遠：${[...G].sort((x, y) => x.z - y.z).map((x) => `Gaussian ${G.indexOf(x) + 1}`).join("、")}。右圖背景為黑色。`);
  });
})();
