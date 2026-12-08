(() => {
  "use strict";

  const STORAGE_KEY = "skillcraft_config_overrides_v1";

  const state = {
    activeNicheId: window.APP_DATA.niches[0].id,
    courseCategory: "All",
    courseSearch: "",
    config: loadConfig()
  };

  function loadConfig() {
    const base = { ...window.APP_CONFIG };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return { ...base, ...saved };
    } catch {
      return base;
    }
  }

  function saveConfig(overrides) {
    state.config = { ...window.APP_CONFIG, ...overrides };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors in restricted webviews.
    }
    applyBrandConfig();
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInr(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function buildWhatsAppUrl(message) {
    const cleanNumber = String(state.config.whatsappNumber || "").replace(/\D/g, "");
    const encoded = encodeURIComponent(message);
    return cleanNumber ? `https://wa.me/${cleanNumber}?text=${encoded}` : `https://wa.me/?text=${encoded}`;
  }

  function buildUpiUrl(amount, note) {
    const params = new URLSearchParams({
      pa: state.config.upiId || "yourname@upi",
      pn: state.config.upiPayeeName || state.config.brandName,
      am: String(amount),
      cu: "INR",
      tn: note.slice(0, 60)
    });
    return `upi://pay?${params.toString()}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(`${label} copied`),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(`${label} copied`);
    } catch {
      showToast("Copy manually from the box");
    }
    ta.remove();
  }

  function applyBrandConfig() {
    document.querySelectorAll("[data-brand-name]").forEach((el) => {
      el.textContent = state.config.brandName;
    });
    const initials = (state.config.brandName || "SC")
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] || "")
      .join("")
      .toUpperCase();
    const mark = document.getElementById("brand-mark");
    if (mark) mark.textContent = initials || "SC";

    const badge = document.getElementById("turnaround-badge");
    if (badge) badge.textContent = state.config.turnaroundBadge;

    const footerMeta = document.getElementById("footer-meta");
    if (footerMeta) {
      footerMeta.textContent = `${state.config.brandName} • ${state.config.city} • IG: ${state.config.instagramHandle} • YT: ${state.config.youtubeHandle}`;
    }

    const heroWa = document.getElementById("hero-wa-btn");
    if (heroWa) {
      heroWa.href = buildWhatsAppUrl(
        `Hi ${state.config.ownerName}, I want a Same-Day Website / Lead System for my business. Please share details.`
      );
    }
  }

  function renderNicheDemo() {
    const tabsEl = document.getElementById("niche-tabs");
    const stageEl = document.getElementById("niche-stage");
    if (!tabsEl || !stageEl) return;

    tabsEl.innerHTML = window.APP_DATA.niches
      .map(
        (niche) => `
        <button type="button" class="tab-btn ${niche.id === state.activeNicheId ? "active" : ""}" data-niche="${escapeHtml(niche.id)}">
          ${escapeHtml(niche.label)}
        </button>`
      )
      .join("");

    const active = window.APP_DATA.niches.find((n) => n.id === state.activeNicheId) || window.APP_DATA.niches[0];

    stageEl.innerHTML = `
      <div class="phone-preview">
        <span class="demo-badge" style="background:${escapeHtml(active.accent)}22;color:${escapeHtml(active.accent)};border:1px solid ${escapeHtml(active.accent)}55;">
          ${escapeHtml(active.badge)}
        </span>
        <h3 style="margin:0 0 4px;font-size:1.25rem;">${escapeHtml(active.demoTitle)}</h3>
        <p style="margin:0;color:var(--text-muted);font-size:0.86rem;">${escapeHtml(active.demoSubtitle)}</p>

        <div class="demo-services">
          ${active.services
            .map(
              (svc) => `
            <div class="demo-service-row">
              <div>
                <strong>${escapeHtml(svc.name)}</strong>
                <small>${escapeHtml(svc.time)}</small>
              </div>
              <span style="font-weight:700;color:#6ee7b7;">${escapeHtml(svc.price)}</span>
            </div>`
            )
            .join("")}
        </div>

        <a class="btn btn-primary btn-full" href="${buildWhatsAppUrl(
          `Hi! I saw your live demo for "${active.demoTitle}" (${active.label}). I want a similar page built for my business today.`
        )}">
          ${escapeHtml(active.ctaLabel)} (Live Sample)
        </a>
      </div>

      <div style="display:flex;flex-direction:column;justify-content:space-between;gap:14px;">
        <div>
          <span class="chip">What Your Client Gets in 4–24 Hours</span>
          <h3 style="margin:10px 0 8px;">Built to Turn Ad Clicks & Maps Views into WhatsApp Leads</h3>
          <p style="margin:0 0 14px;color:var(--text-muted);font-size:0.9rem;">
            Send this exact interactive preview to any ${escapeHtml(active.label.toLowerCase())} owner so they see their future system before paying 50% advance.
          </p>
          <ul class="demo-highlights">
            ${active.highlights
              .map((h) => `<li><span class="check-dot">✓</span><span>${escapeHtml(h)}</span></li>`)
              .join("")}
          </ul>
        </div>
        <div style="display:grid;gap:8px;">
          <button type="button" class="btn btn-secondary btn-full" data-copy-pitch="${escapeHtml(active.id)}">
            Copy WhatsApp Pitch for ${escapeHtml(active.label)}
          </button>
          <button type="button" class="btn btn-primary btn-full" data-open-checkout="package:starter-today">
            Order This Setup (₹1,999 Same-Day)
          </button>
        </div>
      </div>
    `;
  }

  function renderPackages() {
    const container = document.getElementById("packages-grid");
    if (!container) return;

    container.innerHTML = window.APP_DATA.packages
      .map((pkg) => {
        const advance = Math.round((pkg.price * pkg.advancePercent) / 100);
        return `
        <article class="card ${pkg.popular ? "popular" : ""}">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
              <span class="chip">${escapeHtml(pkg.delivery)}</span>
              ${pkg.popular ? '<span class="pill" style="padding:3px 9px;font-size:0.74rem;">Most Chosen</span>' : ""}
            </div>
            <h3 style="margin:0 0 4px;">${escapeHtml(pkg.name)}</h3>
            <p style="margin:0;font-size:0.83rem;color:var(--text-muted);">Best for: ${escapeHtml(pkg.bestFor)}</p>
            <div class="price-row">
              <span class="price-main">${formatInr(pkg.price)}</span>
              <span style="font-size:0.82rem;color:var(--text-muted);">(${pkg.advancePercent}% adv: ${formatInr(advance)})</span>
            </div>
            <ul class="feature-list">
              ${pkg.features.map((f) => `<li><span class="check-dot">✓</span><span>${escapeHtml(f)}</span></li>`).join("")}
            </ul>
          </div>
          <button type="button" class="btn ${pkg.popular ? "btn-primary" : "btn-secondary"} btn-full" data-open-checkout="package:${escapeHtml(pkg.id)}">
            Book Now • Pay ${formatInr(advance)} Advance
          </button>
        </article>`;
      })
      .join("");
  }

  function renderCourses() {
    const filterEl = document.getElementById("course-categories");
    const gridEl = document.getElementById("courses-grid");
    if (!filterEl || !gridEl) return;

    const categories = ["All", ...new Set(window.APP_DATA.courses.map((c) => c.category))];
    filterEl.innerHTML = categories
      .map(
        (cat) => `
        <button type="button" class="tab-btn ${cat === state.courseCategory ? "active" : ""}" data-course-cat="${escapeHtml(cat)}">
          ${escapeHtml(cat)}
        </button>`
      )
      .join("");

    const query = state.courseSearch.trim().toLowerCase();
    const filtered = window.APP_DATA.courses.filter((course) => {
      const catMatch = state.courseCategory === "All" || course.category === state.courseCategory;
      const textMatch =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.summary.toLowerCase().includes(query) ||
        course.category.toLowerCase().includes(query);
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      gridEl.innerHTML = `
        <div class="panel" style="grid-column:1/-1;text-align:center;">
          <p style="margin:0;color:var(--text-muted);">No matching courses found for "${escapeHtml(state.courseSearch)}". Try clearing the filter.</p>
        </div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (course) => `
      <article class="card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="chip">${escapeHtml(course.category)}</span>
            <span style="font-size:0.76rem;color:#6ee7b7;font-weight:600;">${escapeHtml(course.badge)}</span>
          </div>
          <h3 style="margin:0 0 6px;font-size:1.06rem;">${escapeHtml(course.title)}</h3>
          <div class="meta-row" style="margin-bottom:10px;">
            <span>${escapeHtml(course.level)}</span>
            <span>•</span>
            <span>${escapeHtml(course.duration)}</span>
          </div>
          <p style="margin:0;font-size:0.87rem;color:var(--text-muted);">${escapeHtml(course.summary)}</p>
        </div>
        <div>
          <div class="price-row" style="margin-bottom:12px;">
            <span class="price-main" style="font-size:1.45rem;">${formatInr(course.price)}</span>
            <span class="price-strike">${formatInr(course.originalPrice)}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button type="button" class="btn btn-secondary btn-sm" data-view-syllabus="${escapeHtml(course.id)}">
              Syllabus
            </button>
            <button type="button" class="btn btn-primary btn-sm" data-open-checkout="course:${escapeHtml(course.id)}">
              Enroll Now
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function renderPacks() {
    const gridEl = document.getElementById("packs-grid");
    if (!gridEl || !Array.isArray(window.APP_DATA.digitalPacks)) return;

    gridEl.innerHTML = window.APP_DATA.digitalPacks
      .map(
        (pack) => `
      <article class="card">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="chip">${escapeHtml(pack.category)}</span>
            <span style="font-size:0.76rem;color:#6ee7b7;font-weight:600;">${escapeHtml(pack.badge)}</span>
          </div>
          <h3 style="margin:0 0 6px;font-size:1.06rem;">${escapeHtml(pack.name)}</h3>
          <p style="margin:0 0 10px;font-size:0.87rem;color:var(--text-muted);">${escapeHtml(pack.summary)}</p>
          <ul class="feature-list">
            ${pack.includes.map((inc) => `<li><span class="check-dot">✓</span><span>${escapeHtml(inc)}</span></li>`).join("")}
          </ul>
        </div>
        <div>
          <div class="price-row" style="margin-bottom:12px;">
            <span class="price-main" style="font-size:1.45rem;">${formatInr(pack.price)}</span>
            <span class="price-strike">${formatInr(pack.originalPrice)}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <a class="btn btn-secondary btn-sm" href="${escapeHtml(pack.previewUrl || "./toolkit.html")}">
              Preview
            </a>
            <button type="button" class="btn btn-primary btn-sm" data-open-checkout="pack:${escapeHtml(pack.id)}">
              Buy Now
            </button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  function openModal(title, bodyHtml) {
    const backdrop = document.getElementById("modal-backdrop");
    const titleEl = document.getElementById("modal-title");
    const bodyEl = document.getElementById("modal-body");
    if (!backdrop || !titleEl || !bodyEl) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  function closeModal() {
    const backdrop = document.getElementById("modal-backdrop");
    if (!backdrop) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
  }

  function buildCheckoutItem(kind, id) {
    if (kind === "package") {
      const pkg = window.APP_DATA.packages.find((p) => p.id === id);
      if (!pkg) return null;
      const payAmount = Math.round((pkg.price * pkg.advancePercent) / 100);
      return {
        payAmount,
        itemTitle: `${pkg.name} (${pkg.advancePercent}% Advance)`,
        extraNote: `Total package ${formatInr(pkg.price)}. Remaining ${formatInr(pkg.price - payAmount)} after live preview approval.`
      };
    }
    if (kind === "course") {
      const course = window.APP_DATA.courses.find((c) => c.id === id);
      if (!course) return null;
      return {
        payAmount: course.price,
        itemTitle: `Course: ${course.title}`,
        extraNote: "Scan the Kotak UPI QR or tap Pay, then submit your 12-digit UTR on WhatsApp for instant access."
      };
    }
    if (kind === "pack") {
      const pack = (window.APP_DATA.digitalPacks || []).find((p) => p.id === id);
      if (!pack) return null;
      return {
        payAmount: pack.price,
        itemTitle: `Digital Pack: ${pack.name}`,
        extraNote: "Instant digital delivery via WhatsApp/Email after verifying your UPI UTR."
      };
    }
    return null;
  }

  function openCheckoutModal(ref) {
    const [kind, id] = ref.split(":");
    const item = buildCheckoutItem(kind, id);
    if (!item) return;

    const { payAmount, itemTitle, extraNote } = item;
    const upiUri = buildUpiUrl(payAmount, itemTitle);
    const qrSvg =
      window.SkillCraftQR && typeof window.SkillCraftQR.generateSvg === "function"
        ? window.SkillCraftQR.generateSvg(upiUri, 190)
        : "";
    const buildConfirmHref = (utrVal) => {
      const utrLine = utrVal ? `\nUPI UTR/Ref: ${utrVal}` : "\nI am sharing my payment UTR/screenshot now.";
      return buildWhatsAppUrl(
        `Hi ${state.config.ownerName}! I want to confirm:\nItem: ${itemTitle}\nAmount: ${formatInr(payAmount)}\nPaid to: ${state.config.upiId}${utrLine}`
      );
    };
    const superProfileBlock =
      kind === "course" && state.config.superProfileUrl
        ? `<a class="btn btn-secondary btn-full" href="${escapeHtml(state.config.superProfileUrl)}" style="margin-bottom:8px;">Pay via SuperProfile / Card / UPI</a>`
        : "";
    const youpiBlock = state.config.youpiCheckoutBaseUrl
      ? `<a class="btn btn-secondary btn-full" href="${escapeHtml(state.config.youpiCheckoutBaseUrl)}" target="_blank" rel="noopener" style="margin-bottom:8px;">Pay via YOUPI Gateway Portal</a>`
      : "";

    openModal(
      "Instant Kotak UPI & WhatsApp Checkout",
      `
      <p style="margin:0 0 6px;font-weight:600;">${escapeHtml(itemTitle)}</p>
      <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.87rem;">${escapeHtml(extraNote)}</p>

      <div class="upi-box">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:0.8rem;color:var(--text-muted);">Payable Now (0% Fee)</span>
          <span style="font-size:0.76rem;color:#6ee7b7;font-weight:600;">Kotak UPI</span>
        </div>
        <div style="font-size:1.65rem;font-weight:800;color:#6ee7b7;">${formatInr(payAmount)}</div>
        ${qrSvg ? `<div class="qr-wrap">${qrSvg}</div>` : ""}
        <div class="upi-row">
          <span class="mono" id="checkout-upi-id">${escapeHtml(state.config.upiId)}</span>
          <button type="button" class="btn btn-secondary btn-sm" id="copy-upi-btn">Copy UPI</button>
        </div>
      </div>

      <div class="field" style="margin-bottom:10px;">
        <label for="checkout-utr-input">After paying, enter 12-digit UTR / Ref (optional)</label>
        <input id="checkout-utr-input" class="input" placeholder="e.g. 412345678901" maxlength="24" />
      </div>

      ${superProfileBlock}
      ${youpiBlock}
      <a class="btn btn-primary btn-full" href="${escapeHtml(upiUri)}" style="margin-bottom:8px;">
        Open UPI App &amp; Pay ${formatInr(payAmount)}
      </a>
      <a class="btn btn-secondary btn-full" id="wa-confirm-btn" href="${escapeHtml(buildConfirmHref(""))}">
        Confirm Order / Send UTR on WhatsApp
      </a>
      `
    );

    const copyBtn = document.getElementById("copy-upi-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => copyText(state.config.upiId, "UPI ID"));
    }
    const utrInput = document.getElementById("checkout-utr-input");
    const waConfirmBtn = document.getElementById("wa-confirm-btn");
    if (utrInput && waConfirmBtn) {
      utrInput.addEventListener("input", () => {
        waConfirmBtn.href = buildConfirmHref(utrInput.value.trim());
      });
    }
  }

  function openSyllabusModal(courseId) {
    const course = window.APP_DATA.courses.find((c) => c.id === courseId);
    if (!course) return;
    openModal(
      course.title,
      `
      <div class="meta-row" style="margin-bottom:10px;">
        <span class="chip">${escapeHtml(course.category)}</span>
        <span class="chip">${escapeHtml(course.level)}</span>
        <span class="chip">${escapeHtml(course.duration)}</span>
      </div>
      <p style="margin:0 0 14px;color:var(--text-muted);font-size:0.9rem;">${escapeHtml(course.summary)}</p>
      <h4 style="margin:0 0 8px;">What You Will Learn</h4>
      <ul class="feature-list" style="margin-bottom:16px;">
        ${course.syllabus.map((s) => `<li><span class="check-dot">✓</span><span>${escapeHtml(s)}</span></li>`).join("")}
      </ul>
      <button type="button" class="btn btn-primary btn-full" data-open-checkout="course:${escapeHtml(course.id)}">
        Enroll Now for ${formatInr(course.price)}
      </button>
      `
    );
  }

  function openSetupModal() {
    openModal(
      "Owner Quick Setup (Saved Locally on This Device)",
      `
      <p style="margin:0 0 12px;color:var(--text-muted);font-size:0.86rem;">
        Update your real brand name, WhatsApp number, and UPI ID here for instant testing, or edit <span class="mono">site/config.js</span> before hosting online.
      </p>
      <form id="setup-form" class="form-grid">
        <div class="field">
          <label for="cfg-brand">Brand Name</label>
          <input id="cfg-brand" class="input" required value="${escapeHtml(state.config.brandName)}" />
        </div>
        <div class="field">
          <label for="cfg-owner">Your Name</label>
          <input id="cfg-owner" class="input" required value="${escapeHtml(state.config.ownerName)}" />
        </div>
        <div class="field">
          <label for="cfg-wa">WhatsApp Number (with 91, no +)</label>
          <input id="cfg-wa" class="input" inputmode="numeric" required value="${escapeHtml(state.config.whatsappNumber)}" />
        </div>
        <div class="field">
          <label for="cfg-upi">Active UPI ID</label>
          <input id="cfg-upi" class="input" required value="${escapeHtml(state.config.upiId)}" />
        </div>
        <div class="field">
          <label for="cfg-sp">SuperProfile / Cosmofeed URL (Optional)</label>
          <input id="cfg-sp" class="input" placeholder="https://superprofile.bio/..." value="${escapeHtml(state.config.superProfileUrl)}" />
        </div>
        <div class="field">
          <label for="cfg-youpi">YOUPI-PG Public URL (Optional)</label>
          <input id="cfg-youpi" class="input" placeholder="https://pay.yourdomain.com" value="${escapeHtml(state.config.youpiCheckoutBaseUrl || "")}" />
        </div>
        <button type="submit" class="btn btn-primary btn-full">Save Setup</button>
      </form>
      `
    );

    const form = document.getElementById("setup-form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        saveConfig({
          brandName: document.getElementById("cfg-brand").value.trim(),
          ownerName: document.getElementById("cfg-owner").value.trim(),
          whatsappNumber: document.getElementById("cfg-wa").value.trim(),
          upiId: document.getElementById("cfg-upi").value.trim(),
          superProfileUrl: document.getElementById("cfg-sp").value.trim(),
          youpiCheckoutBaseUrl: document.getElementById("cfg-youpi").value.trim()
        });
        renderNicheDemo();
        closeModal();
        showToast("Brand & UPI setup updated");
      });
    }
  }

  function updateCalculator() {
    const clients = Number(document.getElementById("calc-clients")?.value || 0);
    const ticket = Number(document.getElementById("calc-ticket")?.value || 0);
    const courses = Number(document.getElementById("calc-courses")?.value || 0);
    const coursePrice = Number(document.getElementById("calc-course-price")?.value || 0);
    const total = clients * ticket + courses * coursePrice;

    const outEl = document.getElementById("calc-output");
    if (outEl) {
      outEl.textContent = formatInr(total);
    }
  }

  function wireEvents() {
    document.addEventListener("click", (e) => {
      const target = e.target.closest("[data-niche], [data-course-cat], [data-open-checkout], [data-view-syllabus], [data-copy-pitch]");
      if (!target) return;

      if (target.dataset.niche) {
        state.activeNicheId = target.dataset.niche;
        renderNicheDemo();
      } else if (target.dataset.courseCat) {
        state.courseCategory = target.dataset.courseCat;
        renderCourses();
      } else if (target.dataset.openCheckout) {
        openCheckoutModal(target.dataset.openCheckout);
      } else if (target.dataset.viewSyllabus) {
        openSyllabusModal(target.dataset.viewSyllabus);
      } else if (target.dataset.copyPitch) {
        const niche = window.APP_DATA.niches.find((n) => n.id === target.dataset.copyPitch);
        if (niche) {
          const pitch = `Namaste! Main ${state.config.ownerName} (${state.config.brandName}). Aapke ${niche.label} business ke liye maine ek fast mobile website + direct WhatsApp booking sample ready kiya hai (aaj hi live ho sakta hai). Kya main 30-second demo link bheju?`;
          copyText(pitch, "WhatsApp Pitch");
        }
      }
    });

    const searchInput = document.getElementById("course-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.courseSearch = e.target.value;
        renderCourses();
      });
    }

    ["calc-clients", "calc-ticket", "calc-courses", "calc-course-price"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("input", updateCalculator);
    });

    const inquiryForm = document.getElementById("inquiry-form");
    if (inquiryForm) {
      inquiryForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("inq-name").value.trim();
        const biz = document.getElementById("inq-biz").value.trim();
        const goal = document.getElementById("inq-goal").value;
        if (!name || !biz) {
          showToast("Please enter your name and business/topic");
          return;
        }
        const msg = `Hi ${state.config.ownerName}! New Inquiry from Website:\nName: ${name}\nBusiness/Topic: ${biz}\nNeed: ${goal}`;
        window.location.href = buildWhatsAppUrl(msg);
      });
    }

    const setupBtn = document.getElementById("open-setup-btn");
    if (setupBtn) setupBtn.addEventListener("click", openSetupModal);

    const closeBtn = document.getElementById("modal-close-btn");
    const backdrop = document.getElementById("modal-backdrop");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  function init() {
    applyBrandConfig();
    renderNicheDemo();
    renderPackages();
    renderPacks();
    renderCourses();
    updateCalculator();
    wireEvents();
    if (new URLSearchParams(window.location.search).get("setup") === "1") {
      openSetupModal();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
