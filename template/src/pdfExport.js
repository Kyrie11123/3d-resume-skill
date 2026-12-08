/**
 * V5 一键导出大厂标准一页 ATS 友好型 HR 留档 PDF 简历（Swiss Minimalist · 大学生/社招通用）
 * 专业：计算机科学与技术 · 硕士（五道口职业技术学院 · 演示数据图一乐）
 */
export function exportStandardPdfResume(data) {
  const profile = data.profile || {};
  const education = data.education || {};
  const certificates = data.certificates || [];
  const experiences = data.experiences || [];
  const projects = data.projects || [];
  const skills = data.skills || [];
  const ji = profile.jobIntent || {};
  const html = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <title>${profile.name} - 个人简历（${profile.degree}）</title>
  <style>
    @page { size: A4; margin: 11mm 14mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Noto Sans SC", "Microsoft YaHei", sans-serif;
      color: #141518;
      background: #fff;
      font-size: 9.2pt;
      line-height: 1.48;
    }
    .hdr {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      border-bottom: 2px solid #141518;
      padding-bottom: 8px;
      margin-bottom: 10px;
    }
    .hdr h1 { font-size: 20pt; font-weight: 900; letter-spacing: 0.6px; }
    .hdr .deg { font-size: 9.8pt; font-weight: 700; color: #FF3B1D; margin-top: 2px; }
    .hdr .intent { font-size: 8.6pt; color: #474A52; margin-top: 2px; }
    .hdr .meta { text-align: right; font-size: 8.4pt; color: #474A52; line-height: 1.55; }
    .sec { margin-bottom: 9px; }
    .sec-title {
      font-size: 9.2pt;
      font-weight: 900;
      letter-spacing: 1.4px;
      color: #141518;
      border-bottom: 1px solid #D5D3CC;
      padding-bottom: 2px;
      margin-bottom: 5px;
      text-transform: uppercase;
    }
    .row { display: flex; justify-content: space-between; font-weight: 700; font-size: 9.2pt; }
    .sub { color: #585A60; font-size: 8.5pt; margin-bottom: 3px; }
    ul { padding-left: 14px; margin-bottom: 5px; }
    li { margin-bottom: 2px; font-size: 8.7pt; color: #26282E; }
    .kpi { color: #FF3B1D; font-weight: 800; }
    .skills-grid { display: flex; flex-wrap: wrap; gap: 5px; }
    .skill-chip {
      border: 1px solid #141518;
      padding: 1.5px 7px;
      font-size: 8.2pt;
      font-weight: 600;
    }
    .foot {
      margin-top: 8px;
      padding-top: 5px;
      border-top: 1px solid #E5E3DC;
      font-size: 7.8pt;
      color: #6B6E75;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="hdr">
    <div>
      <h1>${profile.name}</h1>
      <div class="deg">${profile.degree || ""}${profile.role ? " · " + profile.role : ""}</div>
      <div class="intent">求职意向：${(ji.targetRoles || []).join(" / ") || profile.role || ""} ｜ 期望城市：${ji.targetCities || profile.location || ""} ｜ ${ji.status || profile.status || ""}</div>
    </div>
    <div class="meta">
      <div>${profile.wechat ? "微信：" + profile.wechat : ""}${profile.phone ? " ｜ 手机：" + profile.phone : ""}</div>
      <div>${[profile.email, profile.github].filter(Boolean).join(" ｜ ")}</div>
      <div>${profile.website ? "3D 交互个人简历：https://" + profile.website.replace(/^https?:\/\//, "") : ""}</div>
    </div>
  </div>

  <div class="sec">
    <div class="sec-title">教育背景与学术科研 / Education & Research</div>
    <div class="row"><span>${education.school} · ${education.major}</span><span>${education.period}</span></div>
    <div class="sub">${education.gpa || ""}${education.courses?.length ? " ｜ 核心课程：" + education.courses.join("、") : ""}</div>
  </div>

  <div class="sec">
    <div class="sec-title">核心大厂与开源经历 / Experience</div>
    ${experiences.map((e) => `
      <div class="row"><span>${e.company} · ${e.role}（<span class="kpi">${e.kpi}</span> ${e.kpiLabel}）</span><span>${e.period}</span></div>
      <ul>${e.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    `).join("")}
  </div>

  <div class="sec">
    <div class="sec-title">精选代表项目 / Selected Works (STAR)</div>
    ${projects.slice(0, 4).map((p) => `
      <div class="row"><span>${p.index}. ${p.title}（${p.category}）</span><span class="kpi">${p.metric}</span></div>
      <ul>
        <li><strong>核心方案：</strong>${p.star.action}</li>
        <li><strong>量化成果：</strong>${p.star.result}</li>
      </ul>
    `).join("")}
  </div>

  <div class="sec">
    <div class="sec-title">专利、顶会论文与荣誉 / Patents, Papers & Honors</div>
    <ul>
      ${certificates.map((c) => `<li><strong>${c.title}（${c.level}）</strong> — ${c.issuer}，${c.serial}</li>`).join("")}
    </ul>
  </div>

  <div class="sec">
    <div class="sec-title">核心技术能力 / Core Capabilities</div>
    <div class="skills-grid">
      ${skills.map((s) => `<span class="skill-chip">${s.label} · ${s.proofMetric}</span>`).join("")}
    </div>
  </div>

  <div class="foot">
    <span>由 3d-resume-skill 自动同步导出（大厂 ATS 系统标准一页留档版）</span>
    <span>https://${(profile.website || "").replace(/^https?:\/\//, "")}</span>
  </div>
  <script>window.onload = () => { setTimeout(() => window.print(), 250); };</script>
</body>
</html>`;

  const w = window.open("", "_blank", "width=880,height=1060");
  if (w) {
    w.document.open();
    w.document.write(html);
    w.document.close();
  }
}
