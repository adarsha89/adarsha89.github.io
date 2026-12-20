/* ===========================================================
   GITHUB LINKS FOR AI PROJECTS
   Paste each repository URL below. Keys match the
   data-project attribute on each project card in index.html.
   Leave a value as "" to show "Repo coming soon" instead.
   =========================================================== */
const PROJECT_LINKS = {
  "customer-support-agent": "",   // e.g. "https://github.com/adarsha89/ai-customer-support-agent"
  "qa-knowledge-assistant": "",   // e.g. "https://github.com/adarsha89/ai-knowledge-assistant-qa"
  "agentic-test-automation": "",  // e.g. "https://github.com/adarsha89/agentic-ai-test-automation"
};

/* ---------- Wire up GitHub buttons ---------- */
document.querySelectorAll(".project-card").forEach((card) => {
  const link = card.querySelector("[data-gh]");
  const url = PROJECT_LINKS[card.dataset.project];
  if (url) {
    link.href = url;
  } else {
    link.classList.add("disabled");
    link.removeAttribute("href");
    link.querySelector("span").textContent = "Repo coming soon";
  }
});

/* ---------- Nav: scrolled state, mobile menu, active link ---------- */
const nav = document.getElementById("nav");
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");

addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 30), { passive: true });

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      links.querySelectorAll("a").forEach((a) =>
        a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)
      );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("section[id]").forEach((s) => sectionObserver.observe(s));

/* ---------- Reveal on scroll ---------- */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

/* ---------- Count-up stats ---------- */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      const fmt = (v) => v.toFixed(decimals) + suffix;
      if (reduceMotion) { el.textContent = fmt(target); return; }
      const start = performance.now();
      const dur = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        el.textContent = fmt(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObserver.unobserve(el);
    });
  },
  { threshold: 0.6 }
);
document.querySelectorAll("[data-count]").forEach((el) => countObserver.observe(el));

/* ---------- Typing effect ---------- */
const phrases = [
  "agentic AI systems",
  "RAG pipelines that cite evidence",
  "MCP tool servers",
  "multi-agent workflows",
  "LLM evals with golden datasets",
];
const typed = document.getElementById("typed");
if (!reduceMotion) {
  let pi = 0, ci = phrases[0].length, deleting = true;
  const loop = () => {
    const word = phrases[pi];
    ci += deleting ? -1 : 1;
    typed.textContent = word.slice(0, ci);
    let delay = deleting ? 35 : 70;
    if (!deleting && ci === word.length) { deleting = true; delay = 1800; }
    else if (deleting && ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; delay = 300; }
    setTimeout(loop, delay);
  };
  setTimeout(loop, 2200);
}

/* ---------- Cursor glow on project cards ---------- */
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
});

/* ---------- Seamless marquee (duplicate items) ---------- */
const track = document.querySelector(".marquee-track");
if (track) track.innerHTML += track.innerHTML;

document.getElementById("year").textContent = new Date().getFullYear();
