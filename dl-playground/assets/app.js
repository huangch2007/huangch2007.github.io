// 前置檢查、口試勾選與批改進度。資料只存在這台電腦的瀏覽器。
(() => {
  const chapter = document.body.dataset.chapter;
  const key = `dl-playground:${chapter}`;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch { /* 無法讀取時當作沒有紀錄 */ }
  const store = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch { /* 不影響操作 */ } };

  document.querySelectorAll(".quiz").forEach((box, i) => {
    const why = box.querySelector(".why");
    const mark = document.createElement("b");
    why.prepend(mark, " ");
    const show = (value) => {
      const right = value === box.dataset.answer;
      mark.textContent = right ? "答對了。" : "再想想。";
      mark.className = right ? "ok" : "no";
      why.hidden = false;
    };
    const old = saved[`q${i}`];
    if (old !== undefined) { box.querySelector(`[value="${old}"]`).checked = true; show(old); }
    box.addEventListener("change", (e) => { saved[`q${i}`] = e.target.value; store(); show(e.target.value); });
  });
  document.querySelectorAll("[data-oral]").forEach((box) => {
    const name = `o${box.dataset.oral}`;
    box.checked = !!saved[name];
    box.addEventListener("change", () => { saved[name] = box.checked; store(); });
  });

  const nav = document.querySelector("nav details");
  if (matchMedia("(max-width:900px)").matches) nav.open = false;

  const grade = document.getElementById("grade");
  const paint = (data) => {
    document.querySelectorAll(".tick,.state").forEach((el) => {
      const r = data[el.dataset.chapter];
      if (!r) return;
      el.textContent = `${r.passed}/${r.total}`;
      el.classList.toggle("done", r.passed === r.total);
    });
    if (!grade) return;
    const r = data[chapter];
    if (!r) { grade.textContent = "還沒有批改紀錄。"; return; }
    const word = { pass: "通過", fail: "未過", todo: "未寫" };
    const title = document.createElement("p");
    title.textContent = `上次批改：${r.checked_at}，通過 ${r.passed}/${r.total}`;
    const list = document.createElement("ul");
    r.checks.forEach((c) => {
      const li = document.createElement("li"), b = document.createElement("b");
      b.className = c.status; b.textContent = word[c.status];
      li.append(b, `　${c.title}`);
      if (c.status === "fail") li.append(document.createElement("br"), c.message);
      list.append(li);
    });
    grade.replaceChildren(title, list);
  };
  if (grade) grade.textContent = "線上版不提供自動批改，請在本機的專案裡執行上面的指令。";
})();
