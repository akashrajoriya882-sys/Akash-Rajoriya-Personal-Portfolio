// ===== EDIT YOUR DETAILS HERE =====
const CONFIG = {
  email: "",   // e.g. "yourname@gmail.com"
  resume: "",  // e.g. "assets/resume.pdf"
  socials: { LinkedIn: "", GitHub: "", Instagram: "" }
};
// level: null shows a placeholder; use a number 0–100 to fill the bar
const skills = {
  "Computer & Office": ["MS Excel","MS Word","Basic Computer Operations","Data Entry","Data Management","Document Formatting"],
  "Design": ["Canva","Banner Design","Poster Design","Graphic Design","Social Media Creative Design"],
  "Web": ["HTML5","CSS3","JavaScript","Website Creation"],
  "AI": ["AI-Assisted Designing","AI Website Creation","AI Prompt Writing","AI-Based Content Creation"]
};
const levels = {}; // e.g. { "MS Excel": 70 }
const P = (title, text, tools) => ({ title, text, tools, image: "assets/project.svg", demo: "", github: "" });
const projects = [
  P("Wedding Invitation Website","Traditional design with event details, invitation sections and a responsive layout.","HTML, CSS, JavaScript"),
  P("Portfolio Website","Personal portfolio with modern animations and responsive design.","HTML, CSS, JavaScript"),
  P("Banner Design","Promotional banners, business advertisements and social media graphics.","Canva"),
  P("Poster Design","Creative layouts for events and promotions.","Canva"),
  P("Excel Projects","Data management, spreadsheet formatting and practical Excel work.","MS Excel"),
  P("AI-Assisted Designing","Creative concepts, image prompts and digital design experiments.","ChatGPT, Gemini, Canva")
];
// ===== CODE =====
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
let timer;
function toast(msg) {
  $("#toast").textContent = msg; $("#toast").classList.add("on");
  clearTimeout(timer); timer = setTimeout(() => $("#toast").classList.remove("on"), 3000);
}
$("#skillGrid").innerHTML = Object.entries(skills).map(([group, list]) =>
  `<article class="card"><h3>${group}</h3>${list.map(n => {
    const v = levels[n];
    return `<div class="skill">${n}<small>${v == null ? "Add level" : v + "%"}</small><div class="bar"><i style="--w:${v || 0}%"></i></div></div>`;
  }).join("")}</article>`).join("");

const link = (url, label) => url
  ? `<a href="${url}" target="_blank" rel="noopener">${label}</a>`
  : `<a href="#projects" data-empty="${label}">${label}</a>`;
$("#projectGrid").innerHTML = projects.map(p =>
  `<article class="card"><img src="${p.image}" alt="${p.title} preview" loading="lazy"><h3>${p.title}</h3><p>${p.text}</p><p><small>Tools: ${p.tools}</small></p><div class="links">${link(p.demo || p.github, "View Project")}${link(p.demo, "Live Demo")}${link(p.github, "GitHub")}</div></article>`).join("");

$("#socials").innerHTML = Object.entries(CONFIG.socials).map(([name, url]) =>
  url ? `<a href="${url}" target="_blank" rel="noopener">${name}</a>` : `<a href="#contact" data-empty="${name}">${name}</a>`).join("");

document.addEventListener("click", e => {
  const a = e.target.closest("[data-empty]");
  if (a) { e.preventDefault(); toast(`${a.dataset.empty} link not added yet`); }
});
$$("[data-resume]").forEach(a => {
  if (CONFIG.resume) { a.href = CONFIG.resume; a.download = ""; }
  else a.addEventListener("click", e => { e.preventDefault(); toast("Resume not added yet"); });
});
if (CONFIG.email) { $("#emailLink").textContent = CONFIG.email; $("#emailLink").href = "mailto:" + CONFIG.email; }
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  if (!CONFIG.email) return toast("Email address not added yet");
  const d = Object.fromEntries(new FormData(e.target));
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(`${d.message}\n\nFrom: ${d.name} (${d.email})`)}`;
});

const nav = $("#nav"), burger = $("#burger");
burger.onclick = () => burger.setAttribute("aria-expanded", nav.classList.toggle("open"));
$$("#menu a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));
function onScroll() {
  nav.classList.toggle("solid", scrollY > 30);
  $("#top").classList.toggle("on", scrollY > 500);
  let current = "home";
  $$("main section").forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) current = s.id; });
  $$("#menu a:not(.btn)").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#top").onclick = () => scrollTo({ top: 0 });

const io = new IntersectionObserver(entries => entries.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add("show"); io.unobserve(x.target); }
}), { threshold: .1 });
$$(".card, .timeline, h2").forEach(el => { el.classList.add("reveal"); io.observe(el); });
$("#year").textContent = new Date().getFullYear();

// ===== ANIMATION UPGRADE =====
{
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktop = matchMedia("(hover: hover) and (pointer: fine)").matches && innerWidth > 920;

// Form validation messages
$$("#form input, #form textarea").forEach(field => {
  const note = document.createElement("small");
  note.className = "error"; note.setAttribute("aria-live", "polite");
  field.after(note);
  field.addEventListener("invalid", e => {
    e.preventDefault(); note.textContent = field.validationMessage;
    field.classList.remove("shake"); void field.offsetWidth; field.classList.add("shake");
  });
  field.addEventListener("input", () => { if (field.validity.valid) note.textContent = ""; });
});

if (!calm) {
  // Typing titles
  const titles = ["Computer Operator", "Excel Enthusiast", "Canva Designer", "AI & Web Creator"];
  let t = 0, n = 0, del = false;
  (function type() {
    n += del ? -1 : 1;
    $("#typed").textContent = titles[t].slice(0, n);
    let wait = del ? 40 : 85;
    if (!del && n === titles[t].length) { del = true; wait = 1400; }
    else if (del && n === 0) { del = false; t = (t + 1) % titles.length; wait = 300; }
    setTimeout(type, wait);
  })();

  // Staggered reveals for remaining content
  $$("section p:not(.typing), dl, form, .stats > div, .timeline li, footer > *").forEach(el => {
    if (el.closest(".hero, .card, form p")) return;
    el.classList.add("reveal"); io.observe(el);
  });
  $$(".reveal").forEach(el => {
    const i = [...el.parentElement.children].indexOf(el);
    el.style.transitionDelay = Math.min(i, 6) * 90 + "ms";
    el.addEventListener("transitionend", function done(e) {
      if (e.target === el && el.classList.contains("show")) { el.style.transitionDelay = ""; el.removeEventListener("transitionend", done); }
    });
  });

  // Counters
  const counter = new IntersectionObserver(list => list.forEach(x => {
    if (!x.isIntersecting) return;
    counter.unobserve(x.target);
    const el = x.target, end = +el.dataset.count, start = performance.now();
    (function step(now) {
      const p = Math.min(Math.max((now - start) / 1200, 0), 1);
      el.textContent = Math.round(end * p) + (el.dataset.suffix || "");
      if (p < 1) requestAnimationFrame(step);
    })(start);
  }), { threshold: .6 });
  $$("[data-count]").forEach(el => counter.observe(el));
}

if (!calm && desktop) {
  // Cursor glow and parallax
  const glow = $("#glow"), shapes = $$(".shape");
  let x = 0, y = 0, queued = false;
  function paint() {
    queued = false;
    glow.style.transform = `translate(${x}px, ${y}px)`;
    shapes.forEach(s => {
      const k = +s.dataset.speed;
      s.style.transform = `translate(${(x - innerWidth / 2) * k * .2}px, ${scrollY * k}px)`;
    });
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
  addEventListener("pointermove", e => { x = e.clientX; y = e.clientY; glow.style.opacity = 1; queue(); });
  addEventListener("scroll", queue, { passive: true });

  // 3D tilt on project cards
  $$("#projectGrid .card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      card.style.transitionDelay = "0ms";
      card.style.transition = "transform .1s, opacity .7s, box-shadow .3s";
      card.style.transform = `perspective(800px) rotateX(${-py * 8}deg) rotateY(${px * 8}deg)`;
    });
    card.addEventListener("pointerleave", () => { card.style.transition = card.style.transform = ""; });
  });

  // Magnetic buttons
  $$(".btn, #top").forEach(b => {
    b.addEventListener("pointermove", e => {
      const r = b.getBoundingClientRect();
      b.style.translate = `${(e.clientX - r.left - r.width / 2) * .2}px ${(e.clientY - r.top - r.height / 2) * .3}px`;
    });
    b.addEventListener("pointerleave", () => b.style.translate = "");
  });

  // Particles
  const c = $("#particles"), g = c.getContext("2d");
  let dots = [];
  function size() {
    c.width = innerWidth; c.height = innerHeight;
    dots = Array.from({ length: 50 }, () => ({ x: Math.random() * c.width, y: Math.random() * c.height, v: .15 + Math.random() * .35, r: .8 + Math.random() * 1.6 }));
  }
  size(); addEventListener("resize", size);
  (function draw() {
    g.clearRect(0, 0, c.width, c.height);
    g.fillStyle = "rgba(0,214,201,.45)";
    dots.forEach(d => {
      d.y = d.y < 0 ? c.height : d.y - d.v;
      g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill();
    });
    requestAnimationFrame(draw);
  })();
}
}
