{
const S = window.SITE || {};
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fill = (q, html) => { const el = $(q); if (el) el.innerHTML = html; return el; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const page = document.body.dataset.page || "home";
const projects = S.projects || [];
const hasCamps = (S.campaigns || []).length > 0;
document.documentElement.classList.add("js");

/* ---------- header + footer (shared on every page) ---------- */
{
  const links = [["work", "work.html", "Work"]];
  if (hasCamps) links.push(["marketing", "marketing.html", "Marketing"]);
  links.push(["about", "about.html", "About"], ["experience", "experience.html", "Experience"]);
  const cur = page === "project" ? "work" : page;
  fill("#nav", `
    <a class="logo" href="index.html" aria-label="${esc(S.studio || S.fullName || S.name)}, home"><img src="assets/logo.svg" alt="" width="190" height="40"></a>
    <nav class="links" aria-label="Pages">
      ${links.map(([k, h, l]) => `<a href="${h}"${k === cur ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
      <a href="contact.html" class="pill"${cur === "contact" ? ' aria-current="page"' : ""}>Contact</a>
    </nav>
    <button class="menu" type="button" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>`);
  const nav = $("#nav"), btn = $(".menu");
  if (btn) btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  const social = (S.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
  fill("#foot", `
    <div class="foot-top">
      <img src="assets/logo-white.svg" alt="${esc(S.studio || S.fullName || S.name)}" class="foot-logo" width="190" height="41">
      <div class="foot-links">
        <a href="work.html">Work</a>${hasCamps ? '<a href="marketing.html">Marketing</a>' : ""}<a href="about.html">About</a><a href="experience.html">Experience</a><a href="contact.html">Contact</a>
      </div>
      <div class="foot-links">${social}</div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${esc(S.studio ? S.studio + " · " + S.fullName : S.fullName || S.name)} · ${esc(S.location)}</span><span>Made with care in Bangalore</span></div>`);
}

/* ---------- simple text fields ---------- */
$$("[data-f]").forEach(el => { if (S[el.dataset.f]) el.textContent = S[el.dataset.f]; });

/* ---------- marquee ---------- */
{
  const words = ["Packaging", "brand identity", "E-commerce images", "ad creative", "Emailers", "interactive", "Logos", "print"];
  const row = words.map(w => `<span>${esc(w)}</span>`).join("");
  fill("#track", row + row);
}

/* ---------- package mock-ups ---------- */
const mock = (p, big) => {
  const [a, b, c] = p.colors || ["#e5007d", "#ffe000", "#111"];
  const name = esc(p.mockName || p.title);
  const cls = big ? " big" : "";
  if (p.type === "can") return `<div class="can${cls}" style="--p:${esc(a)};--s:${esc(b)};--a:${esc(c)}"><span>${esc((p.mockName || p.title).split(" ")[0])}</span></div>`;
  if (p.type === "pouch") return `<div class="pouch${cls}" style="--p:${esc(a)};--s:${esc(b)}"><i></i>${name}</div>`;
  if (p.type === "poster") return `<div class="poster${cls}" style="--p:${esc(c)};--s:${esc(a)};--a:${esc(b)}"><b></b><b></b><span>${name}</span></div>`;
  const dark = ["#111111", "#111", "#000000", "#000"].includes(a.toLowerCase());
  return `<div class="mbox${cls}" style="--a:${esc(c)}">
    <div class="mf" style="background:${esc(a)};color:${dark ? "#fff" : "#111"}">${name}</div>
    <div class="ms" style="background:${esc(b)}"></div>
    <div class="ml" style="background:${esc(b)}"></div>
    <div class="mt" style="background:${esc(a)}"></div></div>`;
};
const tint = i => ["#EBE5DA", "#E6DED0", "#EFE9DF"][i % 3];
const card = (p, i) => `
  <a class="card rv" href="project.html?p=${encodeURIComponent(p.slug)}" data-cat="${esc(p.cat)}">
    <div class="shelf" style="--bgc:${tint(i)}">${(p.thumb || p.cover) ? `<img src="${esc(p.thumb || p.cover)}" alt="${esc(p.title)}" loading="lazy">` : mock(p)}</div>
    <div class="card-body">
      <div class="card-top"><span class="cat">${esc(p.cat)}</span><h3>${esc(p.title)}</h3></div>
      <p>${esc(p.text)}</p>
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <span class="more">View project →</span>
    </div>
  </a>`;

/* home: featured work */
fill("#featured", projects.filter(p => p.featured !== false).slice(0, 3).map(card).join(""));

/* work page: all projects + filters */
if (fill("#projects", projects.map(card).join(""))) {
  const cats = ["All", ...new Set(projects.map(p => p.cat))];
  const box = fill("#filters", cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join(""));
  box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    box.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
    $$(".card").forEach(c => c.classList.toggle("hide", b.textContent !== "All" && c.dataset.cat !== b.textContent));
  });
  fill("#count", `${projects.length} projects`);
}

/* project page */
if (page === "project") {
  const slug = new URLSearchParams(location.search).get("p");
  const i = Math.max(0, projects.findIndex(p => p.slug === slug));
  const p = projects[i], next = projects[(i + 1) % projects.length];
  if (p) {
    document.title = `${p.title} — ${S.studio || S.fullName || S.name}`;
    fill("#pHero", `
      <div class="p-text">
        <a class="backlink" href="work.html">← All work</a>
        <span class="cat">${esc(p.cat)}</span>
        <h1>${esc(p.title)}</h1>
        <p class="p-sub">${esc(p.subtitle || p.text)}</p>
        <dl class="facts-row">
          ${p.client ? `<div><dt>Client</dt><dd>${esc(p.client)}</dd></div>` : ""}
          ${p.year ? `<div><dt>Year</dt><dd>${esc(p.year)}</dd></div>` : ""}
          ${p.role ? `<div><dt>My role</dt><dd>${esc(p.role)}</dd></div>` : ""}
          <div><dt>Deliverables</dt><dd>${(p.tags || []).map(esc).join(", ")}</dd></div>
        </dl>
      </div>
      <div class="p-pic" style="--bgc:${tint(i)}">${(p.cover || p.thumb) ? `<img src="${esc(p.cover || p.thumb)}" alt="${esc(p.title)}">` : mock(p, true)}</div>`);
    const secs = p.sections && p.sections.length ? p.sections : [{ h: "Overview", text: p.text }];
    const viewer = p.emailer ? `
      <div class="viewer rv">
        <div class="vbar">
          <div class="seg" role="group" aria-label="Preview size"><button type="button" data-w="390" aria-pressed="true">Phone</button><button type="button" data-w="700" aria-pressed="false">Desktop</button></div>
          <span class="vnote">${p.kind === "Interactive" ? "Live and playable." : "Live preview."} Links are switched off.</span>
          <a class="btn" href="${esc(p.emailer)}" target="_blank" rel="noopener">Open full screen ↗</a>
        </div>
        <div class="vstage"><div class="device" style="--vw:390px"><iframe src="${esc(p.emailer)}" title="${esc(p.title)}, live preview" sandbox="allow-scripts" loading="lazy" referrerpolicy="no-referrer"></iframe></div></div>
      </div>` : "";
    fill("#pBody", viewer + secs.map(s => `<section class="p-sec rv"><h2>${esc(s.h)}</h2><div>${String(s.text).split(/\n+/).map(t => `<p>${esc(t)}</p>`).join("")}</div></section>`).join(""));
    const seg = $(".seg");
    if (seg) seg.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      $(".device").style.setProperty("--vw", b.dataset.w + "px");
      $(".device").classList.toggle("wide", b.dataset.w !== "390");
    });
    const gal = fill("#pGallery", (p.gallery || []).filter(g => (g.src || g) !== p.cover).map((g, k) => `<figure class="rv"><a href="${esc(g.src || g)}" target="_blank" rel="noopener"><img src="${esc(g.src || g)}" alt="${esc(g.alt || `${p.title}, image ${k + 2}`)}" loading="lazy"></a>${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join(""));
    if (gal) gal.classList.add("c" + (p.cols || 2));
    if (p.behance) fill("#pLink", `<a class="btn" href="${esc(p.behance)}" target="_blank" rel="noopener">See the full project on Behance ↗</a>`);
    fill("#pNext", `<a href="project.html?p=${encodeURIComponent(next.slug)}"><span>Next project</span><strong>${esc(next.title)} →</strong></a>`);
  }
}

/* card tilt */
if (!calm && matchMedia("(hover: hover)").matches) {
  $$(".card").forEach(c => {
    c.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 8}deg) translateY(-4px)`;
    });
    c.addEventListener("pointerleave", () => c.style.transform = "");
  });
}

/* ---------- campaigns ---------- */
const fmt = (m, v) => (m.pre || "") + v.toLocaleString("en-IN", { minimumFractionDigits: m.d || 0, maximumFractionDigits: m.d || 0 }) + (m.suf || "");
fill("#campaigns", (S.campaigns || []).map(c => {
  const max = Math.max(...(c.trend || [1]));
  return `<article class="camp rv">
    <div class="camp-top"><span class="plat ${/google/i.test(c.platform) ? "g" : ""}">${esc(c.platform)}</span><span class="goal">Goal: ${esc(c.goal)}</span></div>
    <h3>${esc(c.client)}</h3>
    <div class="nums">${c.metrics.map((m, i) => `<div><b data-i="${i}">${esc(fmt(m, m.v))}</b><span>${esc(m.l)}</span></div>`).join("")}</div>
    <div class="bars">${(c.trend || []).map(t => `<i style="--h:${(t / max * 100).toFixed(0)}%"></i>`).join("")}</div>
  </article>`;
}).join(""));

/* ---------- about ---------- */
fill("#aboutText", (S.about || []).map(p => `<p>${esc(p)}</p>`).join(""));
fill("#process", (S.process || []).map(p => `<li><b>${esc(p.step)}.</b> ${esc(p.text)}</li>`).join(""));
fill("#skills", (S.skills || []).map((s, i) => `<div class="sw rv"><i style="--sw:${esc(s.color)}"></i><div><b>SBT ${101 + i * 7} C</b><span>${esc(s.name)}</span></div></div>`).join(""));

/* ---------- experience ---------- */
const tl = list => (list || []).map(x => `<li class="rv"><span class="when">${esc(x.when)}</span><div><h3>${esc(x.what)}</h3><span class="where">${esc(x.where)}</span>${x.text ? `<p>${esc(x.text)}</p>` : ""}</div></li>`).join("");
fill("#exp", tl(S.experience));
if (fill("#edu", tl(S.education)) && !(S.education || []).length) { $("#eduCol").remove(); $(".cols").classList.add("one"); }

/* ---------- contact ---------- */
if ($("#social")) {
  const mail = $("#mail");
  if (!S.email) $("#mailrow").remove();
  else {
    mail.textContent = S.email; mail.href = "mailto:" + S.email;
    $("#copy").addEventListener("click", async e => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(S.email); b.textContent = "Copied ✓"; } catch { b.textContent = "Select and copy above"; }
      setTimeout(() => b.textContent = "Copy email", 2000);
    });
  }
  if (S.phone) { const p = $("#phone"); p.hidden = false; p.textContent = "Phone: " + S.phone; }
  const links = [...(S.links || [])];
  if (S.resume) links.push({ label: "Download resume", url: S.resume });
  fill("#social", links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join(""));
}

/* ---------- reveal on scroll + count-up ---------- */
{
  const countUp = cardEl => {
    if (calm) return;
    const c = S.campaigns[$$(".camp").indexOf(cardEl)]; if (!c) return;
    cardEl.querySelectorAll(".bars i").forEach((b, i) => { b.style.transform = "scaleY(0)"; setTimeout(() => b.style.transform = "", 80 * i + 50); });
    const t0 = performance.now();
    const step = now => {
      const k = Math.min(1, (now - t0) / 1200), e = 1 - (1 - k) ** 3;
      cardEl.querySelectorAll(".nums b").forEach(el => { const m = c.metrics[el.dataset.i]; el.textContent = fmt(m, m.v * e); });
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = "IntersectionObserver" in window && !calm ? new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    en.target.classList.add("in");
    if (en.target.classList.contains("camp")) countUp(en.target);
    io.unobserve(en.target);
  }), { threshold: .12 }) : null;
  $$(".rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));
}

/* ---------- hero: floating work stack ---------- */
if ($("#stackIn")) {
  const pick = (S.heroStack || []).map(sl => projects.find(p => p.slug === sl)).filter(Boolean);
  const list = (pick.length ? pick : projects.filter(p => p.thumb)).slice(0, 5);
  const pos = [["0%", "6%", "-9deg", 30], ["40%", "0%", "7deg", 10], ["20%", "32%", "-3deg", 130], ["42%", "60%", "6deg", 80], ["2%", "64%", "-5deg", 50]];
  fill("#stackIn", list.map((p, i) => { const [x, y, r, z] = pos[i];
    return `<a class="st" href="project.html?p=${encodeURIComponent(p.slug)}" style="--i:${i};--x:${x};--y:${y};--r:${r};--z:${z}px;z-index:${z}"><div class="st-f"><img src="${esc(p.thumb || p.cover)}" alt="${esc(p.title)}"></div><span>${esc(p.title)}</span></a>`; }).join(""));
  const hero = $(".hero"), inner = $("#stackIn");
  if (!calm && matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointermove", e => {
      const r = $("#stack").getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      inner.style.setProperty("--ry", (x * 14).toFixed(2) + "deg"); inner.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg");
    });
    hero.addEventListener("pointerleave", () => { inner.style.setProperty("--ry", "0deg"); inner.style.setProperty("--rx", "0deg"); });
  }
}
}
