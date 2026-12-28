/* 学习页：6 页翻页 + 视频播完自动弹题 + 随堂练习 */
(function () {
  const C = window.COURSE_DATA, CFG = window.SITE_CONFIG;
  const epId = document.body.dataset.ep || "01";
  const ep = C.episodes.find(e => e.id === epId);
  if (!ep) { document.getElementById("lesson").innerHTML = '<p style="padding:40px">未找到本集数据</p>'; return; }
  const idx = C.episodes.findIndex(e => e.id === epId);
  const next = C.episodes[idx + 1] || null;
  const unit = C.units.find(u => u.id === ep.unit);
  const post = id => "../assets/posters/" + id + ".jpg";

  document.title = ep.no + " · " + ep.title + " · " + CFG.title;
  const numEl = document.getElementById("lnum"); if (numEl) numEl.textContent = ep.no;
  const nameEl = document.getElementById("lname"); if (nameEl) nameEl.textContent = ep.title;

  /* ---------- 6 页 ---------- */
  const quizPreview = ep.quiz.map((q, i) => `
    <div class="question" style="border-top:0;padding-top:0;margin-top:10px">
      <div class="q">${i + 1}. ${esc(q.q)}</div>
      <div class="opts">${q.options.map(o => `<div class="opt"><input type="radio" disabled><span>${esc(o)}</span></div>`).join("")}</div>
    </div>`).join("");

  const slides = [
    {
      kicker: "第 1 页 · 命题",
      title: ep.title,
      lead: "这一集只证明一句话，并且会在 S4 亲手把它推翻一次。",
      body: `
        <div class="prop-box">
          <div class="lab">命题（主题原句）</div>
          <div class="sentence">${esc(ep.theorem)}</div>
        </div>
        <div class="prop-meta">
          <span class="chip">${esc(unit ? unit.name : "")}</span>
          <span class="chip">${esc(ep.source)}</span>
          <span class="chip">${esc(ep.grade)} 档</span>
          ${ep.tags.map(t => `<span class="chip">${esc(t)}</span>`).join("")}
        </div>`
    },
    {
      kicker: "第 2 页 · 条件与机制",
      title: "先看这一集铺的条件",
      lead: "三个要点，按顺序看下来就能复述命题。",
      body: `<div class="guide-list">${ep.guide.map((g, i) => `
        <div class="guide-item"><span class="n">0${i + 1}</span><p>${esc(g)}</p></div>`).join("")}</div>`
    },
    {
      kicker: "第 3 页 · 反证",
      title: "改掉一个条件，结论就崩",
      lead: "S4 只允许改一处关键条件，红圈只标这一处。",
      body: `
        <div class="counter-box">
          <div class="row"><div class="k">唯一改动的条件</div><div class="v bad">${esc(ep.counter)}</div></div>
          <div class="row"><div class="k">改动之后</div><div class="v">命题的结论不再成立 —— 这正是它成立的原因</div></div>
        </div>
        <div class="counter-flag">S4 · 只改这一处</div>`
    },
    {
      kicker: "第 4 页 · 视频",
      title: ep.title,
      lead: "视频完整播放结束后，会自动弹出本节的 3 道随堂练习。",
      body: `
        <div class="video-wrap"><video id="lessonVideo" controls preload="metadata" poster="${post(ep.id)}" src="${CFG.videoSrc(ep.video)}"></video></div>
        <div class="video-hint">时长 ${esc(ep.duration)}　·　要看完整；中途暂停、拖动都不会触发弹题。</div>
        <button class="btn primary quiz-cta" id="openQuizBtn" type="button">查看本节练习题</button>
        <div class="anim-link">交互版动画：<a href="../animations/${Number(ep.id)}.html" target="_blank" rel="noopener">打开 ${esc(ep.no)} 交互动画（独立播放，可暂停/字幕）</a></div>`
    },
    {
      kicker: "第 5 页 · 随堂练习",
      title: "3 道单选，答案默认隐藏",
      lead: "视频播完后自动弹出；也可以点下面的按钮手动打开。",
      body: `
        <div id="preview">${quizPreview}</div>
        <button class="btn primary quiz-cta" id="openQuizBtn2" type="button">打开答题弹窗</button>`
    },
    {
      kicker: "第 6 页 · 小结",
      title: "把这一集收成三句话",
      lead: "记住命题，也记住它怕哪一个条件。",
      body: `
        <ul class="takeaways">${ep.takeaways.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <div class="prop-meta" style="margin-top:18px">
          <span class="chip">${esc(ep.no)}</span>
          <span class="chip">${esc(ep.source)}</span>
        </div>
        ${next
          ? `<div class="anim-link">下一集：<a href="${next.id}.html">${esc(next.no)} · ${esc(next.title)}</a></div>`
          : `<div class="anim-link">这是最后一集 —— 回到 <a href="../catalog.html">课程目录</a>。</div>`}
        <div class="anim-link"><a href="../catalog.html">← 返回课程目录</a>　·　<a href="../index.html">回到首页</a></div>`
    }
  ];

  const deck = document.getElementById("lesson");
  deck.innerHTML = slides.map((s, i) => `
    <section class="slide" id="slide-${i + 1}" aria-label="第 ${i + 1} 页">
      <div class="slide-card">
        <div class="slide-kicker">${esc(s.kicker)}</div>
        <h2>${esc(s.title)}</h2>
        <p class="lead">${esc(s.lead)}</p>
        ${s.body}
      </div>
    </section>`).join("") + `
    <div class="pager">
      <button id="prevBtn" type="button">← 上一页</button>
      <div class="dots" id="dots" role="tablist" aria-label="翻页"></div>
      <button id="nextBtn" type="button">下一页 →</button>
    </div>`;

  let cur = 1, total = slides.length;
  const slidesEls = [...document.querySelectorAll(".slide")];
  const dotsEl = document.getElementById("dots");
  dotsEl.innerHTML = slides.map((_, i) => `<button type="button" aria-label="第 ${i + 1} 页"></button>`).join("");
  const dotBtns = [...dotsEl.children];
  const prevBtn = document.getElementById("prevBtn"), nextBtn = document.getElementById("nextBtn");

  function show(n) {
    cur = Math.max(1, Math.min(total, n));
    slidesEls.forEach((el, i) => el.classList.toggle("active", i === cur - 1));
    dotBtns.forEach((b, i) => b.classList.toggle("on", i === cur - 1));
    prevBtn.disabled = cur === 1; nextBtn.disabled = cur === total;
    const v = document.getElementById("lessonVideo");
    if (v && cur !== 4 && !v.paused) v.pause();
    history.replaceState(null, "", "#slide-" + cur);
    const prog = document.getElementById("lprog");
    if (prog) prog.textContent = `第 ${cur} / ${total} 页`;
    if (cur === 4) {
      const v2 = document.getElementById("lessonVideo");
      if (v2 && v2.preload === "metadata") v2.load();
      const banner = document.getElementById("banner");
      setTimeout(() => { const v3 = document.getElementById("lessonVideo"); v3 && v3.focus && v3.focus(); }, 60);
      markVisited();
    }
    if (cur === 5) markVisited();
  }
  function markVisited() {
    try { if (!document.body.dataset.visited) { document.body.dataset.visited = "1"; } } catch (e) {}
  }
  prevBtn.addEventListener("click", () => show(cur - 1));
  nextBtn.addEventListener("click", () => show(cur + 1));
  dotBtns.forEach((b, i) => b.addEventListener("click", () => show(i + 1)));
  addEventListener("keydown", e => {
    if (document.getElementById("quizDialog").classList.contains("open")) return;
    if (e.target.matches("input,textarea,button,video")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { show(cur + 1); e.preventDefault(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { show(cur - 1); e.preventDefault(); }
    if (e.key === "Home") { show(1); e.preventDefault(); }
    if (e.key === "End") { show(total); e.preventDefault(); }
  });

  /* ---------- 弹题 ---------- */
  const dlg = document.getElementById("quizDialog");
  const quizHost = document.getElementById("quizHost");
  const banner = document.getElementById("banner");
  const stat = document.getElementById("qstat");
  let answered = new Set();

  function renderQuiz() {
    quizHost.innerHTML = ep.quiz.map((q, i) => `
      <div class="question" data-q="${i}">
        <div class="q">${i + 1}. ${esc(q.q)}</div>
        <div class="opts" role="radiogroup" aria-label="第 ${i + 1} 题">
          ${q.options.map((o, k) => `<label class="opt"><input type="radio" name="q${i}" value="${k}"><span>${esc(o)}</span></label>`).join("")}
        </div>
        <button class="ansbtn" type="button" aria-expanded="false">查看答案</button>
        <div class="answer-panel" hidden><b>答案：${"ABCD"[q.answer]}</b>　${esc(q.explain)}</div>
      </div>`).join("");
  }
  function updateStat() {
    stat.textContent = `已作答 ${answered.size} / ${ep.quiz.length}`;
  }
  function bindQuiz() {
    quizHost.querySelectorAll(".question").forEach((box, i) => {
      const q = ep.quiz[i];
      box.querySelectorAll('input[type=radio]').forEach(inp => {
        inp.addEventListener("change", () => {
          answered.add(i);
          box.querySelectorAll(".opt").forEach((lab, k) => {
            lab.classList.toggle("correct", k === q.answer);
            lab.classList.toggle("wrong", k === Number(inp.value) && k !== q.answer);
          });
          const btn = box.querySelector(".ansbtn");
          btn.textContent = "收起答案"; btn.setAttribute("aria-expanded", "true");
          box.querySelector(".answer-panel").hidden = false;
          updateStat();
        });
      });
      const btn = box.querySelector(".ansbtn");
      btn.addEventListener("click", () => {
        const p = box.querySelector(".answer-panel");
        const open = p.hidden;
        p.hidden = !open;
        btn.textContent = open ? "收起答案" : "查看答案";
        btn.setAttribute("aria-expanded", String(open));
      });
    });
    updateStat();
  }
  function openQuiz(auto) {
    banner.hidden = !auto;
    answered = new Set();
    renderQuiz(); bindQuiz();
    if (auto) {
      banner.textContent = "视频已完整播放，自动弹出本节的 3 道随堂练习。";
      progress.mark(epId);
    }
    dlg.classList.add("open");
    dlg.setAttribute("aria-hidden", "false");
    setTimeout(() => dlg.querySelector(".modal-panel").focus(), 30);
    document.body.style.overflow = "hidden";
  }
  function closeQuiz() {
    dlg.classList.remove("open");
    dlg.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    const b = document.getElementById("openQuizBtn");
    (b || document.getElementById("nextBtn")).focus();
  }
  document.getElementById("closeQuiz").addEventListener("click", closeQuiz);
  document.getElementById("closeQuiz2").addEventListener("click", closeQuiz);
  document.getElementById("redoQuiz").addEventListener("click", () => { answered = new Set(); renderQuiz(); bindQuiz(); });
  dlg.addEventListener("click", e => { if (e.target === dlg) closeQuiz(); });
  addEventListener("keydown", e => {
    if (e.key === "Escape" && dlg.classList.contains("open")) { e.preventDefault(); closeQuiz(); }
    if (e.key === "Tab" && dlg.classList.contains("open")) {
      const f = [...dlg.querySelectorAll('button,[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  document.getElementById("openQuizBtn").addEventListener("click", () => openQuiz(false));
  document.getElementById("openQuizBtn2").addEventListener("click", () => openQuiz(false));

  /* ---------- 视频播放结束 → 自动弹题 ---------- */
  const video = document.getElementById("lessonVideo");
  if (video) {
    video.addEventListener("ended", () => { openQuiz(true); });
    video.addEventListener("error", () => {
      const hint = video.parentElement && video.parentElement.nextElementSibling;
      if (hint) hint.innerHTML = "视频未找到：<b>请把 " + esc(ep.video) + " 放在站点根目录（与 index.html 同目录）</b>，或改 assets/js/config.js 里的 REMOTE_VIDEO_BASE。";
    });
  }

  /* ---------- 初始页 ---------- */
  const m = (location.hash || "").match(/^#slide-(\d+)$/) || (location.hash.match(/^#(quiz|video)$/) ? [null, location.hash === "#quiz" ? "5" : "4"] : null);
  show(m ? Number(m[1]) : 1);
  if (location.hash === "#quiz") openQuiz(false);
  if (progress.watched(epId)) { const t = document.getElementById("lprog"); if (t) t.textContent = "第 " + cur + " / " + total + " 页 · 视频已观看"; }
})();
