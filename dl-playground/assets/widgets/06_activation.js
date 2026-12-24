(() => {
  const erf = (x) => { const t = 1 / (1 + 0.3275911 * Math.abs(x)), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x); return x < 0 ? -y : y; };
  const F = { relu: ["ReLU", (x) => Math.max(0, x)], sigmoid: ["Sigmoid", (x) => 1 / (1 + Math.exp(-x))], tanh: ["tanh", Math.tanh], gelu: ["GELU", (x) => (x * (1 + erf(x / Math.SQRT2))) / 2] };
  const slope = (k, x) => (F[k][1](x + 1e-4) - F[k][1](x - 1e-4)) / 2e-4;
  const pick = P.select("函數", Object.entries(F).map(([k, v]) => [k, v[0]])), at = P.slider("輸入 x", -5, 5, 0.1, 1), gain = P.slider("初始化倍率", 0.5, 2.5, 0.05, 1);
  const s = P.stage({ title: "函數與微分", x: [-5, 5], y: [-1.2, 3], ratio: 0.8, pad: 1 }), c = P.stage({ title: "通過 30 層的大小（對數刻度）", x: [0, 30], y: [-20, 10], ratio: 0.8, pad: 1 });
  s.legend([["函數值", "s1"], ["微分", "s2"]]); c.legend([["前向訊號", "s1"], ["反向梯度", "s2"]]);
  P.start(() => {
    const k = pick.v, f = F[k][1], xs = P.range(201, (i) => -5 + i / 20);
    s.axes([-4, -2, 0, 2, 4], [-1, 0, 1, 2, 3]);
    s.line(xs.map((x) => [x, f(x)]).filter((p) => p[1] <= 3), P.color("s1")); s.line(xs.map((x) => [x, slope(k, x)]), P.color("s2"));
    if (f(at.v) <= 3) s.dot(at.v, f(at.v), P.color("s1"), 6); s.dot(at.v, slope(k, at.v), P.color("s2"), 6);
    // 寬度 64 的隨機網路，實際做前向與反向
    const W = 64, r = P.random(3), rms = (v) => Math.log10(Math.sqrt(v.reduce((a, b) => a + b * b, 0) / v.length) + 1e-300);
    let h = P.range(W, () => r.n()); const fw = [[0, rms(h)]], layers = [];
    for (let l = 1; l <= 30; l++) {
      const M = P.range(W, () => P.range(W, () => (r.n() * gain.v) / Math.sqrt(W))), z = M.map((row) => row.reduce((a, w, j) => a + w * h[j], 0));
      h = z.map(f); layers.push([M, z]); fw.push([l, rms(h)]);
    }
    let g = P.range(W, () => r.n()); const bw = [[30, rms(g)]];
    for (let l = 29; l >= 0; l--) { const [M, z] = layers[l], d = g.map((v, i) => v * slope(k, z[i])); g = P.range(W, (j) => d.reduce((a, v, i) => a + v * M[i][j], 0)); bw.push([l, rms(g)]); }
    c.axes([0, 10, 20, 30], [-20, -10, 0, 10], "層", (v) => `1e${v}`);
    const clip = (a) => a.map(([x, y]) => [x, Math.max(-20, Math.min(10, y))]);
    c.line(clip(fw), P.color("s1")); c.line(clip(bw), P.color("s2"));
    P.say(`x = ${P.f(at.v, 1)} 時，函數值 ${P.f(f(at.v), 3)}，微分 ${P.f(slope(k, at.v), 3)}。<br>30 層後，前向訊號約 1e${P.f(fw[30][1], 1)}，傳回第一層的梯度約 1e${P.f(bw[30][1], 1)}。`);
  });
})();
