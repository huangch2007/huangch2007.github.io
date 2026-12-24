(() => {
  const words = { 貓: [1.2, 0.2, -0.4, 0.6], 追: [-0.5, 1.1, 0.8, -0.2], 老鼠: [0.9, -0.3, 0.2, 1.0], 跑: [-0.2, 0.7, -0.9, 0.3] }, r = P.random(11), M = () => P.range(4, () => P.range(4, () => 0.8 * r.n())), Wq = M(), Wk = M(), Wv = M();
  const order = P.select("順序", [["貓,追,老鼠,跑", "貓 追 老鼠 跑"], ["老鼠,追,貓,跑", "老鼠 追 貓 跑"]]), pos = P.check("加上位置編碼", true), mask = P.check("因果遮罩", false); let at = 0;
  const prev = P.button("上一步", () => { at--; }), next = P.button("下一步", () => { at++; });
  P.stages.className = "scroll";
  const mul = (A, B) => A.map((a) => B[0].map((_, j) => a.reduce((s, v, k) => s + v * B[k][j], 0))), tr = (A) => A[0].map((_, j) => A.map((a) => a[j]));
  function table(names, A, cols) {
    const t = document.createElement("table"); t.className = "numbers"; const top = Math.max(1e-9, ...A.flat().filter(Number.isFinite).map(Math.abs)), head = t.insertRow();
    head.append(document.createElement("th"), ...cols.map((c) => { const h = document.createElement("th"); h.textContent = c; return h; }));
    A.forEach((row, i) => { const R = t.insertRow(), h = document.createElement("th"); h.textContent = names[i]; R.append(h); row.forEach((v) => { const c = R.insertCell(); c.textContent = Number.isFinite(v) ? P.f(v) : "−∞"; if (Number.isFinite(v)) c.style.background = `color-mix(in srgb, var(--${v < 0 ? "s2" : "s1"}) ${Math.round((55 * Math.abs(v)) / top)}%, transparent)`; }); });
    P.stages.replaceChildren(t);
  }
  P.start(() => {
    const names = order.v.split(","), dims = ["1", "2", "3", "4"], X0 = names.map((w) => words[w]), PE = names.map((_, t) => [Math.sin(t), Math.cos(t), Math.sin(t / 100), Math.cos(t / 100)]), X = X0.map((x, t) => x.map((v, j) => v + (pos.v ? PE[t][j] : 0)));
    const Q = mul(X, Wq), K = mul(X, Wk), V = mul(X, Wv), S = mul(Q, tr(K)).map((a, i) => a.map((v, j) => (mask.v && j > i ? -Infinity : v / 2)));
    const A = S.map((a) => { const m = Math.max(...a), e = a.map((v) => Math.exp(v - m)), z = e.reduce((p, q) => p + q); return e.map((v) => v / z); }), O = mul(A, V), Y = X.map((x, i) => x.map((v, j) => v + O[i][j]));
    const steps = [
      ["詞向量 X", X0, dims, "4 個 token，每個 4 維。實際模型的數值由訓練得到，這裡是隨手設定的。"], ["位置編碼 PE", PE, dims, "只和位置有關，和是哪個詞無關。"], ["X + PE", X, dims, pos.v ? "同一個詞放在不同位置，向量就不同。" : "已關閉位置編碼，所以和 X 相同。"],
      ["Q = X Wq", Q, dims, "每個 token 想找什麼。"], ["K = X Wk", K, dims, "每個 token 能被什麼找到。"], ["V = X Wv", V, dims, "每個 token 提供的內容。"], ["分數 QKᵀ / √d", S, names, "每列是一個 query，每行是一個 key。"],
      ["softmax 後的權重", A, names, "每列總和為 1。"], ["輸出 = 權重 × V", O, dims, "每列是所有 value 的加權平均。"], ["殘差：加回輸入", Y, dims, "之後再進入前饋網路。完整的 block 還包含 LayerNorm。"],
    ];
    at = Math.max(0, Math.min(at, steps.length - 1)); prev.disabled = at === 0; next.disabled = at === steps.length - 1;
    const [name, D, cols, note] = steps[at]; table(names, D, cols);
    P.say(`第 ${at + 1} / ${steps.length} 步　<b>${name}</b>，形狀 (${D.length}, ${D[0].length})<br>${note}`);
  });
})();
