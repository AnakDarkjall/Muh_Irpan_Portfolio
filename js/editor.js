/**
 * ============================================================================
 * BUILT-IN LIVE PORTFOLIO EDITOR & DATA EXPORTER
 * Memungkinkan pemilik portfolio menambah, mengedit, menghapus konten,
 * mengganti foto/warna, dan mengekspor file data/portfolio-data.js kapan saja.
 * ============================================================================
 */
(function () {
  "use strict";

  const THEME_PRESETS = [
    { name: "Orange Decade", primary: "#FF6B1A", secondary: "#FF9F43" },
    { name: "Ember Gold", primary: "#F59E0B", secondary: "#FBBF24" },
    { name: "Blaze Red-Orange", primary: "#FF4D2D", secondary: "#FF8552" },
    { name: "Classic Magenta", primary: "#E6397A", secondary: "#FF70A6" }
  ];

  let activeTab = "profile";
  let modalEl = null;
  let bodyEl = null;

  function esc(val) {
    return window.PortfolioApp ? window.PortfolioApp.escapeHtml(val) : String(val ?? "");
  }

  function getDraft() {
    return JSON.parse(JSON.stringify(window.PortfolioApp.getData()));
  }

  function commit(nextData, rerenderEditor = false) {
    window.PortfolioApp.setData(nextData, true);
    if (rerenderEditor) {
      renderActiveTab();
    }
  }

  // ---------- Generate File portfolio-data.js untuk Download ----------
  function downloadPortfolioDataJs() {
    const data = window.PortfolioApp.getData();
    const header = [
      "/**",
      " * ============================================================================",
      " * DATA PORTFOLIO (HASIL EXPORT DARI LIVE EDITOR)",
      " * Simpan / timpa file ini ke dalam folder: data/portfolio-data.js",
      " * ============================================================================",
      " */",
      ""
    ].join("\n");

    const fileContent = `${header}window.PORTFOLIO_DATA = ${JSON.stringify(data, null, 2)};\n`;
    triggerDownload(fileContent, "portfolio-data.js", "application/javascript;charset=utf-8");
    window.PortfolioApp.showToast("File portfolio-data.js berhasil didownload! Timpa ke folder data/.");
  }

  function downloadBackupJson() {
    const data = window.PortfolioApp.getData();
    const content = JSON.stringify(data, null, 2);
    triggerDownload(content, "portfolio-backup.json", "application/json;charset=utf-8");
    window.PortfolioApp.showToast("Backup JSON berhasil didownload.");
  }

  function triggerDownload(content, filename, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ---------- Resize & Compress Uploaded Profile Photo ----------
  function handlePhotoFile(file) {
    if (!file || !file.type.startsWith("image/")) {
      window.PortfolioApp.showToast("Pilih file gambar yang valid (JPG/PNG/WebP).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 680;
        let w = img.width;
        let h = img.height;
        if (w > maxSide || h > maxSide) {
          if (w > h) {
            h = Math.round((h * maxSide) / w);
            w = maxSide;
          } else {
            w = Math.round((w * maxSide) / h);
            h = maxSide;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.85);

        const next = getDraft();
        next.profile.photo = compressedDataUrl;
        commit(next, true);
        window.PortfolioApp.showToast("Foto profil diperbarui!");
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // ---------- Render Tab: Profil & Tema ----------
  function renderProfileTab(data) {
    const { profile, contact, settings } = data;
    const show = settings.showSections || {};
    const sectionLabels = {
      about: "Tentang & Preferensi",
      experience: "Pengalaman & Pendidikan",
      skills: "Keterampilan & Tools",
      roles: "Target Posisi Karier",
      projects: "Sorotan Karya / Proyek",
      contact: "Kontak & Form Pesan"
    };

    bodyEl.innerHTML = `
      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Tema Warna &amp; Animasi Decade</h3>
        </div>

        <div class="theme-swatches">
          ${THEME_PRESETS.map(
            (p) => `
            <button type="button" class="swatch-btn ${settings.accentColor?.toLowerCase() === p.primary.toLowerCase() ? "active" : ""}" data-preset-primary="${p.primary}" data-preset-secondary="${p.secondary}">
              <span class="swatch-dot" style="background:${p.primary}"></span>
              <span>${p.name}</span>
            </button>
          `
          ).join("")}
        </div>

        <div class="editor-row-2">
          <div class="editor-field">
            <label>Warna Aksen Utama</label>
            <input type="color" class="editor-input" style="height:44px;padding:4px" data-bind="settings.accentColor" value="${esc(settings.accentColor || "#FF6B1A")}" />
          </div>
          <div class="editor-field">
            <label>Warna Aksen Sekunder</label>
            <input type="color" class="editor-input" style="height:44px;padding:4px" data-bind="settings.accentSecondary" value="${esc(settings.accentSecondary || "#FF9F43")}" />
          </div>
        </div>

        <div class="toggle-grid">
          <label class="toggle-item">
            <span>Animasi Kamen Rider Decade</span>
            <input type="checkbox" data-toggle="settings.enableDecadeFx" ${settings.enableDecadeFx !== false ? "checked" : ""} />
          </label>
          <label class="toggle-item">
            <span>Intro Tirai Dimensi</span>
            <input type="checkbox" data-toggle="settings.enableIntroCurtain" ${settings.enableIntroCurtain !== false ? "checked" : ""} />
          </label>
        </div>

        <div class="editor-field">
          <label>Tampilkan / Sembunyikan Bagian Portfolio</label>
          <div class="toggle-grid">
            ${Object.entries(sectionLabels)
              .map(
                ([key, label]) => `
              <label class="toggle-item">
                <span>${label}</span>
                <input type="checkbox" data-section-toggle="${key}" ${show[key] !== false ? "checked" : ""} />
              </label>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Identitas &amp; Foto Profil</h3>
        </div>

        <div class="photo-upload-row">
          <img src="${esc(profile.photo || "assets/profile.jpg")}" alt="Preview Foto" class="photo-preview-thumb" />
          <div style="flex:1;min-width:200px">
            <label class="btn btn-secondary btn-sm" style="cursor:pointer;display:inline-flex">
              Ganti Foto dari Perangkat
              <input type="file" id="editor-photo-upload" accept="image/*" style="display:none" />
            </label>
            <div style="margin-top:0.45rem;font-size:0.74rem;color:var(--text-muted)">
              Atau ketik path file lokal (contoh: <code>assets/profile.jpg</code>)
            </div>
          </div>
        </div>

        <div class="editor-row-2">
          <div class="editor-field">
            <label>Nama Lengkap</label>
            <input type="text" class="editor-input" data-bind="profile.name" value="${esc(profile.name)}" />
          </div>
          <div class="editor-field">
            <label>Nama Pendek (Navbar)</label>
            <input type="text" class="editor-input" data-bind="profile.shortName" value="${esc(profile.shortName)}" />
          </div>
        </div>

        <div class="editor-row-2">
          <div class="editor-field">
            <label>Kode Kartu Rider</label>
            <input type="text" class="editor-input" data-bind="settings.cardCode" value="${esc(settings.cardCode)}" />
          </div>
          <div class="editor-field">
            <label>Badge Status Hero</label>
            <input type="text" class="editor-input" data-bind="profile.badgeText" value="${esc(profile.badgeText)}" />
          </div>
        </div>

        <div class="editor-field">
          <label>Headline Profesional</label>
          <input type="text" class="editor-input" data-bind="profile.headline" value="${esc(profile.headline)}" />
        </div>

        <div class="editor-field">
          <label>Role Berganti Otomatis di Hero (1 baris = 1 role)</label>
          <textarea class="editor-textarea" rows="4" data-lines="profile.rotatingRoles">${esc((profile.rotatingRoles || []).join("\n"))}</textarea>
        </div>

        <div class="editor-field">
          <label>Ringkasan Profesional</label>
          <textarea class="editor-textarea" rows="5" data-bind="profile.summary">${esc(profile.summary)}</textarea>
        </div>
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Kontak &amp; Preferensi Kerja</h3>
        </div>

        <div class="editor-row-2">
          <div class="editor-field">
            <label>Nomor WhatsApp (Tampilan)</label>
            <input type="text" class="editor-input" data-bind="contact.whatsappDisplay" value="${esc(contact.whatsappDisplay)}" />
          </div>
          <div class="editor-field">
            <label>Nomor WhatsApp (Link, awali 62)</label>
            <input type="text" class="editor-input" data-bind="contact.whatsappNumber" value="${esc(contact.whatsappNumber)}" />
          </div>
        </div>

        <div class="editor-row-2">
          <div class="editor-field">
            <label>Email</label>
            <input type="email" class="editor-input" data-bind="contact.email" value="${esc(contact.email)}" />
          </div>
          <div class="editor-field">
            <label>Kota Singkat (Di Kartu Profil)</label>
            <input type="text" class="editor-input" data-bind="contact.cityShort" value="${esc(contact.cityShort)}" />
          </div>
        </div>

        <div class="editor-row-2">
          <div class="editor-field">
            <label>LinkedIn (Teks Tampilan)</label>
            <input type="text" class="editor-input" data-bind="contact.linkedinDisplay" value="${esc(contact.linkedinDisplay)}" />
          </div>
          <div class="editor-field">
            <label>LinkedIn (URL Lengkap)</label>
            <input type="url" class="editor-input" data-bind="contact.linkedinUrl" value="${esc(contact.linkedinUrl)}" />
          </div>
        </div>

        <div class="editor-field">
          <label>Domisili Lengkap</label>
          <input type="text" class="editor-input" data-bind="contact.domicile" value="${esc(contact.domicile)}" />
        </div>

        <div class="editor-field">
          <label>Preferensi Kerja</label>
          <textarea class="editor-textarea" rows="2" data-bind="contact.workPreference">${esc(contact.workPreference)}</textarea>
        </div>

        <div class="editor-field">
          <label>Ketersediaan</label>
          <input type="text" class="editor-input" data-bind="contact.availability" value="${esc(contact.availability)}" />
        </div>
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Kartu Statistik Ringkas Hero</h3>
          <button type="button" class="btn btn-secondary btn-sm" id="add-stat-btn">+ Tambah Stat</button>
        </div>
        ${(profile.quickStats || [])
          .map(
            (st, i) => `
          <div class="editor-item-card">
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Angka / Nilai</label>
                <input type="text" class="editor-input" data-stat-field="value" data-idx="${i}" value="${esc(st.value)}" />
              </div>
              <div class="editor-field">
                <label>Label</label>
                <input type="text" class="editor-input" data-stat-field="label" data-idx="${i}" value="${esc(st.label)}" />
              </div>
            </div>
            <div>
              <button type="button" class="btn btn-danger btn-sm" data-del-stat="${i}">Hapus Stat</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    // Bind Preset Swatches
    bodyEl.querySelectorAll("[data-preset-primary]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = getDraft();
        next.settings.accentColor = btn.getAttribute("data-preset-primary");
        next.settings.accentSecondary = btn.getAttribute("data-preset-secondary");
        commit(next, true);
        window.PortfolioApp.triggerDimensionSweep("THEME UPDATED");
      });
    });

    // Bind Photo Upload
    document.getElementById("editor-photo-upload")?.addEventListener("change", (e) => {
      if (e.target.files && e.target.files[0]) {
        handlePhotoFile(e.target.files[0]);
      }
    });

    // Bind simple inputs
    bindPathInputs();

    // Bind section visibility checkboxes
    bodyEl.querySelectorAll("[data-section-toggle]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const key = chk.getAttribute("data-section-toggle");
        const next = getDraft();
        next.settings.showSections[key] = chk.checked;
        commit(next, false);
      });
    });

    // Quick stats add / edit / delete
    document.getElementById("add-stat-btn")?.addEventListener("click", () => {
      const next = getDraft();
      next.profile.quickStats = next.profile.quickStats || [];
      next.profile.quickStats.push({ value: "Baru", label: "Keterangan Stat" });
      commit(next, true);
    });

    bodyEl.querySelectorAll("[data-stat-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-idx"));
        const field = inp.getAttribute("data-stat-field");
        const next = getDraft();
        if (next.profile.quickStats[idx]) {
          next.profile.quickStats[idx][field] = inp.value;
          commit(next, false);
        }
      });
    });

    bodyEl.querySelectorAll("[data-del-stat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-stat"));
        const next = getDraft();
        next.profile.quickStats.splice(idx, 1);
        commit(next, true);
      });
    });
  }

  // ---------- Render Tab: Pengalaman & Pendidikan ----------
  function renderExperienceTab(data) {
    const exps = data.experiences || [];
    const edus = data.education || [];

    bodyEl.innerHTML = `
      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Pengalaman (${exps.length})</h3>
          <button type="button" class="btn btn-primary btn-sm" id="add-exp-btn">+ Tambah Pengalaman</button>
        </div>

        ${exps
          .map(
            (exp, i) => `
          <div class="editor-item-card">
            <div class="editor-item-head">
              <span class="mono-tag accent-text">PENGALAMAN #${i + 1}</span>
              <button type="button" class="btn btn-danger btn-sm" data-del-exp="${i}">Hapus</button>
            </div>
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Kode Kartu</label>
                <input type="text" class="editor-input" data-exp-idx="${i}" data-exp-field="code" value="${esc(exp.code)}" />
              </div>
              <div class="editor-field">
                <label>Periode / Label</label>
                <input type="text" class="editor-input" data-exp-idx="${i}" data-exp-field="period" value="${esc(exp.period)}" />
              </div>
            </div>
            <div class="editor-field">
              <label>Jabatan / Peran</label>
              <input type="text" class="editor-input" data-exp-idx="${i}" data-exp-field="role" value="${esc(exp.role)}" />
            </div>
            <div class="editor-field">
              <label>Organisasi / Proyek / Instansi</label>
              <input type="text" class="editor-input" data-exp-idx="${i}" data-exp-field="organization" value="${esc(exp.organization)}" />
            </div>
            <div class="editor-field">
              <label>Daftar Tugas / Pencapaian (1 baris = 1 poin)</label>
              <textarea class="editor-textarea" rows="3" data-exp-idx="${i}" data-exp-highlights="1">${esc((exp.highlights || []).join("\n"))}</textarea>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Pendidikan (${edus.length})</h3>
          <button type="button" class="btn btn-secondary btn-sm" id="add-edu-btn">+ Tambah Pendidikan</button>
        </div>

        ${edus
          .map(
            (edu, i) => `
          <div class="editor-item-card">
            <div class="editor-item-head">
              <span class="mono-tag accent-text">PENDIDIKAN #${i + 1}</span>
              <button type="button" class="btn btn-danger btn-sm" data-del-edu="${i}">Hapus</button>
            </div>
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Nama Sekolah / Kampus</label>
                <input type="text" class="editor-input" data-edu-idx="${i}" data-edu-field="school" value="${esc(edu.school)}" />
              </div>
              <div class="editor-field">
                <label>Periode / Jenjang</label>
                <input type="text" class="editor-input" data-edu-idx="${i}" data-edu-field="period" value="${esc(edu.period)}" />
              </div>
            </div>
            <div class="editor-field">
              <label>Jurusan / Peminatan</label>
              <input type="text" class="editor-input" data-edu-idx="${i}" data-edu-field="major" value="${esc(edu.major)}" />
            </div>
            <div class="editor-field">
              <label>Keterangan Singkat (Opsional)</label>
              <textarea class="editor-textarea" rows="2" data-edu-idx="${i}" data-edu-field="description">${esc(edu.description || "")}</textarea>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    document.getElementById("add-exp-btn")?.addEventListener("click", () => {
      const next = getDraft();
      next.experiences.unshift({
        id: `exp-${Date.now()}`,
        code: `RIDE-0${next.experiences.length + 1}`,
        role: "Posisi / Pengalaman Baru",
        organization: "Nama Perusahaan / Komunitas",
        period: "2026 — Sekarang",
        type: "Experience",
        highlights: ["Tuliskan tanggung jawab atau pencapaian utama Anda di sini."]
      });
      commit(next, true);
    });

    bodyEl.querySelectorAll("[data-del-exp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-exp"));
        const next = getDraft();
        next.experiences.splice(idx, 1);
        commit(next, true);
      });
    });

    bodyEl.querySelectorAll("[data-exp-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-exp-idx"));
        const field = inp.getAttribute("data-exp-field");
        const next = getDraft();
        if (next.experiences[idx]) {
          next.experiences[idx][field] = inp.value;
          commit(next, false);
        }
      });
    });

    bodyEl.querySelectorAll("[data-exp-highlights]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const idx = Number(ta.getAttribute("data-exp-idx"));
        const next = getDraft();
        if (next.experiences[idx]) {
          next.experiences[idx].highlights = ta.value
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean);
          commit(next, false);
        }
      });
    });

    document.getElementById("add-edu-btn")?.addEventListener("click", () => {
      const next = getDraft();
      next.education.push({
        id: `edu-${Date.now()}`,
        school: "Institusi / Pelatihan Baru",
        major: "Bidang Studi / Sertifikasi",
        period: "Tahun",
        description: ""
      });
      commit(next, true);
    });

    bodyEl.querySelectorAll("[data-del-edu]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-edu"));
        const next = getDraft();
        next.education.splice(idx, 1);
        commit(next, true);
      });
    });

    bodyEl.querySelectorAll("[data-edu-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-edu-idx"));
        const field = inp.getAttribute("data-edu-field");
        const next = getDraft();
        if (next.education[idx]) {
          next.education[idx][field] = inp.value;
          commit(next, false);
        }
      });
    });
  }

  // ---------- Render Tab: Keahlian, Bahasa, Hobi & Target Posisi ----------
  function renderSkillsTab(data) {
    const cats = data.skillCategories || [];
    const langs = data.languages || [];
    const roles = data.targetRoles || [];

    bodyEl.innerHTML = `
      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Kategori Keterampilan (${cats.length})</h3>
          <button type="button" class="btn btn-primary btn-sm" id="add-skill-cat-btn">+ Tambah Kategori</button>
        </div>

        ${cats
          .map(
            (cat, i) => `
          <div class="editor-item-card">
            <div class="editor-item-head">
              <span class="mono-tag accent-text">${esc(cat.cardCode || `FORM-0${i + 1}`)}</span>
              <button type="button" class="btn btn-danger btn-sm" data-del-cat="${i}">Hapus Kategori</button>
            </div>
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Nama Kategori</label>
                <input type="text" class="editor-input" data-cat-idx="${i}" data-cat-field="title" value="${esc(cat.title)}" />
              </div>
              <div class="editor-field">
                <label>Kode Form</label>
                <input type="text" class="editor-input" data-cat-idx="${i}" data-cat-field="cardCode" value="${esc(cat.cardCode || "")}" />
              </div>
            </div>
            <div class="editor-field">
              <label>Deskripsi Singkat</label>
              <input type="text" class="editor-input" data-cat-idx="${i}" data-cat-field="subtitle" value="${esc(cat.subtitle || "")}" />
            </div>
            <div class="editor-field">
              <label>Daftar Keahlian (pisahkan tiap item di baris baru)</label>
              <textarea class="editor-textarea" rows="4" data-cat-idx="${i}" data-cat-items="1">${esc((cat.items || []).join("\n"))}</textarea>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Bahasa (${langs.length})</h3>
          <button type="button" class="btn btn-secondary btn-sm" id="add-lang-btn">+ Tambah Bahasa</button>
        </div>
        ${langs
          .map(
            (lang, i) => `
          <div class="editor-item-card">
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Nama Bahasa</label>
                <input type="text" class="editor-input" data-lang-idx="${i}" data-lang-field="name" value="${esc(lang.name)}" />
              </div>
              <div class="editor-field">
                <label>Persentase (0-100)</label>
                <input type="number" min="0" max="100" class="editor-input" data-lang-idx="${i}" data-lang-field="percent" value="${esc(lang.percent)}" />
              </div>
            </div>
            <div class="editor-field">
              <label>Keterangan Tingkat</label>
              <input type="text" class="editor-input" data-lang-idx="${i}" data-lang-field="level" value="${esc(lang.level)}" />
            </div>
            <div>
              <button type="button" class="btn btn-danger btn-sm" data-del-lang="${i}">Hapus</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Hobi &amp; Minat</h3>
        </div>
        <div class="editor-field">
          <label>Pisahkan dengan koma (,)</label>
          <textarea class="editor-textarea" rows="2" id="editor-hobbies-input">${esc((data.hobbies || []).join(", "))}</textarea>
        </div>
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Target Posisi Karier (${roles.length})</h3>
          <button type="button" class="btn btn-secondary btn-sm" id="add-role-btn">+ Tambah Posisi</button>
        </div>
        ${roles
          .map(
            (r, i) => `
          <div class="editor-item-card">
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Nama Posisi</label>
                <input type="text" class="editor-input" data-role-idx="${i}" data-role-field="title" value="${esc(r.title)}" />
              </div>
              <div class="editor-field">
                <label>Kategori</label>
                <input type="text" class="editor-input" data-role-idx="${i}" data-role-field="category" value="${esc(r.category || "")}" />
              </div>
            </div>
            <div>
              <button type="button" class="btn btn-danger btn-sm" data-del-role="${i}">Hapus Posisi</button>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    // Skill categories events
    document.getElementById("add-skill-cat-btn")?.addEventListener("click", () => {
      const next = getDraft();
      const num = next.skillCategories.length + 1;
      next.skillCategories.push({
        id: `cat-${Date.now()}`,
        title: "Kategori Keahlian Baru",
        cardCode: `FORM-0${num}`,
        subtitle: "Deskripsi singkat kategori",
        items: ["Skill 1", "Skill 2"]
      });
      commit(next, true);
    });

    bodyEl.querySelectorAll("[data-del-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-cat"));
        const next = getDraft();
        next.skillCategories.splice(idx, 1);
        commit(next, true);
      });
    });

    bodyEl.querySelectorAll("[data-cat-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-cat-idx"));
        const field = inp.getAttribute("data-cat-field");
        const next = getDraft();
        if (next.skillCategories[idx]) {
          next.skillCategories[idx][field] = inp.value;
          commit(next, false);
        }
      });
    });

    bodyEl.querySelectorAll("[data-cat-items]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const idx = Number(ta.getAttribute("data-cat-idx"));
        const next = getDraft();
        if (next.skillCategories[idx]) {
          next.skillCategories[idx].items = ta.value
            .split("\n")
            .map((s) => s.trim())
            .filter(Boolean);
          commit(next, false);
        }
      });
    });

    // Languages events
    document.getElementById("add-lang-btn")?.addEventListener("click", () => {
      const next = getDraft();
      next.languages.push({ name: "Bahasa Baru", level: "Menengah", percent: 75 });
      commit(next, true);
    });

    bodyEl.querySelectorAll("[data-del-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-lang"));
        const next = getDraft();
        next.languages.splice(idx, 1);
        commit(next, true);
      });
    });

    bodyEl.querySelectorAll("[data-lang-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-lang-idx"));
        const field = inp.getAttribute("data-lang-field");
        const next = getDraft();
        if (next.languages[idx]) {
          next.languages[idx][field] = field === "percent" ? Number(inp.value) || 0 : inp.value;
          commit(next, false);
        }
      });
    });

    // Hobbies event
    document.getElementById("editor-hobbies-input")?.addEventListener("input", (e) => {
      const next = getDraft();
      next.hobbies = e.target.value
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      commit(next, false);
    });

    // Target roles events
    document.getElementById("add-role-btn")?.addEventListener("click", () => {
      const next = getDraft();
      const num = String(next.targetRoles.length + 1).padStart(2, "0");
      next.targetRoles.push({
        code: `POS-${num}`,
        title: "Posisi Baru",
        category: "Bidang Kerja"
      });
      commit(next, true);
    });

    bodyEl.querySelectorAll("[data-del-role]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-role"));
        const next = getDraft();
        next.targetRoles.splice(idx, 1);
        commit(next, true);
      });
    });

    bodyEl.querySelectorAll("[data-role-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-role-idx"));
        const field = inp.getAttribute("data-role-field");
        const next = getDraft();
        if (next.targetRoles[idx]) {
          next.targetRoles[idx][field] = inp.value;
          commit(next, false);
        }
      });
    });
  }

  // ---------- Render Tab: Proyek / Karya ----------
  function renderProjectsTab(data) {
    const projects = data.projects || [];

    bodyEl.innerHTML = `
      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">Arsip Karya &amp; Proyek (${projects.length})</h3>
          <button type="button" class="btn btn-primary btn-sm" id="add-proj-btn">+ Tambah Karya Baru</button>
        </div>

        ${
          projects.length === 0
            ? `<p class="muted-text small-text">Belum ada karya. Klik "+ Tambah Karya Baru" untuk menambahkan proyek, link Google Drive, GitHub, desain, atau hasil kerja Anda.</p>`
            : ""
        }

        ${projects
          .map(
            (p, i) => `
          <div class="editor-item-card">
            <div class="editor-item-head">
              <span class="mono-tag accent-text">${esc(p.code || `ARCHIVE-0${i + 1}`)}</span>
              <button type="button" class="btn btn-danger btn-sm" data-del-proj="${i}">Hapus</button>
            </div>
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Judul Karya / Proyek</label>
                <input type="text" class="editor-input" data-proj-idx="${i}" data-proj-field="title" value="${esc(p.title)}" />
              </div>
              <div class="editor-field">
                <label>Kategori</label>
                <input type="text" class="editor-input" data-proj-idx="${i}" data-proj-field="category" value="${esc(p.category || "")}" />
              </div>
            </div>
            <div class="editor-field">
              <label>Deskripsi</label>
              <textarea class="editor-textarea" rows="3" data-proj-idx="${i}" data-proj-field="description">${esc(p.description || "")}</textarea>
            </div>
            <div class="editor-row-2">
              <div class="editor-field">
                <label>Tag / Teknologi (pisah koma)</label>
                <input type="text" class="editor-input" data-proj-idx="${i}" data-proj-tags="1" value="${esc((p.tags || []).join(", "))}" />
              </div>
              <div class="editor-field">
                <label>Link Karya (Opsional, contoh https://...)</label>
                <input type="url" class="editor-input" data-proj-idx="${i}" data-proj-field="link" placeholder="https://drive.google.com/..." value="${esc(p.link || "")}" />
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    document.getElementById("add-proj-btn")?.addEventListener("click", () => {
      const next = getDraft();
      next.projects = next.projects || [];
      next.projects.unshift({
        id: `proj-${Date.now()}`,
        code: `ARCHIVE-0${next.projects.length + 1}`,
        title: "Judul Proyek / Karya Baru",
        category: "Data / Desain / Game",
        description: "Jelaskan secara singkat peran Anda, tools yang dipakai, dan hasil dari karya ini.",
        tags: ["Excel", "AI Tools"],
        link: ""
      });
      commit(next, true);
    });

    bodyEl.querySelectorAll("[data-del-proj]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-del-proj"));
        const next = getDraft();
        next.projects.splice(idx, 1);
        commit(next, true);
      });
    });

    bodyEl.querySelectorAll("[data-proj-field]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-proj-idx"));
        const field = inp.getAttribute("data-proj-field");
        const next = getDraft();
        if (next.projects[idx]) {
          next.projects[idx][field] = inp.value;
          commit(next, false);
        }
      });
    });

    bodyEl.querySelectorAll("[data-proj-tags]").forEach((inp) => {
      inp.addEventListener("input", () => {
        const idx = Number(inp.getAttribute("data-proj-idx"));
        const next = getDraft();
        if (next.projects[idx]) {
          next.projects[idx].tags = inp.value
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean);
          commit(next, false);
        }
      });
    });
  }

  // ---------- Render Tab: Simpan & Export ----------
  function renderExportTab() {
    const hasCustom = window.PortfolioApp.hasLocalCustomization();

    bodyEl.innerHTML = `
      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">1. Simpan Permanen ke File Website</h3>
        </div>
        <p class="muted-text small-text">
          Semua perubahan yang Anda buat sudah otomatis tersimpan di browser perangkat ini
          (${hasCustom ? "<strong style='color:var(--accent-2)'>Ada modifikasi lokal aktif</strong>" : "Masih memakai data default"}).
          Agar perubahan muncul permanen saat dibuka di HP/PC lain atau saat di-upload ke internet (Netlify / GitHub Pages), klik tombol di bawah lalu timpa file <code>data/portfolio-data.js</code>.
        </p>
        <div>
          <button type="button" id="export-js-btn" class="btn btn-primary btn-full">
            Download portfolio-data.js (Simpan Permanen)
          </button>
        </div>
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">2. Backup &amp; Pindah Perangkat (JSON)</h3>
        </div>
        <p class="muted-text small-text">
          Anda dapat mengekspor cadangan data dalam format JSON atau memuatnya kembali di browser perangkat lain.
        </p>
        <div class="editor-row-2">
          <button type="button" id="export-json-btn" class="btn btn-secondary">
            Export Backup (.json)
          </button>
          <label class="btn btn-ghost" style="cursor:pointer">
            Import Backup (.json)
            <input type="file" id="import-json-input" accept="application/json,.json" style="display:none" />
          </label>
        </div>
      </div>

      <div class="editor-group">
        <div class="editor-group-head">
          <h3 class="editor-group-title">3. Reset ke Data CV Awal</h3>
        </div>
        <p class="muted-text small-text">
          Menghapus semua perubahan lokal di browser ini dan mengembalikan isi portfolio ke file <code>data/portfolio-data.js</code> asli.
        </p>
        <div>
          <button type="button" id="reset-default-btn" class="btn btn-danger">
            Reset ke Data CV Awal
          </button>
        </div>
      </div>
    `;

    document.getElementById("export-js-btn")?.addEventListener("click", downloadPortfolioDataJs);
    document.getElementById("export-json-btn")?.addEventListener("click", downloadBackupJson);

    document.getElementById("import-json-input")?.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || typeof parsed !== "object" || !parsed.profile) {
            throw new Error("Struktur JSON tidak valid");
          }
          commit(parsed, true);
          window.PortfolioApp.triggerDimensionSweep("DATA IMPORTED");
          window.PortfolioApp.showToast("Backup JSON berhasil dimuat!");
        } catch (err) {
          window.PortfolioApp.showToast("Gagal memuat JSON: pastikan file backup valid.");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("reset-default-btn")?.addEventListener("click", () => {
      if (window.confirm("Yakin ingin mengembalikan semua perubahan lokal ke data CV awal?")) {
        window.PortfolioApp.resetToDefault();
        renderActiveTab();
      }
    });
  }

  // ---------- Helper Binding Nested Paths ----------
  function setNested(obj, path, value) {
    const keys = path.split(".");
    let cur = obj;
    for (let i = 0; i < keys.length - 1; i++) {
      if (!cur[keys[i]] || typeof cur[keys[i]] !== "object") cur[keys[i]] = {};
      cur = cur[keys[i]];
    }
    cur[keys[keys.length - 1]] = value;
  }

  function bindPathInputs() {
    bodyEl.querySelectorAll("[data-bind]").forEach((el) => {
      const eventName = el.type === "color" ? "input" : "input";
      el.addEventListener(eventName, () => {
        const path = el.getAttribute("data-bind");
        const next = getDraft();
        setNested(next, path, el.value);
        commit(next, false);
      });
    });

    bodyEl.querySelectorAll("[data-lines]").forEach((ta) => {
      ta.addEventListener("input", () => {
        const path = ta.getAttribute("data-lines");
        const next = getDraft();
        const arr = ta.value
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
        setNested(next, path, arr);
        commit(next, false);
      });
    });

    bodyEl.querySelectorAll("[data-toggle]").forEach((chk) => {
      chk.addEventListener("change", () => {
        const path = chk.getAttribute("data-toggle");
        const next = getDraft();
        setNested(next, path, chk.checked);
        commit(next, false);
      });
    });
  }

  function renderActiveTab() {
    if (!bodyEl) return;
    const data = window.PortfolioApp.getData();

    modalEl.querySelectorAll(".editor-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.getAttribute("data-tab") === activeTab);
    });

    if (activeTab === "profile") renderProfileTab(data);
    else if (activeTab === "experience") renderExperienceTab(data);
    else if (activeTab === "skills") renderSkillsTab(data);
    else if (activeTab === "projects") renderProjectsTab(data);
    else renderExportTab();
  }

  function open(tabName = "profile") {
    if (!window.PORTFOLIO_ADMIN) return;
    if (!modalEl) return;
    activeTab = tabName;
    renderActiveTab();
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function close() {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  window.PortfolioEditor = { open, close };

  document.addEventListener("DOMContentLoaded", () => {
    modalEl = document.getElementById("editor-modal");
    bodyEl = document.getElementById("editor-body");

    document.getElementById("open-editor-btn")?.addEventListener("click", () => open("profile"));
    document.getElementById("footer-editor-btn")?.addEventListener("click", () => open("profile"));
    document.getElementById("quick-add-project-btn")?.addEventListener("click", () => open("projects"));

    document.getElementById("close-editor-btn")?.addEventListener("click", close);
    document.getElementById("editor-backdrop")?.addEventListener("click", close);
    document.getElementById("editor-apply-close")?.addEventListener("click", () => {
      close();
      window.PortfolioApp.showToast("Perubahan portfolio berhasil diterapkan!");
    });
    document.getElementById("editor-download-quick")?.addEventListener("click", downloadPortfolioDataJs);

    modalEl?.querySelectorAll(".editor-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-tab") || "profile";
        renderActiveTab();
      });
    });

    // Keyboard shortcuts: Ctrl+E buka editor, Escape tutup editor
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "e") {
        if (!window.PORTFOLIO_ADMIN) return;
        e.preventDefault();
        if (modalEl?.classList.contains("is-open")) close();
        else open("profile");
      } else if (e.key === "Escape" && modalEl?.classList.contains("is-open")) {
        close();
      }
    });
  });
})();
