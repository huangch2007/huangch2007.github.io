(() => {
  const s = P.stage({ title: "平面的變換。拖曳兩個基底向量的終點", x: [-4, 4], y: [-4, 4] });
  const a = { x: 1.5, y: 0.5 }, b = { x: -0.5, y: 1.25 };
  P.select("快速設定", [["", "自訂"], ["1,0,0,1", "不變"], ["0,1,-1,0", "旋轉 90 度"], ["1,0,1,1", "推移"], ["-1,0,0,1", "左右翻轉"], ["1,2,0.5,1", "壓成一條線"]], (v) => {
    if (v) [a.x, a.y, b.x, b.y] = v.split(",").map(Number);
  });
  s.drag([a, b]);
  const F = [[0.2, 0], [0.2, 1], [0.8, 1], [0.8, 0.8], [0.4, 0.8], [0.4, 0.6], [0.7, 0.6], [0.7, 0.4], [0.4, 0.4], [0.4, 0]];
  P.start(() => {
    const T = ([x, y]) => [x * a.x + y * b.x, x * a.y + y * b.y];
    s.grid();
    for (let i = -8; i <= 8; i++) { s.line([T([i, -8]), T([i, 8])], P.color("line"), 1); s.line([T([-8, i]), T([8, i])], P.color("line"), 1); }
    s.fill([[0, 0], [1, 0], [1, 1], [0, 1]].map(T), P.color("s3"), 0.25);
    s.fill(F.map(T), P.color("ink"), 0.75);
    s.arrow(0, 0, a.x, a.y, P.color("s1")); s.arrow(0, 0, b.x, b.y, P.color("s2"));
    s.text("e₁ 的去處", a.x, a.y, { dx: 10 }); s.text("e₂ 的去處", b.x, b.y, { dx: 10 });
    const det = a.x * b.y - a.y * b.x;
    P.say(`矩陣的第一行是 (${P.f(a.x)}, ${P.f(a.y)})，第二行是 (${P.f(b.x)}, ${P.f(b.y)})。<br>行列式 ${P.f(det)}。${Math.abs(det) < 0.05 ? "平面幾乎被壓成一條線。" : det < 0 ? "負號代表方向翻轉。" : `單位正方形的面積變成 ${P.f(det)} 倍。`}`);
  });
})();
