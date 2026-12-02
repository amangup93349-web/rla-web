// ============================================
// RENDER — this file reads the data/*.js files
// and builds the page content automatically.
// You normally don't need to edit this file —
// edit the files inside data/ instead.
// ============================================

// Icons — built directly in code as SVG (no image files to manage).
// They automatically match the site's colors. If you'd rather use
// your own icon image instead, replace any ICONS.xxx below with
// an <img src="assets/icons/yourfile.png"> tag.
const ICONS = {
  whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style="vertical-align:-3px;"><path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.72 2-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 01-4.8-1.31l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 01-1.44-5.01c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 012.76 6.67c0 5.2-4.24 9.42-9.44 9.42zm8.02-17.45A11.27 11.27 0 0012.05.75C5.8.75.7 5.84.7 12.1c0 2 .52 3.95 1.52 5.67L.6 23.25l5.6-1.47a11.3 11.3 0 005.84 1.6h.01c6.25 0 11.34-5.1 11.35-11.35 0-3.03-1.18-5.88-3.33-8z"/></svg>`,
  phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-2px;"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>`,
  email: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-2px;"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>`,
  instagram: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-2px;"><path d="M12 2c2.72 0 3.06.01 4.12.06 1.06.05 1.78.22 2.41.46.65.25 1.2.59 1.75 1.14.5.5.9 1.1 1.15 1.75.24.63.41 1.35.46 2.41.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.06-.22 1.78-.46 2.41-.25.65-.59 1.2-1.14 1.75-.5.5-1.1.9-1.75 1.15-.63.24-1.35.41-2.41.46-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.06-.05-1.78-.22-2.41-.46-.65-.25-1.2-.59-1.75-1.14-.5-.5-.9-1.1-1.15-1.75-.24-.63-.41-1.35-.46-2.41C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.06.22-1.78.46-2.41.25-.65.59-1.2 1.14-1.75.5-.5 1.1-.9 1.75-1.15.63-.24 1.35-.41 2.41-.46C8.94 2.01 9.28 2 12 2zm0 5a5 5 0 100 10 5 5 0 000-10zm0 8.2a3.2 3.2 0 110-6.4 3.2 3.2 0 010 6.4zm5.4-8.4a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0z"/></svg>`,
  pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-2px;"><path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 5.63 6.5 11.66 6.78 11.92a1 1 0 001.44 0C13 21.16 19.5 15.13 19.5 9.5 19.5 5.36 16.14 2 12 2zm0 10.5A3 3 0 1112 6.5a3 3 0 010 6z"/></svg>`,
  mainBranch: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="vertical-align:-3px;"><path d="M12 2L2 8.5V21h6v-6h8v6h6V8.5L12 2z"/></svg>`
};

function escapeHTML(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

const ALL_BLOG_DATA = [...BLOG_DATA, ...UPDATE_DATA].sort((a, b) => (a.homeOrder ?? Number.MAX_SAFE_INTEGER) - (b.homeOrder ?? Number.MAX_SAFE_INTEGER));

// ============================================
// SLIDER - used by Blogs and "What Students Say".
// Auto-slides, and also works with swipe / mouse drag / arrow
// buttons. Nothing to edit here.
// ============================================
function initSlider(track, options) {
  const opts = Object.assign({ interval: 5000, pauseAfterManual: 7000, speed: 600 }, options);
  const windowEl = track.parentElement;
  if (!windowEl || windowEl.parentNode.classList.contains("slider-shell")) return null;

  const shell = document.createElement("div");
  shell.className = "slider-shell";
  windowEl.parentNode.insertBefore(shell, windowEl);
  shell.appendChild(windowEl);
  const prevBtn = document.createElement("button");
  prevBtn.type = "button"; prevBtn.className = "slider-arrow slider-prev";
  prevBtn.setAttribute("aria-label", "Previous"); prevBtn.innerHTML = "&#8249;";
  const nextBtn = document.createElement("button");
  nextBtn.type = "button"; nextBtn.className = "slider-arrow slider-next";
  nextBtn.setAttribute("aria-label", "Next"); nextBtn.innerHTML = "&#8250;";
  shell.append(prevBtn, nextBtn);

  let moving = false, prepared = false, dragging = false, tracking = false;
  let suppressClick = false, inView = true, hovering = false;
  let lastManual = 0, pointerId = null, startX = 0, startY = 0, dragDX = 0, stepPx = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const visible = () => window.matchMedia("(max-width:600px)").matches ? 1 : window.matchMedia("(max-width:900px)").matches ? 2 : 3;
  const canSlide = () => track.children.length > visible();
  const step = () => {
    const first = track.firstElementChild;
    return first ? first.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).gap) || 0) : 0;
  };
  const setX = (x, animate) => {
    track.style.transition = animate ? `transform ${opts.speed}ms ease` : "none";
    track.style.transform = `translateX(${x}px)`;
  };
  const reflow = () => void track.offsetWidth;
  const syncSlideTabStops = () => {
    [...track.children].forEach((card, i) => {
      if (card.matches("[data-blog-index]")) card.tabIndex = i < visible() ? 0 : -1;
    });
  };
  const updateArrows = () => {
    shell.classList.toggle("no-slide", !canSlide());
    syncSlideTabStops();
  };
  const finishNext = () => { track.append(track.firstElementChild); setX(0, false); reflow(); moving = false; syncSlideTabStops(); };

  function goNext() {
    if (moving || !canSlide()) return;
    moving = true;
    setX(-step(), true);
    setTimeout(finishNext, opts.speed + 30);
  }
  function goPrev() {
    if (moving || !canSlide()) return;
    moving = true;
    const d = step();
    track.prepend(track.lastElementChild);
    syncSlideTabStops();
    setX(-d, false); reflow();
    setX(0, true);
    setTimeout(() => { track.style.transition = "none"; moving = false; }, opts.speed + 30);
  }

  prevBtn.addEventListener("click", () => { lastManual = Date.now(); goPrev(); });
  nextBtn.addEventListener("click", () => { lastManual = Date.now(); goNext(); });

  // ---- swipe / mouse drag ----
  function stopTracking() {
    tracking = false;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onUp);
  }
  function onMove(e) {
    if (e.pointerId !== pointerId) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (!dragging) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) { stopTracking(); return; }   // vertical scroll
      dragging = true;
      windowEl.classList.add("is-dragging");
      if (dx > 0) { track.prepend(track.lastElementChild); prepared = true; }
    }
    dragDX = Math.max(-stepPx, Math.min(stepPx, dx));
    const x = prepared ? -stepPx + Math.max(0, dragDX) : Math.min(0, dragDX);
    setX(x, false);
  }
  function onUp(e) {
    if (e.pointerId !== pointerId) return;
    stopTracking();
    if (!dragging) return;
    dragging = false;
    windowEl.classList.remove("is-dragging");
    suppressClick = true; setTimeout(() => { suppressClick = false; }, 80);
    lastManual = Date.now();
    moving = true;
    syncSlideTabStops();
    const threshold = Math.min(80, stepPx * 0.2);
    if (prepared) {
      if (dragDX > threshold) {                       // go to previous card
        setX(0, true);
        setTimeout(() => { track.style.transition = "none"; prepared = false; moving = false; }, opts.speed + 30);
      } else {                                        // not enough - put it back
        setX(-stepPx, true);
        setTimeout(() => { track.append(track.firstElementChild); setX(0, false); reflow(); prepared = false; moving = false; syncSlideTabStops(); }, opts.speed + 30);
      }
    } else if (dragDX < -threshold) {                 // go to next card
      setX(-stepPx, true);
      setTimeout(finishNext, opts.speed + 30);
    } else {                                          // not enough - snap back
      setX(0, true);
      setTimeout(() => { track.style.transition = "none"; moving = false; }, opts.speed + 30);
    }
  }
  windowEl.addEventListener("pointerdown", e => {
    if ((e.pointerType === "mouse" && e.button !== 0) || moving || !canSlide() || tracking) return;
    tracking = true; dragging = false; prepared = false;
    pointerId = e.pointerId; startX = e.clientX; startY = e.clientY; dragDX = 0; stepPx = step();
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  });
  // a drag must not count as a click on the card
  windowEl.addEventListener("click", e => { if (suppressClick) { e.stopPropagation(); e.preventDefault(); } }, true);
  windowEl.addEventListener("dragstart", e => e.preventDefault());

  // ---- auto slide ----
  shell.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") hovering = true; });
  shell.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") hovering = false; });
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { inView = entries[0].isIntersecting; }).observe(shell);
  }
  setInterval(() => {
    if (reduced || moving || dragging || hovering || shell.contains(document.activeElement) ||
        pagePopupOpeners.has("blog-modal-overlay") || document.hidden || !inView || !canSlide()) return;
    if (Date.now() - lastManual < opts.pauseAfterManual) return;
    goNext();
  }, opts.interval);

  window.addEventListener("resize", () => { updateArrows(); if (!moving && !dragging) setX(0, false); });
  updateArrows();
  return { next: goNext, prev: goPrev, update: updateArrows };
}

document.addEventListener("DOMContentLoaded", function () {

  // ---- Offerings + Why Us ----
  const offerGrid = document.getElementById("offer-grid");
  if (offerGrid && typeof COURSES_DATA !== "undefined") {
    offerGrid.innerHTML = COURSES_DATA.offerings.map(o => `
      <div class="glass offer-tile">${escapeHTML(o.title)}<br>
        <span style="font-family:'Inter',sans-serif;font-weight:500;font-size:0.78rem;color:#4a534f;">${escapeHTML(o.subtitle)}</span>
      </div>`).join("");
  }
  const whyGrid = document.getElementById("why-grid");
  if (whyGrid && typeof COURSES_DATA !== "undefined") {
    whyGrid.innerHTML = COURSES_DATA.whyUs.map(w => `<div class="glass why-item">${escapeHTML(w)}</div>`).join("");
  }
  const heroOffer = document.getElementById("hero-offer-rows");
if (heroOffer && typeof CAROUSEL_DATA !== "undefined") {
  heroOffer.innerHTML = (CAROUSEL_DATA.heroText || []).map(text => `<div class="offer-row">${escapeHTML(text)}</div>`).join("");
}

 // ---- Hero carousel (auto-rotating photos) ----
  const heroCarousel = document.getElementById("hero-carousel");
  if (heroCarousel && typeof CAROUSEL_DATA !== "undefined") {
    const imgs = CAROUSEL_DATA.images || [];
    if (imgs.length) {
      heroCarousel.innerHTML = imgs.map((item, i) => `
        <div class="carousel-slide${i === 0 ? " active" : ""}" role="button" tabindex="${i === 0 ? 0 : -1}" data-keyboard-preview aria-label="Open academy media ${i + 1}" onclick="openCarouselLightbox(${i}, this)">
          ${item.type === "video"
            ? `<video src="${item.src}" ${item.poster ? `poster="${item.poster}"` : ""} autoplay muted loop playsinline preload="auto"></video>`
            : `<img src="${item.src}" alt="Academy photo ${i + 1}" loading="lazy" decoding="async">`}
          ${item.caption ? `<div class="carousel-caption">${escapeHTML(item.caption)}</div>` : ""}
        </div>`).join("");

      if (imgs.length > 1) {
        let slideIndex = 0;
        const slides = heroCarousel.querySelectorAll(".carousel-slide");
        let slideTimer = null;

        function goToNextSlide() {
          if (heroCarousel.contains(document.activeElement) || pagePopupOpeners.has("lightbox-overlay")) {
            slideTimer = setTimeout(goToNextSlide, 500);
            return;
          }
          slides[slideIndex].tabIndex = -1;
          slides[slideIndex].classList.remove("active");
          const prevVideo = slides[slideIndex].querySelector("video");
          if (prevVideo) prevVideo.pause();

          slideIndex = (slideIndex + 1) % slides.length;
          slides[slideIndex].classList.add("active");
          slides[slideIndex].tabIndex = 0;
          scheduleNext();
        }

        function scheduleNext() {
          if (slideTimer) clearTimeout(slideTimer);
          const currentItem = imgs[slideIndex];
          const currentSlideEl = slides[slideIndex];

          if (currentItem.type === "video") {
            const videoEl = currentSlideEl.querySelector("video");
            videoEl.currentTime = 0;
            videoEl.play().catch(() => {});
            videoEl.onended = goToNextSlide;
          } else {
            slideTimer = setTimeout(goToNextSlide, (CAROUSEL_DATA.intervalSeconds || 5) * 1000);
          }
        }

        scheduleNext();
      }
    } else {
      heroCarousel.innerHTML = `<div class="hero-logo-wrap"><img src="assets/logo/logo.png" alt="Rankers & Learners Academy" decoding="async"></div>`;
    }
  }

  // ---- Founders + CEO (same card design) ----
  const teamCard = f => `
      <div class="glass founder-card">
        <img src="${f.photo}" alt="${escapeHTML(f.name)}" class="founder-photo" loading="lazy" decoding="async">
        <div>
          <h3>${escapeHTML(f.name)}</h3>
          <ul>${f.points.map(p => `<li>${escapeHTML(p)}</li>`).join("")}</ul>
          <p class="founder-quote">"${escapeHTML(f.quote)}"</p>
          <p class="bio">${escapeHTML(f.bio)}</p>
        </div>
      </div>`;
  const foundersList = document.getElementById("founders-list");
  if (foundersList && typeof FOUNDERS_DATA !== "undefined") {
    foundersList.innerHTML = FOUNDERS_DATA.map(teamCard).join("");
  }
  const ceoBlock = document.getElementById("ceo-block");
  const ceoList = document.getElementById("ceo-list");
  if (ceoBlock && ceoList) {
    if (typeof CEO_DATA !== "undefined" && CEO_DATA.length) {
      ceoList.innerHTML = CEO_DATA.map(teamCard).join("");
    } else {
      ceoBlock.hidden = true;
    }
  }

  // ---- Mentors ----
  const mentorsList = document.getElementById("mentors-list");
  if (mentorsList && typeof MENTORS_DATA !== "undefined") {
    mentorsList.innerHTML = MENTORS_DATA.map((m, i) => `
      <button type="button" class="glass faculty-card mentor-card" onclick="openMentorModal(${i}, this)">
        ${m.photo
          ? `<img src="${m.photo}" alt="${escapeHTML(m.name)}" class="mentor-photo" loading="lazy" decoding="async">`
          : `<div class="mentor-photo mentor-initial">${escapeHTML(m.name[0])}</div>`}
        <div class="fname">${escapeHTML(m.name)}</div>
      </button>`).join("");
  }

  // ---- Faculty ----
  const facultyList = document.getElementById("faculty-list");
  if (facultyList && typeof FACULTY_DATA !== "undefined") {
    facultyList.innerHTML = FACULTY_DATA.map(f => `
      <div class="glass faculty-card">
        <div class="fname">${escapeHTML(f.name)}</div>
        ${f.lines.map(l => `<p>${escapeHTML(l)}</p>`).join("")}
      </div>`).join("");
  }

  // ---- Gallery ----
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid && typeof GALLERY_DATA !== "undefined") {
    galleryGrid.innerHTML = GALLERY_DATA.map((g, idx) => {
      const imgs = g.images && g.images.length ? g.images : (g.image ? [g.image] : []);
      if (imgs.length) {
        return `<div class="glass gallery-item" style="cursor:pointer;position:relative;overflow:hidden;padding:0;" role="button" tabindex="0" data-keyboard-preview onclick="openLightbox(${idx}, this)">
          ${imgs.map((src, i) => `<img src="${src}" alt="${escapeHTML(g.caption)}" class="gallery-slide${i === 0 ? " active" : ""}" loading="lazy" decoding="async">`).join("")}
          <div class="gallery-tag">${escapeHTML(g.caption)}${imgs.length > 1 ? ` (${imgs.length})` : ""}</div>
        </div>`;
      }
      return `<div class="glass gallery-item">${escapeHTML(g.caption)}</div>`;
    }).join("");

    // Auto-rotate each tile's own photos every 5 seconds
    galleryGrid.querySelectorAll(".gallery-item").forEach(tile => {
      const slides = tile.querySelectorAll(".gallery-slide");
      if (slides.length > 1) {
        let idx = 0;
        setInterval(() => {
          if (document.hidden) return;
          slides[idx].classList.remove("active");
          idx = (idx + 1) % slides.length;
          slides[idx].classList.add("active");
        }, 5000);
      }
    });
  }

  // ---- Free Resources ----
  const resourcesList = document.getElementById("resources-list");
  if (resourcesList) renderResourceCards(resourcesList);

  // ---- Blogs & Updates carousel ----
  const blogList = document.getElementById("blog-list");
  if (blogList && typeof ALL_BLOG_DATA !== "undefined") {
    blogList.innerHTML = ALL_BLOG_DATA.map((post, index) => blogCardHTML(post, index, true)).join("");
    initSlider(blogList, { interval: 4000 });
  }

  // ---- Blogs & Updates archive page ----
  const allBlogList = document.getElementById("all-blog-list");
  if (allBlogList && typeof ALL_BLOG_DATA !== "undefined") {
    const blogsTab = document.getElementById("blogs-tab");
    const updatesTab = document.getElementById("updates-tab");
    const resultCount = document.getElementById("blog-result-count");
    const filterControl = document.getElementById("update-filter-control");
    const filterToggle = document.getElementById("update-filter-toggle");
    const filterMenu = document.getElementById("update-filter-menu");
    const standardOptions = document.getElementById("update-standard-options");
    let activeType = "blog";
    let activeStandard = "all";
    const standards = [...new Set(ALL_BLOG_DATA.flatMap(post => postStandards(post)))]
      .filter(standard => standard !== "All Students");
    const standardOrder = ["Std IX", "Std X", "FYJC", "SYJC", "CA", "CS", "CMA"];
    standards.sort((a, b) => (standardOrder.indexOf(a) < 0 ? 99 : standardOrder.indexOf(a)) - (standardOrder.indexOf(b) < 0 ? 99 : standardOrder.indexOf(b)));
    standardOptions.innerHTML = [{ value: "all", label: "All" }, ...standards.map(value => ({ value, label: value }))]
      .map(option => `<button class="blog-filter-chip" type="button" data-standard="${escapeHTML(option.value)}" aria-pressed="${option.value === activeStandard}">${escapeHTML(option.label)}</button>`).join("");

    const renderArchive = () => {
      const isBlogs = activeType === "blog";
      blogsTab.setAttribute("aria-selected", String(isBlogs));
      updatesTab.setAttribute("aria-selected", String(!isBlogs));
      filterControl.hidden = false;
      const results = ALL_BLOG_DATA.map((post, index) => ({ post, index })).filter(({ post }) =>
        (post.type || "blog") === activeType && (activeStandard === "all" || postStandards(post).includes(activeStandard) || postStandards(post).includes("All Students"))
      );
      if (!isBlogs) results.sort((a, b) => (b.post.date || "").localeCompare(a.post.date || ""));
      // To show the count again, uncomment this line and the count element in blog.html.
      // resultCount.textContent = `${results.length} ${isBlogs ? "Blogs" : "Updates"}`;
      allBlogList.innerHTML = results.map(({ post, index }) => blogArchiveCardHTML(post, index)).join("");
    };
    blogsTab.addEventListener("click", () => { activeType = "blog"; renderArchive(); });
    updatesTab.addEventListener("click", () => { activeType = "update"; renderArchive(); });
    filterToggle.addEventListener("click", () => {
      filterMenu.hidden = !filterMenu.hidden;
      filterToggle.setAttribute("aria-expanded", String(!filterMenu.hidden));
    });
    standardOptions.addEventListener("click", event => {
      const chip = event.target.closest("[data-standard]");
      if (!chip) return;
      activeStandard = chip.dataset.standard;
      standardOptions.querySelectorAll("[data-standard]").forEach(option => option.setAttribute("aria-pressed", String(option === chip)));
      renderArchive();
    });
    document.addEventListener("click", event => {
      if (!event.target.closest("#update-filter-control")) {
        filterMenu.hidden = true;
        filterToggle.setAttribute("aria-expanded", "false");
      }
    });
    renderArchive();
  }

  // ---- What Students Say (Testimonials + Results) ----
  const reviewsSection = document.getElementById("reviews");
  if (reviewsSection) {
    const testimonials = typeof TESTIMONIALS_DATA !== "undefined" ? TESTIMONIALS_DATA : [];
    const results = typeof RESULTS_DATA !== "undefined" ? RESULTS_DATA : [];
    if (!testimonials.length && !results.length) {
      reviewsSection.hidden = true;
    } else {
      const testimonialsTrack = document.getElementById("testimonials-list");
      const resultsTrack = document.getElementById("results-list");
      testimonialsTrack.innerHTML = testimonials.map(t => {
        const name = String(t.name || "Student");
        const avatar = t.photo
          ? `<img src="${t.photo}" alt="${escapeHTML(name)}" loading="lazy" decoding="async">`
          : escapeHTML(name.trim().charAt(0).toUpperCase());
        const body = t.image
          ? `<div class="review-shot"><img src="${t.image}" alt="Review from ${escapeHTML(name)}" loading="lazy" decoding="async"></div>`
          : `<div class="quote-mark open">&ldquo;</div>
          <p class="quote">${escapeHTML(t.text || "")}</p>
          <div class="quote-mark close">&rdquo;</div>`;
        return `<article class="glass reviews-card testimonial-card">
          ${body}
          <div class="person"><div class="avatar">${avatar}</div><div><strong>${escapeHTML(name)}</strong><small>${escapeHTML(t.detail || "")}</small></div></div>
        </article>`;
      }).join("");
      resultsTrack.innerHTML = results.map(r => `
        <article class="glass reviews-card result-card">
          <div class="result-art">${r.image ? `<img src="${r.image}" alt="${escapeHTML(r.name || "Student result")}" loading="lazy" decoding="async">` : "Student result image"}</div>
          <div class="result-info"><strong>${escapeHTML(r.name || "Student")}</strong><small>${escapeHTML(r.detail || "")}</small></div>
        </article>`).join("");
      initSlider(testimonialsTrack, { interval: 5000 });
      initSlider(resultsTrack, { interval: 5000 });

      const tabsBar = document.getElementById("reviews-tabs");
      const tabs = [
        { tab: document.getElementById("testimonials-tab"), panel: document.getElementById("testimonials-panel"), has: testimonials.length > 0 },
        { tab: document.getElementById("results-tab"), panel: document.getElementById("results-panel"), has: results.length > 0 }
      ];
      const show = chosen => tabs.forEach(item => {
        item.tab.setAttribute("aria-selected", String(item === chosen));
        item.panel.hidden = item !== chosen;
      });
      const available = tabs.filter(item => item.has);
      tabs.forEach(item => { if (!item.has) { item.tab.hidden = true; item.panel.hidden = true; } });
      if (available.length === 1) tabsBar.hidden = true;          // only one kind of content: no tabs
      show(available[0]);
      available.forEach(item => item.tab.addEventListener("click", () => show(item)));
    }
  }

  // ---- Branches ----
  const branchList = document.getElementById("branch-list");
  if (branchList && typeof BRANCHES_DATA !== "undefined") {
    branchList.innerHTML = BRANCHES_DATA.map(b => `
      <div class="glass branch-card">
        <h4>${(b.main || b.name === "Main Branch") ? ICONS.mainBranch : ICONS.pin} ${escapeHTML(b.name)}</h4>
        <p>${escapeHTML(b.address)}</p>
        ${b.mapLink ? `<a href="${b.mapLink}" target="_blank" rel="noopener" class="map-btn">${ICONS.pin} View on Map</a>` : ""}
      </div>`).join("");
  }

  // ---- Floating WhatsApp button ----
  // Number and the ready-typed message come from CONTACT_DATA in
  // data/branches.js — change them there, not here.
  if (typeof CONTACT_DATA !== "undefined" && CONTACT_DATA.whatsapp) {
    const waLink = "https://wa.me/" + String(CONTACT_DATA.whatsapp).replace(/\D/g, "") +
      (CONTACT_DATA.whatsappMessage ? "?text=" + encodeURIComponent(CONTACT_DATA.whatsappMessage) : "");

    // Floating button, bottom-right, on every page that loads this file
    if (!document.querySelector(".wa-float")) {
      const fab = document.createElement("a");
      fab.className = "wa-float";
      fab.href = waLink;
      fab.target = "_blank";
      fab.rel = "noopener";
      fab.setAttribute("aria-label", "Chat with us on WhatsApp");
      fab.innerHTML = '<span class="wa-float-icon">' + ICONS.whatsapp + '</span><span class="wa-float-text">Chat on WhatsApp</span>';
      document.body.appendChild(fab);
    }
  }

  // ---- "Call Now" button in the hero ----
  if (typeof CONTACT_DATA !== "undefined" && CONTACT_DATA.callNumber) {
    const telLink = "tel:+91" + String(CONTACT_DATA.callNumber).replace(/\D/g, "").slice(-10);
    document.querySelectorAll("[data-call-link]").forEach(a => { a.href = telLink; });
  }

  // ---- Contact / footer ----
  if (typeof CONTACT_DATA !== "undefined") {
    const phoneEl = document.getElementById("footer-phones");
    if (phoneEl) {
      phoneEl.innerHTML = `<span class="contact-line">${ICONS.phone} ${CONTACT_DATA.phones.map(p => `<a href="tel:${p.replace(/\s/g, "")}">${escapeHTML(p)}</a>`).join(" / ")}</span>`;
    }
    const emailEl = document.getElementById("footer-email");
    if (emailEl) {
      emailEl.innerHTML = `<span class="contact-line">${ICONS.email} <a href="mailto:${CONTACT_DATA.email}">${escapeHTML(CONTACT_DATA.email)}</a></span>`;
    }
    const igEl = document.getElementById("footer-instagram");
    if (igEl) {
      igEl.innerHTML = `<a href="https://instagram.com/${CONTACT_DATA.instagram}" target="_blank" rel="noopener" class="contact-line">
        ${ICONS.instagram} @${escapeHTML(CONTACT_DATA.instagram)}
      </a>`;
    }
  }

});

// ============================================
// LIGHTBOX — click a gallery tile to open its
// photos full-screen with next/prev navigation.
// You don't need to edit anything here.
// ============================================

const pagePopupOpeners = new Map();

function getTopPagePopup() {
  for (const id of [...pagePopupOpeners.keys()].reverse()) {
    const overlay = document.getElementById(id);
    if (overlay?.style.display === "flex") return overlay;
  }
  return null;
}

const pagePopupCloseActions = {
  "resource-modal-overlay": () => {
    if (resourceModalStack.length) resourceModalBack(1);
    else closeResourceModal();
  },
  "blog-modal-overlay": closeBlogModal,
  "mentor-modal-overlay": closeMentorModal,
  "lightbox-overlay": closeLightbox
};

// One early Escape handler. If nothing on the page is open, let the browser handle it.
window.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const popup = getTopPagePopup();
  const close = popup && pagePopupCloseActions[popup.id];
  const menu = !popup && document.querySelector("#mainNav.nav-open");
  const toggle = menu && document.getElementById("navToggle");
  if (!close && !toggle) return;

  event.preventDefault();
  event.stopPropagation();
  if (event.repeat) return;
  if (close) close();
  else {
    toggle.click();
    toggle.focus({ preventScroll: true });
  }
}, { capture: true });

function focusPagePopup(id, opener, labelId) {
  const overlay = document.getElementById(id);
  const box = overlay.querySelector(".blog-modal-box") || overlay;
  pagePopupOpeners.set(id, opener);
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  if (labelId) box.setAttribute("aria-labelledby", labelId);
  else box.setAttribute("aria-label", "Gallery preview");
  box.querySelector(".lightbox-close").focus({ preventScroll: true });
}

// A native video can contain multiple internal controls. Keep its natural Tab
// behavior, but return to the close button once focus leaves that lightbox.
document.addEventListener("focusin", event => {
  if (!pagePopupOpeners.has("lightbox-overlay")) return;
  const overlay = document.getElementById("lightbox-overlay");
  if (getTopPagePopup() === overlay && !overlay.contains(event.target)) {
    overlay.querySelector(".lightbox-close").focus({ preventScroll: true });
  }
});

function restorePagePopupFocus(id) {
  const opener = pagePopupOpeners.get(id);
  pagePopupOpeners.delete(id);
  if (opener?.isConnected) opener.focus({ preventScroll: true });
}

let lightboxImages = [];
let lightboxIndex = 0;

function openLightbox(itemIndex, opener = document.activeElement) {
  const item = GALLERY_DATA[itemIndex];
  const imgs = item.images && item.images.length ? item.images : (item.image ? [item.image] : []);
  if (!imgs.length) return;
  lightboxImages = imgs.map(src => ({ src: src, caption: "" }));
  lightboxIndex = 0;
  updateLightboxImage();
  document.getElementById("lightbox-overlay").style.display = "flex";
  document.body.style.overflow = "hidden";
  const overlay = document.getElementById("lightbox-overlay");
  overlay.querySelectorAll(".lightbox-nav").forEach(button => {
    button.hidden = lightboxImages.length < 2;
    button.disabled = button.hidden;
  });
  focusPagePopup("lightbox-overlay", opener);
}

function openCarouselLightbox(itemIndex, opener = document.activeElement) {
  const imgs = CAROUSEL_DATA.images || [];
  if (!imgs.length) return;
  lightboxImages = imgs;
  lightboxIndex = itemIndex;
  updateLightboxImage();
  document.getElementById("lightbox-overlay").style.display = "flex";
  document.body.style.overflow = "hidden";
  const overlay = document.getElementById("lightbox-overlay");
  overlay.querySelectorAll(".lightbox-nav").forEach(button => {
    button.hidden = lightboxImages.length < 2;
    button.disabled = button.hidden;
  });
  focusPagePopup("lightbox-overlay", opener);
}

function closeLightbox() {
  document.getElementById("lightbox-overlay").style.display = "none";
  document.getElementById("lightbox-video").pause();
  document.body.style.overflow = "";
  restorePagePopupFocus("lightbox-overlay");
}

function lightboxNext() {
  lightboxIndex = (lightboxIndex + 1) % lightboxImages.length;
  updateLightboxImage();
}

function lightboxPrev() {
  lightboxIndex = (lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length;
  updateLightboxImage();
}

function updateLightboxImage() {
  const current = lightboxImages[lightboxIndex];
  const imgEl = document.getElementById("lightbox-img");
  const videoEl = document.getElementById("lightbox-video");

  if (current.type === "video") {
    imgEl.style.display = "none";
    videoEl.style.display = "block";
    videoEl.src = current.src;
    videoEl.muted = true;
    videoEl.play().catch(() => {});
  } else {
    videoEl.pause();
    videoEl.style.display = "none";
    imgEl.style.display = "block";
    imgEl.src = current.src;
  }

  document.getElementById("lightbox-caption").textContent = current.caption || "";
  document.getElementById("lightbox-counter").textContent =
    lightboxImages.length > 1 ? (lightboxIndex + 1) + " / " + lightboxImages.length : "";
}

document.addEventListener("keydown", function (e) {
  const overlay = document.getElementById("lightbox-overlay");
  if (!overlay || getTopPagePopup() !== overlay) return;
  if (e.key === "ArrowRight") lightboxNext();
  if (e.key === "ArrowLeft") lightboxPrev();
}, true);

function postStandards(post) {
  return Array.isArray(post.standards) && post.standards.length ? post.standards : ["All Students"];
}

function isNewUpdate(post) {
  if (post.type !== "update" || !/^\d{4}-\d{2}-\d{2}$/.test(post.date || "")) return false;
  const [year, month, day] = post.date.split("-").map(Number);
  const postedDay = Date.UTC(year, month - 1, day);
  const today = new Date();
  const todayDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  const ageInDays = Math.floor((todayDay - postedDay) / 86400000);
  return ageInDays >= 0 && ageInDays < 15;
}

function blogMetaHTML(post, context = "archive") {
  const isUpdate = post.type === "update";
  const date = isUpdate && post.date
    ? `<time datetime="${escapeHTML(post.date)}">${new Date(`${post.date}T12:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>`
    : "";
  const standards = `<span class="blog-standard">${postStandards(post).map(value => escapeHTML(value === "All Students" ? "All" : value)).join(" · ")}</span>`;
  return `<div class="${context === "home" ? "blog-card-meta" : "blog-archive-meta"}">${date}<span class="blog-date">${escapeHTML(post.tag || (isUpdate ? "Update" : "Blog"))}</span>${standards}</div>`;
}

function blogCardHTML(post, index, homepage = false) {
  const pdfOnly = hasOnlyPdf(post);
  const action = pdfOnly ? "View PDF" : "Read more...";
  const badge = isNewUpdate(post) ? '<span class="blog-new-badge">New</span>' : "";
  return `<article class="glass blog-card" role="button" tabindex="0" data-blog-index="${index}" aria-label="${action} ${escapeHTML(post.title)}">${badge}${blogMetaHTML(post, homepage ? "home" : "archive")}<h3>${escapeHTML(post.title)}</h3><p>${escapeHTML(post.excerpt)}</p><span class="read${pdfOnly ? " blog-pdf-button" : ""}">${action}</span></article>`;
}

function blogArchiveCardHTML(post, index) {
  const pdfOnly = hasOnlyPdf(post);
  const action = pdfOnly ? "View PDF" : "Read more...";
  const badge = isNewUpdate(post) ? '<span class="blog-new-badge">New</span>' : "";
  return `<article class="glass blog-archive-card" role="button" tabindex="0" data-blog-index="${index}" aria-label="${action} ${escapeHTML(post.title)}">${badge}${blogMetaHTML(post)}<div class="blog-archive-copy"><h3>${escapeHTML(post.title)}</h3><p>${escapeHTML(post.excerpt)}</p></div><span class="blog-archive-read${pdfOnly ? " blog-pdf-button" : ""}">${action}</span></article>`;
}

function blogContentBlocks(post) {
  if (Array.isArray(post.content)) {
    const blocks = post.content.filter(block => block && ((block.type === "text" && block.text) || (block.type === "pdf" && block.file)));
    return blocks.length ? blocks : post.excerpt ? [{ type: "text", text: post.excerpt }] : [];
  }
  return post.content ? [{ type: "text", text: String(post.content) }] : post.excerpt ? [{ type: "text", text: post.excerpt }] : [];
}

function hasOnlyPdf(post) {
  const blocks = blogContentBlocks(post);
  return blocks.length === 1 && blocks[0].type === "pdf";
}

function blogContentHTML(post) {
  const blocks = blogContentBlocks(post);
  return blocks.map(block => block.type === "pdf"
    ? `<a class="blog-content-pdf" href="${escapeResourceAttribute(block.file)}" target="_blank" rel="noopener">${escapeHTML(block.label || "View PDF")}</a>`
    : `<p>${escapeHTML(block.text)}</p>`).join("");
}

function openBlogModal(index, opener = document.activeElement) {
  const post = ALL_BLOG_DATA[index];
  const modalMeta = document.getElementById("blog-modal-meta");
  if (modalMeta) modalMeta.innerHTML = blogMetaHTML(post);
  document.getElementById("blog-modal-title").textContent = post.title;
  document.getElementById("blog-modal-content").innerHTML = blogContentHTML(post);
  document.getElementById("blog-modal-overlay").style.display = "flex";
  document.documentElement.classList.add("blog-modal-open");
  document.body.classList.add("blog-modal-open");
  document.body.style.overflow = "hidden";
  focusPagePopup("blog-modal-overlay", opener, "blog-modal-title");
}

function closeBlogModal() {
  document.getElementById("blog-modal-overlay").style.display = "none";
  document.documentElement.classList.remove("blog-modal-open");
  document.body.classList.remove("blog-modal-open");
  document.body.style.overflow = "";
  restorePagePopupFocus("blog-modal-overlay");
}

document.addEventListener("click", function (event) {
  const card = event.target.closest("[data-blog-index]");
  if (card) openBlogPost(Number(card.dataset.blogIndex), card);
});

document.addEventListener("keydown", function (event) {
  const card = event.target.closest && event.target.closest("[data-blog-index]");
  if (card && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openBlogPost(Number(card.dataset.blogIndex), card);
  }
});

function openBlogPost(index, opener) {
  const post = ALL_BLOG_DATA[index];
  const blocks = blogContentBlocks(post);
  if (blocks.length === 1 && blocks[0].type === "pdf") {
    window.open(blocks[0].file, "_blank", "noopener");
    return;
  }
  openBlogModal(index, opener);
}

function resourceIcon(paths) {
  return `<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:block">${paths}</svg>`;
}

function resourceLetterIcon(letter) {
  return `<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="display:block"><circle cx="12" cy="12" r="9.3" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="12" y="12.6" text-anchor="middle" dominant-baseline="central" font-size="11" font-weight="700" fill="currentColor" stroke="none">${letter}</text></svg>`;
}

function resourcePlainLetter(letter) {
  return `<span class="resource-plain-letter" aria-hidden="true">${letter}</span>`;
}

const RESOURCE_ICONS = {
  book: resourceIcon('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 18h8"/>'),
  note: resourceIcon('<path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/>'),
  questionMark: resourceLetterIcon("?"),
  historyClock: resourceIcon('<path d="M3 12a9 9 0 1 0 2.6-6.4"/><path d="M3 4v5h5"/><path d="M12 8v5l3 2"/>'),
  calculator: resourceIcon('<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h2M14 11h2M8 15h2M14 15h2M8 18h2M14 18h2"/>'),
  flask: resourceIcon('<path d="M9 3h6M10 3v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3M7 16h10"/>'),
  landmark: resourceIcon('<path d="m3 9 9-6 9 6M4 21h16M6 10v8M10 10v8M14 10v8M18 10v8M3 21h18"/>'),
  globe: resourceIcon('<circle cx="9" cy="9" r="6"/><path d="M3 9h12M9 3a9 9 0 0 1 0 12M9 3a9 9 0 0 0 0 12"/><circle cx="18" cy="18" r="3"/>'),
  monitorCode: resourceIcon('<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/><path d="m9.5 8-2 2.5 2 2.5M14.5 8l2 2.5-2 2.5"/>'),
  ledgerBook: resourceIcon('<path d="M12 6c-1.8-1.3-4-2-7-2v14c3 0 5.2.7 7 2 1.8-1.3 4-2 7-2V4c-3 0-5.2.7-7 2z"/><path d="M12 6v14"/>'),
  orgChart: resourceIcon('<rect x="9" y="3" width="6" height="4" rx="1"/><rect x="3" y="15" width="6" height="4" rx="1"/><rect x="15" y="15" width="6" height="4" rx="1"/><path d="M12 7v4M6 15v-2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/>'),
  stamp: resourceIcon('<circle cx="12" cy="7" r="3"/><path d="M9 10h6l2 7H7zM5 20h14M8 17v3M16 17v3"/>'),
  mathematicsStatistics: resourceIcon('<text x="3" y="17" font-size="15" font-family="serif" font-weight="700" fill="currentColor" stroke="none">Σ</text><path d="M16 20v-7M20 20V9M23 20V4"/>'),
  gavel: resourceIcon('<path d="m8 5 4-3 4 3-4 5zM12 10l-6 7M12 10l6 7M4 20h16M7 17h10"/>'),
  arithmetic: resourceIcon('<path d="M6 5v7M2.5 8.5h7M15 6l5 5M20 6l-5 5M4 17l5 5M9 17l-5 5M16 18h6M19 15v6"/>'),
  chat: resourceIcon('<path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-5.2A7.5 7.5 0 1 1 20 11.5z"/><path d="M8 11h8M8 14h5"/>'),
  tAccount: resourceIcon('<path d="M5 4h14M12 4v17M5 9h4M5 14h4M5 19h4M15 9h4M15 14h4M15 19h4"/>'),
  factory: resourceIcon('<path d="M3 21V11l5 3V11l5 3V8l5 4v9z"/><path d="M3 21h18"/>'),
  economicsCurve: resourceIcon('<path d="M4 20V4M4 20h17M7 16c3-1 3-7 7-7 2 0 2 2 5 1"/>'),
  chart: resourceIcon('<path d="M4 20V5M4 20h17M7 16l5-5 3 2 5-7"/><path d="M16 6h4v4"/>'),
  pieChart: resourceIcon('<path d="M12 12V3a9 9 0 1 1-9 9zM14 3a9 9 0 0 1 7 7h-7z"/>'),
  briefcaseGrowth: resourceIcon('<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M8 8V5h8v3"/><path d="M7 16l3-3 2.5 2L17 11"/>')
};

function resourceImageIcon(file) {
  const url = "assets/icons/resources/" + file + ".png";
  return `<span class="resource-img-icon" style="-webkit-mask-image:url('${url}');mask-image:url('${url}')" aria-hidden="true"></span>`;
}

const RESOURCE_TYPE_INFO = {
  "Textbook": [resourceImageIcon("textbook"), "Subject-wise books and chapters"],
  "Modules": [resourceImageIcon("textbook"), "Subject-wise books and chapters"],
  "PYQ": [resourceImageIcon("pyq"), "Past papers arranged by subject"],
  "Model Question Papers": [resourceImageIcon("pyq"), "Board level model question papers arranged by subject"],
  "Important Questions": [resourceImageIcon("important-questions"), "High-priority exam practice"],
  "Notes 🌟": [resourceImageIcon("notes"), "Quick revision notes by subject"],
  "Objective booklet": [resourceImageIcon("objective-booklet"), "All objective at one place"],
  "Others": [resourceImageIcon("others"), "Many others thing in there"],
};

function resourceTypeInfo(type) {
  return RESOURCE_TYPE_INFO[type] || [RESOURCE_ICONS.book, "Study material"];
}

const RESOURCE_SUBJECT_ICON_MAP = {
  "English": resourcePlainLetter("E"),
  "Marathi": resourcePlainLetter("म"),
  "Hindi": resourcePlainLetter("ह"),
  "Mathematics": resourceImageIcon("mathematics"),
  "Science & Technology": resourceImageIcon("science-technology"),
  "History & Political Science": resourceImageIcon("history-political-science"),
  "Geography": resourceImageIcon("geography"),
  "Information & Communication Technology": resourceImageIcon("ict"),
  "Economics": resourceImageIcon("economics"),
  "Book-Keeping & Accountancy": resourceImageIcon("book-keeping-accountancy"),
  "Organisation of Commerce & Management": resourceImageIcon("organisation-of-commerce-management"),
  "Secretarial Practice": resourceImageIcon("secretarial-practice"),
  "Mathematics & Statistics": resourceImageIcon("mathematics-statistics"),
  "Accounting": resourceImageIcon("accounting"),
  "Business Laws": resourceImageIcon("business-laws"),
  "Quantitative Aptitude": resourceImageIcon("quantitative-aptitude"),
  "Business Economics": resourceImageIcon("business-economics"),
  "Business Communication": resourceImageIcon("business-communication"),
  "Fundamentals of Accounting": resourceImageIcon("fundamentals-of-accounting"),
  "Economic and Business Environment": resourceImageIcon("economic-business-environment"),
  "Business Laws & Management": resourceImageIcon("business-laws-management"),
  "Fundamentals of Business Laws and Business Communication": resourceImageIcon("business-laws"),
  "Fundamentals of Financial and Cost Accounting": resourceImageIcon("fundamentals-of-accounting"),
  "Fundamentals of Business Mathematics & Statistics": resourceImageIcon("business-mathematics-statistics"),
  "Fundamentals of Business Economics & Management": resourceImageIcon("business-economics-management")
};

function resourceSubjectIcon(subjectName) {
  return RESOURCE_SUBJECT_ICON_MAP[subjectName] || RESOURCE_ICONS.book;
}

function resourceNodeChildren(node) {
  if (Array.isArray(node?.items)) return node.items;
  if (Array.isArray(node?.children)) return node.children;
  if (Array.isArray(node?.parts)) return node.parts;
  // Also treat files: [{ name, files: [...] }] as nested folders.
  // A regular PDF list stays a flat list because each PDF has a file path.
  if (Array.isArray(node?.files) && node.files.some(entry =>
    entry && !entry.file && (
      Array.isArray(entry.items) ||
      Array.isArray(entry.children) ||
      Array.isArray(entry.parts) ||
      Array.isArray(entry.files)
    )
  )) return node.files;
  return null;
}

function countResourceFiles(node) {
  if (!node || typeof node !== "object") return 0;
  if (node.file) return 1;
  const children = resourceNodeChildren(node);
  if (children) return children.reduce((total, child) => total + countResourceFiles(child), 0);
  return Array.isArray(node.files) ? node.files.length : 0;
}

function countSubjectFiles(subjects) {
  return (subjects || []).reduce((total, subject) => total + countResourceFiles(subject), 0);
}

function getResourceFileCount(standard) {
  return (standard.resources || []).reduce((total, resource) => total + countSubjectFiles(resource.subjects), 0);
}

function renderResourceCards(container) {
  container.innerHTML = RESOURCES_DATA.map((standard, index) => {
    const count = getResourceFileCount(standard);
    return `
      <button type="button" tabindex="0" class="resource-standard-card" onclick="openResourceModal(${index}, this)">
        <span class="resource-standard-name">${escapeHTML(standard.standard)}</span>
        <span class="resource-standard-description">${escapeHTML(standard.description || "")}</span>
        <span class="resource-card-footer">
          <span class="resource-count">${count ? `${count} resources` : "Coming soon"}</span>
          <span class="resource-open">Open →</span>
        </span>
      </button>`;
  }).join("");
}

let resourceModalStack = [];
let resourceModalPreviousOverflow = "";

function escapeResourceAttribute(value) {
  return escapeHTML(String(value || "")).replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

// breadcrumb: list of labels, last one is the current screen. Earlier ones are clickable.
function setResourceModalView(tag, title, description, body, breadcrumb = []) {
  document.getElementById("resource-modal-tag").textContent = tag;
  document.getElementById("resource-modal-title").textContent = title;
  const descriptionMarkup = description
    ? `<p class="resource-modal-description">${escapeHTML(description)}</p>`
    : "";
  const lastIndex = breadcrumb.length - 1;
  const breadcrumbMarkup = breadcrumb.length
    ? `<div class="resource-modal-breadcrumb">${breadcrumb.map((part, index) => {
        const separator = index ? "<span>›</span>" : "";
        const item = index === lastIndex
          ? `<span>${escapeHTML(part)}</span>`
          : `<button type="button" onclick="resourceModalBack(${lastIndex - index})">${escapeHTML(part)}</button>`;
        return separator + item;
      }).join("")}</div>`
    : "";
  const content = document.getElementById("resource-modal-content");
  const focusWasInContent = content.contains(document.activeElement);
  content.innerHTML = `${descriptionMarkup}${breadcrumbMarkup}${body}`;
  content.scrollTop = 0;
  const box = document.querySelector("#resource-modal-overlay .resource-modal-box");
  const back = document.getElementById("resource-modal-back");
  const canGoBack = resourceModalStack.length > 0;
  back.hidden = !canGoBack;
  box.classList.toggle("resource-modal-has-back", canGoBack);
  // Changing views replaces the selected tile; keep keyboard focus in the popup.
  if (box.parentElement.style.display === "flex" &&
      (focusWasInContent || !box.contains(document.activeElement) || (back.hidden && document.activeElement === back))) {
    const target = canGoBack ? back : box.querySelector(".blog-close");
    target.focus({ preventScroll: true });
  }
}

function openResourceModal(index, opener = document.activeElement) {
  const overlay = document.getElementById("resource-modal-overlay");
  const box = overlay.querySelector(".resource-modal-box");
  resourceModalPreviousOverflow = document.body.style.overflow;
  resourceModalStack = [];
  renderResourceTypes(index);
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-modal", "true");
  box.setAttribute("aria-labelledby", "resource-modal-tag resource-modal-title");
  overlay.style.display = "flex";
  document.body.style.overflow = "hidden";
  pagePopupOpeners.set(overlay.id, opener);
  box.querySelector(".blog-close").focus({ preventScroll: true });
}

function renderResourceTypes(standardIndex) {
  const standard = RESOURCES_DATA[standardIndex];
  const categories = standard.resources || [];
  const body = `<div class="resource-tile-grid">${categories.map((resource, resourceIndex) => {
    const count = countSubjectFiles(resource.subjects);
    const info = resourceTypeInfo(resource.type);
    return `<button type="button" class="resource-tile" data-resource-index="${resourceIndex}">
      <span class="resource-tile-icon">${info[0]}</span>
      <span class="resource-tile-text">
        <strong>${escapeHTML(resource.type)}</strong>
        <small>${escapeHTML(info[1])}</small>
        ${count ? "" : '<small class="resource-tile-count">Coming soon</small>'}
      </span>
    </button>`;
  }).join("")}</div>`;
  setResourceModalView(standard.standard, "Choose a resource", "Pick the type of study material you need.", body);
  document.querySelectorAll("#resource-modal-content [data-resource-index]").forEach(button => {
    button.addEventListener("click", function () {
      resourceModalStack.push(() => renderResourceTypes(standardIndex));
      renderResourceSubjects(standardIndex, Number(button.dataset.resourceIndex));
    });
  });
}

function renderResourceSubjects(standardIndex, resourceIndex) {
  const standard = RESOURCES_DATA[standardIndex];
  const resource = standard.resources[resourceIndex];
  const subjects = resource.subjects || [];
  const crumb = [standard.standard, resource.type];
  if (!subjects.length) {
    setResourceModalView(resource.type, "Choose a subject", "", '<p class="resource-modal-empty">Coming soon</p>', crumb);
    return;
  }

  const body = `<div class="resource-tile-grid">${subjects.map((subject, subjectIndex) => {
    const children = resourceNodeChildren(subject);
    const files = children || (Array.isArray(subject.files) ? subject.files : []);
    const icon = `<span class="resource-tile-icon">${resourceSubjectIcon(subject.name)}</span>`;
    if (files.length === 1 && files[0].file) {
      const label = files[0].label || files[0].year || files[0].name || "PDF";
      return `<a class="resource-tile" href="${escapeResourceAttribute(files[0].file)}" target="_blank" rel="noopener">
        ${icon}<span class="resource-tile-text"><strong>${escapeHTML(subject.name)}</strong><small>${escapeHTML(label)} · <span class="resource-open-label">View PDF</span></small></span>
      </a>`;
    }
    if (children && !countResourceFiles(subject)) {
      return `<div class="resource-tile resource-tile-empty">
        ${icon}<span class="resource-tile-text"><strong>${escapeHTML(subject.name)}</strong><small>Coming soon</small></span>
      </div>`;
    }
    if (files.length > 1 || children) {
      const count = countResourceFiles(subject);
      return `<button type="button" class="resource-tile" data-subject-index="${subjectIndex}">
        ${icon}<span class="resource-tile-text"><strong>${escapeHTML(subject.name)}</strong><small>${count ? `${count} files` : "Coming soon"}</small></span>
      </button>`;
    }
    return `<div class="resource-tile resource-tile-empty">
      ${icon}<span class="resource-tile-text"><strong>${escapeHTML(subject.name)}</strong><small>Coming soon</small></span>
    </div>`;
  }).join("")}</div>`;

  setResourceModalView(resource.type, "Choose a subject", `Select a subject to browse ${resource.type.toLowerCase()}.`, body, crumb);
  document.querySelectorAll("#resource-modal-content [data-subject-index]").forEach(button => {
    button.addEventListener("click", function () {
      const subjectIndex = Number(button.dataset.subjectIndex);
      resourceModalStack.push(() => renderResourceSubjects(standardIndex, resourceIndex));
      const subject = subjects[subjectIndex];
      renderResourceFiles(standardIndex, resourceIndex, subject, [standard.standard, resource.type, subject.name]);
    });
  });
}

function resourceFileLabel(file) {
  return file.label || file.year || file.name || "PDF";
}

function resourceChoiceTitle(entries) {
  const labels = entries.map(entry => String(resourceFileLabel(entry)));
  if (labels.length && labels.every(label => /\b(19|20)\d{2}\b/.test(label))) return "Choose a year";
  if (labels.length && labels.every(label => /^chapter\b/i.test(label))) return "Choose a chapter";
  if (labels.length && labels.every(label => /^part\b/i.test(label))) return "Choose a part";
  return "Choose an item";
}

function resourceChoiceDescription(title) {
  if (title === "Choose a year") return "Select the paper year you want to open.";
  if (title === "Choose a chapter") return "Select the chapter you want to open.";
  if (title === "Choose a part") return "Select the part you want to open.";
  return "Select an item to continue.";
}

function renderResourceFiles(standardIndex, resourceIndex, node, breadcrumb) {
  const standard = RESOURCES_DATA[standardIndex];
  const resource = standard.resources[resourceIndex];
  const nested = resourceNodeChildren(node);
  const entries = nested || (Array.isArray(node.files) ? node.files : []);
  const title = resourceChoiceTitle(entries);
  const description = resourceChoiceDescription(title);
  const tag = node.name || breadcrumb[breadcrumb.length - 1] || resource.type;
  let body;

  if (!entries.length) {
    body = '<p class="resource-modal-empty">Coming soon</p>';
  } else if (entries.every(entry => entry && entry.file)) {
    body = `<div class="resource-file-list">${entries.map(file => `
      <a class="resource-year-button" href="${escapeResourceAttribute(file.file)}" target="_blank" rel="noopener">
        <span>${escapeHTML(resourceFileLabel(file))}</span><span class="resource-open">View PDF</span>
      </a>`).join("")}</div>`;
  } else {
    body = `<div class="resource-tile-grid">${entries.map((entry, entryIndex) => {
      if (entry && entry.file) {
        const label = resourceFileLabel(entry);
        return `<a class="resource-tile" href="${escapeResourceAttribute(entry.file)}" target="_blank" rel="noopener">
          <span class="resource-tile-icon">${RESOURCE_ICONS.book}</span>
          <span class="resource-tile-text"><strong>${escapeHTML(label)}</strong><small class="resource-open-label">View PDF</small></span>
        </a>`;
      }
      const childCount = countResourceFiles(entry);
      if (!childCount) {
        return `<div class="resource-tile resource-tile-empty">
          <span class="resource-tile-icon">${RESOURCE_ICONS.book}</span>
          <span class="resource-tile-text"><strong>${escapeHTML(entry.name || "Folder")}</strong><small>Coming soon</small></span>
        </div>`;
      }
      return `<button type="button" class="resource-tile" data-folder-index="${entryIndex}">
        <span class="resource-tile-icon">${RESOURCE_ICONS.book}</span>
        <span class="resource-tile-text"><strong>${escapeHTML(entry.name || "Folder")}</strong><small>${childCount ? `${childCount} files` : "Coming soon"}</small></span>
      </button>`;
    }).join("")}</div>`;
  }

  setResourceModalView(tag, title, description, body, breadcrumb);
  document.querySelectorAll("#resource-modal-content [data-folder-index]").forEach(button => {
    button.addEventListener("click", function () {
      const child = entries[Number(button.dataset.folderIndex)];
      resourceModalStack.push(() => renderResourceFiles(standardIndex, resourceIndex, node, breadcrumb));
      renderResourceFiles(standardIndex, resourceIndex, child, breadcrumb.concat(child.name || "Folder"));
    });
  });
}

// steps = how many screens to go back (breadcrumb links pass 1, 2, ...)
function resourceModalBack(steps) {
  let view = null;
  for (let i = 0; i < (steps || 1); i++) {
    const previous = resourceModalStack.pop();
    if (previous) view = previous;
  }
  if (view) view();
}

function closeResourceModal() {
  const overlay = document.getElementById("resource-modal-overlay");
  if (!overlay || overlay.style.display !== "flex") return;
  overlay.style.display = "none";
  resourceModalStack = [];
  document.body.style.overflow = resourceModalPreviousOverflow;
  restorePagePopupFocus(overlay.id);
}

document.addEventListener("keydown", function (e) {
  if (e.key !== "Tab" || e.ctrlKey || e.altKey || e.metaKey) return;
  const overlay = getTopPagePopup();
  if (!overlay) return;
  const controls = [...overlay.querySelectorAll("button, a[href], video[controls], [tabindex]")]
    .filter(el => el.tabIndex >= 0 && !el.matches(":disabled") &&
      !el.closest("[hidden], [inert]") && el.getClientRects().length &&
      getComputedStyle(el).visibility === "visible");
  if (!controls.length) {
    e.preventDefault();
    return;
  }

  const current = controls.indexOf(document.activeElement);
  // When a video is visible, let Tab reach its native playback controls.
  const video = overlay.querySelector("video[controls]");
  if (video?.getClientRects().length && current >= 0 &&
      (document.activeElement === video || (e.shiftKey ? current > 0 : current < controls.length - 1))) return;

  // Move focus ourselves inside the popup, not on the rest of the page.
  e.preventDefault();
  const direction = e.shiftKey ? -1 : 1;
  const next = current < 0
    ? (e.shiftKey ? controls.length - 1 : 0)
    : (current + direction + controls.length) % controls.length;
  controls[next].focus();
});

// ============================================
// SCROLL REVEAL — sections fade + slide in
// smoothly as you scroll to them. Purely visual,
// nothing to edit here.
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const sections = document.querySelectorAll("section");
  let lastY = window.scrollY;

  const observer = new IntersectionObserver((entries) => {
    const currentY = window.scrollY;
    const scrollingDown = currentY >= lastY;
    lastY = currentY;

    entries.forEach(entry => {
      const el = entry.target;
      if (entry.isIntersecting && !el.classList.contains("in-view")) {
        el.classList.remove("reveal-from-top", "reveal-from-bottom");
        el.classList.add(scrollingDown ? "reveal-from-bottom" : "reveal-from-top");
        void el.offsetWidth;
        requestAnimationFrame(() => el.classList.add("in-view"));
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

  sections.forEach(sec => {
    sec.classList.add("reveal-from-bottom");
    observer.observe(sec);
  });
});

// ============================================
// MOBILE MENU — the hamburger (☰) button in the
// header. Only visible on small screens (see the
// mobile media query in css/style.css). Nothing
// to edit here.
// ============================================
document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggleBtn || !nav) return;

  function closeMenu() {
    nav.classList.remove("nav-open");
    toggleBtn.classList.remove("open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Open menu");
  }

  // Opening the mobile menu makes its links the next Tab stops.
  if (toggleBtn.parentElement === nav.parentElement) nav.before(toggleBtn);
  toggleBtn.setAttribute("aria-controls", "mainNav");
  toggleBtn.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("nav-open");
    toggleBtn.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Close the menu once a link is tapped
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("click", function (event) {
    if (nav.classList.contains("nav-open") && !nav.contains(event.target) && !toggleBtn.contains(event.target)) closeMenu();
  });
});

// Change this message or its display time here. Duration is in milliseconds.
const MENTOR_HINT_TEXT = "Tap on profile to view more details";
const MENTOR_HINT_DURATION_MS = 3000;

document.addEventListener("DOMContentLoaded", function () {
  const section = document.getElementById("mentors");
  const hint = document.getElementById("mentor-hint");
  if (!section || !hint || !("IntersectionObserver" in window)) return;

  hint.querySelector("span").textContent = MENTOR_HINT_TEXT;
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    hint.classList.add("is-visible");
    setTimeout(() => hint.classList.remove("is-visible"), MENTOR_HINT_DURATION_MS);
    observer.disconnect();
  }, { threshold: 0.18 });
  observer.observe(section);
});

// Lines starting with "- " become bullet points; all other lines are normal paragraphs.
function formatMentorLines(lines) {
  let html = "", inList = false;
  lines.forEach(line => {
    const t = String(line).trim();
    if (!t) return;
    if (t.startsWith("- ")) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += "<li>" + escapeHTML(t.slice(2).trim()) + "</li>";
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      html += "<p>" + escapeHTML(t) + "</p>";
    }
  });
  if (inList) html += "</ul>";
  return html;
}

function openMentorModal(index, opener = document.activeElement) {
  const m = MENTORS_DATA[index];
  document.getElementById("mentor-modal-photo").innerHTML = m.photo
    ? `<img src="${m.photo}" alt="${escapeHTML(m.name)}" class="mentor-modal-img">`
    : `<div class="mentor-modal-img mentor-initial">${escapeHTML(m.name[0])}</div>`;
  document.getElementById("mentor-modal-title").textContent = m.name;
  document.getElementById("mentor-modal-content").innerHTML = formatMentorLines(m.lines);
  document.getElementById("mentor-modal-overlay").style.display = "flex";
  document.body.style.overflow = "hidden";
  focusPagePopup("mentor-modal-overlay", opener, "mentor-modal-title");
}

function closeMentorModal() {
  document.getElementById("mentor-modal-overlay").style.display = "none";
  document.body.style.overflow = "";
  restorePagePopupFocus("mentor-modal-overlay");
}

// Preserve natural keyboard order, including browsers that skip implicit links/buttons.
document.addEventListener("DOMContentLoaded", () => {
  const selector = "a[href]:not([tabindex]), button:not([tabindex]), input:not([tabindex]), select:not([tabindex]), textarea:not([tabindex]), video[controls]:not([tabindex])";
  const setTabStop = el => { el.tabIndex = 0; };
  const scan = root => {
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    if (root.matches(selector)) setTabStop(root);
    root.querySelectorAll(selector).forEach(setTabStop);
  };
  scan(document.body);
  const keyboardStyle = document.createElement("style");
  keyboardStyle.textContent = ":is(a[href],button,[role=button]):focus-visible{outline:2px solid var(--mauve,#75495b);outline-offset:2px} :is(.carousel-slide,.blog-card):focus-visible{outline-offset:-4px}";
  document.head.appendChild(keyboardStyle);
  const observer = new MutationObserver(changes => {
    for (const change of changes) {
      if (change.type === "childList") change.addedNodes.forEach(scan);
      else if (change.target.matches(selector)) setTabStop(change.target);
    }
  });
  observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["href"] });
});

document.addEventListener("keydown", event => {
  const tile = event.target.closest?.("[data-keyboard-preview]");
  if (tile && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    if (!event.repeat) tile.click();
  }
});
