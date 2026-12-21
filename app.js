(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const projectDialog = $("#project-dialog");
  const contactDialog = $("#contact-dialog");

  function initProfile() {
    const p = data.profile;
    $("#nav-brand-name").textContent = p.brandName;
    $("#hero-role").textContent = p.roleTag;
    $("#hero-sub").textContent = p.subline;
    $("#meta-location").textContent = p.location;
    $("#meta-email").textContent = p.email;
    $("#mailto-btn").href = `mailto:${p.email}?subject=${encodeURIComponent("演示预约 · SUPER")}`;
    $("#footer-year").textContent = new Date().getFullYear();

    $("#hero-stats").innerHTML = p.stats
      .map(
        (s) => `
        <div class="metric">
          <strong>${s.value}</strong>
          <span>${s.label}</span>
        </div>`
      )
      .join("");
  }

  function renderWorks() {
    $("#works-grid").innerHTML = data.projects
      .map((proj) => {
        const logo = proj.logoImg
          ? `<img src="${proj.logoImg}" alt="${proj.title}" loading="lazy" />`
          : `<span style="color:${proj.accent}">${proj.logoText}</span>`;

        return `
          <button type="button" class="work-card reveal" data-open-project="${proj.id}">
            <div class="work-top">
              <div class="work-id">
                <div class="work-logo">${logo}</div>
                <span class="work-tag">${proj.number} · ${proj.tag}</span>
              </div>
              <span class="work-arrow" aria-hidden="true">简报 →</span>
            </div>
            <div>
              <h3 class="work-title">${proj.title}</h3>
              <p class="work-oneliner">${proj.oneLiner}</p>
            </div>
            <div class="work-pills">
              ${proj.pills.map((t) => `<span>${t}</span>`).join("")}
            </div>
          </button>`;
      })
      .join("");
  }

  function openProject(id) {
    const proj = data.projects.find((p) => p.id === id);
    if (!proj) return;

    $("#dialog-tag").textContent = `${proj.number} · ${proj.tag}`;
    $("#dialog-title").textContent = proj.title;
    $("#dialog-body").innerHTML = `
      <p class="brief-oneliner">${proj.oneLiner}</p>
      <ul class="brief-list">
        ${proj.brief.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <div class="ip-tip">🔒 原创资产保护：完整方案与实机演示面向合作方 1 对 1 开放。</div>`;
    $("#dialog-foot").innerHTML = `
      <button type="button" class="btn btn-gold btn-sm" data-inquire="${proj.title}（${proj.tag}）">
        预约实机演示 →
      </button>`;

    projectDialog.showModal();
  }

  function openInquiry(defaultType) {
    if (projectDialog.open) projectDialog.close();
    const sel = $("#inq-type");
    if (defaultType && sel) {
      const opt = Array.from(sel.options).find((o) => o.value.includes(defaultType.split("（")[0]));
      if (opt) sel.value = opt.value;
    }
    contactDialog.showModal();
  }

  function initTheme() {
    const saved = localStorage.getItem("super-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
      setMetaTheme(saved);
    }
    $("#theme-toggle").addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("super-theme", next);
      setMetaTheme(next);
    });
  }

  function setMetaTheme(t) {
    const m = $('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#f7f5f0" : "#08090c");
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
  }

  async function copyText(text, msg) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    showToast(msg);
  }

  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((e) => io.observe(e));
  }

  function initCanvas() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const c = $("#ambient-canvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    let w = 0, h = 0, pts = [];

    function resize() {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      const n = w < 640 ? 12 : 24;
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: Math.random() * 1.2 + 0.5,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const light = document.documentElement.getAttribute("data-theme") === "light";
      ctx.fillStyle = light ? "rgba(154,118,54,0.28)" : "rgba(216,181,116,0.3)";
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  function bindEvents() {
    document.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-project]");
      if (openBtn) return openProject(openBtn.dataset.openProject);

      const inqBtn = e.target.closest("[data-inquire]");
      if (inqBtn) return openInquiry(inqBtn.dataset.inquire);
    });

    ["#open-contact-top", "#open-contact-hero", "#open-contact-bottom", "#mobile-dock-contact"].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener("click", () => openInquiry());
    });

    [projectDialog, contactDialog].forEach((dlg) => {
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg || e.target.closest("[data-close-dialog]")) dlg.close();
      });
    });

    $("#copy-email-btn").addEventListener("click", () => {
      copyText(data.profile.email, `已复制：${data.profile.email}`);
    });

    $("#inquiry-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const txt = `【演示预约 · SUPER】\n称呼：${fd.get("name")}\n项目：${fd.get("type")}\n需求：${fd.get("brief")}`;
      copyText(txt, "预约摘要已复制，可直接发微信或邮件！");
      contactDialog.close();
      e.target.reset();
    });
  }

  initProfile();
  renderWorks();
  initTheme();
  bindEvents();
  initReveal();
  initCanvas();
})();
