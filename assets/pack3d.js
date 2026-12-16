/* Interactive 3D pack viewer: a folding carton built from the dieline + a glass dropper bottle.
   Mounted by script.js when a project has `pack3d` in content.js. Units: 1 = 10 mm. */
import * as THREE from "./vendor/three/three.module.min.js";
import { OrbitControls } from "./vendor/three/OrbitControls.js";
import { RoomEnvironment } from "./vendor/three/RoomEnvironment.js";

export function mount(root, cfg) {
  const stage = root.querySelector(".p3-stage");
  const W = cfg.carton.w / 10, D = cfg.carton.d / 10, H = cfg.carton.h / 10, T = 0.03;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1;
  stage.prepend(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const bg = () => { scene.background = new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue("--bg2").trim() || "#EBE5DA"); dirty = true; };
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const sun = new THREE.DirectionalLight(0xffffff, 1.4); sun.position.set(-6, 14, 10); scene.add(sun);

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 200);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.enablePan = false;
  controls.minDistance = 9; controls.maxDistance = 60; controls.maxPolarAngle = Math.PI * 0.82;
  controls.autoRotate = !calm; controls.autoRotateSpeed = 0.8;
  controls.addEventListener("start", () => { controls.autoRotate = false; });
  let spun = false; // pause the idle spin while a pointer is over the stage, so the numbers are easy to hit
  stage.addEventListener("pointerenter", () => { if (controls.autoRotate) { spun = true; controls.autoRotate = false; } });
  stage.addEventListener("pointerleave", () => { if (spun && active < 0 && view === 1) controls.autoRotate = true; spun = false; });

  const loader = new THREE.TextureLoader();
  const tex = (name) => { const t = loader.load(cfg.dir + name, () => (dirty = true)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const inside = new THREE.MeshStandardMaterial({ color: 0xf1ede4, roughness: 0.9 });
  const printed = (name) => new THREE.MeshStandardMaterial({ map: tex(name), roughness: 0.62 });

  /* ----- carton: a chain of hinged panels, laid out exactly as the dieline ----- */
  const carton = new THREE.Group();
  const panels = {};
  // a panel whose bottom-left (or given anchor) sits at the hinge; mesh lies in the pivot's XY plane, print facing +Z
  function panel(name, w, h, img, ox, oy) {
    const g = new THREE.BoxGeometry(w, h, T);
    const m = new THREE.Mesh(g, [inside, inside, inside, inside, printed(img), inside]);
    m.position.set(ox, oy, -T / 2);
    m.userData = { w, h }; panels[name] = m; return m;
  }
  const hinge = (parent, x, y) => { const p = new THREE.Group(); p.position.set(x, y, 0); parent.add(p); return p; };

  const front = hinge(carton, 0, 0); front.add(panel("front", W, H, cfg.carton.front, 0, H / 2));
  const hL = hinge(front, -W / 2, 0); hL.add(panel("left", D, H, cfg.carton.left, -D / 2, H / 2));
  const hB = hinge(hL, -D, 0); hB.add(panel("back", W, H, cfg.carton.back, -W / 2, H / 2));
  const hR = hinge(front, W / 2, 0); hR.add(panel("right", D, H, cfg.carton.right, D / 2, H / 2));
  const hLid = hinge(front, 0, H); hLid.add(panel("lid", W, D, cfg.carton.lid, 0, D / 2));
  const hTuck = hinge(hLid, 0, D); hTuck.position.set(0, D - T * 3, -T); // tucks just inside the back wall when closed
  { const m = new THREE.Mesh(new THREE.PlaneGeometry(W, 1.2), new THREE.MeshStandardMaterial({ map: tex(cfg.carton.tuck), roughness: 0.62, alphaTest: 0.5, side: THREE.DoubleSide }));
    m.position.set(0, 0.6, 0); hTuck.add(m); }
  const hBase = hinge(hB, -W / 2, 0); hBase.add(panel("base", W, D, cfg.carton.base, 0, -D / 2));
  carton.position.z = D / 2; // front face sits at z = D/2 so the folded box is centred
  const cartonHolder = new THREE.Group(); cartonHolder.add(carton); scene.add(cartonHolder);

  let fold = 1; // 1 = folded box, 0 = flat dieline
  function setFold(f) {
    const a = (Math.PI / 2) * f;
    hL.rotation.y = -a; hB.rotation.y = -a; hR.rotation.y = a;
    hLid.rotation.x = -a; hTuck.rotation.x = -a; hBase.rotation.x = a;
    carton.position.z = (D / 2) * f;
  }
  setFold(1);

  /* ----- bottle: lathe-turned glass, amber oil, white collar and teat, clear label ----- */
  const bottle = new THREE.Group();
  const b = cfg.bottle, R = b.d / 20, BH = b.h / 10;
  const lathe = (pts, mat, seg = 72) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg), mat);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 1, roughness: 0.04, ior: 1.5, thickness: 0.6, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05 });
  bottle.add(lathe([[0, 0], [R - 0.15, 0], [R - 0.03, 0.06], [R, 0.25], [R, BH - 0.45], [R - 0.12, BH - 0.18], [R * 0.62, BH], [1.05, BH + 0.06], [1.0, BH + 0.35], [0, BH + 0.35]], glass));
  const oil = new THREE.MeshStandardMaterial({ color: 0xeab84a, roughness: 0.12, metalness: 0, emissive: 0x4a3000, emissiveIntensity: 0.2 });
  bottle.add(lathe([[0, 0.85], [R - 0.2, 0.85], [R - 0.2, BH - 0.6], [R * 0.55, BH - 0.38], [0, BH - 0.38]], oil));
  const white = new THREE.MeshStandardMaterial({ color: 0xfbfaf6, roughness: 0.35 });
  const c0 = BH + 0.05, cH = b.collar / 10, cr = b.collarD / 20;
  bottle.add(lathe([[0, c0], [cr - 0.06, c0], [cr, c0 + 0.08], [cr, c0 + cH - 0.12], [cr - 0.1, c0 + cH], [0, c0 + cH]], white));
  const t0 = c0 + cH, tr = b.teatD / 20, tH = b.teat / 10;
  const teat = []; for (let i = 0; i <= 16; i++) { const k = i / 16, y = t0 + k * tH; const r = k < 0.72 ? tr * (0.92 + 0.08 * Math.sin(k * 4)) : tr * Math.sqrt(Math.max(0, 1 - ((k - 0.72) / 0.28) ** 2)); teat.push([Math.max(r, 0.001), y]); }
  teat.push([0, t0 + tH]); teat.unshift([0, t0]);
  bottle.add(lathe(teat, white));
  const pip = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.12, BH - 0.4, 24), new THREE.MeshStandardMaterial({ color: 0xe8e2d0, roughness: 0.1, transparent: true, opacity: 0.55 }));
  pip.position.y = 0.95 + (BH - 0.4) / 2; bottle.add(pip);
  const lt = tex(b.label);
  const label = new THREE.Mesh(new THREE.CylinderGeometry(R + 0.012, R + 0.012, b.labelH / 10, 96, 1, true, -Math.PI / 2, Math.PI * 2),
    new THREE.MeshStandardMaterial({ map: lt, transparent: true, roughness: 0.3, depthWrite: false }));
  label.position.y = b.labelY / 10 + b.labelH / 20; label.renderOrder = 2; bottle.add(label);
  scene.add(bottle);

  /* soft contact shadows */
  const sh = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, "rgba(40,30,20,.42)"); g.addColorStop(1, "rgba(40,30,20,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new THREE.CanvasTexture(c); })();
  const shadow = (s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: sh, transparent: true, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.y = 0.005; return m; };
  const cShadow = shadow(W * 2.1); cartonHolder.add(cShadow);
  const bShadow = shadow(R * 3.6); bottle.add(bShadow);

  /* ----- layout + camera, animated between "pack" and "dieline" ----- */
  const gap = 1.6;
  const lay = (f) => {
    cartonHolder.position.x = THREE.MathUtils.lerp(W * 0.5, -(W / 2 + gap / 2) - 0.2, f);
    cartonHolder.rotation.y = THREE.MathUtils.lerp(0, 0.18, f);
    bottle.position.x = R + gap / 2 + 0.2; bottle.rotation.y = -0.2;
    const s = Math.max(0.0001, f); bottle.scale.setScalar(s); bottle.visible = f > 0.02;
    cShadow.material.opacity = f;
  };
  let view = 1, target = 1, dirty = true;
  // fit the scene's width to the stage, so narrow (phone) stages don't crop the carton
  const fit = (half, min) => {
    const aspect = Math.max(0.3, stage.clientWidth / Math.max(1, stage.clientHeight));
    return Math.max(min, half / (Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * aspect) + 3);
  };
  const frame = (v) => v === 1 ? { y: H * 0.48, dist: fit(7.6, 23) } : { y: H / 2 + 0.4, dist: fit(11.6, 40) };

  /* ----- hotspots ----- */
  const dots = cfg.hotspots.map((h, i) => {
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "p3-dot";
    btn.textContent = i + 1; btn.setAttribute("aria-label", `${i + 1}. ${h.title}`);
    btn.addEventListener("click", () => show(i)); stage.appendChild(btn); return btn;
  });
  const card = root.querySelector(".p3-card");
  let active = -1;
  function show(i) {
    active = active === i ? -1 : i;
    dots.forEach((d, k) => d.setAttribute("aria-pressed", k === active));
    if (active < 0) { card.hidden = true; return; }
    const h = cfg.hotspots[i]; card.hidden = false;
    card.innerHTML = `<span>${i + 1}</span><div><strong></strong><p></p></div>`;
    card.querySelector("strong").textContent = h.title; card.querySelector("p").textContent = h.text;
    controls.autoRotate = false; spun = false;
  }
  const ray = new THREE.Raycaster();
  const solid = [...Object.values(panels)]; bottle.children.forEach(o => { if (o.isMesh && o !== label && o !== pip && o !== bShadow) solid.push(o); });
  const P = new THREE.Vector3(), N = new THREE.Vector3(), C = new THREE.Vector3(), nm = new THREE.Matrix3();
  function hotspotWorld(h) {
    if (h.on === "bottle") {
      if (!bottle.visible || bottle.scale.x < 0.9) return null;
      const a = THREE.MathUtils.degToRad(h.a || 0);
      P.set(Math.sin(a) * (R + 0.05), h.y / 10, Math.cos(a) * (R + 0.05)); N.set(Math.sin(a), 0, Math.cos(a));
      bottle.localToWorld(P); N.applyMatrix3(nm.getNormalMatrix(bottle.matrixWorld)).normalize(); return true;
    }
    const m = panels[h.on]; const { w, h: ph } = m.userData;
    P.set((h.u - 0.5) * w, (h.v - 0.5) * ph, 0.02); m.localToWorld(P);
    N.set(0, 0, 1).applyMatrix3(nm.getNormalMatrix(m.matrixWorld)).normalize(); return true;
  }
  function placeDots() {
    const r = stage.getBoundingClientRect();
    cfg.hotspots.forEach((h, i) => {
      const ok = hotspotWorld(h);
      C.copy(camera.position).sub(P);
      let facing = ok && N.dot(C.normalize()) > 0.18;
      if (facing) { // hide numbers that another object stands in front of
        const dist = camera.position.distanceTo(P);
        ray.set(camera.position, P.clone().sub(camera.position).normalize());
        const hit = ray.intersectObjects(solid, false)[0];
        if (hit && hit.distance < dist - 0.1) facing = false;
      }
      const v = P.clone().project(camera);
      const d = dots[i];
      d.style.transform = `translate(${((v.x + 1) / 2) * r.width}px, ${((1 - v.y) / 2) * r.height}px) translate(-50%,-50%) scale(var(--s, 1))`;
      d.classList.toggle("off", !facing);
      d.tabIndex = facing ? 0 : -1;
    });
  }

  /* ----- buttons ----- */
  const btnFold = root.querySelector("[data-p3=fold]");
  btnFold.addEventListener("click", () => {
    target = target === 1 ? 0 : 1; controls.autoRotate = false;
    btnFold.textContent = target === 1 ? "Unfold the carton" : "Fold it back";
    btnFold.setAttribute("aria-pressed", target === 0);
    tweening = true;
  });
  root.querySelector("[data-p3=reset]").addEventListener("click", () => { reset(); });
  let tweening = false;
  function reset() {
    const f = frame(view < 0.5 ? 0 : 1); controls.target.set(0, f.y, 0);
    camera.position.set(f.dist * 0.42, f.y + f.dist * 0.2, f.dist * 0.88);
  }

  /* ----- size + loop ----- */
  function size() {
    const r = stage.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height; camera.updateProjectionMatrix(); dirty = true;
  }
  bg(); new MutationObserver(bg).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  new ResizeObserver(size).observe(stage); size(); lay(1); reset();

  const clock = new THREE.Clock();
  requestAnimationFrame(loop);
  function loop() {
    requestAnimationFrame(loop);
    const dt = Math.min(clock.getDelta(), 0.05);
    const box = stage.getBoundingClientRect(); // skip all work while the viewer is off screen
    if (box.bottom < 0 || box.top > innerHeight || !box.width) return;
    if (tweening) {
      const k = calm ? 1 : 1 - Math.pow(0.0025, dt);
      view += (target - view) * k;
      if (Math.abs(target - view) < 0.002) { view = target; tweening = false; }
      // the bottle steps aside first, then the carton unfolds (and the reverse on the way back)
      setFold(THREE.MathUtils.smoothstep(THREE.MathUtils.clamp(view * 1.6 - 0.3, 0, 1), 0, 1));
      lay(THREE.MathUtils.smoothstep(view, 0.55, 1));
      const a = frame(1), z = frame(0);
      controls.target.set(0, THREE.MathUtils.lerp(z.y, a.y, view), 0);
      const dist = THREE.MathUtils.lerp(z.dist, a.dist, view);
      const dir = camera.position.clone().sub(controls.target).normalize();
      if (target === 0) dir.lerp(new THREE.Vector3(0, 0.05, 1), k).normalize();
      const cur = camera.position.distanceTo(controls.target);
      camera.position.copy(controls.target).addScaledVector(dir, THREE.MathUtils.lerp(cur, dist, k));
      dirty = true;
    }
    if (controls.update(dt) || dirty || controls.autoRotate) { renderer.render(scene, camera); placeDots(); dirty = false; }
  }
  controls.addEventListener("change", () => (dirty = true));
  return { show };
}
