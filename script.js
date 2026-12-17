{
const S = window.SITE || {};
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* fill: skip when the HTML already holds the same content (tools/prerender.js bakes it in), so nothing reloads or jumps */
const tpl = document.createElement("template");
const same = (el, html) => { tpl.innerHTML = html; return tpl.innerHTML === el.innerHTML; };
const fill = (q, html) => { const el = $(q); if (el && !same(el, html)) el.innerHTML = html; return el; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const page = document.body.dataset.page || "home";
const projects = S.projects || [];
const hasCamps = (S.campaigns || []).length > 0;
/* images: serve the WebP copy (and a 600px card size) made by tools/make_webp.py */
const absu = s => s && !/^(https?:|\/)/.test(s) ? "/" + s : s;
const webp = s => /^\/?images\/.+\.jpe?g$/i.test(s || "") ? absu(s).replace(/\.jpe?g$/i, ".webp") : absu(s);
const imgAttrs = (p, sizes) => {
  const t = p.thumb || p.cover, w = webp(t);
  return /^\/images\/thumbs\/.+\.webp$/.test(w) ? `src="${esc(w)}" srcset="${esc(w.replace(/\.webp$/, "-600.webp"))} 600w, ${esc(w.replace(/\.webp$/, "-900.webp"))} 900w, ${esc(w)} 1200w" sizes="${sizes}" width="1200" height="800"` : `src="${esc(w)}"`;
};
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
    <button class="theme" type="button" aria-label="Switch to dark mode"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button>
    <button class="menu" type="button" aria-expanded="false" aria-label="Menu"><i></i><i></i></button>`);
  /* dark mode toggle: the choice is saved, and a tiny script in each page's head applies it before paint */
  const root = document.documentElement, tbtn = $(".theme"), tmeta = $('meta[name="theme-color"]');
  const setTheme = (t, anim) => {
    if (anim && !calm) { root.classList.add("theme-anim"); setTimeout(() => root.classList.remove("theme-anim"), 400); }
    if (t === "dark") root.dataset.theme = "dark"; else delete root.dataset.theme;
    const logo = $(".logo img"); if (logo) logo.src = t === "dark" ? "/assets/logo-white.svg" : "/assets/logo.svg";
    if (tmeta) tmeta.content = t === "dark" ? "#141413" : "#F4F0E8";
    if (tbtn) tbtn.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
  };
  setTheme(root.dataset.theme === "dark" ? "dark" : "light");
  if (tbtn) tbtn.addEventListener("click", () => {
    const t = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", t); } catch (e) {}
    setTheme(t, true); track("theme_toggle", { theme: t });
  });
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
  <a class="card rv" href="/project?p=${encodeURIComponent(p.slug)}" data-cat="${esc(p.cat)}"${p.film ? ` data-film="${esc(p.film.src)}"` : ""}>
    <div class="shelf${p.hoverImg ? " has-alt" : ""}" style="--bgc:${tint(i)}">${(p.thumb || p.cover) ? `<img ${imgAttrs(p, "(max-width: 700px) 92vw, 400px")} alt="" loading="${i < 3 ? "eager" : "lazy"}" decoding="async">` : mock(p)}${p.hoverImg ? `<img class="alt" ${imgAttrs({ thumb: p.hoverImg.src }, "(max-width: 700px) 92vw, 400px")} alt="" loading="lazy" decoding="async"><span class="alt-tag">${esc(p.hoverImg.label || "")}</span>` : ""}</div>
    <div class="card-body">
      <div class="card-top"><span class="cat">${esc(p.cat)}${p.pack3d ? '<span class="b3d">3D</span>' : ""}${p.film ? '<span class="b3d">Film</span>' : ""}</span><h3>${esc(p.title)}</h3></div>
      <p>${esc(p.text)}</p>
      <div class="tags">${(p.tags || []).map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <span class="more">View project →</span>
    </div>
  </a>`;

/* service pages: projects in that category */
document.querySelectorAll("div.grid[data-cat]").forEach(g => { const h = projects.filter(p => p.cat === g.dataset.cat).slice(0, 3).map(card).join(""); if (!same(g, h)) g.innerHTML = h; });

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

/* showreel: tall cut on phones, wide elsewhere; plays muted while on screen (not with reduced motion) */
$$(".reel-v").forEach(v => {
  const tall = matchMedia("(max-width: 700px)").matches;
  if (tall) { v.poster = v.dataset.tallPoster; v.width = 720; v.height = 1280; v.closest(".reel").classList.add("tall"); }
  const src = tall ? v.dataset.tall : v.dataset.wide;
  const play = $("[data-reel=play]", v.parentNode), sound = $("[data-reel=sound]", v.parentNode);
  let wanted = !calm, loaded = false;
  // Safari (iPhone especially) only autoplays when the video is muted as a property too, not just the attribute
  v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute("webkit-playsinline", "");
  const load = () => { if (!loaded) { loaded = true; v.src = src; v.load(); } };
  const big = document.createElement("button"); big.type = "button"; big.className = "reel-big"; big.hidden = true;
  big.setAttribute("aria-label", "Play the showreel"); big.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  v.parentNode.appendChild(big);
  big.hidden = wanted;
  big.addEventListener("click", () => { wanted = true; go(); });
  const sync = () => { play.textContent = v.paused ? "Play" : "Pause"; play.setAttribute("aria-pressed", !v.paused); big.hidden = !v.paused; };
  // if the browser blocks autoplay (low-power mode, in-app browsers), the big play button shows instead
  const go = () => { load(); const r = v.play(); if (r && r.then) r.then(sync, sync); else sync(); };
  v.addEventListener("play", sync); v.addEventListener("pause", sync);
  play.addEventListener("click", () => { if (v.paused) { wanted = true; go(); } else { wanted = false; v.pause(); } });
  v.addEventListener("click", () => play.click());
  sound.addEventListener("click", () => {
    v.muted = !v.muted; sound.textContent = v.muted ? "Sound on" : "Sound off"; sound.setAttribute("aria-pressed", !v.muted);
    if (!v.muted && v.paused) { wanted = true; go(); }
  });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && wanted) go(); else if (!e.isIntersecting && !v.paused) v.pause();
  }, { threshold: .35 }).observe(v);
});

/* 3D pack viewer (assets/pack3d.js): same markup on the home page, packaging page and project page */
function p3Html(slug) {
  return `<div class="p3 rv" data-pack="${esc(slug)}">
        <div class="p3-stage"><div class="p3-card" hidden aria-live="polite"></div></div>
        <div class="vbar p3-bar">
          <span class="vnote">Built from the print artwork. Drag to turn, tap a number for the design notes.</span>
          <button type="button" class="btn" data-p3="fold" aria-pressed="false">Unfold the carton</button>
          <button type="button" class="p3-reset" data-p3="reset">Reset view</button>
        </div>
      </div>`;
}
function mountP3() {
  const els = $$(".p3[data-pack]:not(.on)"); if (!els.length) return;
  const gl = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch (e) { return false; } })();
  els.forEach(el => {
    el.classList.add("on");
    const p = projects.find(x => x.slug === el.dataset.pack && x.pack3d);
    const box = el.closest(".p3-band") || el;
    if (!gl || !p) { box.remove(); return; }
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return; o.disconnect();
      import("/assets/pack3d.js?v=31").then(m => m.mount(el, p.pack3d)).catch(() => box.remove());
    }, { rootMargin: "400px" }).observe(el);
  });
}
mountP3();

/* vertical films (project pages): muted autoplay while on screen, unless reduced motion */
function mountFilm() {
  $$(".film-v:not(.on)").forEach(v => {
    v.classList.add("on");
    const bar = v.closest(".film"), play = $("[data-film=play]", bar), sound = $("[data-film=sound]", bar);
    let wanted = !calm, loaded = false;
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute("webkit-playsinline", "");
    const load = () => { if (!loaded) { loaded = true; v.src = v.dataset.src; v.load(); } };
    const big = document.createElement("button"); big.type = "button"; big.className = "reel-big"; big.hidden = wanted;
    big.setAttribute("aria-label", "Play the film"); big.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
    v.parentNode.appendChild(big);
    const sync = () => { play.textContent = v.paused ? "Play" : "Pause"; play.setAttribute("aria-pressed", !v.paused); big.hidden = !v.paused; };
    const go = () => { load(); const r = v.play(); if (r && r.then) r.then(sync, sync); else sync(); };
    big.addEventListener("click", () => { wanted = true; go(); });
    v.addEventListener("play", sync); v.addEventListener("pause", sync);
    play.addEventListener("click", () => { if (v.paused) { wanted = true; go(); } else { wanted = false; v.pause(); } });
    v.addEventListener("click", () => play.click());
    sound.addEventListener("click", () => {
      v.muted = !v.muted; sound.textContent = v.muted ? "Sound on" : "Sound off"; sound.setAttribute("aria-pressed", !v.muted);
      if (!v.muted && v.paused) { wanted = true; go(); }
    });
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && wanted) go(); else if (!e.isIntersecting && !v.paused) v.pause();
    }, { threshold: .35 }).observe(v);
  });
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
      <div class="p-pic" style="--bgc:${tint(i)}">${(p.cover || p.thumb) ? `<img src="${esc(webp(p.cover || p.thumb))}" alt="${esc(p.title)}" fetchpriority="high">` : mock(p, true)}</div>`);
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
    const pack = p.pack3d ? p3Html(p.slug) : "";
    const film = p.film ? `
      <div class="film rv">
        <div class="film-box"><video class="film-v" data-src="${esc(p.film.src)}" poster="${esc(p.film.poster)}" width="720" height="1280" preload="none" loop playsinline muted></video></div>
        <div class="vbar film-bar">
          <span class="vnote">${esc(p.film.note || "Plays silently while on screen.")}</span>
          <button type="button" class="btn" data-film="play" aria-pressed="false">Play</button>
          <button type="button" class="p3-reset" data-film="sound" aria-pressed="false">Sound on</button>
        </div>
      </div>` : "";
    fill("#pBody", pack + film + viewer + secs.map(s => `<section class="p-sec rv"><h2>${esc(s.h)}</h2><div>${String(s.text).split(/\n+/).map(t => `<p>${esc(t)}</p>`).join("")}${s.link ? `<p><a class="tlink" href="${esc(s.link.href)}">${esc(s.link.label)} →</a></p>` : ""}</div></section>`).join(""));
    const seg = $(".seg");
    if (seg) seg.addEventListener("click", e => {
      const b = e.target.closest("button"); if (!b) return;
      seg.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      $(".device").style.setProperty("--vw", b.dataset.w + "px");
      $(".device").classList.toggle("wide", b.dataset.w !== "390");
    });
    const gal = fill("#pGallery", (p.gallery || []).filter(g => (g.src || g) !== p.cover).map((g, k) => `<figure class="rv"><a href="${esc(g.src || g)}" target="_blank" rel="noopener"><img src="${esc(webp(g.src || g))}" decoding="async" alt="${esc(g.alt || `${p.title}, image ${k + 2}`)}" loading="lazy"></a>${g.caption ? `<figcaption>${esc(g.caption)}</figcaption>` : ""}</figure>`).join(""));
    if (gal) gal.classList.add("c" + (p.cols || 2));
    mountP3();
    mountFilm();
    if (p.behance) fill("#pLink", `<a class="btn" href="${esc(p.behance)}" target="_blank" rel="noopener">See the full project on Behance ↗</a>`);
    fill("#pNext", `<a href="/project?p=${encodeURIComponent(next.slug)}"><span>Next project</span><strong>${esc(next.title)} →</strong></a>`);
  }
}

/* film cards: hovering plays the film silently over the middle frame of the card image */
if (!calm && matchMedia("(hover: hover)").matches) {
  $$(".card[data-film]").forEach(c => {
    let v;
    c.addEventListener("pointerenter", () => {
      if (!v) {
        v = document.createElement("video");
        v.className = "card-film"; v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
        v.setAttribute("aria-hidden", "true"); v.src = c.dataset.film;
        $(".shelf", c).appendChild(v);
        v.addEventListener("playing", () => v.classList.add("on"));
      }
      const r = v.play(); if (r && r.catch) r.catch(() => {});
    });
    c.addEventListener("pointerleave", () => { if (v) { v.pause(); v.classList.remove("on"); } });
  });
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
fill("#steps", (S.steps || []).map(s => `<li class="rv"><h3>${esc(s.h)}</h3><p>${esc(s.text)}</p></li>`).join(""));

/* ---------- about ---------- */
fill("#aboutText", (S.about || []).map(p => `<p>${esc(p)}</p>`).join(""));
fill("#process", (S.process || []).map(p => `<li><b>${esc(p.step)}.</b> ${esc(p.text)}</li>`).join(""));
fill("#skills", (S.skills || []).map((s, i) => `<div class="sw rv"><i style="--sw:${esc(s.color)}"></i><div><b>SBT ${101 + i * 7} C</b><span>${esc(s.name)}</span></div></div>`).join(""));

/* ---------- brief form (contact page): builds an email, stores nothing ---------- */
const briefForm = $("#briefForm");
if (briefForm && S.email) {
  briefForm.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(briefForm), v = k => String(d.get(k) || "").trim(), msg = $("#briefMsg");
    if (!v("name") || !v("brand")) { msg.textContent = "Please add your name and brand."; (v("name") ? briefForm.brand : briefForm.name).focus(); return; }
    const needs = d.getAll("need");
    const lines = [
      `Name: ${v("name")}`, `Brand: ${v("brand")}`,
      `Needs: ${needs.length ? needs.join(", ") : "Not sure yet"}`,
      v("product") && `Product(s): ${v("product")}`,
      v("when") && `Timeline: ${v("when")}`,
      v("budget") && `Budget: ${v("budget")}`,
      v("notes") && `\n${v("notes")}`
    ].filter(Boolean);
    const subject = `Project brief: ${v("brand")}${needs.length ? " (" + needs.slice(0, 2).join(", ") + ")" : ""}`;
    track("brief_submit", { needs: needs.join("|") });
    location.href = `mailto:${S.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n") + "\n")}`;
    msg.textContent = `Your email app should open with the brief. If it doesn't, write to ${S.email}.`;
  });
} else if (briefForm) $("#brief").remove();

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
    return `<a class="st" href="/project?p=${encodeURIComponent(p.slug)}" style="--i:${i};--x:${x};--y:${y};--r:${r};--z:${z}px;z-index:${z}"><div class="st-f"><img ${imgAttrs(p, "(max-width: 700px) 60vw, 340px")}${i < 2 ? ' fetchpriority="high"' : ""} alt=""></div><span>${esc(p.title)}</span></a>`; }).join(""));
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
  const srcs = projects.map(p => p.thumb || p.cover).filter(Boolean).map(t => webp(t).replace(/(\/thumbs\/.+)\.webp$/, "$1-600.webp"));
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
    return { p, d, l: 8 + ((i * 37) % 84) + (rnd(i + 7) * 6 - 3), r: +(rnd(i + 3) * 14 - 7).toFixed(1), t0: (i / list.length) * .5, dur: .48 - (d - 1) * .12 };
  });
  fly.innerHTML = items.map(o => `<a class="af" href="/project?p=${encodeURIComponent(o.p.slug)}" style="--l:${o.l.toFixed(1)}%;--w:calc(${o.d.toFixed(2)} * var(--aw));--r:${o.r}deg;z-index:${Math.round(o.d * 40)}"><img ${imgAttrs(o.p, "(max-width: 700px) 45vw, 260px")} alt="" decoding="async"><span>${esc(o.p.title)}</span></a>`).join("");
  sec.style.setProperty("--aw", innerWidth < 700 ? "42vw" : "15vw");
  if (calm) sec.classList.add("calm");
  else {
    /* smoothed: progress eases toward the scroll position, so wheel steps don't make the images jump */
    const els = $$(".af", fly), pin = $(".archive-pin", sec);
    let hs = els.map(el => el.offsetHeight || 200), target = 0, cur = 0, raf = 0;
    const measure = () => {
      const r = sec.getBoundingClientRect(), ph = pin.clientHeight || innerHeight;
      target = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - ph)));
      return r.bottom > -200 && r.top < innerHeight + 200;
    };
    const paint = () => {
      const ph = pin.clientHeight || innerHeight;
      word.style.setProperty("--ws", (0.94 + cur * 0.1).toFixed(3));
      els.forEach((el, i) => {
        const o = items[i], h = hs[i];
        const t = Math.min(1, Math.max(0, (cur - o.t0) / o.dur));
        const y = ph * 1.05 - (ph * 1.1 + h) * t;
        el.style.transform = `translate3d(-50%,${y.toFixed(1)}px,0) rotate(${(o.r * (1 - t * 1.6)).toFixed(2)}deg)`;
      });
    };
    const loop = () => {
      cur += (target - cur) * .14;
      if (Math.abs(target - cur) < .0004) cur = target;
      paint();
      raf = cur !== target ? requestAnimationFrame(loop) : 0;
    };
    const ask = () => { if (measure() && !raf) raf = requestAnimationFrame(loop); };
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", () => { sec.style.setProperty("--aw", innerWidth < 700 ? "42vw" : "15vw"); hs = els.map(el => el.offsetHeight || 200); ask(); });
    $$("img", fly).forEach((im, i) => im.addEventListener("load", () => { hs[i] = els[i].offsetHeight || hs[i]; }, { once: true }));
    measure(); cur = target; paint();
  }
}


/* ---------- page transitions: tomato wipe + card-to-project morph ---------- */
{
  const crossDoc = "onpagereveal" in window;
  const wipe = document.createElement("div");
  wipe.className = "wipe"; wipe.setAttribute("aria-hidden", "true");
  wipe.innerHTML = '<img src="/assets/logo-white.svg" alt="" width="190" height="41">';
  document.body.appendChild(wipe);
  if (!calm && sessionStorage.getItem("wipe")) {
    sessionStorage.removeItem("wipe");
    wipe.classList.add("cover");
    requestAnimationFrame(() => requestAnimationFrame(() => {
      wipe.classList.add("go", "leave");
      setTimeout(() => wipe.className = "wipe", 560);
    }));
  }
  addEventListener("pageshow", e => { if (e.persisted) wipe.className = "wipe"; });
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if (calm || !a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== "_self" || a.hasAttribute("download")) return;
    const u = new URL(a.href, location.href);
    if (u.origin !== location.origin || /\.(pdf|jpe?g|png|zip)$/i.test(u.pathname) || u.pathname.startsWith("/emailers/")) return;
    if (u.pathname.replace(/(index)?(\.html)?$/, "") === location.pathname.replace(/(index)?(\.html)?$/, "") && u.search === location.search) return;
    const pic = a.matches(".card, .st, .af") && (a.querySelector(".shelf") || a);
    if (pic && crossDoc) { pic.style.viewTransitionName = "proj-pic"; return; }
    e.preventDefault();
    sessionStorage.setItem("wipe", "1");
    wipe.classList.add("go", "out");
    setTimeout(() => { location.href = a.href; }, 480);
  });
  addEventListener("pagehide", () => $$("[style*='view-transition-name']").forEach(el => el.style.viewTransitionName = ""));
}

/* ---------- custom cursor (mouse only) ---------- */
if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.documentElement.classList.add("has-cur");
  const c = document.createElement("div");
  c.className = "cur off"; c.setAttribute("aria-hidden", "true"); c.innerHTML = "<span>View</span>";
  document.body.appendChild(c);
  let tx = -100, ty = -100, x = -100, y = -100, moving = false;
  const loop = () => {
    x += (tx - x) * .22; y += (ty - y) * .22;
    c.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > .3) requestAnimationFrame(loop); else moving = false;
  };
  addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    tx = e.clientX; ty = e.clientY; c.classList.remove("off");
    if (!moving) { moving = true; requestAnimationFrame(loop); }
    const t = e.target;
    const view = t.closest && t.closest(".card, .st, .af");
    const link = !view && t.closest && t.closest("a, button, summary, [role=button], input, label");
    c.classList.toggle("view", !!view); c.classList.toggle("link", !!link);
  }, { passive: true });
  document.addEventListener("pointerleave", () => c.classList.add("off"));
  document.addEventListener("mouseout", e => { if (!e.relatedTarget || e.relatedTarget.tagName === "IFRAME") c.classList.add("off"); });
}

/* ---------- image ripple on work cards (WebGL) ---------- */
if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const cv = document.createElement("canvas"); cv.className = "rip";
  const gl = cv.getContext("webgl", { premultipliedAlpha: false, alpha: true });
  if (gl) {
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o; };
    const prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0,1);}"));
    gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, `precision mediump float;varying vec2 v;uniform sampler2D tex;uniform vec4 drops[8];uniform float now,asp,zoom;
      void main(){vec2 uv=(v-.5)/zoom+.5;vec2 off=vec2(0.);
        for(int i=0;i<8;i++){vec4 d=drops[i];float age=now-d.z;if(d.w<=0.||age<0.)continue;
          vec2 q=v-d.xy;q.x*=asp;float r=length(q);float w=sin(r*34.-age*9.)*exp(-age*1.6)*exp(-r*5.)*d.w;off+=normalize(q+1e-5)*w*.018;}
        float a=length(off)*6.;
        gl_FragColor=vec4(texture2D(tex,uv+off*1.2).r,texture2D(tex,uv+off).g,texture2D(tex,uv+off*.8).b,1.)+vec4(vec3(a*.08),0.);}`));
    gl.linkProgram(prog); gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]].forEach(([k, val]) => gl.texParameteri(gl.TEXTURE_2D, k, val));
    const U = n => gl.getUniformLocation(prog, n), uDrops = U("drops"), uNow = U("now"), uAsp = U("asp"), uZoom = U("zoom");
    let cur = null, drops = [], raf = 0, t0 = performance.now(), last = null, zoom = 1;
    const now = () => (performance.now() - t0) / 1000;
    const frame = () => {
      if (!cur) { raf = 0; return; }
      const flat = new Float32Array(32); drops = drops.filter(d => now() - d[2] < 3).slice(-8);
      drops.forEach((d, i) => flat.set(d, i * 4));
      zoom += (1.04 - zoom) * .08;
      gl.uniform4fv(uDrops, flat); gl.uniform1f(uNow, now()); gl.uniform1f(uZoom, zoom);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      raf = requestAnimationFrame(frame);
    };
    const enter = shelf => {
      const img = shelf.querySelector("img");
      if (!img || !img.complete || !img.naturalWidth) return;
      cur = shelf; drops = []; last = null; zoom = 1;
      const r = shelf.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
      gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(uAsp, r.width / r.height);
      try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); } catch (err) { cur = null; return; }
      shelf.appendChild(cv); shelf.classList.add("rippling");
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const leave = () => { if (cur) cur.classList.remove("rippling"); cur = null; };
    document.addEventListener("pointerover", e => {
      const shelf = e.target.closest && e.target.closest(".card .shelf");
      if (shelf && shelf !== cur) enter(shelf); else if (!shelf && cur) leave();
    });
    document.addEventListener("pointermove", e => {
      if (!cur) return;
      const r = cur.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      if (x < 0 || y < 0 || x > 1 || y > 1) return leave();
      if (!last || Math.hypot((x - last[0]) * r.width, (y - last[1]) * r.height) > 40) { drops.push([x, y, now(), 1]); last = [x, y]; }
    }, { passive: true });
    addEventListener("scroll", () => cur && leave(), { passive: true });
  }
}


/* ---------- about: skills and tools fall into a box (matter.js, loaded only here) ---------- */
if ($("#pit") && !calm) {
  const pit = $("#pit"), skills = S.skills || [], tools = S.tools || [];
  const lum = h => { const n = parseInt(h.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const start = () => {
    const { Engine, Runner, Bodies, Body, Composite, Constraint, Events } = window.Matter;
    pit.hidden = false; $(".pit-hint").hidden = false; $("#skills").hidden = true;
    const items = [...skills.map(s => ({ t: s.name, bg: s.color })), ...tools.map(t => ({ t, tool: true }))]
      .map((o, i) => ({ o, k: (i * 7) % (skills.length + tools.length) })).sort((a, b) => a.k - b.k).map(x => x.o);
    pit.innerHTML = items.map(o => o.tool ? `<span class="tile tool">${esc(o.t)}</span>`
      : `<span class="tile" style="--bgt:${esc(o.bg)};--fgt:${lum(o.bg) > .4 ? "#141414" : "#F4F0E8"}">${esc(o.t)}</span>`).join("");
    const els = $$(".tile", pit), engine = Engine.create({ gravity: { y: 1.1 }, positionIterations: 10, velocityIterations: 8 }), world = engine.world;
    let W = pit.clientWidth, H = pit.clientHeight;
    const wallOpts = { isStatic: true, render: { visible: false } };
    let walls = [];
    const makeWalls = () => {
      Composite.remove(world, walls);
      const T = 400; walls = [Bodies.rectangle(W / 2, H + T / 2, W + T * 2, T, wallOpts), Bodies.rectangle(-T / 2, H / 2 - H, T, H * 4, wallOpts), Bodies.rectangle(W + T / 2, H / 2 - H, T, H * 4, wallOpts)];
      Composite.add(world, walls);
    };
    makeWalls();
    const bodies = els.map((el, i) => {
      const w = el.offsetWidth, h = el.offsetHeight;
      const b = Bodies.rectangle(Math.min(W - w / 2 - 4, Math.max(w / 2 + 4, Math.random() * W)), -h - i * 70, w, h,
        { chamfer: { radius: h / 2 }, restitution: .35, friction: .4, frictionAir: .012, angle: (Math.random() - .5) * .8 });
      b.el = el; b.w = w; b.h = h; return b;
    });
    Composite.add(world, bodies);
    const draw = () => bodies.forEach(b => {
      b.el.style.transform = `translate3d(${(b.position.x - b.w / 2).toFixed(1)}px,${(b.position.y - b.h / 2).toFixed(1)}px,0) rotate(${b.angle.toFixed(3)}rad)`;
      if (b.position.y > -b.h) b.el.classList.add("on");
    });
    Events.on(engine, "afterUpdate", () => {
      bodies.forEach(b => { const r = Math.min(b.w, b.h) / 2, x = Math.min(W - r, Math.max(r, b.position.x)), y = Math.min(H - r, b.position.y);
        if (x !== b.position.x || y !== b.position.y) { Body.setPosition(b, { x, y }); Body.setVelocity(b, { x: b.velocity.x * -.3, y: Math.min(b.velocity.y, 0) }); } });
      draw();
    });
    const runner = Runner.create();
    let running = false;
    const run = on => { if (on && !running) Runner.run(runner, engine); if (!on && running) Runner.stop(runner); running = on; };
    new IntersectionObserver(es => run(es[0].isIntersecting)).observe(pit);
    // drag and throw with mouse or finger (only on a tile, so the page still scrolls)
    let grab = null;
    const pt = e => { const r = pit.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    pit.addEventListener("pointerdown", e => {
      const el = e.target.closest(".tile"); if (!el) return;
      const b = bodies.find(x => x.el === el), p = pt(e);
      grab = Constraint.create({ pointA: p, bodyB: b, pointB: { x: p.x - b.position.x, y: p.y - b.position.y }, stiffness: .2, damping: .1, length: 0 });
      Composite.add(world, grab); el.setPointerCapture(e.pointerId); e.preventDefault();
      track("toolkit_grab", { item: el.textContent });
    });
    pit.addEventListener("pointermove", e => { if (grab) grab.pointA = pt(e); });
    const drop = () => { if (grab) { Composite.remove(world, grab); grab = null; } };
    pit.addEventListener("pointerup", drop); pit.addEventListener("pointercancel", drop);
    let rt;
    addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => {
      W = pit.clientWidth; H = pit.clientHeight; makeWalls();
      bodies.forEach(b => { if (b.position.x > W - b.w / 2) Body.setPosition(b, { x: W - b.w / 2 - 4, y: b.position.y }); });
    }, 150); });
  };
  const load = () => {
    if (window.Matter) return start();
    const sc = document.createElement("script"); sc.src = "/assets/vendor/matter-0.20.0.min.js"; sc.onload = start; document.head.appendChild(sc);
  };
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); load(); } }, { rootMargin: "300px" });
    io.observe($("#skills"));
  } else load();
}

}
