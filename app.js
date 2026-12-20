(function () {
  const data = window.SITE_DATA;
  if (!data) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // 1. 绑定基础个人品牌数据
  function hydrateProfile() {
    const p = data.profile;
    $("#nav-brand-name").textContent = p.brandName;
    $("#nav-brand-sub").textContent = p.brandSub;
    $("#hero-availability").textContent = p.availability;
    $("#hero-role").textContent = p.roleTitle;
    $("#hero-lead").textContent = p.heroLead;

    $("#card-display-name").textContent = p.displayName;
    $("#card-location").textContent = p.location;
    $("#card-email").textContent = p.email;
    $("#copy-email-label").textContent = `复制邮箱：${p.email}`;
    $("#mailto-btn").href = `mailto:${p.email}?subject=${encodeURIComponent("合作与实机演示预约 · 来自 SUPER 官网")}`;
    $("#footer-brand").textContent = p.brandName;
    $("#footer-year").textContent = new Date().getFullYear();

    $("#hero-stats").innerHTML = p.stats
      .map(
        (s) => `
        <div class="stat-item">
          <strong>${s.value}${s.suffix}</strong>
          <span>${s.label}</span>
        </div>`
      )
      .join("");
  }

  // 2. 渲染首屏右侧生态星图
  function renderHeroOrbit() {
    const wrap = $("#hero-orbit-list");
    wrap.innerHTML = data.projects
      .map(
        (proj) => `
        <button type="button" class="orbit-item" data-open-project="${proj.id}">
          <span class="orbit-left">
            <span class="orbit-dot" style="background:${proj.accent}; box-shadow:0 0 12px ${proj.accent}88"></span>
            <span class="orbit-meta">
              <strong>${proj.number} · ${proj.title.split(" · ")[0]}</strong>
              <small>${proj.categoryLabel}</small>
            </span>
          </span>
          <span class="orbit-arrow" aria-hidden="true">简报 →</span>
        </button>`
      )
      .join("");
  }

  // 3. 渲染四阶段全生命周期战略版图
  function renderLifecycle() {
    const wrap = $("#lifecycle-grid");
    wrap.innerHTML = data.lifecycleStages
      .map(
        (st) => `
        <article class="lifecycle-card reveal">
          <div class="lifecycle-top">
            <span class="lifecycle-index">STAGE ${st.index}</span>
            <span class="lifecycle-age" style="color:${st.accent}">${st.ageTag}</span>
          </div>
          <h3>${st.title}</h3>
          <p>${st.summary}</p>
          <div class="lifecycle-foot" style="color:${st.accent}">${st.highlight}</div>
        </article>`
      )
      .join("");
  }

  // 4. 渲染五大精选作品展厅（无仓库链接、保护资产）
  function renderProjects(filter = "all") {
    const wrap = $("#projects-grid");
    const list =
      filter === "all"
        ? data.projects
        : data.projects.filter((p) => p.category === filter);

    wrap.innerHTML = list
      .map((proj) => {
        const isFeatured = filter === "all" && proj.featured;
        const logoHtml = proj.logoImg
          ? `<img src="${proj.logoImg}" alt="${proj.title} 图标" loading="lazy" />`
          : `<span style="color:${proj.accent}">${proj.logoText || proj.number}</span>`;

        const mockRows = proj.mockUI.rows
          .map(
            (r) => `
            <div class="mock-row">
              <span>${r.label}</span>
              <span class="mock-status tone-${r.tone}">${r.status}</span>
            </div>`
          )
          .join("");

        const mockBox = `
          <div class="mock-ui" aria-label="${proj.title} 核心能力概览">
            <div class="mock-ui-bar">
              <span class="mock-ui-title">
                <span class="mock-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                ${proj.mockUI.header}
              </span>
              <span class="mock-badge" style="color:${proj.accent}; border-color:${proj.accent}44">${proj.mockUI.badge}</span>
            </div>
            ${mockRows}
          </div>`;

        const mainInfo = `
          <div class="project-main">
            <div class="project-head">
              <div class="project-id-group">
                <div class="project-logo">${logoHtml}</div>
                <div class="project-title-wrap">
                  <div class="project-kicker">
                    <span>NO.${proj.number}</span>
                    <span>·</span>
                    <span>${proj.categoryLabel}</span>
                  </div>
                  <h3 class="project-title">${proj.title}</h3>
                  <p class="project-subtitle" style="color:${proj.accent}">${proj.subtitle}</p>
                </div>
              </div>
            </div>

            <p class="project-overview">${proj.overview}</p>

            <div class="project-metrics">
              ${proj.metrics
                .map(
                  (m) => `
                  <div class="metric-box">
                    <small>${m.k}</small>
                    <strong>${m.v}</strong>
                  </div>`
                )
                .join("")}
            </div>

            <div class="deliverable-tags">
              ${proj.deliverables.map((d) => `<span>${d}</span>`).join("")}
            </div>

            <div class="project-actions">
              <button type="button" class="btn btn-gold btn-sm" data-open-project="${proj.id}">
                查看项目简报
              </button>
              <button type="button" class="btn btn-ghost btn-sm" data-inquire-project="${proj.title}">
                预约实机演示
              </button>
            </div>
          </div>`;

        return `
          <article class="project-card ${isFeatured ? "is-featured" : ""}">
            ${mainInfo}
            ${mockBox}
          </article>`;
      })
      .join("");
  }

  // 5. 渲染 AI 核心能力（对外展示价值成果，不暴露内部实现细节）
  let activeCapId = data.aiCapabilities[0].id;

  function renderAICapabilities() {
    const tabsEl = $("#ai-tabs");
    const panelEl = $("#ai-detail-panel");

    tabsEl.innerHTML = data.aiCapabilities
      .map(
        (cap) => `
        <button type="button" class="ai-tab ${cap.id === activeCapId ? "is-active" : ""}" data-cap-id="${cap.id}" role="tab" aria-selected="${cap.id === activeCapId}">
          <small>${cap.tag}</small>
          <strong>${cap.title}</strong>
        </button>`
      )
      .join("");

    const active = data.aiCapabilities.find((c) => c.id === activeCapId) || data.aiCapabilities[0];
    panelEl.innerHTML = `
      <div>
        <span class="mono-label">${active.tag} · VALUE OUTCOMES</span>
        <h3>${active.title}</h3>
        <p>${active.desc}</p>
      </div>
      <ol class="arch-flow">
        ${active.outcomes
          .map(
            (step, idx) => `
            <li>
              <span class="arch-step-num">0${idx + 1}</span>
              <span>${step}</span>
            </li>`
          )
          .join("")}
      </ol>
      <div class="applied-row">
        <span>已验证落地项目：</span>
        ${active.appliedIn.map((name) => `<span class="applied-pill">${name}</span>`).join("")}
      </div>`;
  }

  // 6. 渲染全链路交付矩阵
  function renderDelivery() {
    $("#delivery-grid").innerHTML = data.deliveryMatrix
      .map(
        (d) => `
        <article class="delivery-card reveal">
          <div class="delivery-step">${d.step}</div>
          <h3>${d.title}</h3>
          <ul>
            ${d.items.map((it) => `<li>${it}</li>`).join("")}
          </ul>
        </article>`
      )
      .join("");
  }

  // 7. 精简防泄密版项目简报弹窗
  const projectDialog = $("#project-dialog");
  const contactDialog = $("#contact-dialog");

  function openProjectDialog(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj) return;

    $("#dialog-category").textContent = `NO.${proj.number} · ${proj.categoryLabel}`;
    $("#dialog-title").textContent = proj.title;
    $("#dialog-subtitle").textContent = proj.subtitle;

    $("#dialog-body").innerHTML = `
      <div class="dialog-section">
        <h4>核心定位</h4>
        <p style="margin:0;color:var(--text-muted);font-size:0.92rem;">${proj.overview}</p>
      </div>
      <div class="dialog-section">
        <h4>核心商业价值</h4>
        <ul class="dialog-list">
          ${proj.briefHighlights.map((hl) => `<li>${hl}</li>`).join("")}
        </ul>
      </div>
      <div class="dialog-section">
        <h4>交付形态</h4>
        <div class="deliverable-tags">
          ${proj.deliverables.map((d) => `<span style="border-color:var(--border-strong);color:var(--text);">✓ ${d}</span>`).join("")}
        </div>
      </div>
      <div class="ip-notice">
        <span aria-hidden="true">🔒</span>
        <span>${proj.valuePromise} 为保护原创核心资产，完整业务流、架构细节与实机演示仅面向意向合作方定向展示。</span>
      </div>`;

    $("#dialog-footer").innerHTML = `
      <span class="dialog-foot-note">支持 1 对 1 实机演示与专属品牌定制</span>
      <button type="button" class="btn btn-gold btn-sm" data-inquire-project="${proj.title}">
        预约该项目实机演示 →
      </button>`;

    projectDialog.showModal();
  }

  function openInquiryWithProject(projectTitle) {
    if (projectDialog.open) projectDialog.close();
    const select = $("#inq-type");
    if (projectTitle && select) {
      const matched = Array.from(select.options).find((opt) => opt.value === projectTitle);
      if (matched) select.value = projectTitle;
    }
    contactDialog.showModal();
  }

  // 8. 主题切换（暗奢 / 雅白）
  function initTheme() {
    const saved = localStorage.getItem("super-theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.setAttribute("data-theme", saved);
      updateThemeColorMeta(saved);
    }
    $("#theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("super-theme", next);
      updateThemeColorMeta(next);
      showToast(next === "dark" ? "已切换至「曜石暗奢」主题" : "已切换至「宣纸雅白」主题");
    });
  }

  function updateThemeColorMeta(theme) {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f6f3ec" : "#090a0d");
  }

  // 9. 轻提示 Toast & 剪贴板工具
  let toastTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg);
    }
  }

  // 10. 极克制的星轨粒子背景（移动端减少粒子数量保证省电丝滑）
  function initAmbientCanvas() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = $("#ambient-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let particles = [];

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const maxCount = w < 640 ? 16 : 36;
      const count = Math.min(maxCount, Math.floor((w * h) / 42000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        r: Math.random() * 1.4 + 0.6,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const dotColor = isLight ? "rgba(156,120,56,0.32)" : "rgba(216,181,116,0.34)";
      const lineColor = isLight ? "rgba(156,120,56,0.08)" : "rgba(216,181,116,0.07)";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = dotColor;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  // 11. 滚动渐入观察器
  function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    items.forEach((el) => io.observe(el));
  }

  // 12. 全局事件绑定
  function bindEvents() {
    $("#project-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      $$(".filter-chip").forEach((c) => {
        c.classList.toggle("is-active", c === btn);
        c.setAttribute("aria-selected", c === btn ? "true" : "false");
      });
      renderProjects(btn.dataset.filter);
    });

    $("#ai-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cap-id]");
      if (!btn) return;
      activeCapId = btn.dataset.capId;
      renderAICapabilities();
    });

    document.addEventListener("click", (e) => {
      const openProj = e.target.closest("[data-open-project]");
      if (openProj) {
        openProjectDialog(openProj.dataset.openProject);
        return;
      }
      const inquireProj = e.target.closest("[data-inquire-project]");
      if (inquireProj) {
        openInquiryWithProject(inquireProj.dataset.inquireProject);
      }
    });

    ["#open-contact-modal-top", "#open-contact-modal-hero", "#open-contact-modal-bottom", "#mobile-dock-contact"].forEach((id) => {
      const el = $(id);
      if (el) el.addEventListener("click", () => contactDialog.showModal());
    });

    [projectDialog, contactDialog].forEach((dlg) => {
      dlg.addEventListener("click", (e) => {
        if (e.target === dlg || e.target.closest("[data-close-dialog]")) {
          dlg.close();
        }
      });
    });

    $("#copy-email-btn").addEventListener("click", () => {
      copyText(data.profile.email, `已复制联系邮箱：${data.profile.email}`);
    });

    $("#inquiry-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(e.target);
      const summary = [
        "【合作与演示预约 · 来自 SUPER 个人官网】",
        `联系方：${fd.get("name")}`,
        `意向方向：${fd.get("type")}`,
        `交流事项：${fd.get("brief")}`,
        `联系邮箱：${data.profile.email}`,
      ].join("\n");
      copyText(summary, "合作摘要已复制，可直接粘贴发送微信或邮件！");
      contactDialog.close();
      e.target.reset();
    });
  }

  hydrateProfile();
  renderHeroOrbit();
  renderLifecycle();
  renderProjects("all");
  renderAICapabilities();
  renderDelivery();
  initTheme();
  bindEvents();
  initReveal();
  initAmbientCanvas();
})();
