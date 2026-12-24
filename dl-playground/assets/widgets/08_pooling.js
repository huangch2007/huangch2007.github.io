(() => {
  const N = 8, r = P.random(5); let x = P.range(N, () => P.range(N, () => Math.floor(r.u() * 10)));
  const shift = P.slider("往右移", 0, 3, 1, 0), grad = P.check("顯示梯度", false);
  P.button("換一組數字", () => { x = P.range(N, () => P.range(N, () => Math.floor(r.u() * 10))); });
  P.button("單一亮點", () => { x = P.range(N, (i) => P.range(N, (j) => (i === 3 && j === 3 ? 9 : 0))); });
  const a = P.stage({ title: "輸入。點格子可以增加數值", x: [0, N], y: [0, N] }), m = P.stage({ title: "Max pooling，2 × 2", x: [0, 4], y: [0, 4] }), v = P.stage({ title: "Average pooling，2 × 2", x: [0, 4], y: [0, 4] });
  P.stages.classList.add("three");
  const moved = (d) => P.range(N, (i) => P.range(N, (j) => x[i][(j - d + N) % N]));
  a.canvas.style.cursor = "pointer";
  a.canvas.addEventListener("click", (e) => { const b = a.canvas.getBoundingClientRect(), [p, q] = a.inv(e.clientX - b.left, e.clientY - b.top), i = Math.min(7, Math.floor(N - q)), j = (Math.min(7, Math.floor(p)) - shift.v + N) % N; x[i][j] = (x[i][j] + 1) % 10; P.redraw(); });
  const pool = (y) => { const M = [], A = []; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const w = [y[2 * i][2 * j], y[2 * i][2 * j + 1], y[2 * i + 1][2 * j], y[2 * i + 1][2 * j + 1]]; M.push(Math.max(...w)); A.push(w.reduce((p, q) => p + q) / 4); } return [M, A]; };
  const cell = (s, i, j, n, value, alpha, c = "s1", d = 0) => { s.ctx.globalAlpha = alpha; s.ctx.fillStyle = P.color(c); s.ctx.fillRect(s.X(j) + 1, s.Y(n - i) + 1, s.w / n - 2, s.h / n - 2); s.ctx.globalAlpha = 1; s.text(P.f(value, d), j + 0.5, n - i - 0.5, { align: "center", font: "14px ui-monospace, monospace" }); };
  P.start(() => {
    const y = moved(shift.v), [M, A] = pool(y), [M0, A0] = pool(x);
    [m, v].forEach((s) => { s.x = s.y = [0, grad.v ? N : 4]; });
    y.forEach((row, i) => row.forEach((q, j) => cell(a, i, j, N, q, 0.04 + q * 0.05)));
    for (let i = 0; i <= 4; i++) { a.line([[2 * i, 0], [2 * i, 8]], P.color("muted"), 1.5); a.line([[0, 2 * i], [8, 2 * i]], P.color("muted"), 1.5); }
    if (!grad.v) { M.forEach((q, k) => cell(m, k >> 2, k % 4, 4, q, 0.04 + q * 0.05)); A.forEach((q, k) => cell(v, k >> 2, k % 4, 4, q, 0.04 + q * 0.05, "s1", 2)); }
    else [m, v].forEach((s, which) => { for (let k = 0; k < 16; k++) { const i = k >> 2, j = k % 4, w = [0, 1, 2, 3].map((t) => y[2 * i + (t >> 1)][2 * j + (t % 2)]), win = w.indexOf(M[k]); w.forEach((_, t) => cell(s, 2 * i + (t >> 1), 2 * j + (t % 2), 8, which ? 0.25 : +(t === win), which ? 0.15 : t === win ? 0.5 : 0.03, "s2", which ? 2 : 0)); } });
    const diff = (p, q) => p.reduce((s, t, k) => s + Math.abs(t - q[k]), 0) / 16;
    P.say(`${grad.v ? "右側兩張圖顯示輸出總和對每個輸入的梯度。<br>" : ""}和沒有平移時相比，輸出平均改變：max ${P.f(diff(M, M0))}，average ${P.f(diff(A, A0))}。`);
  });
})();
