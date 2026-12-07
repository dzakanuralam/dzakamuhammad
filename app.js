/**
 * Dzaka Muhammad — Luxury Editorial Portfolio Application
 * Handles 8-section rendering, centralized image placeholders, Studio uploads (IndexedDB),
 * continuous scroll mobility (progress, parallax, kinetic ticker, reveal observer, scroll-spy),
 * dual inquiry pathways (Speaking & Collaboration), and CV download.
 */

(function () {
  "use strict";

  const DB_NAME = "dzaka_editorial_media_v1";
  const DB_STORE = "slots";

  const state = {
    data: window.PORTFOLIO_DATA,
    mediaOverrides: {},
    studioMode: false,
    projectFilter: "all",
    activeInquiryPath: "speaking",
    revealObserver: null
  };

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.hidden = true;
    }, 3600);
  }

  /* ========================================================================
     IndexedDB Media Storage for Studio Image Previews
     ======================================================================== */

  function openDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DB_STORE)) {
          db.createObjectStore(DB_STORE, { keyPath: "slotId" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function loadMediaOverrides() {
    try {
      const db = await openDB();
      const items = await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readonly");
        const req = tx.objectStore(DB_STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      state.mediaOverrides = {};
      items.forEach((item) => {
        state.mediaOverrides[item.slotId] = item.src;
      });
    } catch {
      state.mediaOverrides = {};
    }
  }

  async function saveMediaOverride(slotId, src) {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).put({ slotId, src });
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    state.mediaOverrides[slotId] = src;
  }

  async function clearMediaOverrides() {
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DB_STORE, "readwrite");
        tx.objectStore(DB_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      state.mediaOverrides = {};
    } catch {
      state.mediaOverrides = {};
    }
  }

  function processImageFile(file, maxSize = 1600, quality = 0.86) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxSize || height > maxSize) {
            const ratio = Math.min(maxSize / width, maxSize / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          canvas.getContext("2d").drawImage(img, 0, 0, width, height);
          const preserveAlpha = file.type === "image/png" || file.type === "image/webp";
          resolve(
            preserveAlpha
              ? canvas.toDataURL("image/png")
              : canvas.toDataURL("image/jpeg", quality)
          );
        };
        img.onerror = () => reject(new Error("Invalid image"));
        img.src = reader.result;
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  }

  /* ========================================================================
     Placeholder & Media Renderer
     ======================================================================== */

  function renderMediaSlot(slot, ratioClass = "ratio-16-9") {
    if (!slot) return "";
    const resolvedSrc = state.mediaOverrides[slot.id] || slot.src;

    return `
      <div class="media-slot ${ratioClass}" data-slot-container="${escapeHtml(slot.id)}">
        ${
          resolvedSrc
            ? `<img src="${escapeHtml(resolvedSrc)}" alt="${escapeHtml(slot.purpose || slot.label)}" loading="lazy" onerror="this.style.display='none';if(this.nextElementSibling)this.nextElementSibling.hidden=false;" />
               <div class="placeholder-meta" hidden>
                 <span class="placeholder-tag">${escapeHtml(slot.label)}</span>
                 <span class="placeholder-specs">${escapeHtml(slot.format)} · ${escapeHtml(slot.resolution)}</span>
                 <code class="placeholder-file">${escapeHtml(slot.filename)}</code>
                 <span class="placeholder-specs">${escapeHtml(slot.purpose)}</span>
               </div>`
            : `<div class="placeholder-meta">
                 <span class="placeholder-tag">${escapeHtml(slot.label)}</span>
                 <span class="placeholder-specs">${escapeHtml(slot.format)} · ${escapeHtml(slot.resolution)}</span>
                 <code class="placeholder-file">${escapeHtml(slot.filename)}</code>
                 <span class="placeholder-specs">${escapeHtml(slot.purpose)}</span>
               </div>`
        }
        <label class="slot-upload-trigger">
          <span>Upload Photo Preview</span>
          <small style="opacity:0.78;">${escapeHtml(slot.format)}</small>
          <input type="file" accept="image/*" hidden data-upload-slot="${escapeHtml(slot.id)}" />
        </label>
      </div>
    `;
  }

  /* ========================================================================
     Section Renderers
     ======================================================================== */

  function renderHero() {
    const { profile, imageSlots } = state.data;
    document.getElementById("brand-wordmark").textContent = profile.wordmark;
    document.getElementById("hero-name-eyebrow").textContent = profile.wordmark;
    document.getElementById("hero-kicker").textContent = profile.kicker;
    document.getElementById("hero-headline").textContent = profile.heroTitle.toUpperCase();
    document.getElementById("hero-intro").textContent = profile.heroIntro;
    document.getElementById("hero-supporting").textContent = profile.supportingStatement;
    document.getElementById("hero-location").textContent = profile.location.toUpperCase();
    document.getElementById("hero-availability-label").textContent = profile.availabilityLabel;

    const heroSlot = imageSlots.heroPortrait;
    const heroSrc = state.mediaOverrides[heroSlot.id] || heroSlot.src;
    const heroIsCutout =
      typeof heroSrc === "string" &&
      (heroSrc.toLowerCase().endsWith(".png") || heroSrc.startsWith("data:image/png"));

    const portraitEl = document.getElementById("hero-portrait-slot");
    portraitEl.innerHTML = `
      ${
        heroSrc
          ? `<img class="${heroIsCutout ? "is-cutout" : "is-framed"}" src="${escapeHtml(heroSrc)}" alt="${escapeHtml(profile.name)}" />`
          : `<div class="media-slot ratio-4-5" style="width:100%;height:100%;">
               <div class="placeholder-meta">
                 <span class="placeholder-tag">${escapeHtml(heroSlot.label)}</span>
                 <span class="placeholder-specs">${escapeHtml(heroSlot.format)} · ${escapeHtml(heroSlot.resolution)}</span>
                 <code class="placeholder-file">${escapeHtml(heroSlot.filename)}</code>
                 <span class="placeholder-specs">${escapeHtml(heroSlot.purpose)}</span>
               </div>
             </div>`
      }
      <label class="slot-upload-trigger">
        <span>Upload Hero Portrait</span>
        <small style="opacity:0.78;">4:5 Portrait or Transparent PNG</small>
        <input type="file" accept="image/*" hidden data-upload-slot="${escapeHtml(heroSlot.id)}" />
      </label>
    `;
  }

  function renderAbout() {
    const { about, profile, imageSlots } = state.data;
    document.getElementById("about-headline").textContent = about.headline;
    document.getElementById("about-edu-line").textContent = profile.educationLine;
    document.getElementById("about-paragraphs").innerHTML = about.paragraphs
      .map((p) => `<p>${escapeHtml(p)}</p>`)
      .join("");

    document.getElementById("about-editorial-slot").innerHTML = renderMediaSlot(imageSlots.aboutEditorial, "ratio-3-4");
    document.getElementById("about-campus-slot").innerHTML = renderMediaSlot(imageSlots.aboutCampus, "ratio-4-3");
    document.getElementById("about-event-slot").innerHTML = renderMediaSlot(imageSlots.aboutEvent, "ratio-4-3");

    document.getElementById("about-pillars-strip").innerHTML = about.pillars
      .map(
        (pillar, idx) => `
        <article class="pillar-item">
          <span class="pillar-num">0${idx + 1}</span>
          <h3>${escapeHtml(pillar.title)}</h3>
          <p>${escapeHtml(pillar.detail)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderExperience() {
    const { experience } = state.data;
    document.getElementById("experience-timeline").innerHTML = experience
      .map(
        (item) => `
        <article class="exp-row ${item.imageSlot ? "" : "no-media"}" data-reveal="up">
          <div>
            <span class="exp-period">${escapeHtml(item.period)} · ${escapeHtml(item.location)}</span>
            <h3 class="exp-role">${escapeHtml(item.role)}</h3>
            <div class="exp-org">${escapeHtml(item.organization)}</div>
            <p class="exp-desc">${escapeHtml(item.description)}</p>
          </div>
          ${item.imageSlot ? `<div>${renderMediaSlot(item.imageSlot, "ratio-16-9")}</div>` : ""}
        </article>
      `
      )
      .join("");
  }

  function renderProjects() {
    const { projects } = state.data;
    const filtered = projects.filter(
      (p) => state.projectFilter === "all" || p.category === state.projectFilter
    );

    document.getElementById("projects-case-list").innerHTML = filtered
      .map(
        (proj) => `
        <article class="project-case" data-reveal="up">
          <div class="project-case-top">
            <div>
              <span class="project-num">CASE STUDY ${escapeHtml(proj.number)} · ${escapeHtml(proj.category)}</span>
              <h3 class="project-title">${escapeHtml(proj.name)}</h3>
              <p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>
            </div>
            <div class="project-badges">
              <span class="status-pill">${escapeHtml(proj.role)}</span>
              <span class="status-pill">${escapeHtml(proj.status)}</span>
            </div>
          </div>

          <div class="project-details-grid">
            <div class="case-block">
              <h4>Problem Addressed</h4>
              <p>${escapeHtml(proj.problem)}</p>
            </div>
            <div class="case-block">
              <h4>Solution / Concept</h4>
              <p>${escapeHtml(proj.solution)}</p>
            </div>
            <div class="case-block">
              <h4>Contribution &amp; Link</h4>
              <p>${escapeHtml(proj.contribution)}</p>
              <p style="margin-top:8px;font-size:0.78rem;font-weight:600;color:var(--taupe);">
                ${
                  proj.linkUrl
                    ? `<a href="${escapeHtml(proj.linkUrl)}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;color:var(--red);">${escapeHtml(proj.linkLabel)} ↗</a>`
                    : escapeHtml(proj.linkLabel)
                }
              </p>
            </div>
          </div>

          <div class="project-media-grid">
            ${proj.imageSlots.map((slot) => renderMediaSlot(slot, "ratio-16-9")).join("")}
          </div>
        </article>
      `
      )
      .join("");
  }

  function renderSpeaking() {
    const { speaking } = state.data;
    document.getElementById("speaking-headline").textContent = speaking.headline;
    document.getElementById("speaking-supporting").textContent = speaking.supportingText;

    const [mainPhoto, ...galleryPhotos] = speaking.imageSlots;
    document.getElementById("speaking-main-photo").innerHTML = renderMediaSlot(mainPhoto, "ratio-16-9");

    document.getElementById("speaking-meta-grid").innerHTML = `
      <div class="speaking-panel">
        <h3 class="subsection-editorial light">Speaking Topics</h3>
        <ol class="speaking-topics-list">
          ${speaking.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
        </ol>
      </div>
      <div class="speaking-panel">
        <h3 class="subsection-editorial light">Engagement Formats</h3>
        <div class="formats-grid">
          ${speaking.formats.map((f) => `<span class="format-tag">${escapeHtml(f)}</span>`).join("")}
        </div>
      </div>
    `;

    document.getElementById("engagements-list").innerHTML = speaking.engagements
      .map(
        (eng) => `
        <article class="engagement-item" data-reveal="up">
          <span class="engagement-role">${escapeHtml(eng.role)}</span>
          <h4>${escapeHtml(eng.title)}</h4>
          <p class="engagement-context">${escapeHtml(eng.context)}</p>
          <p class="engagement-detail">${escapeHtml(eng.detail)}</p>
        </article>
      `
      )
      .join("");

    document.getElementById("speaking-gallery-grid").innerHTML = galleryPhotos
      .map((slot) => renderMediaSlot(slot, "ratio-16-9"))
      .join("");
  }

  function renderLeadership() {
    const { leadershipRecognition } = state.data;
    document.getElementById("leadership-list").innerHTML = leadershipRecognition.items
      .map(
        (item) => `
        <article class="leadership-card" data-reveal="up">
          <div class="leadership-meta">
            <span>${escapeHtml(item.category)}</span>
            <span>${escapeHtml(item.period)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.detail)}</p>
        </article>
      `
      )
      .join("");

    document.getElementById("recognition-gallery-grid").innerHTML = leadershipRecognition.imageSlots
      .map((slot) => renderMediaSlot(slot, "ratio-4-3"))
      .join("");
  }

  function renderVisualTalent() {
    const { visualTalent } = state.data;
    document.getElementById("talent-headline").textContent = visualTalent.headline.toUpperCase();
    document.getElementById("talent-supporting").textContent = visualTalent.supportingText;

    document.getElementById("talent-roles-row").innerHTML = visualTalent.roles
      .map((r) => `<span class="talent-role-tag">${escapeHtml(r)}</span>`)
      .join("");

    document.getElementById("talent-abstract-grid").innerHTML = visualTalent.frames
      .map(
        (frame, idx) => `
        <div class="talent-frame-wrap ${escapeHtml(frame.shape)}" data-reveal="up" data-reveal-delay="${(idx % 4) * 70}">
          ${renderMediaSlot(frame, frame.ratioClass)}
        </div>
      `
      )
      .join("");
  }

  function renderCollaboration() {
    const { collaboration } = state.data;
    document.getElementById("collab-headline").textContent = collaboration.headline;
    document.getElementById("collab-supporting").textContent = collaboration.supportingText;

    document.getElementById("collab-grid").innerHTML = collaboration.categories
      .map(
        (cat) => `
        <article class="collab-card">
          <span class="collab-num">${escapeHtml(cat.number)}</span>
          <h3>${escapeHtml(cat.title)}</h3>
          <p>${escapeHtml(cat.detail)}</p>
        </article>
      `
      )
      .join("");
  }

  function renderContactAndFooter() {
    const { contact } = state.data.profile;
    document.getElementById("contact-channels-card").innerHTML = `
      <div class="channel-row">
        <span>Email</span>
        <a href="mailto:${escapeHtml(contact.email)}"><strong>${escapeHtml(contact.email)}</strong></a>
      </div>
      <div class="channel-row">
        <span>LinkedIn</span>
        <a href="${escapeHtml(contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(contact.linkedinLabel)} ↗</strong></a>
      </div>
      <div class="channel-row">
        <span>Instagram</span>
        ${
          contact.instagramUrl
            ? `<a href="${escapeHtml(contact.instagramUrl)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(contact.instagramLabel)} ↗</strong></a>`
            : `<strong style="color:var(--taupe);">${escapeHtml(contact.instagramLabel)}</strong>`
        }
      </div>
      <div class="channel-row" style="border-bottom:none;padding-bottom:0;">
        <span>WhatsApp Business</span>
        ${
          contact.whatsappUrl
            ? `<a href="${escapeHtml(contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(contact.whatsappLabel)} ↗</strong></a>`
            : `<strong style="color:var(--taupe);">${escapeHtml(contact.whatsappLabel)}</strong>`
        }
      </div>
    `;

    document.getElementById("footer-contact-col").innerHTML = `
      <h4>CONTACT</h4>
      <a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>
      <a href="${escapeHtml(contact.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      ${
        contact.instagramUrl
          ? `<a href="${escapeHtml(contact.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram (${escapeHtml(contact.instagramLabel)}) ↗</a>`
          : `<span>[INSERT INSTAGRAM URL]</span>`
      }
      ${
        contact.whatsappUrl
          ? `<a href="${escapeHtml(contact.whatsappUrl)}" target="_blank" rel="noopener noreferrer">WhatsApp Business ↗</a>`
          : `<span>[INSERT WHATSAPP BUSINESS LINK]</span>`
      }
    `;

    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function renderAll() {
    renderHero();
    renderAbout();
    renderExperience();
    renderProjects();
    renderSpeaking();
    renderLeadership();
    renderVisualTalent();
    renderCollaboration();
    renderContactAndFooter();
    observeReveals();
  }

  /* ========================================================================
     Scroll Mobility Engine (Progress, Parallax, Ticker, Reveal, Scroll-Spy)
     ======================================================================== */

  function observeReveals() {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (state.revealObserver) {
      state.revealObserver.disconnect();
    }

    state.revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.getAttribute("data-reveal-delay")) || 0;
            if (delay) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add("is-visible");
            state.revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -10px 0px" }
    );

    targets.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        const rect = typeof el.getBoundingClientRect === "function" ? el.getBoundingClientRect() : null;
        if (rect && rect.top < (window.innerHeight || 900)) {
          el.classList.add("is-visible");
        } else {
          state.revealObserver.observe(el);
        }
      }
    });
  }

  function setupScrollMobility() {
    const progressBar = document.getElementById("scroll-progress-bar");
    const navbar = document.querySelector(".navbar");
    const ticker = document.getElementById("kinetic-ticker");
    const parallaxEls = Array.from(document.querySelectorAll("[data-parallax]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    const reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let ticking = false;

    function updateOnScroll() {
      ticking = false;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, scrollY / docHeight));

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress})`;
      }
      if (navbar) {
        navbar.classList.toggle("scrolled", scrollY > 12);
      }

      if (!reducedMotion) {
        if (ticker && scrollY < 1400) {
          const drift = -(scrollY * 0.22);
          ticker.style.transform = `translate3d(${drift}px, 0, 0)`;
        }

        parallaxEls.forEach((el) => {
          if (scrollY < 1100) {
            const factor = Number(el.getAttribute("data-parallax")) || 0;
            el.style.transform = `translate3d(0, ${Math.round(scrollY * factor)}px, 0)`;
          }
        });
      }

      // Active section scroll-spy
      let activeId = "home";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 140) {
          activeId = sec.id;
        }
      }
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateOnScroll);
        }
      },
      { passive: true }
    );

    updateOnScroll();
  }

  /* ========================================================================
     Pathway Switching, Forms, CV Download & Studio Listeners
     ======================================================================== */

  function setInquiryPath(pathName) {
    state.activeInquiryPath = pathName;
    const isSpeaking = pathName === "speaking";

    const tabSpeaking = document.getElementById("tab-path-speaking");
    const tabCollab = document.getElementById("tab-path-collaboration");
    const formSpeaking = document.getElementById("form-speaking");
    const formCollab = document.getElementById("form-collaboration");

    tabSpeaking.classList.toggle("active", isSpeaking);
    tabSpeaking.setAttribute("aria-selected", String(isSpeaking));
    tabCollab.classList.toggle("active", !isSpeaking);
    tabCollab.setAttribute("aria-selected", String(!isSpeaking));

    formSpeaking.hidden = !isSpeaking;
    formCollab.hidden = isSpeaking;
  }

  async function handleDownloadCV() {
    const cvPath = state.data.profile.cvFilePath;
    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      try {
        const res = await fetch(cvPath, { method: "HEAD" });
        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        if (res.ok && contentType.includes("pdf")) {
          const link = document.createElement("a");
          link.href = cvPath;
          link.download = "Dzaka-Muhammad-CV.pdf";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          showToast("Downloading CV...");
          return;
        }
      } catch {
        // Fall through to helpful notice
      }
    }
    showToast(`Place your PDF at ${cvPath} to enable direct CV downloads. Opening Print-to-PDF view...`);
    window.print();
  }

  function submitEmailFallback(subject, bodyLines, statusEl) {
    const recipient = state.data.profile.contact.email;
    const body = bodyLines.filter((l) => l !== null).join("\n");

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(body).catch(() => {});
    }

    const mailtoUrl = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const link = document.createElement("a");
    link.href = mailtoUrl;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    statusEl.classList.remove("is-error");
    statusEl.innerHTML = `Inquiry prepared &amp; copied. If your email app didn't open, <a href="${escapeHtml(mailtoUrl)}" style="text-decoration:underline;color:var(--red);">click here to email ${escapeHtml(recipient)}</a>.`;
    showToast("Inquiry ready to send!");
  }

  function setupListeners() {
    // Mobile menu
    const mobileBtn = document.getElementById("mobile-menu-btn");
    const mobileNav = document.getElementById("mobile-nav");
    mobileBtn.addEventListener("click", () => {
      const open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Studio Mode toggle
    const studioBtn = document.getElementById("toggle-studio-btn");
    const studioBar = document.getElementById("studio-bar");
    studioBtn.addEventListener("click", () => {
      state.studioMode = !state.studioMode;
      studioBtn.setAttribute("aria-pressed", String(state.studioMode));
      studioBar.hidden = !state.studioMode;
      document.body.classList.toggle("studio-active", state.studioMode);
      showToast(
        state.studioMode
          ? "Studio Mode active — hover over any image placeholder to preview a photo."
          : "Studio Mode hidden."
      );
    });

    document.getElementById("reset-media-btn").addEventListener("click", async () => {
      await clearMediaOverrides();
      renderAll();
      showToast("Reset uploaded photo previews.");
    });

    // Delegated image upload for any placeholder slot
    document.addEventListener("change", async (e) => {
      const input = e.target.closest("[data-upload-slot]");
      if (!input || !input.files?.length) return;
      const slotId = input.getAttribute("data-upload-slot");
      try {
        const dataUrl = await processImageFile(input.files[0]);
        await saveMediaOverride(slotId, dataUrl);
        renderAll();
        showToast("Preview photo updated!");
      } catch {
        showToast("Could not load selected image.");
      }
    });

    // Project filters
    document.getElementById("project-filters").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-tab");
      if (!btn) return;
      state.projectFilter = btn.dataset.filter;
      document.querySelectorAll("#project-filters .filter-tab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProjects();
      observeReveals();
    });

    // Inquiry pathway buttons & tabs
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-inquiry-path]");
      if (trigger) {
        setInquiryPath(trigger.getAttribute("data-inquiry-path"));
      }
      const tab = e.target.closest("[data-target-path]");
      if (tab) {
        setInquiryPath(tab.getAttribute("data-target-path"));
      }
    });

    // CV Download buttons
    ["download-cv-nav-btn", "download-cv-hero-btn", "download-cv-mobile-btn", "download-cv-footer-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener("click", handleDownloadCV);
    });

    // Path A — Speaking Invitation Form
    document.getElementById("form-speaking").addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("spk-status");
      const name = document.getElementById("spk-name").value.trim();
      const org = document.getElementById("spk-org").value.trim();
      const email = document.getElementById("spk-email").value.trim();
      const eventName = document.getElementById("spk-event").value.trim();
      const date = document.getElementById("spk-date").value;
      const loc = document.getElementById("spk-location").value.trim();
      const format = document.getElementById("spk-format").value;
      const topic = document.getElementById("spk-topic").value.trim();
      const audience = document.getElementById("spk-audience").value.trim();
      const notes = document.getElementById("spk-notes").value.trim();

      if (!name || !org || !email || !eventName || !date || !loc || !topic) {
        status.classList.add("is-error");
        status.textContent = "Please complete all required fields marked with *.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add("is-error");
        status.textContent = "Please enter a valid email address.";
        return;
      }

      submitEmailFallback(
        `[Speaking Invitation] ${eventName} — ${org}`,
        [
          `Full Name: ${name}`,
          `Organization / Institution: ${org}`,
          `Reply Email: ${email}`,
          `Event Name: ${eventName}`,
          `Event Date: ${date}`,
          `Location / Online: ${loc}`,
          `Type of Engagement: ${format}`,
          `Topic / Theme: ${topic}`,
          audience ? `Expected Audience: ${audience}` : null,
          notes ? `\nAdditional Information:\n${notes}` : null
        ],
        status
      );
    });

    // Path B — Professional Collaboration Form
    document.getElementById("form-collaboration").addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("col-status");
      const name = document.getElementById("col-name").value.trim();
      const org = document.getElementById("col-org").value.trim();
      const email = document.getElementById("col-email").value.trim();
      const category = document.getElementById("col-category").value;
      const desc = document.getElementById("col-desc").value.trim();
      const timeline = document.getElementById("col-timeline").value.trim();
      const notes = document.getElementById("col-notes").value.trim();

      if (!name || !org || !email || !desc) {
        status.classList.add("is-error");
        status.textContent = "Please complete all required fields marked with *.";
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        status.classList.add("is-error");
        status.textContent = "Please enter a valid email address.";
        return;
      }

      submitEmailFallback(
        `[Collaboration Inquiry] ${category} — ${org}`,
        [
          `Full Name: ${name}`,
          `Company / Organization: ${org}`,
          `Reply Email: ${email}`,
          `Collaboration Category: ${category}`,
          timeline ? `Expected Timeline: ${timeline}` : null,
          `\nProject Description:\n${desc}`,
          notes ? `\nAdditional Information:\n${notes}` : null
        ],
        status
      );
    });
  }

  async function init() {
    await loadMediaOverrides();
    setupListeners();
    renderAll();
    setupScrollMobility();
  }

  init();
})();
