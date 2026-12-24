(() => {
  const T = 200, abar = [1]; for (let t = 1; t <= T; t++) abar.push(abar[t - 1] * (1 - (1e-4 + (0.05 * t) / T)));
  const C = [[-1.5, -0.6], [1.5, 0.6]], S = 0.18, N = 240;
  const time = P.slider("加噪時間 t", 0, T, 1, 0), how = P.select("去噪方法", [["ddim", "DDIM"], ["ddpm", "DDPM"]]), steps = P.slider("去噪步數", 2, 50, 1, 50), shown = P.slider("去噪進度（%）", 0, 100, 1, 100);
  let seed = 1; P.button("換一組雜訊", () => { seed++; });
  const a = P.stage({ title: "前向：把資料加噪到時間 t", x: [-3.6, 3.6], y: [-3.6, 3.6] }), b = P.stage({ title: "反向：從純雜訊開始去噪", x: [-3.6, 3.6], y: [-3.6, 3.6] });
  // 資料是兩個常態分布的混合，所以最佳的雜訊預測有解析解，不需要網路
  const eps = (x, A) => { const v = A * S * S + 1 - A, r = Math.sqrt(A), l = C.map((c) => -((x[0] - r * c[0]) ** 2 + (x[1] - r * c[1]) ** 2) / (2 * v)), m = Math.max(...l), w = l.map((q) => Math.exp(q - m)), z = w[0] + w[1]; return [0, 1].map((d) => (Math.sqrt(1 - A) * (x[d] - (r * (w[0] * C[0][d] + w[1] * C[1][d])) / z)) / v); };
  const side = (x) => (x[0] * C[1][0] + x[1] * C[1][1] > 0 ? "s2" : "s1");
  P.start(() => {
    const r = P.random(seed), A = abar[time.v]; a.grid(); b.grid();
    for (let i = 0; i < N; i++) { const c = C[i % 2], x = c.map((m) => Math.sqrt(A) * (m + S * r.n()) + Math.sqrt(1 - A) * r.n()); a.dot(...x, P.color(i % 2 ? "s2" : "s1"), 4); }
    const ts = P.range(steps.v + 1, (i) => Math.round(T * (1 - i / steps.v))), upto = Math.round((shown.v / 100) * steps.v), q = P.random(seed + 50), pts = P.range(N, () => [q.n(), q.n()]), paths = pts.map((p) => [p]);
    for (let i = 0; i < steps.v; i++) {
      const At = abar[ts[i]], As = abar[ts[i + 1]], sd = how.v === "ddpm" ? Math.sqrt(((1 - As) / (1 - At)) * (1 - At / As)) : 0;
      paths.forEach((path) => { const x = path[i], e = eps(x, At); path.push(x.map((v, d) => { const x0 = (v - Math.sqrt(1 - At) * e[d]) / Math.sqrt(At); return Math.sqrt(As) * x0 + Math.sqrt(Math.max(0, 1 - As - sd * sd)) * e[d] + sd * q.n(); })); });
    }
    paths.slice(0, 12).forEach((p) => b.line(p.slice(0, upto + 1), P.color("line"), 1.5)); paths.forEach((p) => b.dot(...p[upto], P.color(side(p.at(-1))), 4));
    a.legend([["第一群", "s1"], ["第二群", "s2"]]); b.legend([["最後落在第一群", "s1"], ["最後落在第二群", "s2"]]);
    const sp = Math.sqrt(paths.reduce((s, p) => { const e = p.at(-1), c = C[+(side(e) === "s2")]; return s + (e[0] - c[0]) ** 2 + (e[1] - c[1]) ** 2; }, 0) / (2 * N));
    P.say(`前向：t = ${time.v}，ᾱ = ${P.f(A, 3)}，訊號係數 ${P.f(Math.sqrt(A), 3)}，雜訊係數 ${P.f(Math.sqrt(1 - A), 3)}。<br>反向：完成 ${upto} / ${steps.v} 步。全部完成後，各群的標準差是 ${P.f(sp, 3)}，真實值是 ${S}。`);
  });
})();
