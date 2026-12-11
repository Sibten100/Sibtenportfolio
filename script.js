{
const S = window.SITE || {};
const $ = (q, el = document) => el.querySelector(q);
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");

/* simple text fields */
document.querySelectorAll("[data-f]").forEach(el => { if (S[el.dataset.f]) el.textContent = S[el.dataset.f]; });
if (S.fullName || S.name) document.title = `${S.fullName || S.name} — Packaging designer`;
if (S.SAMPLE) document.querySelectorAll(".sample").forEach(el => el.hidden = false);
$("#year").textContent = new Date().getFullYear();

/* barcode on the back of the box */
{
  let seed = 7, html = "";
  for (let i = 0; i < 34; i++) { seed = seed * 16807 % 2147483647; html += `<i style="width:${1 + seed % 3}px"></i>`; }
  $("#barcode").innerHTML = html;
}

/* marquee */
{
  const words = ["Packaging design", "Dielines", "Brand identity", "Cartons", "Labels", "Print files", "Campaign creative", "Pitch decks", "Shelf research"];
  const row = words.map(w => `<span>${esc(w)}</span>`).join("");
  $("#track").innerHTML = row + row;
}

/* projects */
const mock = p => {
  const [a, b, c] = p.colors || ["#e5007d", "#ffe000", "#111"];
  const name = esc(p.title);
  if (p.type === "can") return `<div class="can" style="--p:${esc(a)};--s:${esc(b)};--a:${esc(c)}"><span>${esc(p.title.split(" ")[0])}</span></div>`;
  if (p.type === "pouch") return `<div class="pouch" style="--p:${esc(a)};--s:${esc(b)}"><i></i>${name}</div>`;
  if (p.type === "poster") return `<div class="poster" style="--p:${esc(c)};--s:${esc(a)};--a:${esc(b)}"><b></b><b></b><span>${name}</span></div>`;
  const txt = a.toLowerCase() === "#111111" || a.toLowerCase() === "#111" ? "#fff" : "#111";
  return `<div class="mbox" style="--a:${esc(c)}">
    <div class="mf" style="background:${esc(a)};color:${txt}">${name}</div>
    <div class="ms" style="background:${esc(b)}"></div>
    <div class="ml" style="background:${esc(b)}"></div>
    <div class="mt" style="background:${esc(a)}"></div></div>`;
};
const bgFor = i => ["#fff3a3", "#ffd1e8", "#c9efff"][i % 3];
const projects = S.projects || [];
$("#projects").innerHTML = projects.map((p, i) => `
  <article class="card rv" data-cat="${esc(p.cat)}">
    <div class="shelf" style="--bgc:${bgFor(i)}">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy">` : mock(p)}</div>
    <div class="card-body">
      <div class="card-top"><h3>${esc(p.title)}</h3><span class="cat">${esc(p.cat)}</span></div>
      <p>${esc(p.text)}</p>
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
    </div>
  </article>`).join("");

/* filters */
{
  const cats = ["All", ...new Set(projects.map(p => p.cat))];
  const box = $("#filters");
  box.innerHTML = cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
  box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    const c = b.textContent;
    document.querySelectorAll(".card").forEach(card => card.classList.toggle("hide", c !== "All" && card.dataset.cat !== c));
  });
}

/* card tilt */
if (!calm && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => card.style.transform = "");
  });
}

/* campaigns */
const fmt = (m, v) => (m.pre || "") + v.toLocaleString("en-IN", { minimumFractionDigits: m.d || 0, maximumFractionDigits: m.d || 0 }) + (m.suf || "");
$("#campaigns").innerHTML = (S.campaigns || []).map(c => {
  const max = Math.max(...(c.trend || [1]));
  return `<article class="camp rv">
    <div class="camp-top"><span class="plat ${/google/i.test(c.platform) ? "g" : ""}">${esc(c.platform)}</span><span class="goal">Goal: ${esc(c.goal)}</span></div>
    <h3>${esc(c.client)}</h3>
    <div class="nums">${c.metrics.map((m, i) => `<div><b data-i="${i}">${esc(fmt(m, m.v))}</b><span>${esc(m.l)}</span></div>`).join("")}</div>
    <div class="bars" aria-label="Results trend over the campaign">${(c.trend || []).map(t => `<i style="--h:${(t / max * 100).toFixed(0)}%"></i>`).join("")}</div>
  </article>`;
}).join("");

if (!(S.campaigns || []).length) { $("#marketing").remove(); $("#mkLink").remove(); }

/* about + skills */
$("#aboutText").innerHTML = (S.about || []).map(p => `<p>${esc(p)}</p>`).join("");
$("#process").innerHTML = (S.process || []).map(p => `<li><b>${esc(p.step)}.</b> ${esc(p.text)}</li>`).join("");
$("#skills").innerHTML = (S.skills || []).map((s, i) => `
  <div class="sw rv"><i style="--sw:${esc(s.color)}"></i><div><b>SBT ${String(101 + i * 7)} C</b><span>${esc(s.name)}</span></div></div>`).join("");

/* timeline */
const tl = list => (list || []).map(x => `<li class="rv"><span class="when">${esc(x.when)}</span><div><h3>${esc(x.what)}</h3><span class="where">${esc(x.where)}</span>${x.text ? `<p>${esc(x.text)}</p>` : ""}</div></li>`).join("");
$("#exp").innerHTML = tl(S.experience);
$("#edu").innerHTML = tl(S.education);
if (!(S.education || []).length) { $("#eduCol").remove(); $(".cols").classList.add("one"); }

/* contact */
{
  const mail = $("#mail");
  if (!S.email) $("#mailrow").remove();
  mail.textContent = S.email || "";
  mail.href = "mailto:" + (S.email || "");
  if (S.email) $("#copy").addEventListener("click", async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(S.email); b.textContent = "Copied ✓"; }
    catch { b.textContent = "Select and copy above"; }
    setTimeout(() => b.textContent = "Copy email", 2000);
  });
  if (S.phone) { const p = $("#phone"); p.hidden = false; p.textContent = "Phone: " + S.phone; }
  const links = [...(S.links || [])];
  if (S.resume) links.push({ label: "Download resume", url: S.resume });
  $("#social").innerHTML = links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
}

/* reveal on scroll + count-up */
{
  const countUp = card => {
    if (calm) return;
    const ci = [...document.querySelectorAll(".camp")].indexOf(card);
    const c = S.campaigns[ci]; if (!c) return;
    card.querySelectorAll(".bars i").forEach((b, i) => { b.style.transform = "scaleY(0)"; setTimeout(() => b.style.transform = "", 80 * i + 50); });
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 1200), e = 1 - (1 - k) ** 3;
      card.querySelectorAll(".nums b").forEach(el => { const m = c.metrics[el.dataset.i]; el.textContent = fmt(m, m.v * e); });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.classList.contains("camp")) countUp(en.target);
    io.unobserve(en.target);
  }), { threshold: .15 }) : null;
  document.querySelectorAll(".rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));
  if (calm || !io) document.querySelectorAll(".rv").forEach(el => el.classList.add("in"));
}

/* 3D box: auto-spin, drag to spin with inertia */
{
  const box = $("#box"), stage = $("#stage");
  let rx = -14, ry = -32, vx = 0, vy = calm ? 0 : .25, drag = false, lx = 0, ly = 0, idle = 0;
  const auto = calm ? 0 : .25;
  const render = () => box.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  stage.addEventListener("pointerdown", e => { drag = true; lx = e.clientX; ly = e.clientY; vx = vy = 0; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
    vy = dx * .45; vx = -dy * .35; ry += vy; rx = Math.max(-60, Math.min(60, rx + vx)); render();
  });
  const end = () => { drag = false; idle = 0; };
  stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);
  stage.addEventListener("keydown", e => { if (e.key === "ArrowLeft") { ry -= 20; render(); } if (e.key === "ArrowRight") { ry += 20; render(); } });
  stage.tabIndex = 0;
  const loop = () => {
    if (!drag) {
      vy = vy * .95 + auto * .05; vx *= .92; idle++;
      ry += vy; rx += vx + (-14 - rx) * (idle > 60 ? .02 : 0);
      render();
    }
    requestAnimationFrame(loop);
  };
  render();
  if (!calm) requestAnimationFrame(loop);
}
}
