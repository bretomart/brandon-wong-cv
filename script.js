// ---------- data ----------
const TIMELINE = [
  {type:"work",title:"Client Services Manager",org:"Bearded SIA · Latvia (remote)",when:"Nov 2026 – Present",now:true,
   items:["Manage billing, technical support escalations and client accounts","Build creator partnerships and run paid and organic marketing campaigns","Produce video content for short-form channels"]},
  {type:"work",title:"Client Services Manager",org:"Bearded Host PTY LTD · Tasmania, Australia (remote)",when:"Jul 2025 – Oct 2026",
   items:["Handled client accounts, billing and technical support","Developed partnerships with content creators in the gaming sector"]},
  {type:"edu",policy:true,title:"Exchange semester · European Studies in Global Perspectives",org:"Carl von Ossietzky Universität Oldenburg, Germany",when:"Feb 2026 – Jul 2026",
   items:["Semester focused on migration"]},
  {type:"work",policy:true,title:"Volunteer",org:"CMMA · Coordinatiecentrum Mensenhandel Mensensmokkel Aruba",when:"Sep 2025 – Jan 2026",
   items:["Shadowed the coordination team and supported research and editing of materials on human trafficking and smuggling","Developed video workflows and social media outreach programmes for public awareness"]},
  {type:"edu",policy:true,title:"BA European Studies",org:"NHL Stenden University of Applied Sciences, Leeuwarden",when:"Sep 2023 – Aug 2027 (expected)",now:true,
   items:["Year 4 research on operational bottlenecks in municipalities, with interviews across Gemeente Tytsjerksteradiel, Provincie Overijssel and stakeholders working with LTO Noord","Built a custom research corpus to structure and analyse policy sources"]},
  {type:"work",title:"Technician",org:"ArmaHosts · Oregon, United States (remote)",when:"Nov 2022 – Jun 2025",
   items:["Delivered technical support and server troubleshooting for game-hosting clients"]},
  {type:"work",title:"Support Agent",org:"DedicatedMC, LLC · Virginia, United States (remote)",when:"Jan 2021 – Jun 2025",
   items:["Handled customer support and billing queries for an international client base","Developed custom Java (Minecraft) plugins","Supported a partnership with GamerSafer on player ID verification for multiplayer game servers (2021)","Contributed to a paid user-generated content (UGC) environment built for Super League Gaming under GamerSafer's direction (2021)"]},
  {type:"edu",policy:true,title:"BA Public Administration (Bestuurskunde)",org:"NHL Stenden University of Applied Sciences, Leeuwarden",when:"Sep 2020 – Aug 2023",
   items:["Project work with Gemeente Tytsjerksteradiel, including stakeholder interviews"]},
  {type:"edu",policy:true,title:"BA Safety & Security Management",org:"NHL Stenden University of Applied Sciences, Leeuwarden",when:"Sep 2019 – Aug 2020",
   items:["First year of study in the Netherlands"]},
  {type:"edu",title:"Academic Foundation Year · BA Organization, Governance and Management",org:"University of Aruba",when:"Sep 2018 – Aug 2019",
   items:["BA Organization, Governance and Management (Sep 2018 – Feb 2019)","Academic Foundation Year (Feb 2019 – Aug 2019)"]},
];
const LANGS = [
  {name:"Papiamento",level:"Native",pct:100,hi:"Bon dia"},
  {name:"English",level:"Fluent",pct:95,hi:"Hello"},
  {name:"Dutch",level:"B1/B2 · daily since 2019",pct:65,hi:"Hoi"},
  {name:"Spanish",level:"A2/B1",pct:40,hi:"Hola"},
  {name:"German",level:"A1",pct:15,hi:"Hallo"},
];
// lon/lat
const PLACES = [
  {id:"aw",name:"Aruba",lon:-70.0,lat:12.5,kind:"study",text:"Home. University of Aruba (2018–2019) and volunteering with CMMA (2025–2026)."},
  {id:"lw",name:"Leeuwarden",lon:5.8,lat:53.2,kind:"study",text:"NHL Stenden, 2019 – present. Public Administration, Safety & Security, European Studies."},
  {id:"ol",name:"Oldenburg",lon:8.2,lat:53.1,kind:"study",text:"Exchange semester, Feb – Jul 2026: European Studies in Global Perspectives."},
  {id:"va",name:"Virginia",lon:-77.5,lat:37.5,kind:"work",text:"DedicatedMC, LLC: support, billing and Java plugin development, 2021–2025."},
  {id:"or",name:"Oregon",lon:-120.5,lat:44.0,kind:"work",text:"ArmaHosts: technical support and server troubleshooting, 2022–2025."},
  {id:"lv",name:"Latvia",lon:24.6,lat:56.9,kind:"work",text:"Bearded SIA: client services, creator partnerships and marketing, 2026 – present."},
  {id:"pt",name:"Portugal",lon:-8.6,lat:39.6,kind:"work",text:"Remote client and digital work for a Portuguese company."},
  {id:"tas",name:"Tasmania",lon:147.0,lat:-42.0,kind:"work",text:"Bearded Host PTY LTD: client accounts, billing and creator partnerships, 2025–2026."},
];

const $ = (s,r=document)=>r.querySelector(s);
const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- theme ----------
const root = document.documentElement;
if (localStorage.theme === "light") root.classList.add("light");
$("#theme").onclick = () => { root.classList.toggle("light"); localStorage.theme = root.classList.contains("light") ? "light" : "dark"; };

// ---------- timeline ----------
const tl = $("#timeline");
tl.innerHTML = TIMELINE.map(e => `
  <li class="tl ${e.type} reveal" data-type="${e.type}" data-policy="${!!e.policy}">
    <div class="tl-card" tabindex="0" role="button" aria-expanded="false">
      <div class="tl-top"><h3>${e.title}${e.now?'<span class="now">current</span>':""}</h3><span class="when">${e.when}</span></div>
      <div class="org">${e.org}</div>
      <ul>${e.items.map(i=>`<li>${i}</li>`).join("")}</ul>
      <div class="more">Click for details</div>
    </div>
  </li>`).join("");
$$(".tl-card").forEach(c => {
  const toggle = () => { const li = c.parentElement; li.classList.toggle("open"); c.setAttribute("aria-expanded", li.classList.contains("open")); };
  c.onclick = toggle;
  c.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } };
});
$$(".tl")[0].classList.add("open");
$$(".chip").forEach(ch => ch.onclick = () => {
  $$(".chip").forEach(c => c.classList.toggle("active", c === ch));
  const f = ch.dataset.filter;
  $$(".tl").forEach(li => {
    const show = f === "all" || (f === "policy" ? li.dataset.policy === "true" : li.dataset.type === f);
    li.classList.toggle("hide", !show);
  });
});

// ---------- languages ----------
const C = 2 * Math.PI * 46;
$("#langs").innerHTML = LANGS.map(l => `
  <div class="lang">
    <div class="ring"><svg viewBox="0 0 110 110" width="110" height="110"><circle class="bg" cx="55" cy="55" r="46"/><circle class="fg" cx="55" cy="55" r="46" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-pct="${l.pct}"/></svg><b>${l.pct===100?"Native":l.level.split(" ")[0]}</b></div>
    <h4>${l.name}</h4><p>${l.level}</p><div class="hi">“${l.hi}”</div>
  </div>`).join("");

// ---------- reveal + counters + rings ----------
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const el = en.target; el.classList.add("in"); io.unobserve(el);
  $$("[data-count]", el).concat(el.matches("[data-count]") ? [el] : []).forEach(countUp);
  $$(".fg", el).forEach(r => r.style.strokeDashoffset = C * (1 - r.dataset.pct / 100));
}), {threshold:.15});
$$(".reveal, .langs").forEach(el => io.observe(el));
function countUp(b){
  const target = +b.dataset.count, t0 = performance.now(), dur = reduced ? 0 : 1200;
  const step = t => { const p = dur ? Math.min(1,(t-t0)/dur) : 1; b.textContent = Math.round(target * (1 - Math.pow(1-p,3))); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

// ---------- nav: progress + active link ----------
const nav = $(".nav"), bar = $("#progress");
const sections = $$("main section");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  nav.classList.toggle("scrolled", h.scrollTop > 20);
  let cur = "";
  sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
  $$(".links a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + cur));
}, {passive:true});

// ---------- typed greetings ----------
const typed = $(".typed");
if (!reduced) {
  const words = ["Bon dia.","Hello.","Hoi.","Hola.","Hallo."];
  let wi = 0, ci = 0, del = false;
  const caret = '<span class="caret"></span>';
  (function tick(){
    const w = words[wi];
    ci += del ? -1 : 1;
    typed.innerHTML = w.slice(0, ci) + caret;
    let d = del ? 45 : 95;
    if (!del && ci === w.length) { del = true; d = 1400; }
    else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; d = 300; }
    setTimeout(tick, d);
  })();
}

// ---------- map ----------
(async function map(){
  const svg = $("#map"), NS = "http://www.w3.org/2000/svg";
  const W = 1000, H = 500;
  // equirectangular, cropped to lat 75..-55
  const px = (lon, lat) => [(lon + 180) / 360 * W, (75 - lat) / 130 * H];
  const el = (tag, attrs, parent = svg) => { const n = document.createElementNS(NS, tag); for (const k in attrs) n.setAttribute(k, attrs[k]); parent.appendChild(n); return n; };
  // land dots from a low-res land mask
  const res = await fetch("land.json").then(r => r.json()).catch(() => null);
  if (res) {
    const g = el("g", {});
    res.forEach(([lon, lat]) => { const [x, y] = px(lon, lat); el("circle", {cx:x.toFixed(1), cy:y.toFixed(1), r:2.1, class:"dot"}, g); });
  }
  const home = PLACES.find(p => p.id === "lw");
  const [hx, hy] = px(home.lon, home.lat);
  const arcs = el("g", {});
  PLACES.filter(p => p !== home).forEach(p => {
    const [x, y] = px(p.lon, p.lat);
    const mx = (hx + x) / 2, my = Math.min(hy, y) - Math.abs(hx - x) * .25 - 20;
    el("path", {d:`M${hx},${hy} Q${mx},${my} ${x},${y}`, class:"arc", stroke: p.kind === "study" ? "var(--gold)" : "var(--blue)", opacity:.7}, arcs);
  });
  const card = $("#mapCard");
  PLACES.forEach(p => {
    const [x, y] = px(p.lon, p.lat);
    const color = p.kind === "study" ? "var(--gold)" : "var(--blue)";
    const g = el("g", {class:"pin", tabindex:0, "aria-label":p.name});
    el("circle", {cx:x, cy:y, r:6, fill:color, class:"pulse"}, g);
    el("circle", {cx:x, cy:y, r:6, fill:color, class:"core"}, g);
    const left = p.id === "lw" || (p.id !== "ol" && p.id !== "lv" && x > 600);
    const t = el("text", {x: left ? x - 12 : x + 12, y: p.id === "ol" ? y + 20 : y + 4, "text-anchor": left ? "end" : "start"}, g);
    t.textContent = p.name;
    const show = () => card.innerHTML = `<b>${p.name}</b><span>${p.text}</span>`;
    g.addEventListener("mouseenter", show); g.addEventListener("focus", show); g.addEventListener("click", show);
  });
})();

// ---------- hero globe ----------
(function globe(){
  const cv = $("#globe"), ctx = cv.getContext("2d");
  let pts = [], rot = 0;
  const N = 900, ga = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < N; i++) { const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = ga * i; pts.push([Math.cos(th) * r, y, Math.sin(th) * r]); }
  const marks = PLACES.map(p => { const la = p.lat * Math.PI / 180, lo = p.lon * Math.PI / 180; return {p, v:[Math.cos(la) * Math.sin(lo), -Math.sin(la), Math.cos(la) * Math.cos(lo)]}; });
  function size(){ const d = devicePixelRatio || 1; cv.width = cv.clientWidth * d; cv.height = cv.clientHeight * d; }
  size(); addEventListener("resize", size);
  const tilt = -.35;
  function proj([x, y, z]){
    const c = Math.cos(rot), s = Math.sin(rot);
    let X = x * c + z * s, Z = -x * s + z * c;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const Y = y * ct - Z * st; Z = y * st + Z * ct;
    return [X, Y, Z];
  }
  function draw(){
    const w = cv.width, h = cv.height, R = Math.min(w, h) * .42, cx = w / 2, cy = h / 2;
    ctx.clearRect(0, 0, w, h);
    const fg = getComputedStyle(document.body).color;
    const gold = getComputedStyle(root).getPropertyValue("--gold"), blue = getComputedStyle(root).getPropertyValue("--blue");
    ctx.fillStyle = fg;
    for (const p of pts) { const [x, y, z] = proj(p); if (z < 0) continue; ctx.globalAlpha = z * .35; ctx.beginPath(); ctx.arc(cx + x * R, cy + y * R, 1.4 * devicePixelRatio, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    for (const m of marks) { const [x, y, z] = proj(m.v); if (z < 0) continue; ctx.fillStyle = m.p.kind === "study" ? gold : blue; ctx.globalAlpha = .4 + z * .6; ctx.beginPath(); ctx.arc(cx + x * R, cy + y * R, 4.5 * devicePixelRatio, 0, 7); ctx.fill(); }
    ctx.globalAlpha = 1;
    if (!reduced) { rot += .0025; requestAnimationFrame(draw); }
  }
  draw();
})();

// ---------- copy email ----------
$("#copyEmail").onclick = async e => {
  await navigator.clipboard.writeText("brandon.wong@student.nhlstenden.nl");
  e.target.textContent = "Copied ✓"; setTimeout(() => e.target.textContent = "Copy email", 1800);
};
