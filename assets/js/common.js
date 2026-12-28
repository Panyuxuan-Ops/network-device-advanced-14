/* 公共脚本：导航、首页渲染、目录渲染、学习进度 */
(function () {
  const D = window.COURSE_DATA;
  const CFG = window.SITE_CONFIG;
  window.esc = s => String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
  window.unitOf = id => D.units.find(u => u.id === id);
  window.epOf = id => D.episodes.find(e => e.id === id);

  /* ---------- 进度 ---------- */
  const KEY = "net14-progress-v1";
  window.progress = {
    all() { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } },
    watched(id) { return !!this.all()[id]; },
    mark(id) {
      const a = this.all(); a[id] = { watched: true, watchedAt: Date.now() };
      try { localStorage.setItem(KEY, JSON.stringify(a)); } catch (e) {}
    }
  };

  /* ---------- 移动端菜单 ---------- */
  const hb = document.querySelector(".hamburger");
  if (hb) hb.addEventListener("click", () => {
    const nav = document.querySelector(".nav");
    if (nav) { nav.classList.toggle("open"); hb.setAttribute("aria-expanded", String(nav.classList.contains("open"))); }
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      const nav = document.querySelector(".nav.open");
      if (nav) { nav.classList.remove("open"); hb && hb.setAttribute("aria-expanded", "false"); }
    }
  });

  /* ---------- 首页：章节卡 & 节目列表 ---------- */
  const chapterGrid = document.getElementById("chapterGrid");
  if (chapterGrid) {
    chapterGrid.innerHTML = D.units.map(u => `
      <a class="chapter" href="catalog.html#chapter-${u.id}">
        <div class="no">${esc(u.no)} · ${esc(u.range)}</div>
        <h3>${esc(u.name)}</h3>
        <div class="en">${esc(u.en)}</div>
        <p>${esc(u.desc)}</p>
        <div class="tags">${u.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        <span class="go">进入第 ${u.id} 章 →</span>
      </a>`).join("");
  }

  const homeList = document.getElementById("homeEpisodes");
  if (homeList) {
    homeList.innerHTML = D.episodes.map(e => `
      <a class="ep" href="lessons/${e.id}.html">
        <div class="head">
          <span class="num">${esc(e.no)}</span>
          <span class="unit">${esc(unitOf(e.unit) ? unitOf(e.unit).name : "")}</span>
          <span class="badge ${esc(e.grade)}" style="margin-left:auto">${esc(e.grade)} 档</span>
        </div>
        <h3>${esc(e.title)}</h3>
        <div class="prop">${esc(e.theorem)}</div>
        <div class="meta">
          <span>${esc(e.source)}</span>
          <span style="margin-left:auto">${esc(e.duration)}</span>
          <span class="go">进入学习 →</span>
        </div>
      </a>`).join("");
  }

  /* ---------- 目录页：筛选 + 卡片 ---------- */
  const filterbar = document.getElementById("filterbar");
  const grid = document.getElementById("catalogGrid");
  if (filterbar && grid) {
    const makeBtn = (id, label) => `<button data-unit="${id}" class="${id === 0 ? "active" : ""}" aria-pressed="${id === 0}">${label}</button>`;
    filterbar.innerHTML = makeBtn(0, "全部 " + D.episodes.length) + D.units.map(u => makeBtn(u.id, u.name + " " + D.episodes.filter(e => e.unit === u.id).length)).join("");
    const render = (unitId) => {
      const list = unitId === 0 ? D.episodes : D.episodes.filter(e => e.unit === unitId);
      grid.innerHTML = list.map(e => `
        <a class="ep" href="lessons/${e.id}.html" data-unit="${e.unit}">
          <div class="head">
            <span class="num">${esc(e.no)}</span>
            <span class="unit">${esc(unitOf(e.unit) ? unitOf(e.unit).name : "")}</span>
            <span class="badge ${esc(e.grade)}" style="margin-left:auto">${esc(e.grade)} 档</span>
          </div>
          <h3>${esc(e.title)}</h3>
          <div class="prop">${esc(e.theorem)}</div>
          <div class="meta">
            <span>${esc(e.source)}</span>
            <span style="margin-left:auto">${esc(e.duration)}</span>
            <span class="go">进入学习 →</span>
          </div>
        </a>`).join("");
    };
    render(0);
    filterbar.addEventListener("click", ev => {
      const b = ev.target.closest("button[data-unit]");
      if (!b) return;
      filterbar.querySelectorAll("button").forEach(x => { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
      b.classList.add("active"); b.setAttribute("aria-pressed", "true");
      render(Number(b.dataset.unit));
    });
    const applyHash = () => {
      const m = location.hash.match(/^#chapter-(\d+)$/);
      if (m) {
        const b = filterbar.querySelector(`button[data-unit="${m[1]}"]`);
        if (b) b.click();
      }
    };
    applyHash();
    addEventListener("hashchange", applyHash);
  }

  /* ---------- 首页统计 ---------- */
  const statEp = document.getElementById("statEp"), statUnit = document.getElementById("statUnit"),
        statVideo = document.getElementById("statVideo"), statQuiz = document.getElementById("statQuiz");
  if (statEp) statEp.textContent = D.episodes.length;
  if (statUnit) statUnit.textContent = D.units.length;
  if (statVideo) statVideo.textContent = D.episodes.length;
  if (statQuiz) statQuiz.textContent = D.episodes.reduce((n, e) => n + e.quiz.length, 0);

  /* ---------- 命题表页 ---------- */
  const propBody = document.getElementById("propBody");
  if (propBody) {
    propBody.innerHTML = D.episodes.map(e => `
      <tr>
        <td>${esc(e.no)}</td>
        <td class="t">${esc(e.theorem)}</td>
        <td class="c">${esc(e.counter)}</td>
        <td>${esc(e.source)}</td>
        <td><span class="badge ${esc(e.grade)}">${esc(e.grade)}</span></td>
      </tr>`).join("");
  }
})();
