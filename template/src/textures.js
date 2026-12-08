/**
 * Kyrie V2 — Swiss Editorial × Museum Exhibition 2K Dynamic Canvas Texture Factory
 * Zero dark-mode neon boxes · High-craft Kinfolk / Monocle / Apple Park typography
 */
import * as THREE from "three";

const FONT_SERIF = '"Noto Serif SC", "STSong", "SimSun", Georgia, serif';
const FONT_SANS = '"Noto Sans SC", "PingFang SC", "Microsoft YaHei UI", sans-serif';
const FONT_MONO = '"Cascadia Code", Consolas, monospace';

function makeTex(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  tex.needsUpdate = true;
  return tex;
}

function wrapText(ctx, text, x, y, maxW, lineH, maxLines = 4) {
  let line = "";
  let lineIdx = 0;
  for (let i = 0; i < text.length; i++) {
    const test = line + text[i];
    if (ctx.measureText(test).width > maxW && line.length > 0) {
      ctx.fillText(line, x, y + lineIdx * lineH);
      line = text[i];
      lineIdx++;
      if (lineIdx >= maxLines - 1) {
        let rest = text.slice(i);
        while (ctx.measureText(rest + "…").width > maxW && rest.length > 1) rest = rest.slice(0, -1);
        ctx.fillText(rest.length < text.length - i ? rest + "…" : rest, x, y + lineIdx * lineH);
        return;
      }
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, y + lineIdx * lineH);
}

/**
 * 1. Zone 1 Left Stele — Leica-Style Tall Architectural Portrait (1200 x 1540)
 */
export function createHeroPortraitTexture(data, avatarImg, sigImg) {
  const W = 1200, H = 1540;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  c.fillStyle = "#121316";
  c.fillRect(0, 0, W, H);

  // Full-bleed cover crop of Kyrie's photographic portrait
  if (avatarImg && avatarImg.complete && avatarImg.naturalWidth > 0) {
    const iw = avatarImg.naturalWidth, ih = avatarImg.naturalHeight;
    const scale = Math.max(W / iw, H / ih);
    const dw = iw * scale, dh = ih * scale;
    c.drawImage(avatarImg, (W - dw) * 0.5, (H - dh) * 0.42, dw, dh);
  }

  // Editorial warm monochrome-tinted atmospheric gradient vignette at bottom for signature legibility
  const vig = c.createLinearGradient(0, H * 0.48, 0, H);
  vig.addColorStop(0.0, "rgba(16, 17, 20, 0.0)");
  vig.addColorStop(0.65, "rgba(16, 17, 20, 0.58)");
  vig.addColorStop(1.0, "rgba(14, 15, 18, 0.94)");
  c.fillStyle = vig;
  c.fillRect(0, 0, W, H);

  // Crisp subtle top film caption
  c.fillStyle = "rgba(247, 245, 240, 0.85)";
  c.font = `700 26px ${FONT_MONO}`;
  c.fillText("FIG. 01  /  PORTRAIT", 58, 76);

  // Official Kyrie white handwritten signature + vermilion ember dot
  if (sigImg && sigImg.complete && sigImg.naturalWidth > 0) {
    const sw = 340;
    const sh = sw * (sigImg.naturalHeight / sigImg.naturalWidth);
    c.drawImage(sigImg, 54, H - sh - 108, sw, sh);
  }
  c.fillStyle = "#E8451E";
  c.fillRect(58, H - 76, 14, 14);
  c.fillStyle = "#ECEAE4";
  c.font = `700 28px ${FONT_MONO}`;
  c.fillText("KYRIE'S AI LABORATORY  ·  2026", 92, H - 59);

  return makeTex(cv);
}

/**
 * 2. Zone 1 Right Slab — Swiss Editorial Museum Dossier Wall (1920 x 1620)
 */
export function createHeroEditorialTexture(data) {
  const W = 1920, H = 1620;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  // Warm museum limestone paper base
  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.0, "#F7F5F0");
  bg.addColorStop(1.0, "#EAE6DD");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  const pad = 110;

  // Top hairline metadata row
  c.fillStyle = "#E8451E";
  c.fillRect(pad, 102, 18, 18);
  c.fillStyle = "#141518";
  c.font = `700 28px ${FONT_MONO}`;
  c.fillText("ARCHITECTURAL CURRICULUM VITAE  ·  NO. 2026", pad + 36, 121);

  c.textAlign = "right";
  c.fillStyle = "#585A60";
  c.fillText(data.profile.location, W - pad, 121);
  c.textAlign = "left";

  // Razor hairline rule
  c.fillStyle = "rgba(20, 21, 24, 0.22)";
  c.fillRect(pad, 158, W - pad * 2, 2);

  // Monumental Editorial Name
  c.fillStyle = "#141518";
  c.font = `900 218px ${FONT_SANS}`;
  c.fillText("KYRIE", pad - 8, 412);
  const nw = c.measureText("KYRIE").width;
  c.fillStyle = "#E8451E";
  c.fillRect(pad + nw + 18, 376, 36, 36);

  // Huge M.S. Computer Science & Technology Degree Line (Kyrie's exact degree!)
  c.fillStyle = "#141518";
  c.font = `900 76px ${FONT_SERIF}`;
  c.fillText(data.profile.degree, pad, 545);

  c.fillStyle = "#E8451E";
  c.font = `700 30px ${FONT_MONO}`;
  c.fillText(`${data.profile.degreeEn}  ·  ${data.education.school}`, pad, 610);

  // Editorial Role & Bio Statement
  c.fillStyle = "rgba(20, 21, 24, 0.16)";
  c.fillRect(pad, 670, W - pad * 2, 2);

  c.fillStyle = "#2A2C32";
  c.font = `700 48px ${FONT_SANS}`;
  c.fillText(data.profile.role, pad, 765);

  c.fillStyle = "#585A60";
  c.font = `500 36px ${FONT_SANS}`;
  c.fillText("专注于大模型 Agent 工作流、计算机图形学与高审美交互工程落地", pad, 838);

  // Swiss Tabular Metrics Grid (separated ONLY by 1px architectural hairlines — zero neon pills!)
  const gridY = 955;
  c.fillStyle = "#141518";
  c.fillRect(pad, gridY, W - pad * 2, 3);

  const colW = (W - pad * 2) / 3;
  data.profile.highlights.forEach((h, i) => {
    const x = pad + i * colW;
    if (i > 0) {
      c.fillStyle = "rgba(20, 21, 24, 0.18)";
      c.fillRect(x - 24, gridY + 34, 2, 310);
    }
    c.fillStyle = "#E8451E";
    c.font = `700 28px ${FONT_MONO}`;
    c.fillText(`INDEX / ${h.index}`, x, gridY + 76);

    c.fillStyle = "#141518";
    c.font = `900 128px ${FONT_SANS}`;
    c.fillText(h.value, x - 4, gridY + 236);

    c.fillStyle = "#585A60";
    c.font = `700 36px ${FONT_SANS}`;
    c.fillText(h.label, x, gridY + 314);
  });

  // Footer hairline
  c.fillStyle = "rgba(20, 21, 24, 0.22)";
  c.fillRect(pad, H - 150, W - pad * 2, 2);
  c.fillStyle = "#585A60";
  c.font = `700 28px ${FONT_MONO}`;
  c.fillText(`WEB  ${data.profile.website}    /    GITHUB  ${data.profile.github}`, pad, H - 86);

  return makeTex(cv);
}

/**
 * 3. Zone 2 — Education Architectural Wall Slab (1600 x 1020)
 */
export function createEducationTexture(edu) {
  const W = 1600, H = 1020;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  c.fillStyle = "#F7F5F0";
  c.fillRect(0, 0, W, H);

  const p = 96;
  c.fillStyle = "#E8451E";
  c.fillRect(p, 84, 52, 6);

  c.fillStyle = "#585A60";
  c.font = `700 28px ${FONT_MONO}`;
  c.fillText(`EDUCATION  ·  ${edu.period}`, p, 146);

  c.fillStyle = "#141518";
  c.font = `900 108px ${FONT_SERIF}`;
  c.fillText(edu.school, p, 294);

  c.fillStyle = "#E8451E";
  c.font = `900 54px ${FONT_SANS}`;
  c.fillText(edu.major, p, 392);

  c.fillStyle = "#2A2C32";
  c.font = `700 38px ${FONT_MONO}`;
  c.fillText(edu.gpa, p, 474);

  c.fillStyle = "rgba(20, 21, 24, 0.22)";
  c.fillRect(p, 534, W - p * 2, 2);

  c.fillStyle = "#8B8D94";
  c.font = `700 26px ${FONT_MONO}`;
  c.fillText("RESEARCH & CORE DISCIPLINES", p, 598);

  // Clean 2x2 Swiss hairline grid for research directions
  const cw = (W - p * 2 - 40) / 2;
  edu.courses.forEach((course, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = p + col * (cw + 40);
    const y = 640 + row * 130;
    c.strokeStyle = "rgba(20, 21, 24, 0.28)";
    c.lineWidth = 2;
    c.strokeRect(x, y, cw, 96);
    c.fillStyle = "#E8451E";
    c.font = `700 24px ${FONT_MONO}`;
    c.fillText(`0${idx + 1}`, x + 28, y + 58);
    c.fillStyle = "#141518";
    c.font = `700 36px ${FONT_SANS}`;
    c.fillText(course, x + 84, y + 60);
  });

  return makeTex(cv);
}

/**
 * 4. Zone 2 — Archival Cotton-Paper Museum Award Certificate (1200 x 828)
 */
export function drawCertificateToCanvas(cv, cert, data = null) {
  const W = cv.width, H = cv.height;
  const c = cv.getContext("2d");

  // Archival museum cotton rag paper (#FAF8F2)
  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#FCFBF7");
  bg.addColorStop(1, "#F1EDE2");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // Crisp classic architectural double engraving border
  c.strokeStyle = "#9A7B4F";
  c.lineWidth = 4;
  c.strokeRect(36, 36, W - 72, H - 72);
  c.strokeStyle = "rgba(20, 21, 24, 0.25)";
  c.lineWidth = 1.5;
  c.strokeRect(52, 52, W - 104, H - 104);

  // Header
  c.textAlign = "center";
  c.fillStyle = "#9A7B4F";
  c.font = `700 24px ${FONT_MONO}`;
  c.fillText("CERTIFICATE OF ACHIEVEMENT  ·  荣誉证书", W * 0.5, 134);

  // Level bar
  c.fillStyle = "#141518";
  c.fillRect(W * 0.5 - 190, 170, 380, 56);
  c.fillStyle = "#FAF8F2";
  c.font = `800 28px ${FONT_SANS}`;
  c.fillText(cert.level || "荣誉认证", W * 0.5, 208);

  // Classical Serif Award Title
  c.fillStyle = "#141518";
  c.font = `900 50px ${FONT_SERIF}`;
  c.fillText(cert.title || "", W * 0.5, 314);

  const recipient = data
    ? `授予获奖人：${data.profile?.name || ""}（${data.education?.school || data.profile?.school || ""} · ${data.profile?.degree || ""}）`
    : (cert.recipient || "OFFICIAL ARCHIVAL CREDENTIAL");
  c.fillStyle = "#585A60";
  c.font = `600 26px ${FONT_SANS}`;
  c.fillText(recipient, W * 0.5, 382);

  // Hairline rule
  c.fillStyle = "rgba(20, 21, 24, 0.20)";
  c.fillRect(140, 424, W - 280, 2);

  // Citation
  c.textAlign = "left";
  c.fillStyle = "#2E3036";
  c.font = `500 25px ${FONT_SANS}`;
  wrapText(c, cert.desc, 140, 488, W - 280, 42, 3);

  // Footer issuer + serial
  c.fillStyle = "#141518";
  c.font = `700 24px ${FONT_SANS}`;
  c.fillText(cert.issuer, 140, H - 146);
  c.fillStyle = "#8B8D94";
  c.font = `600 21px ${FONT_MONO}`;
  c.fillText(`${cert.serial}   ·   ${cert.date}`, 140, H - 102);

  // Embossed Vermilion Official Seal
  const sx = W - 190, sy = H - 145;
  c.strokeStyle = "#C83218";
  c.lineWidth = 4;
  c.beginPath(); c.arc(sx, sy, 66, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 1.5;
  c.beginPath(); c.arc(sx, sy, 54, 0, Math.PI * 2); c.stroke();
  c.textAlign = "center";
  c.fillStyle = "#C83218";
  c.font = `900 24px ${FONT_SERIF}`;
  c.fillText("★", sx, sy - 10);
  c.font = `800 18px ${FONT_SERIF}`;
  c.fillText("官方认证", sx, sy + 24);
  c.textAlign = "left";
}

export function createCertificateTexture(cert) {
  const cv = document.createElement("canvas");
  cv.width = 1200; cv.height = 828;
  drawCertificateToCanvas(cv, cert);
  return makeTex(cv);
}

/**
 * 5. Zone 2 — Architectural Experience Monograph Slab (1680 x 1140)
 */
export function createExperienceCardTexture(exp, darkVariant = false) {
  const W = 1680, H = 1140;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  const bgCol = darkVariant ? "#141518" : "#F7F5F0";
  const ink = darkVariant ? "#F7F5F0" : "#141518";
  const muted = darkVariant ? "#A9A8A2" : "#585A60";
  const rule = darkVariant ? "rgba(247,245,240,0.20)" : "rgba(20,21,24,0.18)";

  c.fillStyle = bgCol;
  c.fillRect(0, 0, W, H);

  // Top Vermilion / Brass architectural bar
  c.fillStyle = darkVariant ? "#E8451E" : "#141518";
  c.fillRect(0, 0, W, 14);

  const p = 92;
  c.fillStyle = darkVariant ? "#FF7E5A" : "#E8451E";
  c.font = `700 30px ${FONT_MONO}`;
  c.fillText(exp.period, p, 108);

  // Monumental Swiss KPI Numeral top-right (sculptural, zero rounded neon box!)
  c.textAlign = "right";
  c.fillStyle = darkVariant ? "#FF6B42" : "#E8451E";
  c.font = `900 156px ${FONT_SANS}`;
  c.fillText(exp.kpi, W - p, 248);
  c.fillStyle = muted;
  c.font = `700 30px ${FONT_SANS}`;
  c.fillText(exp.kpiLabel, W - p, 304);
  c.textAlign = "left";

  // Organization & Role left
  c.fillStyle = ink;
  c.font = `900 66px ${FONT_SERIF}`;
  c.fillText(exp.company, p, 212);
  c.fillStyle = muted;
  c.font = `600 36px ${FONT_SANS}`;
  c.fillText(exp.role, p, 282);

  c.fillStyle = rule;
  c.fillRect(p, 354, W - p * 2, 2);

  // Crisp editorial achievement rows
  exp.bullets.forEach((b, i) => {
    const y = 456 + i * 214;
    c.fillStyle = darkVariant ? "#FF7E5A" : "#E8451E";
    c.font = `800 30px ${FONT_MONO}`;
    c.fillText(`0${i + 1}`, p, y);
    c.fillStyle = ink;
    c.font = `600 40px ${FONT_SANS}`;
    wrapText(c, b, p + 84, y, W - p * 2 - 90, 56, 2);
    if (i < exp.bullets.length - 1) {
      c.fillStyle = rule;
      c.fillRect(p, y + 112, W - p * 2, 1.5);
    }
  });

  return makeTex(cv);
}

/**
 * 6. Zone 3 — Rotunda Monolith Caption Plaque beneath Cinema Window (1600 x 390)
 */
export function createMonolithPlaqueTexture(proj) {
  const W = 1600, H = 390;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  c.fillStyle = "#121316";
  c.fillRect(0, 0, W, H);

  c.fillStyle = "rgba(247, 245, 240, 0.16)";
  c.fillRect(96, 22, W - 144, 2);

  c.fillStyle = "#E8451E";
  c.font = `800 30px ${FONT_MONO}`;
  c.fillText(`WORK ${proj.index}  /  ${proj.category}`, 96, 86);

  c.fillStyle = "#F7F5F0";
  c.font = `900 62px ${FONT_SERIF}`;
  c.fillText(proj.title, 96, 184);

  c.fillStyle = "#A9A8A2";
  c.font = `500 32px ${FONT_SANS}`;
  c.fillText(proj.subtitle, 96, 254);

  c.fillStyle = "#FF7E5A";
  c.font = `700 30px ${FONT_MONO}`;
  c.fillText(`★  ${proj.metric}`, 96, 334);

  return makeTex(cv);
}

/**
 * 7. Zone 3 — Project 03 Editorial Visual Spread (1600 x 900)
 */
export function createDesignBoardTexture(proj, posterImg, data = null) {
  const W = 1600, H = 900;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  c.fillStyle = "#12151C";
  c.fillRect(0, 0, W, H);

  // Left crisp editorial poster showcase (preserve aspect via cover crop)
  if (posterImg && posterImg.complete && posterImg.naturalWidth > 0) {
    c.drawImage(posterImg, 44, 44, 720, 812);
  }

  // Right Swiss Dynamic Monograph (100% driven by proj!)
  const rx = 812;
  c.fillStyle = "#FF3B1D";
  c.fillRect(rx, 58, 48, 6);
  c.fillStyle = "#C9C7C1";
  c.font = `700 22px ${FONT_MONO}`;
  c.fillText(`WORK ${proj.index || "01"}  ·  ${proj.category || "PROJECT CASE"}`, rx, 114);

  c.fillStyle = "#F7F5F0";
  c.font = `900 54px ${FONT_SERIF}`;
  wrapText(c, proj.title || "", rx, 198, W - rx - 56, 66, 2);

  c.fillStyle = "#FF7E5A";
  c.font = `800 30px ${FONT_SANS}`;
  c.fillText(`★  ${proj.metric || ""}`, rx, 320);

  c.fillStyle = "rgba(247, 245, 240, 0.22)";
  c.fillRect(rx, 358, W - rx - 56, 2);

  const nodes = (proj.xrayNodes && proj.xrayNodes.length ? proj.xrayNodes : [
    { k: "01 BACKGROUND", v: proj.star?.situation || proj.subtitle || "" },
    { k: "02 ACTION", v: proj.star?.action || "" },
    { k: "03 RESULT", v: proj.star?.result || proj.metric || "" },
  ]).slice(0, 3);
  nodes.forEach((n, i) => {
    const y = 426 + i * 142;
    c.fillStyle = "#8B8D94";
    c.font = `700 20px ${FONT_MONO}`;
    c.fillText(`0${i + 1} / ${n.k}`, rx, y);
    c.fillStyle = "#F7F5F0";
    c.font = `700 30px ${FONT_SANS}`;
    wrapText(c, n.v || "", rx, y + 44, W - rx - 56, 40, 2);
    if (i < nodes.length - 1) {
      c.fillStyle = "rgba(247, 245, 240, 0.12)";
      c.fillRect(rx, y + 104, W - rx - 56, 1.5);
    }
  });

  return makeTex(cv);
}

/**
 * 8. Zone 5 — Dieter Rams / Apple-Card Ceramic-White Front Face (1600 x 935 · 100% Data-Driven!)
 */
export function createCardFrontTexture(data, avatarImg, sigImg) {
  const W = 1600, H = 935;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0.0, "#FAF9F5");
  bg.addColorStop(0.55, "#EFECE4");
  bg.addColorStop(1.0, "#E3DFD5");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  c.strokeStyle = "rgba(20, 21, 24, 0.024)";
  c.lineWidth = 1;
  for (let y = 0; y < H; y += 6) {
    c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
  }

  const brandTop = (data.profile.handle || data.profile.name || "SPATIAL CV").toUpperCase();
  c.fillStyle = "#E8451E";
  c.fillRect(96, 88, 18, 18);
  c.fillStyle = "#585A60";
  c.font = `700 24px ${FONT_MONO}`;
  c.fillText(`${brandTop}  ·  SPATIAL CV`, 132, 106);

  c.textAlign = "right";
  c.fillStyle = "#8B8D94";
  c.fillText(data.profile.jobIntent?.batch || "INTERACTIVE PORTFOLIO", W - 96, 106);
  c.textAlign = "left";

  const heroName = (data.profile.name || "RESUME").toUpperCase();
  const nameSize = heroName.length <= 6 ? 124 : Math.max(68, Math.floor(760 / heroName.length));
  c.fillStyle = "#141518";
  c.font = `900 ${nameSize}px ${FONT_SANS}`;
  c.fillText(heroName, 92, 358);

  c.fillStyle = "#FF3B1D";
  c.font = `900 42px ${FONT_SERIF}`;
  c.fillText(data.profile.degree || "", 96, 438);

  c.fillStyle = "#2E3036";
  c.font = `700 30px ${FONT_SANS}`;
  const schoolLine = [data.education?.school || data.profile.school, data.profile.role].filter(Boolean).join(" · ");
  wrapText(c, schoolLine, 96, 498, W - 200, 40, 1);

  c.fillStyle = "rgba(20, 21, 24, 0.16)";
  c.fillRect(96, 558, W - 192, 2);
  const strip = (data.profile.highlights && data.profile.highlights.length
    ? data.profile.highlights
    : (data.profile.orbitSatellites || []).map((s) => ({ value: s.kpi, label: s.title }))
  ).slice(0, 4);
  const colW = strip.length > 0 ? Math.floor((W - 192) / Math.max(strip.length, 3)) : 260;
  strip.forEach((h, idx) => {
    const sx = 96 + idx * colW;
    c.fillStyle = idx === 0 ? "#FF3B1D" : "#141518";
    c.font = `900 38px ${FONT_MONO}`;
    c.fillText(String(h.value || ""), sx, 630);
    c.fillStyle = "#686B73";
    c.font = `600 22px ${FONT_SANS}`;
    c.fillText(String(h.label || "").slice(0, 14), sx, 668);
  });

  if (sigImg && sigImg.complete && sigImg.naturalWidth > 0) {
    const tmp = document.createElement("canvas");
    tmp.width = sigImg.naturalWidth; tmp.height = sigImg.naturalHeight;
    const tc = tmp.getContext("2d");
    tc.drawImage(sigImg, 0, 0);
    tc.globalCompositeOperation = "source-in";
    tc.fillStyle = "#141518";
    tc.fillRect(0, 0, tmp.width, tmp.height);
    const sw = 320;
    const sh = sw * (tmp.height / tmp.width);
    c.drawImage(tmp, W - sw - 96, H - sh - 130, sw, sh);
  }

  c.fillStyle = "rgba(20, 21, 24, 0.22)";
  c.fillRect(96, H - 146, W - 192, 2);
  c.fillStyle = "#141518";
  c.font = `700 26px ${FONT_MONO}`;
  const bottomMeta = [data.profile.website, data.profile.email, data.profile.phone].filter(Boolean).slice(0, 2).join("    ·    ");
  c.fillText(bottomMeta, 96, H - 84);

  return makeTex(cv);
}

/**
 * 9. Zone 5 — Laser-Etched Obsidian Back Face with Dynamic Monogram QR (1600 x 935 · 100% Data-Driven!)
 */
export function createCardBackTexture(data) {
  const W = 1600, H = 935;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#15161A");
  bg.addColorStop(1, "#0C0D10");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  const qx = 112, qy = 192, qs = 470;
  c.fillStyle = "#ECEAE4";
  c.fillRect(qx, qy, qs, qs);

  const cells = 21;
  const pad = 34;
  const step = (qs - pad * 2) / cells;
  c.fillStyle = "#141518";
  const seedStr = `${data.profile.name || ""}:${data.profile.wechat || ""}:${data.profile.email || ""}`;
  let seed = 20260711;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  const isFinder = (r, col) =>
    (r < 7 && col < 7) || (r < 7 && col >= cells - 7) || (r >= cells - 7 && col < 7);
  for (let r = 0; r < cells; r++) {
    for (let col = 0; col < cells; col++) {
      if (isFinder(r, col)) continue;
      if (r >= 8 && r <= 12 && col >= 8 && col <= 12) continue;
      if (rnd() > 0.48) c.fillRect(qx + pad + col * step, qy + pad + r * step, step * 0.92, step * 0.92);
    }
  }
  const drawFinder = (r0, c0) => {
    const fx = qx + pad + c0 * step, fy = qy + pad + r0 * step;
    c.fillStyle = "#141518"; c.fillRect(fx, fy, 7 * step, 7 * step);
    c.fillStyle = "#ECEAE4"; c.fillRect(fx + step, fy + step, 5 * step, 5 * step);
    c.fillStyle = "#141518"; c.fillRect(fx + 2 * step, fy + 2 * step, 3 * step, 3 * step);
  };
  drawFinder(0, 0); drawFinder(0, cells - 7); drawFinder(cells - 7, 0);

  // Dynamic initial monogram in QR center
  const initial = (data.profile.name || "R").trim().slice(0, 1).toUpperCase();
  c.fillStyle = "#E8451E";
  c.fillRect(qx + qs * 0.5 - 40, qy + qs * 0.5 - 40, 80, 80);
  c.fillStyle = "#FAF8F3";
  c.font = `900 44px ${FONT_SANS}`;
  c.textAlign = "center"; c.textBaseline = "middle";
  c.fillText(initial, qx + qs * 0.5, qy + qs * 0.5 + 3);
  c.textAlign = "left"; c.textBaseline = "alphabetic";

  c.fillStyle = "#A9A8A2";
  c.font = `600 24px ${FONT_SANS}`;
  c.fillText("扫码或复制 · 约面试 / 合作交流", qx + 64, qy + qs + 58);

  const rx = 684;
  c.fillStyle = "#E8451E";
  c.fillRect(rx, 198, 44, 5);
  c.fillStyle = "#A9A8A2";
  c.font = `700 24px ${FONT_MONO}`;
  c.fillText("DIRECT CONTACT · 随时联系", rx, 250);

  c.fillStyle = "#F7F5F0";
  c.font = `900 60px ${FONT_SERIF}`;
  c.fillText("期待与您交流", rx, 342);

  const schoolShort = data.education?.school || data.profile.school || "";
  const rows = [
    ["DEGREE", schoolShort ? `${data.profile.degree || ""}（${schoolShort}）` : (data.profile.degree || "")],
    ["ROLE",   data.profile.role || data.profile.jobIntent?.targetRoles?.join(" / ") || ""],
    ["WECHAT", data.profile.wechat || data.profile.phone || ""],
    ["LINK",   data.profile.github || data.profile.website || data.profile.email || ""],
  ];
  rows.forEach(([k, v], i) => {
    const y = 450 + i * 86;
    c.fillStyle = "#7D7F86";
    c.font = `700 21px ${FONT_MONO}`;
    c.fillText(k, rx, y);
    c.fillStyle = "#ECEAE4";
    c.font = `700 28px ${i <= 1 ? FONT_SANS : FONT_MONO}`;
    wrapText(c, String(v || ""), rx + 148, y + 2, W - rx - 260, 34, 1);
    c.fillStyle = "rgba(247, 245, 240, 0.12)";
    c.fillRect(rx, y + 26, W - rx - 110, 1.5);
  });

  return makeTex(cv);
}

/**
 * 10. V6 Zone 3 — 100% Data-Driven Procedural Architectural Spread (works with ZERO external project images!)
 */
export function createProceduralWorkTexture(proj, data = null) {
  const W = 1600, H = 900;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const c = cv.getContext("2d");

  const bg = c.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0D1016");
  bg.addColorStop(0.55, "#141925");
  bg.addColorStop(1, "#0B0D12");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  // Subtle architectural precision grid
  c.strokeStyle = "rgba(216, 224, 236, 0.065)";
  c.lineWidth = 1;
  for (let x = 80; x < W; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
  for (let y = 80; y < H; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }

  const accents = ["#F5C77E", "#5EEAD4", "#FF4A26", "#C4B5FD", "#FFA657"];
  const idxNum = Math.max(0, (parseInt(proj.index, 10) || 1) - 1);
  const acc = accents[idxNum % accents.length];

  // Top accent bar & category kicker
  c.fillStyle = acc;
  c.fillRect(72, 62, 56, 6);
  c.fillStyle = "#A2AAB8";
  c.font = `700 22px ${FONT_MONO}`;
  c.fillText(`PROJECT ${proj.index || "01"}  ·  ${proj.category || "SELECTED WORK"}`, 72, 112);

  // Monumental Project Title + Key Metric
  c.fillStyle = "#F7F8FA";
  c.font = `900 68px ${FONT_SERIF}`;
  wrapText(c, proj.title || "精选代表项目", 72, 208, W - 144, 78, 1);

  c.fillStyle = acc;
  c.font = `800 36px ${FONT_SANS}`;
  c.fillText(`★  ${proj.metric || ""}`, 72, 286);

  c.fillStyle = "#B8C1D0";
  c.font = `500 25px ${FONT_SANS}`;
  wrapText(c, proj.subtitle || proj.star?.result || "", 72, 344, W - 144, 36, 2);

  // 4 Dynamic Architectural / Feature Cards from proj.xrayNodes (or STAR fallback!)
  const nodes = (proj.xrayNodes && proj.xrayNodes.length ? proj.xrayNodes : [
    { k: "01 SITUATION", v: proj.star?.situation || "" },
    { k: "02 TASK",      v: proj.star?.task || "" },
    { k: "03 ACTION",    v: proj.star?.action || "" },
    { k: "04 RESULT",    v: proj.star?.result || "" },
  ]).slice(0, 4);

  const cardCount = nodes.length;
  const gap = 26;
  const cardW = Math.floor((W - 144 - gap * (cardCount - 1)) / cardCount);
  nodes.forEach((n, i) => {
    const sx = 72 + i * (cardW + gap);
    const sy = 432;
    const hot = i === cardCount - 1;
    c.strokeStyle = hot ? acc : "rgba(243,244,246,0.20)";
    c.lineWidth = hot ? 2.5 : 1.5;
    c.strokeRect(sx, sy, cardW, 316);
    c.fillStyle = hot ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.025)";
    c.fillRect(sx, sy, cardW, 316);

    c.fillStyle = hot ? acc : "#8F97A6";
    c.font = `700 20px ${FONT_MONO}`;
    c.fillText(`0${i + 1} · ${String(n.k || "").slice(0, 16)}`, sx + 26, sy + 54);

    c.fillStyle = "#F3F4F6";
    c.font = `700 28px ${FONT_SANS}`;
    wrapText(c, String(n.v || ""), sx + 26, sy + 120, cardW - 52, 42, 4);

    if (i < cardCount - 1) {
      c.strokeStyle = acc;
      c.lineWidth = 2;
      c.beginPath(); c.moveTo(sx + cardW, sy + 158); c.lineTo(sx + cardW + gap, sy + 158); c.stroke();
    }
  });

  // Bottom bar
  c.fillStyle = "rgba(243,244,246,0.14)";
  c.fillRect(72, H - 84, W - 144, 1.5);
  c.fillStyle = "#8C95A6";
  c.font = `700 22px ${FONT_MONO}`;
  const owner = (data?.profile?.name || "PORTFOLIO").toUpperCase();
  const totalP = data?.projects?.length || 5;
  c.fillText(`${owner}  ·  WORK ${proj.index || "01"} / 0${totalP}  ·  ${proj.metric || ""}`, 72, H - 38);

  return makeTex(cv);
}
