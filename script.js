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

/* ---------- Google Analytics (only when an ID is set in content.js) ---------- */
const track = (name, params) => { if (window.gtag) gtag("event", name, params || {}); };
if (/^G-[A-Z0-9]+$/.test(S.analytics || "")) {
  const g = document.createElement("script"); g.async = true; g.src = "https://www.googletagmanager.com/gtag/js?id=" + S.analytics; document.head.appendChild(g);
  window.dataLayer = window.dataLayer || []; window.gtag = function () { dataLayer.push(arguments); };
  gtag("js", new Date()); gtag("config", S.analytics);
}
if (/\.html$/.test(location.pathname) && location.protocol === "https:") history.replaceState(null, "", location.pathname.replace(/(index)?\.html$/, "") + location.search + location.hash);

/* ---------- header + footer (shared on every page) ---------- */
{
  const links = [["work", "/work", "Work"], ["services", "/services", "Services"], ["notes", "/notes", "Notes"]];
  if (hasCamps) links.push(["marketing", "/marketing", "Marketing"]);
  links.push(["about", "/about", "About"]);
  const cur = page === "project" ? "work" : page;
  fill("#nav", `
    <a class="logo" href="/"><img src="/assets/logo.svg" alt="${esc(S.studio || S.fullName || S.name)}, home" width="190" height="40"></a>
    <nav class="links" aria-label="Pages">
      ${links.map(([k, h, l]) => `<a href="${h}"${k === cur ? ' aria-current="page"' : ""}>${l}</a>`).join("")}
      <a href="/contact" class="pill"${cur === "contact" ? ' aria-current="page"' : ""}>Contact</a>
    </nav>
    <button class="menu" type="button" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>`);
  const nav = $("#nav"), btn = $(".menu");
  if (btn) btn.addEventListener("click", () => { const o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });

  const social = (S.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join("");
  fill("#foot", `
    <div class="foot-top">
      <img src="/assets/logo-white.svg" alt="${esc(S.studio || S.fullName || S.name)}" class="foot-logo" width="190" height="41">
      <div class="foot-links">
        <a href="/work">Work</a><a href="/services">Services</a>${hasCamps ? '<a href="/marketing">Marketing</a>' : ""}<a href="/notes">Notes</a><a href="/about">About</a><a href="/contact">Contact</a>
      </div>
      <div class="foot-links foot-svc">${(S.services || []).filter(v => v.page).map(v => `<a href="${esc(v.page)}">${esc(v.name)}</a>`).join("")}</div>
      <div class="foot-links">${social}${S.resume ? `<a href="${esc(S.resume)}" class="foot-cv" download>Download resume ↓</a>` : ""}</div>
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
  <a class="card rv" href="/project?p=${encodeURIComponent(p.slug)}" data-cat="${esc(p.cat)}">
    <div class="shelf" style="--bgc:${tint(i)}">${(p.thumb || p.cover) ? `<img src="${esc(p.thumb || p.cover)}" alt="${esc(p.title)}" loading="lazy">` : mock(p)}</div>
    <div class="card-body">
      <div class="card-top"><span class="cat">${esc(p.cat)}</span><h3>${esc(p.title)}</h3></div>
      <p>${esc(p.text)}</p>
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <span class="more">View project →</span>
    </div>
  </a>`;

/* service pages: projects in that category */
document.querySelectorAll("div.grid[data-cat]").forEach(g => { g.innerHTML = projects.filter(p => p.cat === g.dataset.cat).slice(0, 3).map(card).join(""); });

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
    const n = $$(".card:not(.hide)").length; fill("#count", `${n} project${n === 1 ? "" : "s"}`);
    history.replaceState(null, "", b.textContent === "All" ? location.pathname : "#" + encodeURIComponent(b.textContent));
  });
  fill("#count", `${projects.length} projects`);
  const want = decodeURIComponent(location.hash.slice(1));
  const btn = [...box.querySelectorAll("button")].find(b => b.textContent === want);
  if (btn) btn.click();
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
        <a class="backlink" href="/work">← All work</a>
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
    fill("#pNext", `<a href="/project?p=${encodeURIComponent(next.slug)}"><span>Next project</span><strong>${esc(next.title)} →</strong></a>`);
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

/* ---------- services ---------- */
fill("#svcs", (S.services || []).map((v, i) => `<a class="svc rv" href="${esc(v.page || "/work#" + encodeURIComponent(v.cat))}">
  <span class="svc-n">0${i + 1}</span><h3>${esc(v.name)}</h3><p>${esc(v.text)}</p>
  <ul>${(v.items || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul><span class="more">${v.page ? "Learn more" : "See the work"} →</span></a>`).join(""));
fill("#steps", (S.steps || []).map(s => `<li class="rv"><h4>${esc(s.h)}</h4><p>${esc(s.text)}</p></li>`).join(""));

/* ---------- about ---------- */
fill("#aboutText", (S.about || []).map(p => `<p>${esc(p)}</p>`).join(""));
fill("#process", (S.process || []).map(p => `<li><b>${esc(p.step)}.</b> ${esc(p.text)}</li>`).join(""));
fill("#skills", (S.skills || []).map((s, i) => `<div class="sw rv"><i style="--sw:${esc(s.color)}"></i><div><b>SBT ${101 + i * 7} C</b><span>${esc(s.name)}</span></div></div>`).join(""));

/* ---------- contact ---------- */
if ($("#social")) {
  const mail = $("#mail");
  if (!S.email) $("#mailrow").remove();
  else {
    mail.textContent = S.email; mail.href = "mailto:" + S.email;
    mail.addEventListener("click", () => track("email_click"));
    $("#copy").addEventListener("click", async e => {
      track("email_copy");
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
    return `<a class="st" href="/project?p=${encodeURIComponent(p.slug)}" style="--i:${i};--x:${x};--y:${y};--r:${r};--z:${z}px;z-index:${z}"><div class="st-f"><img src="${esc(p.thumb || p.cover)}" alt="${esc(p.title)}"></div><span>${esc(p.title)}</span></a>`; }).join(""));
  const hero = $(".hero"), inner = $("#stackIn");
  if (!calm && matchMedia("(hover: hover)").matches) {
    hero.addEventListener("pointermove", e => {
      const r = $("#stack").getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      inner.style.setProperty("--ry", (x * 14).toFixed(2) + "deg"); inner.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg");
    });
    hero.addEventListener("pointerleave", () => { inner.style.setProperty("--ry", "0deg"); inner.style.setProperty("--rx", "0deg"); });
  }
}

/* ---------- hero: rotating role word ---------- */
if ($("#rotWord")) {
  const words = S.heroRotate || [], w = $("#rotWord");
  if (calm || words.length < 2) { $(".role .rot").remove(); $(".role .vh").classList.remove("vh"); }
  else {
    let i = 0;
    const wait = ms => new Promise(r => setTimeout(r, ms));
    (async () => {
      for (;;) {
        await wait(1900);
        for (let t = w.textContent; t.length; t = t.slice(0, -1)) { w.textContent = t.slice(0, -1); await wait(38); }
        i = (i + 1) % words.length;
        for (let k = 1; k <= words[i].length; k++) { w.textContent = words[i].slice(0, k); await wait(70); }
      }
    })();
  }
}

/* ---------- hero: cursor photo trail ---------- */
if ($("#trail") && !calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const hero = $(".hero"), layer = $("#trail");
  const srcs = projects.map(p => p.thumb || p.cover).filter(Boolean);
  let n = 0, lx = -999, ly = -999, warm = false;
  hero.addEventListener("pointerenter", () => { if (warm) return; warm = true; srcs.forEach(s => { const im = new Image(); im.src = s; }); });
  hero.addEventListener("pointermove", e => {
    if (!srcs.length || e.target.closest("#stack, a, .btn")) return;
    const r = hero.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (Math.hypot(x - lx, y - ly) < 95) return;
    lx = x; ly = y;
    const im = document.createElement("img");
    im.src = srcs[n++ % srcs.length]; im.alt = "";
    im.style.cssText = `left:${x}px;top:${y}px;--r:${(Math.random() * 16 - 8).toFixed(1)}deg`;
    im.addEventListener("animationend", () => im.remove());
    layer.appendChild(im);
    while (layer.children.length > 14) layer.firstChild.remove();
  });
}

/* ---------- visual archive: images fly past on scroll ---------- */
if ($("#archiveFly")) {
  const sec = $("#archive"), fly = $("#archiveFly"), word = $(".archive-word");
  const list = projects.filter(p => p.thumb || p.cover);
  const rnd = k => { const x = Math.sin(k * 99.13) * 43758.5453; return x - Math.floor(x); };
  const items = list.map((p, i) => {
    const d = .7 + rnd(i + 1) * .6;
    return { p, d, l: 8 + ((i * 37) % 84) + (rnd(i + 7) * 6 - 3), r: (rnd(i + 3) * 14 - 7).toFixed(1), t0: (i / list.length) * .62, dur: .42 - (d - 1) * .2 };
  });
  fly.innerHTML = items.map(o => `<a class="af" href="/project?p=${encodeURIComponent(o.p.slug)}" style="--l:${o.l.toFixed(1)}%;--w:calc(${o.d.toFixed(2)} * var(--aw));--r:${o.r}deg;z-index:${Math.round(o.d * 40)}"><img src="${esc(o.p.thumb || o.p.cover)}" alt="${esc(o.p.title)}" loading="lazy"><span>${esc(o.p.title)}</span></a>`).join("");
  sec.style.setProperty("--aw", innerWidth < 700 ? "42vw" : "15vw");
  if (calm) sec.classList.add("calm");
  else {
    const els = $$(".af", fly); let ticking = false;
    const draw = () => {
      ticking = false;
      const r = sec.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      const prog = Math.min(1, Math.max(0, -r.top / (r.height - vh)));
      word.style.setProperty("--ws", (0.94 + prog * 0.1).toFixed(3));
      els.forEach((el, i) => {
        const o = items[i], h = el.offsetHeight || 200;
        const t = Math.min(1, Math.max(0, (prog - o.t0) / o.dur));
        const y = vh * 1.05 + (-h - vh * 0.05 - vh * 1.05) * t;
        el.style.transform = `translate3d(-50%,${y.toFixed(1)}px,0) rotate(${(o.r * (1 - t * 1.6)).toFixed(2)}deg)`;
      });
    };
    const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", () => { sec.style.setProperty("--aw", innerWidth < 700 ? "42vw" : "15vw"); ask(); });
    draw();
  }
}

}
