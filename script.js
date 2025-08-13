/* =====================================================
   script.js
   Renders portfolio content from data.js and adds basic
   interactive behaviors (theme toggle, active nav, etc.)
   ===================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA || {};

  /* ---------- Helpers ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const el = (tag, opts = {}) =>
    Object.assign(document.createElement(tag), opts);

  function mount(container, children) {
    if (!container) return;
    container.innerHTML = "";
    (Array.isArray(children) ? children : [children])
      .filter(Boolean)
      .forEach((c) => container.appendChild(c));
  }

  function textEl(tag, text, cls) {
    const e = el(tag, { textContent: text });
    if (cls) e.className = cls;
    return e;
  }

  function anchor({ label, href, style, newTab }) {
    const a = el("a", {
      textContent: label,
      href: href || "#",
      className: style ? `button ${style}` : "button",
    });
    if (newTab) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    return a;
  }

  function inView(el, offset = 0) {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight - offset && rect.bottom >= 0;
  }

  /* ---------- Theme Toggle ---------- */
  const themeToggleBtn = $("#themeToggle");
  const userPref = localStorage.getItem("theme");
  if (userPref) document.documentElement.dataset.theme = userPref;
  themeToggleBtn?.addEventListener("click", () => {
    const current =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = current;
    localStorage.setItem("theme", current);
    themeToggleBtn.textContent = current === "dark" ? "☀️" : "🌙";
  });
  // Initialize icon
  themeToggleBtn.textContent =
    document.documentElement.dataset.theme === "dark" ? "☀️" : "🌙";

  /* ---------- Header / Nav ---------- */
  function buildNav(navIds = []) {
    const nav = el("ul");
    navIds.forEach((id) => {
      const li = el("li");
      const a = el("a", { href: `#${id}`, textContent: capitalize(id) });
      li.appendChild(a);
      nav.appendChild(li);
    });
    return nav;
  }

  function capitalize(str = "") {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  $("#site-name").textContent = DATA.hero?.name || "Your Name";
  $("#site-tagline").textContent = DATA.hero?.title || "";
  $("#footer-text").textContent = DATA.meta?.footerText || "";
  document.title = DATA.meta?.siteTitle || "Portfolio";
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", DATA.meta?.siteDescription || "Portfolio site");

  mount($("#site-nav"), buildNav(DATA.meta?.nav || []));

  /* ---------- Hero ---------- */
  (function renderHero() {
    const sec = $("#hero");
    if (!sec) return;
    const wrap = el("div", { className: "container hero-inner fade-in" });
    const copy = el("div", { className: "hero-copy" });
    const h2 = el("h2");
    h2.innerHTML = `${
      DATA.hero?.greeting || "Hi,"
    } <span style="display:block;background:var(--gradient-accent);-webkit-background-clip:text;color:transparent">${
      DATA.hero?.name || ""
    }</span><span style="display:block;font-size:1.1rem;font-weight:500;color:var(--color-text-secondary);margin-top:8px;">${
      DATA.hero?.title || ""
    }</span>`;
    const p = textEl("p", DATA.hero?.subtitle || "", "lead");

    const actions = el("div", { className: "actions" });
    (DATA.meta?.actions || []).forEach((a) => actions.appendChild(anchor(a)));

    copy.appendChild(h2);
    copy.appendChild(p);
    copy.appendChild(actions);
    if (DATA.hero?.illustration?.src) {
      const imgWrap = el("div", { className: "hero-image" });
      const img = el("img", {
        src: DATA.hero.illustration.src,
        alt: DATA.hero.illustration.alt || "Hero image",
      });
      imgWrap.appendChild(img);
      wrap.appendChild(imgWrap);
    }
    wrap.appendChild(copy);
    sec.appendChild(wrap);
  })();

  /* ---------- Projects ---------- */
  (function renderProjects() {
    const sec = $("#projects");
    if (!sec) return;
    if (!(DATA.projects || []).length) {
      sec.remove();
      return;
    }
    const container = el("div", { className: "container" });
    container.appendChild(textEl("h2", "Projects", "section-title"));
    const grid = el("div", { className: "grid projects-grid" });

    DATA.projects.forEach((p) => {
      const card = el("article", { className: "card fade-in" });
      card.appendChild(textEl("h3", p.title || "Project"));
      card.appendChild(textEl("p", p.description || ""));
      if (p.technologies?.length) {
        const techWrap = el("div", { className: "tech" });
        p.technologies.forEach((t) =>
          techWrap.appendChild(
            el("span", { className: "badge", textContent: t })
          )
        );
        card.appendChild(techWrap);
      }
      if (p.links?.length) {
        const links = el("div", { className: "actions" });
        p.links.forEach((l) => {
          const a = el("a", {
            href: l.url,
            textContent: l.label,
            className: "button outline",
          });
          if (/^(https?:)?\/\//.test(l.url)) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
          }
          links.appendChild(a);
        });
        card.appendChild(links);
      }
      grid.appendChild(card);
    });

    container.appendChild(grid);
    sec.appendChild(container);
  })();

  /* ---------- About ---------- */
  (function renderAbout() {
    const sec = $("#about");
    if (!sec) return;
    const about = DATA.about;
    if (!about?.body?.length) {
      sec.remove();
      return;
    }
    const container = el("div", { className: "container fade-in" });
    container.appendChild(textEl("h2", about.title || "About"));
    about.body.forEach((par) => container.appendChild(textEl("p", par)));
    sec.appendChild(container);
  })();

  /* ---------- Skills ---------- */
  (function renderSkills() {
    const sec = $("#skills");
    if (!sec) return;
    const skills = DATA.skills;
    if (!skills?.items?.length) {
      sec.remove();
      return;
    }
    const container = el("div", { className: "container fade-in" });
    container.appendChild(textEl("h2", skills.title || "Skills"));
    const list = el("div", { className: "skills-list" });
    skills.items.forEach((s) => {
      const item = el("div", { className: "skill-item" });
      item.appendChild(textEl("p", s.name, "skill-name"));
      if (skills.showLevels !== false && typeof s.level === "number") {
        const bar = el("div", { className: "skill-bar" });
        const span = el("span");
        requestAnimationFrame(() =>
          setTimeout(() => {
            span.style.width = Math.min(100, Math.max(0, s.level)) + "%";
          }, 50)
        );
        bar.appendChild(span);
        item.appendChild(bar);
      }
      list.appendChild(item);
    });
    container.appendChild(list);
    sec.appendChild(container);
  })();

  /* ---------- Experience ---------- */
  (function renderExperience() {
    const sec = $("#experience");
    if (!sec) return;
    const exp = DATA.experience;
    if (!exp?.items?.length) {
      sec.remove();
      return;
    }
    const container = el("div", { className: "container fade-in" });
    container.appendChild(textEl("h2", exp.title || "Experience"));
    const ul = el("ul", { className: "timeline" });
    exp.items.forEach((item) => {
      const li = el("li", { className: "timeline-item" });
      li.appendChild(el("span", { className: "timeline-dot" }));
      li.appendChild(textEl("h3", `${item.role} – ${item.company}`));
      li.appendChild(textEl("div", item.period || "", "meta"));
      li.appendChild(textEl("p", item.description || ""));
      ul.appendChild(li);
    });
    container.appendChild(ul);
    sec.appendChild(container);
  })();

  /* ---------- Testimonials ---------- */
  (function renderTestimonials() {
    const sec = $("#testimonials");
    if (!sec) return;
    const data = DATA.testimonials;
    if (!data?.items?.length) {
      sec.remove();
      return;
    }
    const container = el("div", { className: "container fade-in" });
    container.appendChild(textEl("h2", data.title || "Testimonials"));
    const grid = el("div", { className: "grid testimonials-grid" });
    data.items.forEach((t) => {
      const card = el("article", { className: "card testimonial" });
      const block = el("blockquote");
      block.textContent = `“${t.quote}”`;
      card.appendChild(block);
      const footer = el("footer");
      footer.textContent = t.name || "";
      card.appendChild(footer);
      grid.appendChild(card);
    });
    container.appendChild(grid);
    sec.appendChild(container);
  })();

  /* ---------- Contact ---------- */
  (function renderContact() {
    const sec = $("#contact");
    if (!sec) return;
    const c = DATA.contact;
    if (!c) {
      sec.remove();
      return;
    }
    const container = el("div", { className: "container fade-in" });
    container.appendChild(textEl("h2", c.title || "Contact"));
    if (c.message) container.appendChild(textEl("p", c.message));
    const linksWrap = el("div", { className: "contact-links" });
    (c.links || []).forEach((l) => {
      const a = el("a", { href: l.url, textContent: l.label });
      if (/^mailto:/.test(l.url)) a.setAttribute("data-email", "");
      if (/^(https?:)?\/\//.test(l.url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      linksWrap.appendChild(a);
    });
    container.appendChild(linksWrap);
    sec.appendChild(container);
  })();

  /* ---------- Social Links (Footer) ---------- */
  (function renderSocial() {
    const wrap = $("#social-links");
    if (!wrap) return;
    (DATA.social || []).forEach((s) => {
      const a = el("a", {
        href: s.url,
        title: s.label,
        textContent: s.icon || s.label.charAt(0),
      });
      if (/^(https?:)?\/\//.test(s.url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      wrap.appendChild(a);
    });
  })();

  /* ---------- Active nav highlighting ---------- */
  const navLinks = $$("#site-nav a");
  const sectionIds = navLinks.map((a) => a.getAttribute("href").slice(1));
  function onScroll() {
    const scrollPos = window.scrollY + 120; // offset for header
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      const link = navLinks.find((a) => a.getAttribute("href") === `#${id}`);
      if (scrollPos >= top && scrollPos < bottom) {
        navLinks.forEach((l) => l.classList.remove("active"));
        link?.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Accessibility: focus styling for keyboard nav ---------- */
  function handleFirstTab(e) {
    if (e.key === "Tab") {
      document.body.classList.add("user-is-tabbing");
      window.removeEventListener("keydown", handleFirstTab);
    }
  }
  window.addEventListener("keydown", handleFirstTab);

  /* ---------- Fallback: if arrays empty, hide their sections ---------- */
  [
    "projects",
    "about",
    "skills",
    "experience",
    "testimonials",
    "contact",
  ].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec && sec.children.length === 0) sec.remove();
  });
})();
