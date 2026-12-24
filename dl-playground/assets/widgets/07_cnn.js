(() => {
  const N = 14, img = {
    square: (i, j) => +(i > 3 && i < 10 && j > 3 && j < 10), diagonal: (i, j) => +(Math.abs(i - j) < 2), ramp: (i, j) => j / (N - 1), stripes: (i, j) => +(j % 4 < 2),
  };
  const K = { sobel: [-1, 0, 1, -2, 0, 2, -1, 0, 1], blur: [1, 1, 1, 1, 1, 1, 1, 1, 1].map((v) => v / 9), laplace: [0, 1, 0, 1, -4, 1, 0, 1, 0], identity: [0, 0, 0, 0, 1, 0, 0, 0, 0] };
  const pic = P.select("影像", [["square", "方塊"], ["diagonal", "斜線"], ["ramp", "漸層"], ["stripes", "直條紋"]]);
  const set = P.select("Kernel", [["sobel", "Sobel"], ["blur", "平均"], ["laplace", "Laplacian"], ["identity", "不變"], ["custom", "自訂"]], (v) => { if (K[v]) K[v].forEach((x, i) => { cells[i].value = +x.toFixed(3); }); });
  P.button("轉置 Kernel", () => { const v = cells.map((c) => c.value); cells.forEach((c, i) => { c.value = v[(i % 3) * 3 + Math.floor(i / 3)]; }); set.v = "custom"; });
  const box = P.make("div", "kernel", P.controls);
  const cells = P.range(9, (i) => { const c = P.make("input", "", box); Object.assign(c, { type: "number", step: 0.5, value: K.sobel[i] }); c.setAttribute("aria-label", `Kernel 第 ${Math.floor(i / 3) + 1} 列第 ${(i % 3) + 1} 行`); c.addEventListener("input", () => { set.v = "custom"; P.redraw(); }); return c; });
  const a = P.stage({ title: "輸入 14 × 14。拖曳視窗", x: [0, N], y: [0, N] }), b = P.stage({ title: "輸出 12 × 12", x: [0, 12], y: [0, 12] });
  const p = { x: 4.5, y: 8.5 }; a.drag([p]); b.legend([["正值", "s1"], ["負值", "s2"]]);
  const cell = (s, i, j, n, fill, alpha) => { s.ctx.globalAlpha = alpha; s.ctx.fillStyle = fill; s.ctx.fillRect(s.X(j) + 0.5, s.Y(n - i) + 0.5, s.w / n - 1, s.h / n - 1); s.ctx.globalAlpha = 1; };
  const frame = (s, i, j, n, k) => { s.ctx.strokeStyle = P.color("s3"); s.ctx.lineWidth = 3; s.ctx.strokeRect(s.X(j) + 1, s.Y(n - i) + 1, (k * s.w) / n - 2, (k * s.h) / n - 2); };
  P.start(() => {
    const w = cells.map((c) => +c.value || 0), x = P.range(N, (i) => P.range(N, (j) => img[pic.v](i, j)));
    const y = P.range(12, (i) => P.range(12, (j) => w.reduce((s, v, k) => s + v * x[i + Math.floor(k / 3)][j + (k % 3)], 0)));
    const top = Math.max(1e-9, ...y.flat().map(Math.abs)), j0 = Math.max(0, Math.min(11, Math.floor(p.x) - 1)), i0 = Math.max(0, Math.min(11, Math.floor(N - p.y) - 1));
    x.forEach((r, i) => r.forEach((v, j) => cell(a, i, j, N, P.color("ink"), 0.05 + 0.8 * v)));
    y.forEach((r, i) => r.forEach((v, j) => { cell(b, i, j, 12, P.color("ink"), 0.05); cell(b, i, j, 12, P.color(v < 0 ? "s2" : "s1"), Math.abs(v) / top); }));
    frame(a, i0, j0, N, 3); frame(b, i0, j0, 12, 1);
    const terms = w.map((v, k) => [v, x[i0 + Math.floor(k / 3)][j0 + (k % 3)]]).filter(([v, u]) => v && u).map(([v, u]) => `(${P.f(v)}) × ${P.f(u)}`);
    P.say(`輸出第 ${i0 + 1} 列第 ${j0 + 1} 行 = ${terms.join(" + ") || "全部為 0"} = <b>${P.f(y[i0][j0], 3)}</b><br>Kernel 元素總和 ${P.f(w.reduce((s, v) => s + v, 0))}。`);
  });
})();
