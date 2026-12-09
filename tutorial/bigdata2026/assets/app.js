/* Cold-Start Recommendation Tutorial — page logic.
   Content you are most likely to edit lives in the three data blocks below:
   SCOPES (framework panel), SCHEDULE (program), PEOPLE (presenters). */

const SCOPES = {
  content: {
    name: "Content Features", badge: "Scope 1", part: "II",
    desc: "User and item side information exists before any interaction: profiles, attributes, text, images and audio. Methods learn to map this content into the collaborative embedding space, or to learn fast from only a few interactions.",
    ex: "<b>Signals:</b> user profiles · item text &amp; images · tags · multimodal features",
    pro: "Available even at zero interactions; cheap and scalable to serve.",
    con: "Only as good as the features; leaves a semantic gap between content and CF signals.",
  },
  graph: {
    name: "Graph Relations", badge: "Scope 2", part: "III",
    desc: "Cold users and items are rarely isolated. Social ties, knowledge graphs and heterogeneous attribute graphs connect them to warm neighbors, so collaborative signal can propagate through relations.",
    ex: "<b>Signals:</b> social networks · knowledge graphs · heterogeneous user–item–attribute graphs",
    pro: "Borrows signal from warm neighbors and adds a relational inductive bias.",
    con: "Strict cold nodes may have very few edges; struggles under sparse connectivity.",
  },
  domain: {
    name: "Domain Information", badge: "Scope 3", part: "IV",
    desc: "A user who is cold in one domain may be warm in another. Cross-domain methods transfer behavioural knowledge through embedding mapping, distribution alignment and domain-invariant representations.",
    ex: "<b>Signals:</b> overlapping users / items across domains, platforms or markets",
    pro: "Brings real behavioural evidence from mature domains.",
    con: "Needs overlap between domains; risk of negative transfer when domains mismatch.",
  },
  world: {
    name: "World Knowledge", badge: "Scope 4", part: "V",
    desc: "Pretrained LLMs bring semantic priors and commonsense about the world. They can act as the recommender, enrich representations, simulate interactions for cold items, or work as agents that plan, remember and use tools.",
    ex: "<b>Signals:</b> LLM semantic &amp; world knowledge · reasoning · retrieval · agentic interaction",
    pro: "Zero-shot semantic understanding; can reason about and simulate cold entities.",
    con: "Inference cost and latency, hallucination, and alignment with collaborative signals.",
  },
};
const SCOPE_ORDER = ["content", "graph", "domain", "world"];
const SLIDES = "slides/Cold-Start-Recommendation-BigData2026.pdf";

/* Durations for Parts I–V follow the proposal. Parts VI and VII split the proposal's
   20-minute "Evaluation, Deployment, and Future Directions" block. TODO: confirm the split. */
const SCHEDULE = [
  { no: "I", page: 2, title: "Introduction and Problem Formulation", sub: "Why cold-start, and how we frame it", min: 15, scope: null,
    topics: ["New-user, new-item and user–item cold-start", "Strict cold-start, few-shot and long-tail settings", "Challenges caused by missing collaborative signals", "The knowledge-centric framework"] },
  { no: "II", page: 9, title: "Content-Based and Multimodal Methods", sub: "Scope 1 · content features", min: 15, scope: "content",
    topics: ["User / item attributes and side information", "Textual and visual representations", "Feature fusion", "Aligning content with collaborative representations", "Data-efficient learning: meta-learning and embedding initialization"] },
  { no: "III", page: 25, title: "Graph-Based Methods", sub: "Scope 2 · graph relations", min: 15, scope: "graph",
    topics: ["User–item, social, knowledge and heterogeneous graphs", "Neighborhood aggregation and relational inductive bias", "Graph augmentation", "Limitations under sparse connectivity"] },
  { no: "IV", page: 35, title: "Cross-Domain and Transfer Learning Methods", sub: "Scope 3 · domain information", min: 15, scope: "domain",
    topics: ["Knowledge transfer from auxiliary domains", "Embedding mapping and domain alignment", "Invariant and disentangled representations", "Positive vs. negative transfer under domain mismatch"] },
  { no: "V", page: 40, title: "LLM-Based and Agentic Methods", sub: "Scope 4 · world knowledge", min: 30, scope: "world",
    topics: ["LLMs as representation enhancers, recommenders, simulators and reasoning modules", "Semantic and world knowledge for cold entities", "Retrieval-augmented and generative cold-start pipelines", "Agentic recommendation: planning, memory, tool use and iterative interaction"] },
  { no: "VI", page: 53, title: "Evaluation and Deployment", sub: "From benchmarks to production", min: 10, scope: null,
    topics: ["Offline-to-online evaluation gaps", "Feedback dynamics", "Fairness, privacy and efficiency", "Large-scale deployment", "A reporting checklist for cold-start evaluation"] },
  { no: "VII", page: 69, title: "Future Directions", sub: "Cold-start in the era of personal agents", min: 10, scope: null,
    topics: ["Multimodal cold-start recommendation", "Recommendation foundation models", "Personal agents meeting a brand-new user with no memory", "Open challenges"] },
  { no: "Q&A", title: "Q&A and Discussion", sub: "", min: 10, scope: null, topics: [] },
];

const PEOPLE = [
  { name: "Yuanchen Bei", role: "PhD Student", aff: "University of Illinois Urbana-Champaign", url: "https://yuanchenbei.github.io/" },
  { name: "Weizhi Zhang", role: "PhD Student", aff: "University of Illinois Chicago", url: "https://davidzwz.github.io/" },
  { name: "Hyunsik Yoo", role: "PhD Student", aff: "University of Illinois Urbana-Champaign", url: "https://hsyoo32.github.io/" },
  { name: "Dongqi Fu", role: "Senior Research Scientist", aff: "Meta", url: "https://dongqifu.github.io/" },
  { name: "Yinglong Xia", role: "Applied Research Scientist", aff: "Meta", url: "https://ai.meta.com/people/ying-long-xia/" },
  { name: "Hong Li", role: "Principal Research Scientist", aff: "Meta", url: "https://scholar.google.com/citations?user=pl6w3IsAAAAJ" },
  { name: "Philip S. Yu", role: "Professor", aff: "University of Illinois Chicago", url: "https://cs.uic.edu/profiles/philip-yu/" },
  { name: "Hanghang Tong", role: "Professor", aff: "University of Illinois Urbana-Champaign", url: "http://tonghanghang.org/" },
];

/* ------------------------------------------------------------------ */
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PAPERS = window.PAPERS || [];

/* group papers: scope -> category -> {count, subs:Set} */
function groupScope(scope) {
  const cats = new Map();
  PAPERS.filter((p) => p.s === scope).forEach((p) => {
    if (!cats.has(p.c)) cats.set(p.c, { n: 0, subs: new Set() });
    const c = cats.get(p.c); c.n++; if (p.t) c.subs.add(p.t);
  });
  return cats;
}

/* ---------- stats ---------- */
$("#stat-papers").textContent = PAPERS.length;
$("#stat-code").textContent = PAPERS.filter((p) => p.g).length;

/* ---------- framework ---------- */
const fwPanel = $("#fw-panel");
const fwTabs = $("#fw-tabs");
fwTabs.innerHTML = SCOPE_ORDER.map((k) =>
  `<button class="fw-tab" data-scope="${k}" data-k="${k}"><i></i>${SCOPES[k].name}</button>`).join("");

function selectScope(k) {
  const s = SCOPES[k];
  const cats = groupScope(k);
  const total = [...cats.values()].reduce((a, c) => a + c.n, 0);
  fwPanel.dataset.scope = k;
  fwPanel.innerHTML = `
    <div class="top"><span class="badge">${s.badge}</span><span class="part">covered in <a href="#part-${s.part}">Part ${s.part}</a></span></div>
    <h3>${s.name}</h3>
    <p class="desc">${s.desc}</p>
    <div class="ex">${s.ex}</div>
    <h4>Method families in our taxonomy</h4>
    <div class="fw-cats">${[...cats.entries()].map(([c, v]) => `
      <div class="fw-cat"><div class="h">${esc(c)}<span>${v.n} papers</span></div>
      <div class="subs">${[...v.subs].map(esc).join(" · ")}</div></div>`).join("")}</div>
    <div class="fw-trade"><div class="pro"><b>+ strength</b>${s.pro}</div><div class="con"><b>− limitation</b>${s.con}</div></div>
    <div class="more"><a href="#papers" data-goto="${k}">Browse ${total} ${s.name.toLowerCase()} papers →</a></div>`;
  fwTabs.querySelectorAll(".fw-tab").forEach((b) => b.classList.toggle("on", b.dataset.k === k));
  document.querySelectorAll(".fw-map .ring").forEach((r) => {
    const on = r.dataset.scope === k;
    r.setAttribute("stroke-width", on ? "3" : "1.5");
    r.setAttribute("stroke-opacity", on ? "1" : ".5");
  });
}
fwTabs.addEventListener("click", (e) => { const b = e.target.closest(".fw-tab"); if (b) selectScope(b.dataset.k); });
document.querySelectorAll(".fw-map .ring").forEach((r) => {
  r.addEventListener("click", () => selectScope(r.dataset.scope));
  r.addEventListener("mouseenter", () => r.setAttribute("fill-opacity", ".2"));
  r.addEventListener("mouseleave", () => r.setAttribute("fill-opacity", r.dataset.scope === "content" ? ".13" : ".10"));
});
fwPanel.addEventListener("click", (e) => { const a = e.target.closest("[data-goto]"); if (a) setTab(a.dataset.goto); });
selectScope("content");

/* ---------- schedule ---------- */
const TOTAL = SCHEDULE.reduce((a, s) => a + s.min, 0);
$("#timebar").innerHTML = SCHEDULE.map((s) =>
  `<a href="#part-${s.no}" data-scope="${s.scope || ""}" style="width:${(s.min / TOTAL) * 100}%;${s.scope ? "" : "background:var(--bg-2)"}" title="${esc(s.title)} · ${s.min} min">${s.no}</a>`).join("");
let tStart = 0;
$("#sched").innerHTML = SCHEDULE.map((s, i) => {
  const t0 = tStart; tStart += s.min;
  const qa = !s.topics.length;
  const clk = (m) => `${14 + Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
  return `<div class="sess reveal${qa ? " qa" : ""}${i === 0 ? " open" : ""}" id="part-${s.no}" ${s.scope ? `data-scope="${s.scope}"` : ""}>
    <button class="sess-h" ${qa ? "disabled" : ""} aria-expanded="${i === 0}">
      <span class="no">${s.no}</span>
      <span class="tt">${esc(s.title)}${s.sub ? `<small>${esc(s.sub)}</small>` : ""}</span>
      <span class="dur">${clk(t0)}–${clk(tStart)} · ${s.min} min</span>
      ${qa ? "<span></span>" : `<svg class="chev"><use href="#i-chev"/></svg>`}
    </button>
    ${qa ? "" : `<div class="sess-b"><div><div class="inner">
      <ul>${s.topics.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <div class="foot">${s.page ? `<a class="btn btn-sm" href="${SLIDES}#page=${s.page}" target="_blank" rel="noopener"><svg><use href="#i-slides"/></svg>Slides · p.${s.page}</a>` : ""}
      ${s.scope ? `<a class="btn btn-sm" href="#papers" data-goto="${s.scope}">Related papers →</a>` : ""}</div>
    </div></div></div>`}
  </div>`;
}).join("");
$("#sched").addEventListener("click", (e) => {
  const g = e.target.closest("[data-goto]"); if (g) { setTab(g.dataset.goto); return; }
  const h = e.target.closest(".sess-h"); if (!h || h.disabled) return;
  const s = h.parentElement; s.classList.toggle("open"); h.setAttribute("aria-expanded", s.classList.contains("open"));
});
$("#timebar").addEventListener("click", (e) => {
  const a = e.target.closest("a"); if (!a) return;
  const s = document.querySelector(a.getAttribute("href")); if (s && !s.classList.contains("qa")) s.classList.add("open");
});

/* ---------- people ---------- */
$("#people").innerHTML = PEOPLE.map((p) => {
  const tag = p.url ? "a" : "div";
  const href = p.url ? ` href="${p.url}" target="_blank" rel="noopener"` : "";
  return `<${tag} class="person reveal"${href}>
    <h3>${esc(p.name)}</h3>${p.role ? `<div class="role">${esc(p.role)}</div>` : ""}<div class="aff">${esc(p.aff)}</div>
    ${p.url ? `<span class="home">Homepage <svg width="12" height="12"><use href="#i-ext"/></svg></span>` : ""}
  </${tag}>`;
}).join("");

/* ---------- reading list ---------- */
const TAB_LABEL = { all: "All", content: "Content", graph: "Graph", domain: "Domain", world: "World / LLM", new: "Recently added" };
const state = { tab: "all", cat: "", q: "", limit: 10 };
const tabsEl = $("#rl-tabs");
tabsEl.innerHTML = Object.keys(TAB_LABEL).filter((k) => k === "all" || PAPERS.some((p) => p.s === k)).map((k) => {
  const n = k === "all" ? PAPERS.length : PAPERS.filter((p) => p.s === k).length;
  return `<button role="tab" data-k="${k}" ${k !== "all" ? `data-scope="${k}"` : ""}>${k !== "all" ? "<i></i>" : ""}${TAB_LABEL[k]} <span class="n">${n}</span></button>`;
}).join("");

function setTab(k) { state.tab = k; state.cat = ""; state.limit = 10; renderRL(); }

function renderRL() {
  tabsEl.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.k === state.tab));
  const sub = $("#rl-sub");
  if (SCOPES[state.tab]) {
    const cats = groupScope(state.tab);
    sub.dataset.scope = state.tab;
    sub.innerHTML = `<button data-c="" class="${state.cat ? "" : "on"}">All techniques</button>` +
      [...cats.keys()].map((c) => `<button data-c="${esc(c)}" class="${state.cat === c ? "on" : ""}">${esc(c)}</button>`).join("");
  } else {
    sub.innerHTML = state.tab === "new"
      ? `<span class="chip">Newest additions to the list that are not yet placed in the taxonomy</span>` : "";
  }
  const q = state.q.trim().toLowerCase();
  const rows = PAPERS.filter((p) =>
    (state.tab === "all" || p.s === state.tab) &&
    (!state.cat || p.c === state.cat) &&
    (!q || `${p.n} ${p.v} ${p.y} ${p.c} ${p.t}`.toLowerCase().includes(q))
  ).sort((a, b) => b.y - a.y || a.v.localeCompare(b.v));
  const shown = rows.slice(0, state.limit);
  $("#rl").innerHTML = shown.length ? shown.map((p) => `
    <div class="rl-row" data-scope="${p.s}">
      <span class="yr">${p.y}</span>
      <span class="ven" title="${esc(p.v)}">${esc(p.v)}</span>
      <div class="ttl">${esc(p.n)}<small>${p.s === "new" ? "Recently added" : `${esc(SCOPES[p.s].name)} › ${esc(p.c)}${p.t ? " › " + esc(p.t) : ""}`}</small></div>
      <div class="lnk">${p.p ? `<a href="${esc(p.p)}" target="_blank" rel="noopener">paper</a>` : ""}${p.g ? `<a href="${esc(p.g)}" target="_blank" rel="noopener">code</a>` : ""}</div>
    </div>`).join("") : `<div class="rl-empty">No papers match “${esc(state.q)}”.</div>`;
  $("#rl-count").textContent = `Showing ${shown.length} of ${rows.length} papers`;
  const more = $("#rl-more");
  more.style.display = rows.length > state.limit ? "" : "none";
}
tabsEl.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setTab(b.dataset.k); });
$("#rl-sub").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { state.cat = b.dataset.c; state.limit = 10; renderRL(); } });
$("#rl-q").addEventListener("input", (e) => { state.q = e.target.value; state.limit = 10; renderRL(); });
$("#rl-more").addEventListener("click", () => { state.limit += 15; renderRL(); });
renderRL();

/* ---------- copy bibtex ---------- */
$("#copy").addEventListener("click", async () => {
  const txt = $("#bib").innerText;
  const label = $("#copy span");
  try { await navigator.clipboard.writeText(txt); label.textContent = "Copied!"; }
  catch { const r = document.createRange(); r.selectNodeContents($("#bib")); getSelection().removeAllRanges(); getSelection().addRange(r); label.textContent = "Press ⌘C"; }
  setTimeout(() => (label.textContent = "Copy"), 1600);
});

/* ---------- nav state ---------- */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
const links = [...document.querySelectorAll(".nav-links a")];
const secObs = new IntersectionObserver((ents) => {
  ents.forEach((en) => {
    if (en.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => secObs.observe(s));

/* ---------- reveal on scroll ---------- */
const rvObs = new IntersectionObserver((ents) => {
  ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); rvObs.unobserve(en.target); } });
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".reveal").forEach((el) => rvObs.observe(el));
