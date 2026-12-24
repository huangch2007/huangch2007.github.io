(() => {
  const lr = P.slider("學習率", 0.01, 0.3, 0.01, 0.02), beta = P.slider("Momentum", 0, 0.99, 0.01, 0.8), upto = P.slider("顯示到第幾步", 1, 150, 1, 150);
  let timer; const stop = () => { clearInterval(timer); timer = 0; };
  const play = P.button("播放", () => { if (timer) return stop(); upto.v = 1; timer = setInterval(() => { if (upto.v >= 150) stop(); else upto.v += 1; P.redraw(); }, 40); });
  const s = P.stage({ title: "狹長谷地。拖曳起點", x: [-5, 5], y: [-3, 3], ratio: 0.62 }), c = P.stage({ title: "損失（對數刻度）", x: [0, 150], y: [-8, 3], ratio: 0.62, pad: 1 });
  const p = { x: -4.2, y: 1.6 }, K = 20, names = [["SGD", "s1"], ["Momentum", "s2"], ["Adam", "s3"]];
  s.drag([p]); s.legend(names); c.legend(names);
  P.start(() => {
    play.textContent = timer ? "停止" : "播放";
    const g = ([x, y]) => [x, K * y], loss = ([x, y]) => (x * x + K * y * y) / 2;
    const run = (update) => { let q = [p.x, p.y]; const m = [0, 0], v = [0, 0], out = [q]; for (let t = 1; t <= 150; t++) { const d = g(q); q = q.map((a, i) => a - update(d[i], i, m, v, t)); out.push(q); } return out; };
    const paths = [
      run((d) => lr.v * d),
      run((d, i, m) => { m[i] = beta.v * m[i] + d; return lr.v * m[i]; }),
      run((d, i, m, v, t) => { m[i] = 0.9 * m[i] + 0.1 * d; v[i] = 0.999 * v[i] + 0.001 * d * d; return (lr.v * m[i]) / (1 - 0.9 ** t) / (Math.sqrt(v[i] / (1 - 0.999 ** t)) + 1e-8); }),
    ];
    [0.5, 2, 5, 10, 18, 30].forEach((L) => s.line(P.range(81, (i) => [Math.sqrt(2 * L) * Math.cos(i * Math.PI / 40), Math.sqrt(2 * L / K) * Math.sin(i * Math.PI / 40)]), P.color("line"), 1));
    c.axes([0, 50, 100, 150], [-8, -4, 0], "步數", (v) => `1e${v}`);
    paths.forEach((path, i) => {
      const part = path.slice(0, upto.v + 1), last = part.at(-1);
      s.line(part, P.color(names[i][1])); if (Math.abs(last[0]) < 5.2 && Math.abs(last[1]) < 3.2) s.dot(...last, P.color(names[i][1]), 6);
      c.line(part.map((q, t) => [t, Math.log10(loss(q) + 1e-99)]).map(([t, v]) => [t, v < -8 || v > 3 ? NaN : v]), P.color(names[i][1]));
    });
    s.dot(p.x, p.y, P.color("ink"), 6); s.text("起點", p.x, p.y, { dx: 10, dy: -10 });
    P.say(`第 ${upto.v} 步的損失：` + paths.map((q, i) => `${names[i][0]} ${loss(q[upto.v]).toExponential(1)}`).join("，") + "。Adam 的兩個係數固定為 0.9 與 0.999。");
  });
})();
