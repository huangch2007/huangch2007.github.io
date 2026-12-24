(() => {
  const deg = P.slider("多項式次數", 1, 11, 1, 3), n = P.slider("資料筆數", 12, 80, 1, 12), lam = P.slider("正則強度 log₁₀ λ", -8, 2, 0.5, -8), noise = P.slider("雜訊", 0, 0.6, 0.05, 0.25);
  let seed = 4; P.button("換一份資料", () => { seed++; });
  const s = P.stage({ title: "擬合結果", x: [-1, 1], y: [-2, 2], ratio: 0.75, pad: 1 }), c = P.stage({ title: "各次數的誤差", x: [1, 11], y: [0, 1], ratio: 0.75, pad: 1 });
  s.legend([["訓練資料", "ink"], ["真實函數", "muted"], ["模型", "s1"]]); c.legend([["訓練誤差", "s1"], ["測試誤差", "s2"]]);
  const truth = (x) => Math.sin(3 * x);
  // Legendre 基底讓高次方程式仍然好解
  const basis = (x, d) => { const b = [1, x]; for (let k = 2; k <= d; k++) b.push(((2 * k - 1) * x * b[k - 1] - (k - 1) * b[k - 2]) / k); return b.slice(0, d + 1); };
  const solve = (A, y) => { const m = A.map((r, i) => [...r, y[i]]), N = y.length; for (let i = 0; i < N; i++) { let p = i; for (let j = i + 1; j < N; j++) if (Math.abs(m[j][i]) > Math.abs(m[p][i])) p = j; [m[i], m[p]] = [m[p], m[i]]; for (let j = i + 1; j < N; j++) { const f = m[j][i] / m[i][i]; for (let k = i; k <= N; k++) m[j][k] -= f * m[i][k]; } } const w = Array(N).fill(0); for (let i = N - 1; i >= 0; i--) w[i] = (m[i][N] - w.reduce((a, v, k) => a + (k > i ? v * m[i][k] : 0), 0)) / m[i][i]; return w; };
  const fit = (X, Y, d, L) => { const B = X.map((x) => basis(x, d)), k = d + 1; return solve(P.range(k, (i) => P.range(k, (j) => B.reduce((a, b) => a + b[i] * b[j], 0) + (i === j && i ? L : 0))), P.range(k, (i) => B.reduce((a, b, t) => a + b[i] * Y[t], 0))); };
  const at = (w, x) => basis(x, w.length - 1).reduce((a, b, i) => a + b * w[i], 0);
  P.start(() => {
    const r = P.random(seed), X = P.range(n.v, () => 2 * r.u() - 1), Y = X.map((x) => truth(x) + noise.v * r.n()), q = P.random(999), U = P.range(300, () => 2 * q.u() - 1), V = U.map((x) => truth(x) + noise.v * q.n());
    const rmse = (w, A, B) => Math.sqrt(A.reduce((a, x, i) => a + (at(w, x) - B[i]) ** 2, 0) / A.length), L = 10 ** lam.v;
    const all = P.range(11, (i) => { const w = fit(X, Y, i + 1, L); return [w, rmse(w, X, Y), rmse(w, U, V)]; }), [w, a, b] = all[deg.v - 1];
    s.axes([-1, 0, 1], [-2, -1, 0, 1, 2], "x"); s.ctx.save(); s.ctx.beginPath(); s.ctx.rect(44, 10, s.w - 56, s.h - 38); s.ctx.clip();
    const xs = P.range(201, (i) => -1 + i / 100); s.line(xs.map((x) => [x, truth(x)]), P.color("muted"), 2, [6, 5]); s.line(xs.map((x) => [x, at(w, x)]), P.color("s1")); X.forEach((x, i) => s.dot(x, Y[i], P.color("ink"), 4.5)); s.ctx.restore();
    c.axes([1, 3, 5, 7, 9, 11], [0, 0.5, 1], "次數", (v) => (v === 1 ? "≥1" : v));
    [[1, "s1"], [2, "s2"]].forEach(([k, col]) => { c.line(all.map((v, i) => [i + 1, Math.min(1, v[k])]), P.color(col)); c.dot(deg.v, Math.min(1, all[deg.v - 1][k]), P.color(col), 6); });
    P.say(`次數 ${deg.v}：訓練誤差 ${P.f(a, 3)}，測試誤差 ${b > 1000 ? b.toExponential(1) : P.f(b, 3)}（均方根）。測試資料固定 300 筆，雜訊大小是 ${P.f(noise.v)}。`);
  });
})();
