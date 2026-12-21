/* ===========================================================
   GITHUB LINKS FOR AI PROJECTS
   Paste each repository URL below. Keys match the
   data-project attribute on each project card in index.html.
   Leave a value as "" to show "Repo coming soon" instead.
   =========================================================== */
const PROJECT_LINKS = {
  "customer-support-agent": "https://github.com/adarsha89/ai-customer-support",   // e.g. "https://github.com/adarsha89/ai-customer-support-agent"
  "qa-knowledge-assistant": "https://github.com/adarsha89/ai-knowledge-assistant",   // e.g. "https://github.com/adarsha89/ai-knowledge-assistant"
  "agentic-test-automation": "https://github.com/adarsha89/agentic-test-automation",  // e.g. "https://github.com/adarsha89/agentic-ai-test-automation"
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
  el.style.transitionDelay = `${(i % 3) * 40}ms`;
  revealObserver.observe(el);
});

document.getElementById("year").textContent = new Date().getFullYear();
