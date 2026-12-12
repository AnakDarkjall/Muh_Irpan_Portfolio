/**
 * ============================================================================
 * PORTFOLIO CORE APPLICATION & KAMEN RIDER DECADE ANIMATION ENGINE
 * ============================================================================
 */
(function () {
  "use strict";

  const STORAGE_KEY = "irpan_portfolio_custom_v2";
  const DEFAULT_DATA = deepClone(window.PORTFOLIO_DATA || {});

  let state = loadInitialData();
  let activeSkillFilter = "all";
  let roleIntervalId = null;
  let roleIndex = 0;
  let revealObserver = null;
  let sweepTimerId = null;

  // ---------- Hidden Admin Mode (Editor hanya untuk pemilik) ----------
  const ADMIN_KEY = "irpan_portfolio_admin";

  function initAdminMode() {
    const params = new URLSearchParams(window.location.search);
    const req = params.get("admin");
    const hashReq = window.location.hash || "";
    let enabled = false;

    if (req === "1" || hashReq === "#admin" || hashReq.includes("admin=1")) {
      enabled = true;
      try { localStorage.setItem(ADMIN_KEY, "1"); } catch (err) {}
    } else if (req === "0") {
      enabled = false;
      try { localStorage.removeItem(ADMIN_KEY); } catch (err) {}
    } else {
      try { enabled = localStorage.getItem(ADMIN_KEY) === "1"; } catch (err) { enabled = false; }
    }

    window.PORTFOLIO_ADMIN = enabled;

    if (enabled) {
      document.body.classList.add("is-admin");
      document.querySelectorAll(".admin-only").forEach((el) => el.classList.remove("admin-only"));
    }
  }

  // Aktifkan lebih awal agar tombol editor tampil/menghilang sebelum render.
  initAdminMode();

  // ---------- Utility Helpers ----------
  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function sanitizeUrl(url) {
    const raw = String(url || "").trim();
    if (!raw) return "";
    if (/^(https?:|mailto:|tel:|#)/i.test(raw)) return raw;
    if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(raw)) return "https://" + raw;
    return "";
  }

  function hexToRgbString(hex) {
    const clean = String(hex || "#FF6B1A").replace("#", "").trim();
    const full =
      clean.length === 3
        ? clean
            .split("")
            .map((c) => c + c)
            .join("")
        : clean;
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return "255, 107, 26";
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `${r}, ${g}, ${b}`;
  }

  function buildWhatsAppUrl(number, message) {
    const digits = String(number || "").replace(/\D/g, "");
    const base = `https://wa.me/${digits}`;
    return message ? `${base}?text=${encodeURIComponent(message)}` : base;
  }

  function loadInitialData() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return mergeWithDefaults(DEFAULT_DATA, parsed);
      }
    } catch (err) {
      console.warn("Gagal membaca data tersimpan di localStorage:", err);
    }
    return deepClone(DEFAULT_DATA);
  }

  function mergeWithDefaults(defaults, saved) {
    return {
      ...deepClone(defaults),
      ...saved,
      settings: {
        ...deepClone(defaults.settings || {}),
        ...(saved.settings || {}),
        showSections: {
          ...deepClone((defaults.settings && defaults.settings.showSections) || {}),
          ...((saved.settings && saved.settings.showSections) || {})
        }
      },
      profile: {
        ...deepClone(defaults.profile || {}),
        ...(saved.profile || {})
      },
      contact: {
        ...deepClone(defaults.contact || {}),
        ...(saved.contact || {})
      }
    };
  }

  function saveToLocalStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      console.error("Gagal menyimpan ke localStorage:", err);
      showToast("Penyimpanan browser penuh. Gunakan gambar lebih kecil atau langsung download portfolio-data.js.");
      return false;
    }
  }

  // ---------- Toast Notification ----------
  function showToast(message) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "opacity 0.25s, transform 0.25s";
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  // ---------- Theme & FX Application ----------
  function applyThemeAndVisibility() {
    const settings = state.settings || {};
    const accent = settings.accentColor || "#FF6B1A";
    const accent2 = settings.accentSecondary || "#FF9F43";
    const root = document.documentElement;

    root.style.setProperty("--accent", accent);
    root.style.setProperty("--accent-2", accent2);
    root.style.setProperty("--accent-rgb", hexToRgbString(accent));

    document.body.classList.toggle("fx-reduced", settings.enableDecadeFx === false);

    // Visibilitas section & navigasi terkait
    const showSections = settings.showSections || {};
    document.querySelectorAll("[data-section-block]").forEach((sec) => {
      const key = sec.getAttribute("data-section-block");
      const visible = showSections[key] !== false;
      sec.classList.toggle("is-hidden-section", !visible);
    });

    document.querySelectorAll("[data-section]").forEach((link) => {
      const key = link.getAttribute("data-section");
      const visible = showSections[key] !== false;
      link.style.display = visible ? "" : "none";
    });
  }

  // ---------- Decade Intro Curtain ----------
  function initIntroCurtain() {
    const intro = document.getElementById("decade-intro");
    const skipBtn = document.getElementById("skip-intro-btn");
    const introName = document.getElementById("intro-name");
    if (!intro) return;

    if (introName && state.profile && state.profile.name) {
      introName.textContent = state.profile.name.toUpperCase();
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shouldPlay =
      state.settings?.enableIntroCurtain !== false &&
      state.settings?.enableDecadeFx !== false &&
      !prefersReduced;

    if (!shouldPlay) {
      intro.classList.add("is-hidden");
      return;
    }

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      intro.classList.add("is-exiting");
      setTimeout(() => {
        intro.classList.add("is-hidden");
      }, 720);
    };

    if (skipBtn) {
      skipBtn.addEventListener("click", dismiss);
    }
    intro.addEventListener("click", (e) => {
      if (e.target === intro || e.target.closest(".curtain-bars")) dismiss();
    });

    setTimeout(dismiss, 950);
  }

  // ---------- Decade Dimension Sweep Effect ----------
  function triggerDimensionSweep(labelText) {
    if (state.settings?.enableDecadeFx === false) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const overlay = document.getElementById("dimension-sweep");
    const label = document.getElementById("sweep-label");
    if (!overlay) return;

    if (label) {
      label.textContent = labelText || "KAMEN RIDE";
    }

    overlay.classList.remove("is-active");
    // Force reflow agar animasi CSS dapat diputar ulang kapan saja
    void overlay.offsetWidth;
    overlay.classList.add("is-active");

    clearTimeout(sweepTimerId);
    sweepTimerId = setTimeout(() => {
      overlay.classList.remove("is-active");
    }, 760);
  }

  // ---------- Render Sections ----------
  function renderHero() {
    const { profile, contact, settings } = state;

    document.title = `${profile.name || "Portfolio"} — Portfolio`;

    const navBrand = document.getElementById("nav-brand-name");
    if (navBrand) navBrand.textContent = profile.shortName || profile.name;

    const heroBadge = document.getElementById("hero-badge");
    if (heroBadge) heroBadge.textContent = profile.badgeText || "";

    const heroName = document.getElementById("hero-name");
    if (heroName) heroName.textContent = profile.name || "";

    const heroHeadline = document.getElementById("hero-headline");
    if (heroHeadline) heroHeadline.textContent = profile.headline || "";

    const heroSummary = document.getElementById("hero-summary");
    if (heroSummary) heroSummary.textContent = profile.summary || "";

    const heroWaBtn = document.getElementById("hero-wa-btn");
    if (heroWaBtn) {
      heroWaBtn.href = buildWhatsAppUrl(
        contact.whatsappNumber,
        `Halo ${profile.name}, saya telah melihat portfolio Anda dan tertarik untuk berdiskusi mengenai peluang kerja.`
      );
    }

    // Quick Stats
    const statsEl = document.getElementById("hero-stats");
    if (statsEl) {
      const stats = Array.isArray(profile.quickStats) ? profile.quickStats : [];
      statsEl.innerHTML = stats
        .map(
          (st) => `
          <div class="stat-tile">
            <div class="stat-value">${escapeHtml(st.value)}</div>
            <div class="stat-label">${escapeHtml(st.label)}</div>
          </div>
        `
        )
        .join("");
    }

    // Rider Card Front & Back
    const cardSerial = document.getElementById("card-serial");
    if (cardSerial) cardSerial.textContent = settings?.cardCode || "DCD-01 // PORTFOLIO";

    const heroPhoto = document.getElementById("hero-photo");
    if (heroPhoto) {
      heroPhoto.src = profile.photo || "assets/profile.jpg";
      heroPhoto.alt = `Foto Profil ${profile.name || ""}`;
    }

    const cardName = document.getElementById("card-name");
    if (cardName) cardName.textContent = (profile.name || "").toUpperCase();

    const locationText = String(contact.cityShort || contact.domicile || "").trim();

    const cardCity = document.getElementById("card-city");
    if (cardCity) {
      cardCity.textContent = locationText;
      cardCity.style.display = locationText ? "" : "none";
    }

    const backInfo = document.getElementById("card-back-info");
    if (backInfo) {
      backInfo.innerHTML = `
        ${
          locationText
            ? `<div class="back-info-item">
                 <span>Domisili</span>
                 <strong>${escapeHtml(locationText)}</strong>
               </div>`
            : ""
        }
        <div class="back-info-item">
          <span>Email</span>
          <strong>${escapeHtml(contact.email)}</strong>
        </div>
        <div class="back-info-item">
          <span>WhatsApp</span>
          <strong>${escapeHtml(contact.whatsappDisplay)}</strong>
        </div>
        <div class="back-info-item">
          <span>Status</span>
          <strong>${escapeHtml(contact.availability)}</strong>
        </div>
      `;
    }

    const backWa = document.getElementById("card-back-wa");
    if (backWa) {
      backWa.href = buildWhatsAppUrl(
        contact.whatsappNumber,
        `Halo ${profile.name}, saya tertarik menghubungi Anda melalui portfolio.`
      );
    }

    const backLi = document.getElementById("card-back-li");
    if (backLi) {
      const liUrl = sanitizeUrl(contact.linkedinUrl);
      backLi.href = liUrl || "#contact";
      backLi.style.display = liUrl ? "" : "none";
    }

    const footerName = document.getElementById("footer-name");
    if (footerName) footerName.textContent = profile.name || "";

    setupRotatingRoles();
  }

  function setupRotatingRoles() {
    clearInterval(roleIntervalId);
    const el = document.getElementById("hero-dynamic-role");
    if (!el) return;

    const roles =
      Array.isArray(state.profile.rotatingRoles) && state.profile.rotatingRoles.length > 0
        ? state.profile.rotatingRoles
        : [state.profile.headline || "Professional Portfolio"];

    roleIndex = 0;
    el.textContent = roles[0];

    if (roles.length <= 1) return;

    roleIntervalId = setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      el.classList.add("is-swapping");
      setTimeout(() => {
        el.textContent = roles[roleIndex];
        el.classList.remove("is-swapping");
      }, 220);
    }, 3100);
  }

  function renderAbout() {
    const { profile, contact, languages, hobbies } = state;

    const aboutSummary = document.getElementById("about-summary");
    if (aboutSummary) aboutSummary.textContent = profile.summary || "";

    const metaPills = document.getElementById("about-meta-pills");
    if (metaPills) {
      const dom = String(contact.domicile || "").trim();
      metaPills.innerHTML = dom
        ? `<span class="meta-pill"><strong>Domisili:</strong> ${escapeHtml(dom)}</span>`
        : "";
      metaPills.style.display = dom ? "" : "none";
    }

    const workPref = document.getElementById("about-work-pref");
    if (workPref) workPref.textContent = contact.workPreference || "";

    const availability = document.getElementById("about-availability");
    if (availability) availability.textContent = contact.availability || "";

    const langEl = document.getElementById("language-list");
    if (langEl) {
      langEl.innerHTML = (languages || [])
        .map(
          (lang) => `
          <div class="lang-item">
            <div class="lang-row-top">
              <span class="lang-name">${escapeHtml(lang.name)}</span>
              <span class="mono-tag accent-text">${Math.min(100, Math.max(0, Number(lang.percent) || 0))}%</span>
            </div>
            <div class="lang-level">${escapeHtml(lang.level)}</div>
            <div class="lang-bar">
              <div class="lang-bar-fill" style="width:${Math.min(100, Math.max(0, Number(lang.percent) || 0))}%"></div>
            </div>
          </div>
        `
        )
        .join("");
    }

    const hobbyEl = document.getElementById("hobby-list");
    if (hobbyEl) {
      hobbyEl.innerHTML = (hobbies || [])
        .map((hobby) => `<span class="pill-tag">${escapeHtml(hobby)}</span>`)
        .join("");
    }
  }

  function renderExperienceAndEducation() {
    const expEl = document.getElementById("experience-list");
    if (expEl) {
      const items = state.experiences || [];
      if (items.length === 0) {
        expEl.innerHTML = `<div class="glass-card muted-text">Belum ada data pengalaman. Tambahkan melalui tombol Edit Portfolio.</div>`;
      } else {
        let lastType = null;
        expEl.innerHTML = items
          .map((exp, idx) => {
            const typeLabel = String(exp.type || "").trim();
            const groupHead =
              typeLabel && typeLabel !== lastType
                ? `<div class="exp-group-label mono-tag">${escapeHtml(typeLabel)}</div>`
                : "";
            lastType = typeLabel || lastType;
            return groupHead + `
            <article class="exp-card reveal-item">
              <div class="exp-head">
                <span class="exp-code">${escapeHtml(exp.code || `RIDE-0${idx + 1}`)}</span>
                <span class="exp-period">${escapeHtml(exp.period || "")}</span>
              </div>
              <h4 class="exp-role">${escapeHtml(exp.role)}</h4>
              <div class="exp-org">${escapeHtml(exp.organization)}</div>
              <ul class="exp-list">
                ${(exp.highlights || []).map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
              </ul>
            </article>
          `;
          })
          .join("");
        expEl.insertAdjacentHTML(
          "beforeend",
          `<p class="exp-note">Belum memiliki pengalaman kerja profesional formal. Seluruh kegiatan di atas adalah pengalaman organisasi dan aktivitas komunitas/proyek.</p>`
        );
      }
    }

    const eduEl = document.getElementById("education-list");
    if (eduEl) {
      const edus = state.education || [];
      if (edus.length === 0) {
        eduEl.innerHTML = `<div class="glass-card muted-text">Belum ada data pendidikan.</div>`;
      } else {
        eduEl.innerHTML = edus
          .map(
            (edu) => `
            <article class="edu-card reveal-item">
              <span class="edu-badge">${escapeHtml(edu.period || "Pendidikan")}</span>
              <h4 class="edu-school">${escapeHtml(edu.school)}</h4>
              <div class="edu-major">${escapeHtml(edu.major)}</div>
              ${edu.description ? `<p class="edu-desc">${escapeHtml(edu.description)}</p>` : ""}
            </article>
          `
          )
          .join("");
      }
    }
  }

  function renderSkills(animateInsert = false) {
    const tabsEl = document.getElementById("skill-tabs");
    const gridEl = document.getElementById("skill-cards-grid");
    if (!tabsEl || !gridEl) return;

    const categories = (state.skillCategories || []).filter((c) => !c.additional);
    const validIds = new Set(categories.map((c) => c.id));
    if (activeSkillFilter !== "all" && !validIds.has(activeSkillFilter)) {
      activeSkillFilter = "all";
    }

    tabsEl.innerHTML = [
      `<button type="button" class="skill-tab-btn ${activeSkillFilter === "all" ? "active" : ""}" data-skill-filter="all" role="tab" aria-selected="${activeSkillFilter === "all"}">Semua (${categories.length})</button>`,
      ...categories.map(
        (cat) => `
        <button type="button" class="skill-tab-btn ${activeSkillFilter === cat.id ? "active" : ""}" data-skill-filter="${escapeHtml(cat.id)}" role="tab" aria-selected="${activeSkillFilter === cat.id}">
          ${escapeHtml(cat.title)}
        </button>
      `
      )
    ].join("");

    const filtered =
      activeSkillFilter === "all"
        ? categories
        : categories.filter((c) => c.id === activeSkillFilter);

    gridEl.classList.toggle("single-focus", filtered.length === 1);
    gridEl.innerHTML = filtered
      .map(
        (cat, idx) => `
        <article class="skill-deck-card ${animateInsert ? "card-insert-anim" : "reveal-item"}" style="${animateInsert ? `animation-delay:${idx * 60}ms` : ""}">
          <div class="skill-card-head">
            <span class="skill-card-code">${escapeHtml(cat.cardCode || `FORM-0${idx + 1}`)}</span>
            <span class="mono-tag muted-text">${(cat.items || []).length} ITEM</span>
          </div>
          <h3 class="skill-card-title">${escapeHtml(cat.title)}</h3>
          ${cat.subtitle ? `<p class="skill-card-sub">${escapeHtml(cat.subtitle)}</p>` : ""}
          <div class="skill-chip-list">
            ${(cat.items || []).map((item) => `<span class="skill-chip">${escapeHtml(item)}</span>`).join("")}
          </div>
        </article>
      `
      )
      .join("");

    tabsEl.querySelectorAll(".skill-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.getAttribute("data-skill-filter") || "all";
        if (next === activeSkillFilter) return;
        activeSkillFilter = next;
        renderSkills(true);
      });
    });
  }

  function renderAdditionalSkills() {
    const el = document.getElementById("additional-skills");
    if (!el) return;
    const extra = (state.skillCategories || []).filter((c) => c.additional);
    el.innerHTML = extra
      .map(
        (cat) => `
        <div class="glass-card reveal-item">
          <div class="card-top-bar"><span class="mono-tag">${escapeHtml(cat.title)}</span><span class="card-dot"></span></div>
          ${cat.subtitle ? `<p class="skill-card-sub">${escapeHtml(cat.subtitle)}</p>` : ""}
          <div class="skill-chip-list">${(cat.items || []).map((i) => `<span class="skill-chip">${escapeHtml(i)}</span>`).join("")}</div>
        </div>`
      )
      .join("");
  }

  function renderTargetRoles() {
    const rolesEl = document.getElementById("roles-grid");
    if (!rolesEl) return;

    const roles = state.targetRoles || [];
    const { contact, profile } = state;

    rolesEl.innerHTML = roles
      .map((role, idx) => {
        const waHref = buildWhatsAppUrl(
          contact.whatsappNumber,
          `Halo ${profile.name}, saya melihat portfolio Anda dan tertarik mendiskusikan peluang untuk posisi ${role.title}.`
        );
        return `
          <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="role-card reveal-item">
            <div>
              <div class="role-card-top">
                <span class="role-code">${escapeHtml(role.code || `POS-${String(idx + 1).padStart(2, "0")}`)}</span>
                <span class="role-cat">${escapeHtml(role.category || "Karier")}</span>
              </div>
              <h3 class="role-title">${escapeHtml(role.title)}</h3>
              ${role.description ? `<p class="role-desc">${escapeHtml(role.description)}</p>` : ""}
            </div>
            <span class="role-cta">Diskusikan Posisi Ini &rarr;</span>
          </a>
        `;
      })
      .join("");
  }

  function renderProjects() {
    const gridEl = document.getElementById("projects-grid");
    if (!gridEl) return;

    const projects = state.projects || [];
    if (projects.length === 0) {
      gridEl.innerHTML = `
        <div class="glass-card muted-text">
          Belum ada item karya/proyek. Klik tombol <strong>+ Tambah Karya Baru</strong> di atas untuk menambahkan portofolio Anda!
        </div>
      `;
      return;
    }

    gridEl.innerHTML = projects
      .map((proj, idx) => {
        const safeLink = sanitizeUrl(proj.link);
        return `
          <article class="project-card reveal-item">
            <div>
              <div class="project-meta">
                <span class="exp-code">${escapeHtml(proj.code || `ARCHIVE-0${idx + 1}`)}</span>
                <span class="role-cat">${escapeHtml(proj.category || "Proyek")}</span>
              </div>
              <h3 class="project-title">${escapeHtml(proj.title)}</h3>
              <p class="project-desc">${escapeHtml(proj.description)}</p>
            </div>
            <div class="project-footer">
              <div class="skill-chip-list">
                ${(proj.tags || []).map((t) => `<span class="skill-chip">${escapeHtml(t)}</span>`).join("")}
              </div>
              ${
                safeLink
                  ? `<a href="${escapeHtml(safeLink)}" target="_blank" rel="noopener noreferrer" class="project-link">Buka Tautan Karya &nearr;</a>`
                  : ""
              }
              ${(proj.links || [])
                .map((l) => ({ label: l.label, url: sanitizeUrl(l.url) }))
                .filter((l) => l.url)
                .map((l) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer" class="project-link">${escapeHtml(l.label)} &darr;</a>`)
                .join("")}
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderContact() {
    const cardsEl = document.getElementById("contact-cards");
    if (!cardsEl) return;

    const { contact, profile } = state;
    const domText = String(contact.domicile || "").trim();
    const waHref = buildWhatsAppUrl(
      contact.whatsappNumber,
      `Halo ${profile.name}, saya ingin terhubung melalui website portfolio Anda.`
    );
    const liHref = sanitizeUrl(contact.linkedinUrl);

    cardsEl.innerHTML = `
      <div class="contact-item-card reveal-item">
        <div class="contact-item-left">
          <div class="contact-icon-box" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </div>
          <div>
            <span class="contact-label">WhatsApp</span>
            <span class="contact-value">${escapeHtml(contact.whatsappDisplay)}</span>
          </div>
        </div>
        <a href="${escapeHtml(waHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Chat</a>
      </div>

      <div class="contact-item-card reveal-item">
        <div class="contact-item-left">
          <div class="contact-icon-box" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <div>
            <span class="contact-label">Email</span>
            <span class="contact-value">${escapeHtml(contact.email)}</span>
          </div>
        </div>
        <button type="button" id="copy-email-btn" class="btn btn-secondary btn-sm">Salin</button>
      </div>

      <div class="contact-item-card reveal-item">
        <div class="contact-item-left">
          <div class="contact-icon-box" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect x="2" y="9" width="4" height="12" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </div>
          <div>
            <span class="contact-label">LinkedIn</span>
            <span class="contact-value">${escapeHtml(contact.linkedinDisplay || contact.linkedinUrl)}</span>
          </div>
        </div>
        ${
          liHref
            ? `<a href="${escapeHtml(liHref)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">Buka</a>`
            : ""
        }
      </div>

      ${
        domText
          ? `<div class="contact-item-card reveal-item">
        <div class="contact-item-left">
          <div class="contact-icon-box" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div>
            <span class="contact-label">Domisili</span>
            <span class="contact-value">${escapeHtml(domText)}</span>
          </div>
        </div>
      </div>`
          : ""
      }
    `;

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(contact.email || "");
          showToast(`Email ${contact.email} berhasil disalin!`);
        } catch {
          // Fallback untuk lingkungan file:// lama
          const temp = document.createElement("textarea");
          temp.value = contact.email || "";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          temp.remove();
          showToast(`Email ${contact.email} disalin!`);
        }
      });
    }
  }

  // ---------- Print-Only CV Document ----------
  function renderCvPrint() {
    const host = document.getElementById("cv-print");
    if (!host) return;

    const { profile, contact, experiences, education, skillCategories, languages, hobbies } = state;

    const contacts = [];
    if (contact.email) contacts.push(escapeHtml(contact.email));
    if (contact.whatsappDisplay) contacts.push(escapeHtml(contact.whatsappDisplay));
    if (contact.linkedinDisplay) contacts.push(escapeHtml(contact.linkedinDisplay));

    const skillLines = (skillCategories || [])
      .filter((cat) => (cat.items || []).length > 0)
      .map(
        (cat) =>
          `<p class="cv-skill-line"><strong>${escapeHtml(cat.title)}:</strong> ${(cat.items || [])
            .map((item) => escapeHtml(item))
            .join(" &middot; ")}</p>`
      )
      .join("");

    const expHtml = (experiences || [])
      .map((exp) => {
        const bullets = (exp.highlights || []).length
          ? `<ul class="cv-list">${(exp.highlights || [])
              .map((h) => `<li>${escapeHtml(h)}</li>`)
              .join("")}</ul>`
          : "";
        return `
        <div class="cv-entry">
          <div class="cv-entry-head">
            <span class="cv-entry-title">${escapeHtml(exp.role)}</span>
            ${exp.period ? `<span class="cv-entry-period">${escapeHtml(exp.period)}</span>` : ""}
          </div>
          ${exp.organization ? `<div class="cv-entry-sub">${escapeHtml(exp.organization)}</div>` : ""}
          ${bullets}
        </div>`;
      })
      .join("");

    const eduHtml = (education || [])
      .map(
        (edu) => `
        <div class="cv-entry">
          <div class="cv-entry-head">
            <span class="cv-entry-title">${escapeHtml(edu.school)}</span>
            ${edu.period ? `<span class="cv-entry-period">${escapeHtml(edu.period)}</span>` : ""}
          </div>
          ${edu.major ? `<div class="cv-entry-sub">${escapeHtml(edu.major)}</div>` : ""}
          ${edu.description ? `<p class="cv-para">${escapeHtml(edu.description)}</p>` : ""}
        </div>`
      )
      .join("");

    const langHtml = (languages || []).length
      ? `<ul class="cv-list">${languages
          .map((l) => `<li><strong>${escapeHtml(l.name)}</strong> — ${escapeHtml(l.level)}</li>`)
          .join("")}</ul>`
      : "";

    const hobbyHtml = (hobbies || []).length
      ? `<p class="cv-para">${hobbies.map((h) => escapeHtml(h)).join(" &middot; ")}</p>`
      : "";

    host.innerHTML = `
      <div class="cv-page">
        <header class="cv-head">
          <h1 class="cv-name">${escapeHtml(profile.name)}</h1>
          ${profile.headline ? `<p class="cv-headline">${escapeHtml(profile.headline)}</p>` : ""}
          ${contacts.length ? `<p class="cv-contacts">${contacts.join(' <span class="cv-sep">•</span> ')}</p>` : ""}
        </header>

        ${
          profile.summary
            ? `<section class="cv-section"><h2 class="cv-h2">Ringkasan Profesional</h2><p class="cv-para">${escapeHtml(
                profile.summary
              )}</p></section>`
            : ""
        }

        ${skillLines ? `<section class="cv-section"><h2 class="cv-h2">Keahlian</h2>${skillLines}</section>` : ""}

        ${
          expHtml
            ? `<section class="cv-section"><h2 class="cv-h2">Pengalaman &amp; Kegiatan</h2>${expHtml}</section>`
            : ""
        }

        ${eduHtml ? `<section class="cv-section"><h2 class="cv-h2">Pendidikan</h2>${eduHtml}</section>` : ""}

        ${langHtml ? `<section class="cv-section"><h2 class="cv-h2">Bahasa</h2>${langHtml}</section>` : ""}

        ${
          hobbyHtml
            ? `<section class="cv-section"><h2 class="cv-h2">Hobi &amp; Minat</h2>${hobbyHtml}</section>`
            : ""
        }
      </div>
    `;
  }

  // ---------- Scroll Reveal Observer ----------
  function setupScrollReveal() {
    if (revealObserver) revealObserver.disconnect();

    const items = document.querySelectorAll(".reveal-item");
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => revealObserver.observe(el));
  }

  function renderAll() {
    applyThemeAndVisibility();
    renderHero();
    renderAbout();
    renderExperienceAndEducation();
    renderSkills(false);
    renderAdditionalSkills();
    renderTargetRoles();
    renderProjects();
    renderContact();
    renderCvPrint();
    setupScrollReveal();
  }

  // ---------- Interactive 3D Rider Card ----------
  function initRiderCardInteractions() {
    const stage = document.getElementById("rider-card-stage");
    const card = document.getElementById("rider-card");
    if (!stage || !card) return;

    const toggleFlip = (e) => {
      if (e && e.target && e.target.closest("a")) return;
      card.classList.remove("is-tilting");
      card.style.transform = "";
      card.classList.toggle("is-flipped");
    };

    card.addEventListener("click", toggleFlip);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleFlip(e);
      }
    });

    // 3D Tilt halus khusus perangkat pointer presisi (mouse/trackpad) agar sentuhan HP 100% smooth
    const finePointer = window.matchMedia("(pointer: fine)");
    stage.addEventListener("pointermove", (e) => {
      if (!finePointer.matches) return;
      if (state.settings?.enableDecadeFx === false) return;
      if (card.classList.contains("is-flipped")) return;

      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      const rotY = (px - 0.5) * 16;
      const rotX = (0.5 - py) * 14;

      card.classList.add("is-tilting");
      card.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
    });

    stage.addEventListener("pointerleave", () => {
      card.classList.remove("is-tilting");
      if (!card.classList.contains("is-flipped")) {
        card.style.transform = "";
      }
    });
  }

  // ---------- Navigation, Scroll Progress & Contact Form ----------
  function initNavigationAndScroll() {
    const progressEl = document.getElementById("scroll-progress");
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        if (progressEl) progressEl.style.width = `${pct.toFixed(1)}%`;

        // Active link highlight
        let currentId = "";
        document.querySelectorAll("main section[id]").forEach((sec) => {
          if (sec.classList.contains("is-hidden-section")) return;
          const top = sec.offsetTop - 140;
          if (scrollTop >= top) currentId = sec.id;
        });
        navLinks.forEach((link) => {
          const href = link.getAttribute("href");
          link.classList.toggle("active", href === `#${currentId}`);
        });

        ticking = false;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile drawer
    const drawer = document.getElementById("mobile-drawer");
    const menuBtn = document.getElementById("mobile-menu-btn");
    const closeBtn = document.getElementById("mobile-drawer-close");
    const backdrop = document.getElementById("mobile-drawer-backdrop");

    const setDrawer = (open) => {
      if (!drawer) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      if (menuBtn) menuBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("modal-open", open);
    };

    menuBtn?.addEventListener("click", () => setDrawer(true));
    closeBtn?.addEventListener("click", () => setDrawer(false));
    backdrop?.addEventListener("click", () => setDrawer(false));
    drawer?.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => setDrawer(false));
    });

    // FX Trigger Button
    const fxBtn = document.getElementById("fx-trigger-btn");
    fxBtn?.addEventListener("click", () => {
      const label = `KAMEN RIDE // ${(state.profile.shortName || "DECADE").toUpperCase()}`;
      if (state.settings?.enableDecadeFx === false) {
        showToast("Efek Decade sedang dinonaktifkan di pengaturan Edit Portfolio.");
        return;
      }
      triggerDimensionSweep(label);
    });

    // Print buttons
    ["hero-print-btn", "footer-print-btn", "mobile-print-btn"].forEach((id) => {
      document.getElementById(id)?.addEventListener("click", () => {
        setDrawer(false);
        window.print();
      });
    });

    // Quick Contact Form
    const form = document.getElementById("quick-contact-form");
    const emailBtn = document.getElementById("send-email-btn");

    const getFormPayload = () => {
      const sender = document.getElementById("sender-name")?.value.trim() || "";
      const role = document.getElementById("sender-role")?.value.trim() || "";
      const msg = document.getElementById("sender-msg")?.value.trim() || "";
      return { sender, role, msg };
    };

    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      const { sender, role, msg } = getFormPayload();
      if (!sender || !msg) return;
      const text = `Halo ${state.profile.name},\n\nPerkenalkan saya ${sender}.\nKeperluan / Posisi: ${role}\n\nPesan:\n${msg}`;
      window.open(buildWhatsAppUrl(state.contact.whatsappNumber, text), "_blank", "noopener,noreferrer");
      showToast("Membuka WhatsApp dengan pesan Anda...");
    });

    emailBtn?.addEventListener("click", () => {
      const { sender, role, msg } = getFormPayload();
      if (!sender || !msg) {
        showToast("Mohon isi Nama dan Pesan Singkat terlebih dahulu.");
        return;
      }
      const subject = `Peluang ${role || "Kerja"} — dari ${sender}`;
      const body = `Halo ${state.profile.name},\n\nSaya ${sender}.\nPosisi/Keperluan: ${role}\n\n${msg}`;
      window.location.href = `mailto:${encodeURIComponent(state.contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });

    // Mobile drawer editor button
    document.getElementById("mobile-open-editor")?.addEventListener("click", () => {
      setDrawer(false);
      window.PortfolioEditor?.open("profile");
    });
  }

  // ---------- Public API untuk Editor ----------
  window.PortfolioApp = {
    getData() {
      return state;
    },
    getDefaultData() {
      return deepClone(DEFAULT_DATA);
    },
    setData(nextData, persist = true) {
      state = mergeWithDefaults(DEFAULT_DATA, deepClone(nextData));
      if (persist) saveToLocalStorage();
      renderAll();
    },
    resetToDefault() {
      localStorage.removeItem(STORAGE_KEY);
      state = deepClone(DEFAULT_DATA);
      renderAll();
      triggerDimensionSweep("RESET // DEFAULT DATA");
      showToast("Portfolio dikembalikan ke data CV awal.");
    },
    hasLocalCustomization() {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    },
    triggerDimensionSweep,
    showToast,
    escapeHtml
  };

  // ---------- Bootstrap ----------
  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    initIntroCurtain();
    initRiderCardInteractions();
    initNavigationAndScroll();
  });
})();
