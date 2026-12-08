/**
 * 3d-resume-skill (V6 Pure-Code Optical GLSL Spatial Resume Template)
 * 100% Pure Code: Three.js + 5 Custom GLSL Shaders (ZERO Blender models, ZERO missing-media crashes!)
 * Works out of the box even with ZERO external images — drop optional media into public/media/ anytime.
 */
import * as THREE from "three";
import gsap from "gsap";
import Lenis from "lenis";

import { RESUME_DATA } from "./resumeData.js";
import {
  createStudioBackdropMaterial,
  createMorphingParticleField,
  createOpticalHeroSculpture,
  createKineticContourWave,
  createMilestoneBeacons,
  createObsidianMirrorPlane,
  createLiquidGalleryMaterial,
  createCapabilityConstellation,
  createPlatinumMonolithCard,
} from "./shadersV4.js";
import {
  drawCertificateToCanvas,
  createDesignBoardTexture,
  createProceduralWorkTexture,
  createCardFrontTexture,
  createCardBackTexture,
} from "./textures.js";
import { exportStandardPdfResume } from "./pdfExport.js";

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const invLerp = (a, b, v) => clamp((v - a) / (b - a), 0, 1);
const smoothstep = (a, b, v) => { const t = invLerp(a, b, v); return t * t * (3 - 2 * t); };

const canvas = document.getElementById("webgl-canvas");
const spatialSvg = document.getElementById("spatial-svg");
const navBtns = Array.from(document.querySelectorAll(".ed-nav-btn"));
const railInd = document.getElementById("rail-indicator");
const railCode = document.getElementById("rail-code");

const layers = [
  null,
  document.getElementById("layer-ch1"),
  document.getElementById("layer-ch2"),
  document.getElementById("layer-ch3"),
  document.getElementById("layer-ch4"),
  document.getElementById("layer-ch5"),
];
const ch1SatStage = document.getElementById("ch1-satellites");
const modeBtns = Array.from(document.querySelectorAll(".mode-btn"));
const ch2BeaconStage = document.getElementById("ch2-beacons");
const ch3XrayStage = document.getElementById("ch3-xray-stage");
const btnToggleXray = document.getElementById("btn-toggle-xray");
const projKicker = document.getElementById("proj-kicker");
const projTitle = document.getElementById("proj-title");
const projMetric = document.getElementById("proj-metric");
const projTabsWrap = document.getElementById("ch3-proj-tabs");
let projIdxBtns = [];
const vaultBar = document.getElementById("ch2-vault-bar");
const certModalTabs = document.getElementById("cert-modal-tabs");
const ch4OrbitStage = document.getElementById("ch4-orbit-nodes");
const ch4ProofPanel = document.getElementById("ch4-proof-panel");
const proofKicker = document.getElementById("proof-kicker");
const proofKpi = document.getElementById("proof-kpi");
const proofTitle = document.getElementById("proof-title");
const proofDesc = document.getElementById("proof-desc");
const proofTags = document.getElementById("proof-tags");
const starDrawer = document.getElementById("star-drawer");
const certModal = document.getElementById("cert-modal");
const certModalCanvas = document.getElementById("cert-modal-canvas");
const toastEl = document.getElementById("toast");
const toastText = document.getElementById("toast-text");

// Hydrate 100% of static HTML chrome dynamically from RESUME_DATA (Single Source of Truth!)
function hydrateResumeChrome() {
  const p = RESUME_DATA.profile || {};
  const edu = RESUME_DATA.education || {};
  const ji = p.jobIntent || {};
  const displayName = p.name || "RESUME";
  document.title = `${displayName} — 3D 空间交互个人简历`;

  const el = (id) => document.getElementById(id);
  if (el("brand-monogram")) el("brand-monogram").textContent = displayName.trim().slice(0, 1).toUpperCase();
  if (el("brand-word")) el("brand-word").textContent = displayName.toUpperCase();
  if (el("brand-pill")) {
    const shortSchool = (edu.school || p.school || "").replace(/职业技术学院$/, "职院");
    const shortDeg = (p.degree || "").replace(/计算机科学与技术\s*·\s*/, "计科");
    el("brand-pill").textContent = [shortSchool, shortDeg].filter(Boolean).join(" · ") || "3D 空间简历";
  }
  if (el("ch1-kicker")) el("ch1-kicker").textContent = `01 · 个人概览 · ${edu.school || p.school || ""}`;
  if (el("ch1-degree")) el("ch1-degree").textContent = p.degree || edu.major || "";
  if (el("ch1-sub")) el("ch1-sub").textContent = [p.role, p.handle ? `「${p.handle}」` : ""].filter(Boolean).join(" · ");
  if (el("ch2-kicker")) {
    const periods = (RESUME_DATA.milestones || []).map((m) => m.period).filter(Boolean);
    el("ch2-kicker").textContent = periods.length ? `02 · 教育背景与核心经历 · ${periods[0]} → ${periods[periods.length - 1]}` : "02 · 教育背景与核心经历";
  }
  if (el("ch5-intent-status")) el("ch5-intent-status").textContent = ji.status || p.status || "OPEN TO OFFERS";
  if (el("ch5-intent-roles")) el("ch5-intent-roles").textContent = (ji.targetRoles || []).join(" / ") || p.role || "";
  if (el("ch5-intent-cities")) el("ch5-intent-cities").textContent = ji.targetCities || p.location || "";
  if (el("ch5-intent-endorse")) el("ch5-intent-endorse").textContent = p.tagline || `${edu.school || ""} · ${p.degree || ""}`;
  if (el("ch5-intent-batch")) el("ch5-intent-batch").textContent = ji.batch || "随时可约面试 · 附标准 ATS PDF";
  if (el("btn-copy-wechat")) el("btn-copy-wechat").textContent = p.wechat ? `复制微信 · ${p.wechat}` : (p.email ? `复制邮箱 · ${p.email}` : "复制联系方式");

  // Dynamically generate Ch2 Vault & Cert Modal tabs from RESUME_DATA.certificates
  const certs = RESUME_DATA.certificates || [];
  if (vaultBar) {
    vaultBar.innerHTML = `<span class="vault-label">ARCHIVE VAULT · 原件核验</span>` +
      certs.map((c, i) => `<button class="vault-btn" data-cert="${i}">0${i + 1} ${(c.shortLabel || c.title || "").slice(0, 10)}</button>`).join("");
    vaultBar.querySelectorAll(".vault-btn").forEach((b) => b.addEventListener("click", () => openCertModal(Number(b.dataset.cert))));
    if (!certs.length) vaultBar.classList.add("hidden");
  }
  if (certModalTabs) {
    certModalTabs.innerHTML = certs.map((c, i) => `<button class="arc-tab" data-cert="${i}">0${i + 1} ${(c.shortLabel || c.title || "").slice(0, 6)}</button>`).join("");
    certModalTabs.querySelectorAll(".arc-tab").forEach((b) => b.addEventListener("click", () => openCertModal(Number(b.dataset.cert))));
  }
  if (!certs.length && el("btn-ch5-cert")) el("btn-ch5-cert").classList.add("hidden");

  // Dynamically generate Ch3 Project Selector Tabs from RESUME_DATA.projects
  const projs = RESUME_DATA.projects || [];
  if (projTabsWrap) {
    projTabsWrap.innerHTML = projs.map((pr, i) =>
      `<button class="ch3-idx${i === 0 ? " active" : ""}" data-pidx="${i}">${pr.index || `0${i + 1}`} ${(pr.shortTitle || pr.title || "").slice(0, 7)}</button>`
    ).join("");
    projIdxBtns = Array.from(projTabsWrap.querySelectorAll(".ch3-idx"));
    projIdxBtns.forEach((b) => b.addEventListener("click", () => selectProject(Number(b.dataset.pidx))));
  }
}
hydrateResumeChrome();

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 120);
camera.position.set(0, 0, 6.4);

function createLuxuryGlassEnv() {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x0b0d12);
  const addBar = (col, mult, w, h, pos, rot) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(mult), side: THREE.DoubleSide })
    );
    m.position.set(...pos); m.rotation.set(...rot); envScene.add(m);
  };
  addBar(0xffffff, 5.4, 20, 4.5, [-9, 10, 8],  [Math.PI * 0.25, Math.PI * 0.35, 0]);
  addBar(0xe4ecff, 4.0, 18, 6.0, [11, 5, 5],   [0, -Math.PI * 0.45, 0]);
  addBar(0xff5228, 3.6, 12, 3.5, [10, -4, -6], [-0.2, -Math.PI * 0.65, 0]);
  addBar(0xd8e0ec, 2.6, 22, 4.0, [0, 14, -8],  [Math.PI * 0.48, 0, 0]);
  addBar(0xffffff, 3.2, 14, 3.0, [0, -9, 8],   [-Math.PI * 0.35, 0, 0]);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(envScene, 0.03);
  pmrem.dispose();
  return rt.texture;
}
scene.environment = createLuxuryGlassEnv();

const backdropMat = createStudioBackdropMaterial();
scene.add(new THREE.Mesh(new THREE.SphereGeometry(48, 32, 24), backdropMat));
scene.add(new THREE.AmbientLight(0xdce4f0, 0.38));
const keyLight = new THREE.DirectionalLight(0xffffff, 2.45);
keyLight.position.set(-6, 8, 9);
scene.add(keyLight);
const warmRim = new THREE.DirectionalLight(0xff6b42, 1.45);
warmRim.position.set(8, -2, -5);
scene.add(warmRim);

function createRefractedHeroTypographyPlane() {
  const W = 2560, H = 1280;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");
  c.clearRect(0, 0, W, H);
  c.strokeStyle = "#2A303C";
  c.lineWidth = 3;
  for (let x = 224; x < W - 160; x += 256) { c.beginPath(); c.moveTo(x, 120); c.lineTo(x, H - 120); c.stroke(); }
  for (let y = 180; y < H - 120; y += 230) { c.beginPath(); c.moveTo(140, y); c.lineTo(W - 140, y); c.stroke(); }
  c.strokeStyle = "#5C6575";
  c.lineWidth = 4;
  [[224, 180], [W - 224, 180], [224, H - 180], [W - 224, H - 180]].forEach(([cx, cy]) => {
    c.beginPath(); c.moveTo(cx - 24, cy); c.lineTo(cx + 24, cy); c.stroke();
    c.beginPath(); c.moveTo(cx, cy - 24); c.lineTo(cx, cy + 24); c.stroke();
  });

  const displayName = (RESUME_DATA.profile.name || "RESUME").toUpperCase();
  const fontSize = displayName.length <= 6 ? 540 : Math.max(240, Math.floor(3000 / displayName.length));
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.fillStyle = "#F4F6FA";
  c.font = `900 ${fontSize}px "Noto Sans SC", "Microsoft YaHei UI", sans-serif`;
  c.fillText(displayName, W * 0.5, H * 0.45);

  c.fillStyle = "#FF3B1D";
  c.fillRect(W * 0.5 - 340, H * 0.71, 680, 9);
  c.fillStyle = "#C5CDD9";
  c.font = '700 48px "Cascadia Code", Consolas, monospace';
  c.fillText(RESUME_DATA.profile.degreeEn || "SPATIAL INTERACTIVE CURRICULUM VITAE", W * 0.5, H * 0.80);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.35, transparent: false, depthWrite: true });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 5.7), mat);
  mesh.position.set(0, 0.14, -2.15);
  return { mesh, mat };
}

const state = {
  chapterFloat: 1.0,
  targetChapter: 1.0,
  crystalMode: 0,
  crystalPulse: 0.0,
  activeMilestone: Math.max(0, RESUME_DATA.milestones.length - 1),
  activeProj: 0,
  projScrollOffset: 0,
  showXray: false,
  activeSkill: 0,
  constellationSpin: 0,
  isDragging3D: false,
  lastDragX: 0,
  cardFlipped: false,
  cardFlipAngle: 0,
  mouseX: 0,
  mouseY: 0,
  velocity: 0,
};

const refs = {
  heroType: null, crystal: null, particles: null, contourWave: null, beacons: null,
  mirrorFloor: null, geodesicWire: null, constellation: null, galleryGroup: null,
  galleryPlanes: [], platinumCard: null, clickables: [],
  satEls: [], beaconEls: [], orbitSkillEls: [], xrayEls: [],
};

const _projVec = new THREE.Vector3();
function projectToScreen(worldVec) {
  _projVec.copy(worldVec).project(camera);
  return { x: (_projVec.x * 0.5 + 0.5) * window.innerWidth, y: (-_projVec.y * 0.5 + 0.5) * window.innerHeight, z: _projVec.z };
}

function loadOptionalImage(src) {
  if (!src) return Promise.resolve(null);
  return new Promise((r) => {
    const im = new Image(); im.crossOrigin = "anonymous";
    im.onload = () => r(im); im.onerror = () => r(null); im.src = src;
  });
}
function loadOptionalTex(src) {
  if (!src) return Promise.resolve(null);
  return new Promise((r) => {
    new THREE.TextureLoader().load(src, (t) => {
      t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearFilter; t.magFilter = THREE.LinearFilter; r(t);
    }, undefined, () => r(null));
  });
}

async function initWorld() {
  const [avatarImg, sigImg] = await Promise.all([
    loadOptionalImage(RESUME_DATA.profile.avatar),
    loadOptionalImage(RESUME_DATA.profile.signature),
  ]);

  refs.heroType = createRefractedHeroTypographyPlane();
  scene.add(refs.heroType.mesh);

  refs.crystal = createOpticalHeroSculpture();
  refs.crystal.mesh.userData = { type: "crystal" };
  scene.add(refs.crystal.mesh);
  refs.clickables.push(refs.crystal.mesh);

  refs.particles = createMorphingParticleField(28000);
  scene.add(refs.particles.points);

  refs.contourWave = createKineticContourWave();
  scene.add(refs.contourWave.mesh);

  refs.beacons = createMilestoneBeacons(RESUME_DATA.milestones);
  scene.add(refs.beacons.group);
  refs.beacons.items.forEach((b) => refs.clickables.push(b.hit, b.gem, b.pillar));

  refs.mirrorFloor = createObsidianMirrorPlane();
  scene.add(refs.mirrorFloor.mesh);

  const gGroup = new THREE.Group();
  gGroup.visible = false;
  scene.add(gGroup);
  refs.galleryGroup = gGroup;

  // Gracefully load optional project media, falling back to high-craft procedural architectural spreads!
  for (let i = 0; i < RESUME_DATA.projects.length; i++) {
    const p = RESUME_DATA.projects[i];
    let tex = null;
    let atlas = null;
    if (p.atlasSrc) {
      tex = await loadOptionalTex(p.atlasSrc);
      if (tex) atlas = p.atlasSpec || { cols: 10, rows: 9, fps: 30 };
    }
    if (!tex && p.posterSrc) {
      const im = await loadOptionalImage(p.posterSrc);
      if (im) tex = createDesignBoardTexture(p, im, RESUME_DATA);
    }
    if (!tex) {
      tex = createProceduralWorkTexture(p, RESUME_DATA);
    }
    const geo = new THREE.PlaneGeometry(4.45, 2.52, 36, 20);
    const mat = createLiquidGalleryMaterial(tex, atlas);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.userData = { type: "project", index: i };
    gGroup.add(mesh);
    refs.galleryPlanes.push({ mesh, mat, atlas, idx: i });
    refs.clickables.push(mesh);
  }

  const wireGeo = new THREE.IcosahedronGeometry(1.38, 2);
  const wireMat = new THREE.LineBasicMaterial({ color: 0xd8e0ec, transparent: true, opacity: 0.26 });
  const wireMesh = new THREE.LineSegments(new THREE.EdgesGeometry(wireGeo), wireMat);
  wireMesh.position.set(-1.05, 0, 0);
  wireMesh.visible = false;
  scene.add(wireMesh);
  refs.geodesicWire = { mesh: wireMesh, mat: wireMat };

  refs.constellation = createCapabilityConstellation(RESUME_DATA.skills);
  refs.constellation.group.position.set(-1.05, 0, 0);
  scene.add(refs.constellation.group);
  refs.constellation.nodes.forEach((n) => refs.clickables.push(n.hit, n.core));

  const cardFront = createCardFrontTexture(RESUME_DATA, avatarImg, sigImg);
  const cardBack = createCardBackTexture(RESUME_DATA);
  refs.platinumCard = createPlatinumMonolithCard(cardFront, cardBack);
  refs.platinumCard.visible = false;
  refs.platinumCard.traverse((c) => { if (c.isMesh) { c.userData = { type: "card" }; refs.clickables.push(c); } });
  scene.add(refs.platinumCard);

  RESUME_DATA.profile.orbitSatellites.forEach((sat, idx) => {
    const el = document.createElement("div");
    el.className = "sat-card" + (sat.align === "right" ? " right" : "");
    el.style.setProperty("--acc", sat.accent || "#FF4A26");
    el.innerHTML = `<div class="sat-top"><span class="sat-code">${sat.code}</span><span class="sat-kpi">${sat.kpi}</span></div><div class="sat-title">${sat.title}</div><div class="sat-sub">${sat.sub}</div>`;
    el.addEventListener("click", () => { if (idx === 0 || idx === 3) openCertModal(idx === 0 ? 3 : 0); else triggerCrystalPulse(); });
    ch1SatStage.appendChild(el);
    refs.satEls.push({ el, sat });
  });

  RESUME_DATA.milestones.forEach((ms, idx) => {
    const el = document.createElement("div");
    el.className = "beacon-flag" + (idx === state.activeMilestone ? " active" : "");
    el.style.setProperty("--acc", ms.accent || "#FF4A26");
    el.innerHTML = `<div class="bf-top"><span class="bf-period">${ms.index} · ${ms.period}</span><span class="bf-kpi">${ms.kpi}</span></div><div class="bf-org">${ms.org}</div><div class="bf-role">${ms.role}</div><p class="bf-summary">${ms.summary}</p><div class="bf-tags">${ms.tags.map((t) => `<span class="bf-tag">${t}</span>`).join("")}</div><div class="bf-proof-cta">✦ 点击查验证书 / 专利 / 论文原件 ↗</div>`;
    el.addEventListener("click", (e) => { if (state.activeMilestone === idx && e.target.closest(".bf-proof-cta")) openCertModal(ms.certIdx); else selectMilestone(idx); });
    ch2BeaconStage.appendChild(el);
    refs.beaconEls.push({ el, ms });
  });

  for (let i = 0; i < 4; i++) {
    const el = document.createElement("div");
    el.className = "xray-tag";
    el.innerHTML = `<em></em><strong></strong>`;
    ch3XrayStage.appendChild(el);
    refs.xrayEls.push(el);
  }

  RESUME_DATA.skills.forEach((sk, idx) => {
    const el = document.createElement("button");
    el.className = "orbit-skill-chip" + (idx === 0 ? " active" : "");
    el.style.setProperty("--acc", sk.accent || "#FF4A26");
    el.innerHTML = `<em class="osc-idx">${sk.index}</em><strong class="osc-name">${sk.label}</strong><span class="osc-kpi">${sk.proofMetric}</span>`;
    el.addEventListener("click", () => selectSkill(idx));
    ch4OrbitStage.appendChild(el);
    refs.orbitSkillEls.push({ el, sk });
  });

  selectMilestone(state.activeMilestone);
  selectProject(0);
  selectSkill(0);
}

function setCrystalMode(mode) {
  state.crystalMode = mode;
  modeBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.mode) === mode));
  triggerCrystalPulse();
}
function triggerCrystalPulse() {
  state.crystalPulse = 1.0;
  gsap.to(state, { crystalPulse: 0.0, duration: 1.15, ease: "power2.out", overwrite: true });
}
function selectMilestone(idx) {
  state.activeMilestone = idx;
  refs.beaconEls.forEach((b, i) => b.el.classList.toggle("active", i === idx));
}
function selectProject(idx) {
  state.activeProj = idx;
  const p = RESUME_DATA.projects[idx];
  projKicker.textContent = `03 精选项目 · ${p.index} / 0${RESUME_DATA.projects.length}`;
  projTitle.textContent = p.title;
  projMetric.textContent = p.metric;
  projIdxBtns.forEach((b, i) => b.classList.toggle("active", i === idx));
  (p.xrayNodes || []).forEach((xn, i) => {
    const el = refs.xrayEls[i];
    if (el) { el.querySelector("em").textContent = `X-RAY · ${xn.k}`; el.querySelector("strong").textContent = xn.v; }
  });
  gsap.to(state, { projScrollOffset: (1 - idx) * 4.95, duration: 0.85, ease: "power3.out" });
}
function setXrayMode(enabled) {
  state.showXray = enabled;
  btnToggleXray.classList.toggle("active", enabled);
  ch3XrayStage.classList.toggle("hidden", !enabled);
}
function selectSkill(idx) {
  state.activeSkill = idx;
  const sk = RESUME_DATA.skills[idx];
  const acc = sk.accent || "#FF4A26";
  refs.orbitSkillEls.forEach((o, i) => o.el.classList.toggle("active", i === idx));
  ch4ProofPanel.style.setProperty("--acc", acc);
  proofKicker.textContent = `项目实证 · ${sk.index} · ${sk.level || ""}`;
  proofKpi.textContent = sk.proofMetric;
  proofTitle.textContent = sk.proofProject;
  proofDesc.textContent = sk.proofDetail;
  proofTags.innerHTML = sk.proofTags.map((t) => `<span class="proof-tag">${t}</span>`).join("");
  if (refs.particles) refs.particles.mat.uniforms.uSkillSeed.value = idx;
  if (refs.constellation) refs.constellation.beamLine.material.color.set(acc);
}
function openStarDrawer(proj) {
  document.getElementById("drawer-cat").textContent = `${proj.index} / ${proj.category}`;
  document.getElementById("drawer-title").textContent = proj.title;
  document.getElementById("drawer-metric").textContent = `★  ${proj.metric}`;
  document.getElementById("star-s").textContent = proj.star.situation;
  document.getElementById("star-t").textContent = proj.star.task;
  document.getElementById("star-a").textContent = proj.star.action;
  document.getElementById("star-r").textContent = proj.star.result;
  starDrawer.classList.remove("hidden");
}
function openCertModal(certIdx = 0) {
  const certs = RESUME_DATA.certificates || [];
  if (!certs.length) return;
  const safeIdx = clamp(certIdx, 0, certs.length - 1);
  const cert = certs[safeIdx];
  drawCertificateToCanvas(certModalCanvas, cert, RESUME_DATA);
  document.getElementById("cert-modal-level").textContent = cert.level || "";
  document.getElementById("cert-modal-title").textContent = cert.title || "";
  document.getElementById("cert-modal-desc").textContent = cert.desc || "";
  document.getElementById("cert-modal-meta").textContent = [cert.issuer, cert.serial, cert.date].filter(Boolean).join(" · ");
  document.querySelectorAll(".arc-tab").forEach((t, i) => t.classList.toggle("active", i === safeIdx));
  certModal.classList.remove("hidden");
}
function toggleCardFlip() {
  state.cardFlipped = !state.cardFlipped;
  gsap.to(state, { cardFlipAngle: state.cardFlipped ? Math.PI : 0, duration: 0.9, ease: "power3.inOut" });
}
let toastTimer = null;
function showToast(msg) {
  toastText.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2600);
}
function triggerPdf() {
  exportStandardPdfResume(RESUME_DATA);
  showToast("标准一页 ATS PDF 简历已导出 ✓");
}

modeBtns.forEach((b) => b.addEventListener("click", () => setCrystalMode(Number(b.dataset.mode))));
btnToggleXray.addEventListener("click", () => setXrayMode(!state.showXray));
document.getElementById("btn-open-star").addEventListener("click", () => openStarDrawer(RESUME_DATA.projects[state.activeProj]));
document.getElementById("drawer-close").addEventListener("click", () => starDrawer.classList.add("hidden"));
document.getElementById("cert-modal-close").addEventListener("click", () => certModal.classList.add("hidden"));
certModal.addEventListener("click", (e) => { if (e.target === certModal) certModal.classList.add("hidden"); });
document.getElementById("btn-download-pdf").addEventListener("click", triggerPdf);
document.getElementById("btn-contact-pdf").addEventListener("click", triggerPdf);
document.getElementById("btn-flip-card").addEventListener("click", toggleCardFlip);
document.getElementById("btn-ch5-cert").addEventListener("click", () => openCertModal(0));
document.getElementById("btn-copy-wechat").addEventListener("click", () => {
  const contactVal = RESUME_DATA.profile.wechat || RESUME_DATA.profile.email || RESUME_DATA.profile.phone || "";
  navigator.clipboard?.writeText(contactVal).catch(() => {});
  showToast(`已复制联系方式：${contactVal}`);
});

const raycaster = new THREE.Raycaster(), pointer = new THREE.Vector2();
const CHAPTER_HIT_TYPES = { 1: "crystal", 2: "milestone", 3: "project", 4: "skill", 5: "card" };
function isSceneVisible(obj) {
  let cur = obj;
  while (cur) { if (!cur.visible) return false; cur = cur.parent; }
  return true;
}
function raycastActiveChapter(clientX, clientY) {
  pointer.x = (clientX / window.innerWidth) * 2 - 1;
  pointer.y = -(clientY / window.innerHeight) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const activeCh = clamp(Math.round(state.chapterFloat), 1, 5);
  const targets = refs.clickables.filter((o) => o.userData?.type === CHAPTER_HIT_TYPES[activeCh] && isSceneVisible(o));
  return raycaster.intersectObjects(targets, false);
}
window.addEventListener("mousedown", (e) => { if (e.target === canvas) { state.isDragging3D = true; state.lastDragX = e.clientX; } });
window.addEventListener("mouseup", () => { state.isDragging3D = false; });
window.addEventListener("mousemove", (e) => {
  state.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
  state.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  if (state.isDragging3D) { state.constellationSpin += (e.clientX - state.lastDragX) * 0.008; state.lastDragX = e.clientX; }
  else if (e.target === canvas) { canvas.style.cursor = raycastActiveChapter(e.clientX, e.clientY).length ? "pointer" : "grab"; }
});
window.addEventListener("click", (e) => {
  if (e.target !== canvas) return;
  const hits = raycastActiveChapter(e.clientX, e.clientY);
  if (!hits.length) return;
  const ud = hits[0].object.userData;
  if (ud.type === "crystal") setCrystalMode((state.crystalMode + 1) % 3);
  else if (ud.type === "milestone") selectMilestone(ud.index);
  else if (ud.type === "project") { selectProject(ud.index); openStarDrawer(RESUME_DATA.projects[ud.index]); }
  else if (ud.type === "skill") selectSkill(ud.index);
  else if (ud.type === "card") toggleCardFlip();
});

const lenis = new Lenis({ duration: 1.3, smoothWheel: true });
lenis.on("scroll", ({ progress, velocity }) => {
  state.targetChapter = 1.0 + clamp(progress, 0, 1) * 4.0;
  state.velocity = clamp(velocity * 0.015, -1.2, 1.2);
});
navBtns.forEach((b) => b.addEventListener("click", () => {
  lenis.scrollTo((document.documentElement.scrollHeight - window.innerHeight) * ((Number(b.dataset.ch) - 1) / 4.0), { duration: 1.35 });
}));
document.getElementById("nav-brand").addEventListener("click", () => lenis.scrollTo(0, { duration: 1.2 }));

function updateScenePose(ch, t) {
  const W = window.innerWidth, H = window.innerHeight;
  spatialSvg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  backdropMat.uniforms.uTime.value = t;
  backdropMat.uniforms.uProgress.value = ch / 5.0;
  backdropMat.uniforms.uMouse.value.set(state.mouseX, state.mouseY);

  const w1 = (1.0 - smoothstep(1.25, 1.85, ch)) + smoothstep(2.3, 3.0, ch) * (1.0 - smoothstep(3.2, 3.8, ch)) * 0.45 + smoothstep(4.3, 4.9, ch) * 0.55;
  const w2 = smoothstep(1.25, 1.90, ch) * (1.0 - smoothstep(2.25, 2.85, ch));
  const w3 = smoothstep(3.25, 3.90, ch) * (1.0 - smoothstep(4.25, 4.85, ch));
  const sumW = Math.max(0.001, w1 + w2 + w3);
  const pu = refs.particles.mat.uniforms;
  pu.uTime.value = t; pu.uW0.value = 0; pu.uW1.value = w1 / sumW; pu.uW2.value = w2 / sumW; pu.uW3.value = w3 / sumW;
  pu.uExplode.value = (ch < 1.35 && state.crystalMode === 2) ? 0.55 : 0.0;
  pu.uBackPush.value = clamp(smoothstep(2.45, 2.85, ch) * (1.0 - smoothstep(3.25, 3.65, ch)) + smoothstep(4.35, 4.80, ch), 0, 1);
  pu.uOpacity.value = ch > 2.55 && ch < 3.45 ? 0.24 : (ch > 4.45 ? 0.28 : 0.94);

  const heroVis = 1.0 - smoothstep(1.25, 1.75, ch);
  const geoCoreVis = smoothstep(3.35, 3.92, ch) * (1.0 - smoothstep(4.25, 4.75, ch));
  refs.crystal.mesh.visible = Math.max(heroVis, geoCoreVis * 0.54) > 0.01;
  if (refs.crystal.mesh.visible) {
    const isBp = heroVis > 0.5 && state.crystalMode === 1;
    refs.crystal.mesh.scale.setScalar(heroVis >= geoCoreVis ? lerp(0.22, 0.98, heroVis) : lerp(0.15, 0.54, geoCoreVis));
    refs.crystal.mesh.position.set(lerp(0.0, -1.05, geoCoreVis) + state.mouseX * 0.20, 0.06 + Math.sin(t * 0.9) * 0.06 + state.mouseY * 0.12, 0.0);
    refs.crystal.mesh.rotation.set(t * 0.16 + state.mouseY * 0.20, t * 0.28 + state.mouseX * 0.30, Math.sin(t * 0.4) * 0.08);
    refs.crystal.coreMesh.rotation.set(-t * 0.32, t * 0.44, t * 0.15);
    refs.crystal.ringMesh.rotation.z = t * 0.38;
    if (refs.crystal.ring2Mesh) refs.crystal.ring2Mesh.rotation.z = -t * 0.26;
    refs.crystal.uniforms.uTime.value = t;
    refs.crystal.uniforms.uPulse.value = state.crystalPulse;
    refs.crystal.blueprintMesh.visible = isBp;
    refs.crystal.scanRingMesh.visible = isBp;
    refs.crystal.scanRingMesh.position.y = Math.sin(t * 1.4) * 1.15;
    refs.crystal.bpUniforms.uTime.value = t;
    refs.crystal.bpUniforms.uMix.value = isBp ? 1.0 : 0.0;
    refs.crystal.mat.visible = !isBp;
  }

  const typeAlpha = Math.max(heroVis, w2 * 0.14);
  refs.heroType.mesh.visible = typeAlpha > 0.03;
  if (refs.heroType.mesh.visible) {
    const ch2Mix = smoothstep(1.25, 1.88, ch) * (1.0 - smoothstep(2.35, 2.85, ch));
    refs.heroType.mat.color.setScalar(typeAlpha);
    refs.heroType.mesh.position.set(
      -state.mouseX * lerp(0.26, 0.44, ch2Mix),
      lerp(0.14, -0.68, ch2Mix),
      lerp(-2.15, -5.35, ch2Mix)
    );
    refs.heroType.mesh.scale.setScalar(lerp(1.0, 1.28, ch2Mix));
  }

  const activeMs = RESUME_DATA.milestones[state.activeMilestone];
  refs.contourWave.mesh.visible = w2 > 0.02;
  refs.contourWave.mat.uniforms.uTime.value = t;
  refs.contourWave.mat.uniforms.uOpacity.value = w2 * 0.98;
  refs.contourWave.mat.uniforms.uActivePeak.value.set(activeMs.pos3d[0], activeMs.pos3d[2]);
  refs.beacons.group.visible = w2 > 0.04;
  if (refs.beacons.group.visible) {
    refs.beacons.items.forEach((b, idx) => {
      const isAct = idx === state.activeMilestone;
      const col = new THREE.Color(b.ms.accent || "#FF4A26");
      const targetY = b.baseH + (isAct ? 0.24 : 0.0);
      b.pillar.scale.y = targetY / b.baseH;
      b.pillarMat.color.copy(col);
      b.pillarMat.opacity = (isAct ? 0.98 : 0.58) * w2;
      b.ringMat.color.copy(col);
      b.ringMat.opacity = (isAct ? 0.92 : 0.48) * w2;
      b.gem.position.y = targetY; b.hit.position.y = targetY;
      b.gem.rotation.set(t * 0.7, t * 1.1 + idx, 0);
      b.gem.scale.setScalar(isAct ? 1.44 : 1.04);
      b.gemMat.emissive.copy(col);
      b.gemMat.emissiveIntensity = isAct ? 1.5 : 0.48;
    });
  }

  const galVis = smoothstep(2.45, 2.95, ch) * (1.0 - smoothstep(3.25, 3.72, ch));
  refs.galleryGroup.visible = galVis > 0.01;
  refs.mirrorFloor.mesh.visible = galVis > 0.02;
  refs.mirrorFloor.mat.uniforms.uTime.value = t; refs.mirrorFloor.mat.uniforms.uOpacity.value = galVis;
  if (refs.galleryGroup.visible) {
    refs.galleryPlanes.forEach((gp) => {
      if (gp.atlas) {
        const f = Math.floor(Math.max(0, t) * gp.atlas.fps) % (gp.atlas.cols * gp.atlas.rows);
        gp.mat.uniforms.uUvOffset.value.set((f % gp.atlas.cols) / gp.atlas.cols, (gp.atlas.rows - 1 - Math.floor(f / gp.atlas.cols)) / gp.atlas.rows);
      }
      const xPos = (gp.idx - 1) * 4.95 + state.projScrollOffset;
      const d = Math.abs(xPos);
      gp.mesh.position.set(xPos, 0.20 + Math.sin(t * 0.8 + gp.idx) * 0.03, -d * 0.24);
      gp.mesh.rotation.y = -xPos * 0.075;
      gp.mesh.scale.setScalar(lerp(1.06, 0.86, clamp(d / 5.4, 0, 1)) * lerp(0.86, 1.0, galVis));
      gp.mat.uniforms.uTime.value = t;
      gp.mat.uniforms.uVelocity.value = state.velocity + Math.sin(t * 1.4) * 0.08;
      gp.mat.uniforms.uOpacity.value = galVis * lerp(1.0, 0.56, clamp(d / 5.8, 0, 1));
    });
  }

  refs.geodesicWire.mesh.visible = geoCoreVis > 0.02;
  refs.geodesicWire.mesh.rotation.set(t * 0.12, -t * 0.22 + state.activeSkill * 0.6 + state.constellationSpin, 0);
  refs.particles.points.position.x = lerp(0.0, -1.05, geoCoreVis);
  refs.constellation.group.visible = geoCoreVis > 0.04;
  if (refs.constellation.group.visible) {
    const pts = [];
    const spin = t * 0.14 + state.constellationSpin;
    refs.constellation.nodes.forEach((n, idx) => {
      const ang = n.sk.orbitAngle + spin;
      const nx = Math.cos(ang) * n.sk.orbitRadius;
      const nz = Math.sin(ang) * n.sk.orbitRadius * 0.72;
      const ny = n.sk.orbitY + Math.sin(t * 0.9 + idx * 1.1) * 0.14;
      n.nodeGrp.position.set(nx, ny, nz);
      n.core.rotation.set(t * 0.6, t * 0.9 + idx, 0);
      n.halo.lookAt(camera.position);
      const isAct = idx === state.activeSkill;
      const sCol = new THREE.Color(n.sk.accent || "#FF4A26");
      n.core.scale.setScalar(isAct ? 1.52 : 1.05);
      n.coreMat.emissive.copy(sCol);
      n.coreMat.emissiveIntensity = isAct ? 1.75 : 0.55;
      n.haloMat.color.copy(sCol);
      n.haloMat.opacity = isAct ? 0.96 : 0.58;
      pts.push(new THREE.Vector3(nx, ny, nz));
    });
    const actNode = pts[state.activeSkill];
    const bArr = refs.constellation.beamGeo.attributes.position.array;
    bArr[0] = actNode.x; bArr[1] = actNode.y; bArr[2] = actNode.z;
    bArr[3] = 0; bArr[4] = 0; bArr[5] = 0;
    bArr[6] = 2.65; bArr[7] = 0; bArr[8] = 0.25;
    refs.constellation.beamGeo.attributes.position.needsUpdate = true;
  }

  const cardVis = smoothstep(4.35, 4.92, ch);
  refs.platinumCard.visible = cardVis > 0.01;
  if (refs.platinumCard.visible) {
    refs.platinumCard.scale.setScalar(lerp(0.72, 1.06, cardVis));
    refs.platinumCard.position.set(0.68, 0.06 + Math.sin(t * 1.2) * 0.035, 0);
    refs.platinumCard.rotation.set(-state.mouseY * 0.16, state.cardFlipAngle + state.mouseX * 0.24, 0);
  }

  camera.position.set(state.mouseX * 0.30, state.mouseY * 0.18 + (ch > 1.5 && ch < 2.5 ? 0.58 : 0.0), lerp(6.35, 6.85, smoothstep(1.4, 2.1, ch) * (1.0 - smoothstep(2.5, 3.1, ch))));
  camera.lookAt(0, ch > 1.5 && ch < 2.5 ? -0.15 : 0.04, 0);
  camera.updateMatrixWorld();

  const nearest = clamp(Math.round(ch), 1, 5);
  for (let i = 1; i <= 5; i++) if (layers[i]) layers[i].classList.toggle("hidden", nearest !== i);
  navBtns.forEach((b) => b.classList.toggle("active", Number(b.dataset.ch) === nearest));
  railInd.style.top = `${(clamp((ch - 1.0) / 4.0, 0, 1) * 132).toFixed(1)}px`;
  railCode.textContent = `0${nearest} / 05`;

  let svgHtml = "";
  const addLeader = (x1, y1, x2, y2, hot = false, customCol = null) => {
    const col = customCol || (hot ? "#FF4A26" : "rgba(243,244,246,0.40)");
    const r = hot ? 4.8 : 3.6;
    svgHtml += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${hot ? 2.0 : 1.3}" stroke-opacity="${hot ? 0.95 : 0.65}" />`;
    svgHtml += `<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${r}" fill="${col}" />`;
    svgHtml += `<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="2.6" fill="${col}" />`;
  };
  if (nearest === 1) {
    const a3s = [new THREE.Vector3(-1.42, 0.86, 0.35), new THREE.Vector3(1.42, 0.86, 0.25), new THREE.Vector3(-1.48, -0.78, 0.42), new THREE.Vector3(1.48, -0.78, 0.32)];
    const padL = clamp(W * 0.026, 24, 48);
    const padR = clamp(W * 0.052, 58, 86);
    const topY = Math.max(176, H * 0.265);
    const botY = Math.min(H - 196, H * 0.625);
    refs.satEls.slice(0, 4).forEach(({ el, sat }, i) => {
      const cw = el.offsetWidth || clamp(W * 0.19, 248, 356);
      const isRight = i % 2 === 1;
      const isBot = i >= 2;
      const cx = isRight ? Math.min(W - padR - cw * 0.5, W * 0.835) : Math.max(padL + cw * 0.5, W * 0.165);
      const cy = (isBot ? botY : topY) + Math.sin(t * 1.0 + i * 1.5) * 4;
      const edgeX = isRight ? cx - cw * 0.5 : cx + cw * 0.5;
      const p3 = projectToScreen(a3s[i].clone().add(refs.crystal.mesh.position));
      el.style.left = `${cx.toFixed(1)}px`; el.style.top = `${cy.toFixed(1)}px`;
      addLeader(p3.x, p3.y, edgeX, cy, true, sat.accent);
    });
  } else if (nearest === 2) {
    const N = refs.beacons.items.length;
    const padL = clamp(W * 0.026, 24, 46);
    const padR = clamp(W * 0.052, 60, 84);
    const gap = clamp(W * 0.011, 12, 22);
    const availW = Math.max(480, W - padL - padR);
    const actWeight = 1.24;
    const totalWeight = (N - 1) + actWeight;
    const unitW = (availW - gap * (N - 1)) / totalWeight;
    const baseW = Math.min(336, unitW);
    const activeW = Math.min(396, unitW * actWeight);
    const widths = refs.beacons.items.map((_, i) => (i === state.activeMilestone ? activeW : baseW));
    const totalRowW = widths.reduce((a, b) => a + b, 0) + gap * (N - 1);
    let cursorX = padL + (availW - totalRowW) * 0.5;

    const hdrEl = layers[2]?.querySelector(".ch2-header-float");
    const hdrBot = hdrEl ? hdrEl.getBoundingClientRect().bottom : 148;
    const safeTopBase = Math.max(hdrBot + 16, H * 0.155);

    refs.beacons.items.forEach((b, i) => {
      const cw = widths[i];
      const cx = cursorX + cw * 0.5;
      cursorX += cw + gap;
      const isAct = i === state.activeMilestone;
      const el = refs.beaconEls[i].el;
      el.style.width = `${cw.toFixed(1)}px`;
      el.style.left = `${cx.toFixed(1)}px`;
      const gw = new THREE.Vector3(); b.gem.getWorldPosition(gw);
      const pg = projectToScreen(gw);
      const chH = el.offsetHeight || (isAct ? 225 : 145);
      const stagger = isAct ? 0 : (i % 2 === 0 ? 18 : 6);
      const maxTop = Math.max(safeTopBase, Math.min(pg.y - chH - 22, H - 102 - chH));
      const fy = clamp(safeTopBase + stagger, safeTopBase, maxTop);
      el.style.top = `${fy.toFixed(1)}px`;
      addLeader(pg.x, pg.y, cx, fy + chH, isAct, b.ms.accent);
    });
  } else if (nearest === 3 && state.showXray) {
    const gp = refs.galleryPlanes[state.activeProj];
    if (gp) {
      const cs = [new THREE.Vector3(-2.15, 1.05, 0.15), new THREE.Vector3(2.15, 1.05, 0.15), new THREE.Vector3(-2.15, -0.95, 0.15), new THREE.Vector3(2.15, -0.95, 0.15)];
      const ts = [{ x: W * 0.135, y: H * 0.255, lx: W * 0.135 + 109 }, { x: W * 0.865, y: H * 0.255, lx: W * 0.865 - 109 }, { x: W * 0.135, y: H * 0.655, lx: W * 0.135 + 109 }, { x: W * 0.865, y: H * 0.655, lx: W * 0.865 - 109 }];
      cs.forEach((loc, i) => {
        const p = projectToScreen(loc.clone().applyMatrix4(gp.mesh.matrixWorld));
        refs.xrayEls[i].style.left = `${ts[i].x.toFixed(1)}px`; refs.xrayEls[i].style.top = `${ts[i].y.toFixed(1)}px`;
        addLeader(p.x, p.y, ts[i].lx, ts[i].y, true, "#FF4A26");
      });
    }
  } else if (nearest === 4) {
    const cs = projectToScreen(new THREE.Vector3(-1.05, 0, 0));
    const rect = ch4ProofPanel.getBoundingClientRect();
    const rightWall = rect.width > 0 ? rect.left - 24 : W - 460;
    const minTop = Math.max(126, H * 0.155);
    const maxBot = H - 54;
    const placed = refs.constellation.nodes.map((n, i) => {
      const wp = new THREE.Vector3(); n.core.getWorldPosition(wp);
      const p = projectToScreen(wp);
      const isAct = i === state.activeSkill;
      const el = refs.orbitSkillEls[i].el;
      const halfW = (el.offsetWidth || 210) * 0.5;
      const halfH = (el.offsetHeight || 42) * 0.5;
      let dx = p.x - cs.x, dy = p.y - cs.y; const len = Math.max(1, Math.hypot(dx, dy));
      const pushDist = isAct ? clamp(W * 0.06, 76, 114) : clamp(W * 0.05, 64, 96);
      const lx = clamp(p.x + (dx / len) * pushDist, 24 + halfW, Math.max(24 + halfW, rightWall - halfW));
      const ly = clamp(p.y + (dy / len) * pushDist, minTop + halfH, maxBot - halfH);
      return { n, p, isAct, el, halfW, halfH, lx, ly };
    });
    for (let iter = 0; iter < 5; iter++) {
      for (let i = 0; i < placed.length; i++) {
        for (let j = i + 1; j < placed.length; j++) {
          const a = placed[i], b = placed[j];
          const ox = (a.halfW + b.halfW + 10) - Math.abs(a.lx - b.lx);
          const oy = (a.halfH + b.halfH + 10) - Math.abs(a.ly - b.ly);
          if (ox > 0 && oy > 0) {
            const dirY = a.ly <= b.ly ? -1 : 1;
            const shift = oy * 0.54;
            a.ly = clamp(a.ly + dirY * shift, minTop + a.halfH, maxBot - a.halfH);
            b.ly = clamp(b.ly - dirY * shift, minTop + b.halfH, maxBot - b.halfH);
          }
        }
      }
    }
    placed.forEach(({ n, p, isAct, el, lx, ly }) => {
      el.style.left = `${lx.toFixed(1)}px`; el.style.top = `${ly.toFixed(1)}px`;
      addLeader(p.x, p.y, lx, ly, isAct, n.sk.accent);
    });
    const pt = projectToScreen(new THREE.Vector3(-1.05 + 2.65, 0, 0.25));
    const actAcc = RESUME_DATA.skills[state.activeSkill]?.accent || "#FF4A26";
    if (rect.width > 0) addLeader(pt.x, pt.y, rect.left, rect.top + rect.height * 0.5, true, actAcc);
  }
  spatialSvg.innerHTML = svgHtml;
}

const clock = new THREE.Clock();
function animate(raf) {
  requestAnimationFrame(animate);
  lenis.raf(raf);
  state.chapterFloat = lerp(state.chapterFloat, state.targetChapter, 0.075);
  state.velocity = lerp(state.velocity, 0, 0.08);
  updateScenePose(state.chapterFloat, clock.getElapsedTime());
  renderer.render(scene, camera);
}
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
initWorld().then(() => animate(0));
