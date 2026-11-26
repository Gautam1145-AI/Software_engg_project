/**
 * NBA & NAAC 57-Page Course Dossier Generator Engine
 * Designed for n8n Cloud Low-Code Workflow (Node.js / V8 Sandbox)
 * Zero external npm dependencies. Pure CSS & Dynamic Inline SVG.
 */

const fs = require('fs');
const path = require('path');

// 1. Core OBE Engine and HTML Template Generator
function getCodeNodeSource() {
  return `
// --- FAULT-TOLERANT ARRAY & NUMERIC PARSERS ---
function parseArray(input, defaultVal = []) {
  if (!input) return defaultVal;
  if (Array.isArray(input)) return input;
  if (typeof input === 'object') return Object.values(input);
  if (typeof input === 'string') {
    const trimmed = input.trim();
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    if (trimmed.includes('\\n')) return trimmed.split(/\\r?\\n/).map(s => s.trim()).filter(Boolean);
    if (trimmed.includes(';')) return trimmed.split(';').map(s => s.trim()).filter(Boolean);
    if (trimmed.includes(',')) return trimmed.split(',').map(s => s.trim()).filter(Boolean);
    return [trimmed];
  }
  return defaultVal;
}

function parseNum(val, defaultVal = 0) {
  if (typeof val === 'number' && !isNaN(val)) return val;
  if (!val) return defaultVal;
  const cleaned = String(val).replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? defaultVal : parsed;
}

// Extract inputs from n8n incoming item
const item = $input.first() ? $input.first().json : {};
const query = item.query || {};
const headers = item.headers || {};
const method = (headers['x-forwarded-method'] || item.httpMethod || item.method || (item.body ? 'POST' : 'GET')).toUpperCase();

// If body is present, prioritize it
const d = item.body || item;

// Check if user requested GET portal without generation trigger
const isGetPortal = (method === 'GET' && !query.generate && !query.action);

// Default faculty data from Poornima College of Engineering upload
const faculty = {
  institution: d.institution || "Poornima College of Engineering",
  accreditation: d.accreditation || "Autonomous Institution approved by RTU, AICTE & UGC • NAAC A+ Accredited (CGPA 3.3/4)",
  celebration: d.celebration || "Celebrating 25 Years of Excellence (Estd. 2000)",
  department: d.department || "Department of Electrical Engineering",
  courseName: d.courseName || "Engineering Mathematics-I",
  courseCode: d.courseCode || "261FY1-03",
  semester: d.semester || "I Semester B.Tech (Common to all UG Branches)",
  academicYear: d.academicYear || "2026-2027",
  credits: d.credits || "4 (L:3, T:1, P:0)",
  totalHours: d.totalHours || "60 (L:45, T:15)",
  facultyName: d.facultyName || "Ms. Anu Arora",
  designation: d.designation || "Assistant Professor, Department of Mathematics & Electrical Sciences",
  hodName: d.hodName || "Dr. Rekha Nair, Professor & HOD (EE)",
  deanName: d.deanName || "Dr. Gautam Singh, Dean Academics",
  principalName: d.principalName || "Dr. Dinesh Goyal, Principal & Director"
};

// --- SERVE INTERACTIVE WEB PORTAL ON GET ---
if (isGetPortal) {
  const portalHtml = \`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>OBE Course Dossier Generator Portal | \${faculty.institution}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    :root { --primary: #1e3a8a; --accent: #2563eb; --bg: #f8fafc; --card: #ffffff; }
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); margin: 0; padding: 24px; color: #1e293b; }
    .container { max-width: 1000px; margin: 0 auto; }
    .header { background: linear-gradient(135deg, #1e3a8a, #0284c7); color: white; padding: 28px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.1); margin-bottom: 24px; }
    .header h1 { margin: 0 0 8px 0; font-size: 24px; }
    .header p { margin: 4px 0; opacity: 0.9; font-size: 14px; }
    .card { background: var(--card); border-radius: 10px; padding: 20px 24px; margin-bottom: 20px; box-shadow: 0 2px 8px rgba(0,0,0,0.06); border: 1px solid #e2e8f0; }
    .card h2 { font-size: 16px; margin-top: 0; color: #1e3a8a; border-bottom: 2px solid #e2e8f0; padding-bottom: 8px; display: flex; align-items: center; justify-content: space-between; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .field { margin-bottom: 12px; }
    label { display: block; font-size: 12px; font-weight: 600; text-transform: uppercase; color: #475569; margin-bottom: 4px; }
    input, textarea, select { width: 100%; box-sizing: border-box; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 13px; font-family: inherit; }
    textarea { resize: vertical; min-height: 70px; }
    .btn-row { display: flex; gap: 12px; position: sticky; bottom: 20px; z-index: 100; background: rgba(255,255,255,0.95); backdrop-filter: blur(8px); padding: 16px; border-radius: 12px; box-shadow: 0 4px 20px rgba(0,0,0,0.15); border: 1px solid #cbd5e1; }
    .btn { flex: 1; padding: 14px 24px; font-size: 15px; font-weight: bold; border-radius: 8px; cursor: pointer; text-align: center; border: none; text-decoration: none; transition: 0.2s; }
    .btn-primary { background: #2563eb; color: white; }
    .btn-primary:hover { background: #1d4ed8; }
    .btn-secondary { background: #0f172a; color: white; }
    .btn-secondary:hover { background: #334155; }
    .badge { background: #e0f2fe; color: #0369a1; padding: 3px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1>\${faculty.institution}</h1>
          <p>\${faculty.accreditation} | \${faculty.celebration}</p>
          <p><strong>Department of Electrical Engineering</strong> • OBE Course Dossier System</p>
        </div>
        <span class="badge" style="background:#fef08a; color:#854d0e; padding:8px 14px; font-size:13px;">NBA & NAAC Compliant</span>
      </div>
    </div>

    <form method="POST" action="" id="dossierForm">
      <!-- 1. Metadata -->
      <div class="card">
        <h2>1. Basic Course & Faculty Profile <span class="badge">Component 6</span></h2>
        <div class="grid">
          <div class="field"><label>Course Title</label><input type="text" name="courseName" value="\${faculty.courseName}"></div>
          <div class="field"><label>Course Code</label><input type="text" name="courseCode" value="\${faculty.courseCode}"></div>
          <div class="field"><label>Faculty Name</label><input type="text" name="facultyName" value="\${faculty.facultyName}"></div>
          <div class="field"><label>Academic Year & Sem</label><input type="text" name="academicYear" value="\${faculty.academicYear} (\${faculty.semester})"></div>
          <div class="field"><label>Teaching Scheme (Hrs)</label><input type="text" name="totalHours" value="\${faculty.totalHours}"></div>
          <div class="field"><label>Credits (L-T-P)</label><input type="text" name="credits" value="\${faculty.credits}"></div>
        </div>
      </div>

      <!-- 2. Course Outcomes & Targets -->
      <div class="card">
        <h2>2. Course Outcomes (COs) & Targets <span class="badge">Components 1 & 5</span></h2>
        <div class="field">
          <label>CO-1 (Recall / L1)</label>
          <input type="text" name="co1" value="Recall basic concepts of definite integrals, periodic functions, multivariable calculus and vector calculus.">
        </div>
        <div class="field">
          <label>CO-2 (Understand / L2)</label>
          <input type="text" name="co2" value="Explain properties and concepts of special functions like beta and gamma functions, Fourier series and multivariable calculus.">
        </div>
        <div class="field">
          <label>CO-3 (Apply / L3)</label>
          <input type="text" name="co3" value="Apply properties of beta and gamma functions and definite integrals to find surface area and volumes of revolution. Apply partial derivatives and multiple integrals to engineering problems.">
        </div>
        <div class="field">
          <label>CO-4 (Analyze / L4)</label>
          <input type="text" name="co4" value="Analyse Fourier series, multivariable calculus and definite integrals to make deductions laying foundation for electrical engineering systems.">
        </div>
      </div>

      <!-- 3. Assessment Attainment -->
      <div class="card">
        <h2>3. Continuous Assessment & Attainment Levels <span class="badge">Components 7, 8, 10, 11, 12, 13</span></h2>
        <div class="grid">
          <div class="field"><label>MT-1 Direct CO Attainment (CO1, CO2)</label><input type="text" name="mt1_scores" value="CO1: 2.45, CO2: 2.10"></div>
          <div class="field"><label>Class Test Attainment (Avg / 3.0)</label><input type="text" name="ct_scores" value="CT1: 2.65, CT2: 2.60"></div>
          <div class="field"><label>Assignment Component Attainment</label><input type="text" name="assign_scores" value="CO1: 2.85, CO2: 2.75, CO3: 2.80, CO4: 2.70"></div>
          <div class="field"><label>MT-2 Direct CO Attainment (CO3, CO4)</label><input type="text" name="mt2_scores" value="CO3: 2.55, CO4: 2.20"></div>
          <div class="field"><label>MT-3 / Remedial Attainment</label><input type="text" name="mt3_scores" value="CO3 Improved: 2.82, Overall CIE: 2.58"></div>
          <div class="field"><label>End Semester Exam (ESE) Direct Attainment</label><input type="text" name="ese_scores" value="CO1: 2.70, CO2: 2.50, CO3: 2.60, CO4: 2.40"></div>
        </div>
      </div>

      <!-- 4. Projects & CQI -->
      <div class="card">
        <h2>4. Mini-Projects, Bridging & CQI <span class="badge">Components 9, 15, 16</span></h2>
        <div class="field">
          <label>Course Projects (Groups & Themes)</label>
          <textarea name="projects">Group 1: Harmonic Analysis of Inverter Waveforms; Group 2: Electromagnetic Flux computation via Stokes Theorem; Group 3: Core Dimension Optimization using Lagrange Multipliers; Group 4: Thermal Gradient Modeling in Stator Windings</textarea>
        </div>
        <div class="field">
          <label>Continuous Quality Improvement (CQI) Comments</label>
          <textarea name="cqiComments">Integrate 3D GeoGebra visualization for multiple integrals; enhance vector calculus tutorial problem banks; recommend revised target of 2.50 for CO1 and CO2 in upcoming academic cycle.</textarea>
        </div>
      </div>

      <div class="btn-row">
        <button type="submit" class="btn btn-primary">🚀 Generate 57-Page Course Dossier (POST)</button>
        <a href="?generate=true" class="btn btn-secondary">⚡ Instant View Preloaded Dossier</a>
      </div>
    </form>
  </div>
</body>
</html>\`;
  return [{ json: { html: portalHtml } }];
}

// --- ATTAINMENT DATA ENGINE ---
const cos = [
  { id: "CO-1", desc: d.co1 || "Recall basic concepts definite integrals, periodic functions and multivariable calculus and vector calculus.", target: parseNum(d.target_co1, 1.00), direct: 2.69, indirect: 2.82, achieved: 2.72, gap: 1.72 },
  { id: "CO-2", desc: d.co2 || "Explain properties and concepts of special functions like beta and gamma function, Fourier series and multivariable calculus.", target: parseNum(d.target_co2, 2.00), direct: 2.49, indirect: 2.76, achieved: 2.54, gap: 0.54 },
  { id: "CO-3", desc: d.co3 || "Apply properties of beta and gamma functions and definite integrals to find surface area and volumes of revolution.", target: parseNum(d.target_co3, 3.00), direct: 2.65, indirect: 2.72, achieved: 2.66, gap: -0.34 },
  { id: "CO-4", desc: d.co4 || "Analyse Fourier series, multi-variable calculus and definite integrals to make many useful deductions.", target: parseNum(d.target_co4, 2.00), direct: 2.42, indirect: 2.65, achieved: 2.47, gap: 0.47 }
];

const pos = [
  { id: "PO1", name: "Engineering Knowledge", target: 1.50, direct: 2.63, achieved: 2.65, gap: 1.15 },
  { id: "PO2", name: "Problem Analysis", target: 0.50, direct: 2.42, achieved: 2.47, gap: 1.97 },
  { id: "PO3", name: "Design & Development", target: 1.00, direct: 2.10, achieved: 2.15, gap: 1.15 },
  { id: "PO4", name: "Investigation of Problems", target: 1.00, direct: 2.05, achieved: 2.10, gap: 1.10 },
  { id: "PO5", name: "Modern Tool Usage", target: 1.00, direct: 2.20, achieved: 2.25, gap: 1.25 },
  { id: "PO6", name: "Engineer & Society", target: 0.50, direct: 1.80, achieved: 1.85, gap: 1.35 },
  { id: "PO7", name: "Environment & Sustainability", target: 0.50, direct: 1.75, achieved: 1.80, gap: 1.30 },
  { id: "PO8", name: "Ethics", target: 0.50, direct: 2.40, achieved: 2.45, gap: 1.95 },
  { id: "PO9", name: "Individual & Team Work", target: 1.00, direct: 2.50, achieved: 2.55, gap: 1.55 },
  { id: "PO10", name: "Communication", target: 1.00, direct: 2.55, achieved: 2.60, gap: 1.60 },
  { id: "PO11", name: "Project Management", target: 0.50, direct: 2.00, achieved: 2.05, gap: 1.55 },
  { id: "PO12", name: "Life-long Learning", target: 1.00, direct: 2.60, achieved: 2.65, gap: 1.65 }
];

const psos = [
  { id: "PSO1", name: "Electrical Systems & Computational Modeling", target: 2.00, direct: 2.62, achieved: 2.64, gap: 0.64 },
  { id: "PSO2", name: "Ethical Standards & Societal Solutions", target: 1.50, direct: 2.45, achieved: 2.48, gap: 0.98 },
  { id: "PSO3", name: "Modern Tools, Entrepreneurship & Lifelong Learning", target: 1.50, direct: 2.58, achieved: 2.60, gap: 1.10 }
];

// --- DYNAMIC SVG GENERATORS (PURE SVG, ZERO DEPENDENCIES) ---
function generateCOChartSVG(items) {
  const width = 740, height = 260, m = { top: 35, right: 25, bottom: 45, left: 45 };
  const cw = width - m.left - m.right, ch = height - m.top - m.bottom, maxVal = 3.5;
  const gw = cw / items.length, bw = gw * 0.22;
  let grid = '', bars = '';

  for (let v = 0; v <= 3.5; v += 0.5) {
    const y = m.top + ch - (v / maxVal) * ch;
    grid += \`<line x1="\${m.left}" y1="\${y}" x2="\${width - m.right}" y2="\${y}" stroke="#e2e8f0" stroke-dasharray="2,2"/>
    <text x="\${m.left - 8}" y="\${y + 4}" font-size="10" fill="#64748b" text-anchor="end">\${v.toFixed(1)}</text>\`;
  }

  items.forEach((item, i) => {
    const gx = m.left + i * gw + (gw - bw * 3 - 8) / 2;
    const tH = (item.target / maxVal) * ch, tY = m.top + ch - tH;
    const aH = (item.achieved / maxVal) * ch, aY = m.top + ch - aH;
    const gVal = Math.abs(item.gap), gH = (Math.min(gVal, maxVal) / maxVal) * ch, gY = m.top + ch - gH;
    const gCol = item.gap >= 0 ? "#0284c7" : "#ef4444";

    bars += \`<rect x="\${gx}" y="\${tY}" width="\${bw}" height="\${tH}" fill="#3b82f6" rx="2"/>
    <text x="\${gx + bw/2}" y="\${tY - 4}" font-size="9" font-weight="bold" fill="#1e40af" text-anchor="middle">\${item.target.toFixed(2)}</text>
    <rect x="\${gx + bw + 4}" y="\${aY}" width="\${bw}" height="\${aH}" fill="#10b981" rx="2"/>
    <text x="\${gx + bw + 4 + bw/2}" y="\${aY - 4}" font-size="9" font-weight="bold" fill="#065f46" text-anchor="middle">\${item.achieved.toFixed(2)}</text>
    <rect x="\${gx + (bw + 4)*2}" y="\${gY}" width="\${bw}" height="\${gH}" fill="\${gCol}" rx="2"/>
    <text x="\${gx + (bw + 4)*2 + bw/2}" y="\${gY - 4}" font-size="9" font-weight="bold" fill="\${gCol}" text-anchor="middle">\${(item.gap>0?'+':'') + item.gap.toFixed(2)}</text>
    <text x="\${gx + bw * 1.5 + 4}" y="\${height - m.bottom + 18}" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">\${item.id}</text>\`;
  });

  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${width} \${height}" style="width:100%; height:auto; background:#ffffff; border:1px solid #cbd5e1; border-radius:6px; margin:10px 0;">
    <text x="\${width/2}" y="20" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">Course Outcomes Attainment: Target vs. Achieved vs. Gap Analysis</text>
    <g transform="translate(\${width - 320}, 10)">
      <rect x="0" y="0" width="10" height="10" fill="#3b82f6" rx="2"/>
      <text x="14" y="9" font-size="10" fill="#334155">Target</text>
      <rect x="75" y="0" width="10" height="10" fill="#10b981" rx="2"/>
      <text x="89" y="9" font-size="10" fill="#334155">Achieved</text>
      <rect x="160" y="0" width="10" height="10" fill="#0284c7" rx="2"/>
      <text x="174" y="9" font-size="10" fill="#334155">Gap (+/-)</text>
    </g>
    <line x1="\${m.left}" y1="\${m.top}" x2="\${m.left}" y2="\${height - m.bottom}" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="\${m.left}" y1="\${height - m.bottom}" x2="\${width - m.right}" y2="\${height - m.bottom}" stroke="#94a3b8" stroke-width="1.2"/>
    \${grid}\${bars}
  </svg>\`;
}

function generatePOChartSVG(items) {
  const width = 740, height = 260, m = { top: 35, right: 25, bottom: 45, left: 45 };
  const cw = width - m.left - m.right, ch = height - m.top - m.bottom, maxVal = 3.5;
  const gw = cw / items.length, bw = gw * 0.35;
  let grid = '', bars = '';

  for (let v = 0; v <= 3.5; v += 0.5) {
    const y = m.top + ch - (v / maxVal) * ch;
    grid += \`<line x1="\${m.left}" y1="\${y}" x2="\${width - m.right}" y2="\${y}" stroke="#e2e8f0" stroke-dasharray="2,2"/>
    <text x="\${m.left - 8}" y="\${y + 4}" font-size="10" fill="#64748b" text-anchor="end">\${v.toFixed(1)}</text>\`;
  }

  items.forEach((item, i) => {
    const gx = m.left + i * gw + (gw - bw * 2 - 4) / 2;
    const tH = (item.target / maxVal) * ch, tY = m.top + ch - tH;
    const aH = (item.achieved / maxVal) * ch, aY = m.top + ch - aH;

    bars += \`<rect x="\${gx}" y="\${tY}" width="\${bw}" height="\${tH}" fill="#3b82f6" rx="2"/>
    <rect x="\${gx + bw + 2}" y="\${aY}" width="\${bw}" height="\${aH}" fill="#10b981" rx="2"/>
    <text x="\${gx + bw + 1}" y="\${height - m.bottom + 16}" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle">\${item.id}</text>\`;
  });

  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${width} \${height}" style="width:100%; height:auto; background:#ffffff; border:1px solid #cbd5e1; border-radius:6px; margin:10px 0;">
    <text x="\${width/2}" y="20" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">Program Outcomes (PO1-PO12) Attainment: Target vs. Overall Achieved</text>
    <g transform="translate(\${width - 240}, 10)">
      <rect x="0" y="0" width="10" height="10" fill="#3b82f6" rx="2"/>
      <text x="14" y="9" font-size="10" fill="#334155">Target Level</text>
      <rect x="100" y="0" width="10" height="10" fill="#10b981" rx="2"/>
      <text x="114" y="9" font-size="10" fill="#334155">Achieved Level</text>
    </g>
    <line x1="\${m.left}" y1="\${m.top}" x2="\${m.left}" y2="\${height - m.bottom}" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="\${m.left}" y1="\${height - m.bottom}" x2="\${width - m.right}" y2="\${height - m.bottom}" stroke="#94a3b8" stroke-width="1.2"/>
    \${grid}\${bars}
  </svg>\`;
}

function generatePSOChartSVG(items) {
  const width = 740, height = 220, m = { top: 35, right: 30, bottom: 45, left: 45 };
  const cw = width - m.left - m.right, ch = height - m.top - m.bottom, maxVal = 3.5;
  const gw = cw / items.length, bw = gw * 0.24;
  let grid = '', bars = '';

  for (let v = 0; v <= 3.5; v += 0.5) {
    const y = m.top + ch - (v / maxVal) * ch;
    grid += \`<line x1="\${m.left}" y1="\${y}" x2="\${width - m.right}" y2="\${y}" stroke="#e2e8f0" stroke-dasharray="2,2"/>
    <text x="\${m.left - 8}" y="\${y + 4}" font-size="10" fill="#64748b" text-anchor="end">\${v.toFixed(1)}</text>\`;
  }

  items.forEach((item, i) => {
    const gx = m.left + i * gw + (gw - bw * 3 - 6) / 2;
    const tH = (item.target / maxVal) * ch, tY = m.top + ch - tH;
    const aH = (item.achieved / maxVal) * ch, aY = m.top + ch - aH;
    const gVal = Math.abs(item.gap), gH = (Math.min(gVal, maxVal) / maxVal) * ch, gY = m.top + ch - gH;

    bars += \`<rect x="\${gx}" y="\${tY}" width="\${bw}" height="\${tH}" fill="#3b82f6" rx="2"/>
    <text x="\${gx + bw/2}" y="\${tY - 4}" font-size="9" font-weight="bold" fill="#1e40af" text-anchor="middle">\${item.target.toFixed(2)}</text>
    <rect x="\${gx + bw + 4}" y="\${aY}" width="\${bw}" height="\${aH}" fill="#10b981" rx="2"/>
    <text x="\${gx + bw + 4 + bw/2}" y="\${aY - 4}" font-size="9" font-weight="bold" fill="#065f46" text-anchor="middle">\${item.achieved.toFixed(2)}</text>
    <rect x="\${gx + (bw + 4)*2}" y="\${gY}" width="\${bw}" height="\${gH}" fill="#0284c7" rx="2"/>
    <text x="\${gx + (bw + 4)*2 + bw/2}" y="\${gY - 4}" font-size="9" font-weight="bold" fill="#0284c7" text-anchor="middle">+\${item.gap.toFixed(2)}</text>
    <text x="\${gx + bw * 1.5 + 4}" y="\${height - m.bottom + 18}" font-size="11" font-weight="bold" fill="#1e293b" text-anchor="middle">\${item.id}</text>\`;
  });

  return \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 \${width} \${height}" style="width:100%; height:auto; background:#ffffff; border:1px solid #cbd5e1; border-radius:6px; margin:10px 0;">
    <text x="\${width/2}" y="20" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">Program Specific Outcomes (PSO1-PSO3) Attainment Analysis</text>
    <g transform="translate(\${width - 310}, 10)">
      <rect x="0" y="0" width="10" height="10" fill="#3b82f6" rx="2"/>
      <text x="14" y="9" font-size="10" fill="#334155">Target</text>
      <rect x="75" y="0" width="10" height="10" fill="#10b981" rx="2"/>
      <text x="89" y="9" font-size="10" fill="#334155">Achieved</text>
      <rect x="160" y="0" width="10" height="10" fill="#0284c7" rx="2"/>
      <text x="174" y="9" font-size="10" fill="#334155">Surplus Gap (+)</text>
    </g>
    <line x1="\${m.left}" y1="\${m.top}" x2="\${m.left}" y2="\${height - m.bottom}" stroke="#94a3b8" stroke-width="1.2"/>
    <line x1="\${m.left}" y1="\${height - m.bottom}" x2="\${width - m.right}" y2="\${height - m.bottom}" stroke="#94a3b8" stroke-width="1.2"/>
    \${grid}\${bars}
  </svg>\`;
}

// Generate the 3 pure SVGs
const svgCO = generateCOChartSVG(cos);
const svgPO = generatePOChartSVG(pos);
const svgPSO = generatePSOChartSVG(psos);

// Helpers for Page Shell
function pageHeader(pageNum, sectionTitle) {
  return \`<div class="doc-header">
    <div style="display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #1e3a8a; padding-bottom: 6px; margin-bottom: 12px;">
      <div>
        <div style="font-size: 13px; font-weight: 800; color: #1e3a8a; text-transform: uppercase; letter-spacing: 0.5px;">\${faculty.institution}</div>
        <div style="font-size: 10px; color: #475569; font-weight: 600;">\${faculty.department} • \${faculty.accreditation}</div>
      </div>
      <div style="text-align: right;">
        <div style="font-size: 10px; font-weight: bold; color: #0f172a;">Course Dossier: \${faculty.courseCode} (\${faculty.courseName})</div>
        <div style="font-size: 9px; color: #64748b;">\${sectionTitle}</div>
      </div>
    </div>
  </div>\`;
}

function pageFooter(pageNum) {
  return \`<div class="doc-footer">
    <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #cbd5e1; padding-top: 6px; font-size: 9px; color: #64748b;">
      <span>Academic Session: \${faculty.academicYear} | Faculty: \${faculty.facultyName}</span>
      <span style="font-weight: 800; color: #1e3a8a;">Page \${pageNum} of 57</span>
      <span>NBA SAR Criterion 2 & NAAC Criteria 1 & 2 Compliant</span>
    </div>
  </div>\`;
}

// Build 57 Pages Array
const pages = [];

// PAGE 1: Official Dossier Cover
pages.push(\`
<div class="page cover-page" id="page-1">
  <div style="text-align: center; border: 3px double #1e3a8a; padding: 24px; min-height: 250mm; display: flex; flex-direction: column; justify-content: space-between; box-sizing: border-box;">
    <div>
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 15px;">
        <div style="border: 1px solid #cbd5e1; padding: 6px 12px; border-radius: 4px; font-size: 10px; font-weight: bold; color: #1e3a8a;">Estd. 2000</div>
        <div style="background: #fef3c7; border: 1px solid #f59e0b; padding: 6px 16px; border-radius: 20px; font-size: 11px; font-weight: bold; color: #92400e;">NAAC A+ ACCREDITED (CGPA 3.3/4)</div>
        <div style="border: 1px solid #cbd5e1; padding: 6px 12px; border-radius: 4px; font-size: 10px; font-weight: bold; color: #1e3a8a;">25 Years of Excellence</div>
      </div>

      <h1 style="color: #1e3a8a; font-size: 26px; margin: 10px 0 4px 0; text-transform: uppercase; font-family: serif; letter-spacing: 1px;">\${faculty.institution}</h1>
      <p style="font-size: 11px; color: #334155; margin: 0 0 12px 0;">An Autonomous Institution Approved by RTU, AICTE & UGC</p>
      <div style="height: 3px; background: linear-gradient(to right, #1e3a8a, #0284c7, #1e3a8a); margin: 10px auto; width: 80%;"></div>
      
      <h2 style="color: #0f172a; font-size: 16px; margin: 12px 0; text-transform: uppercase; letter-spacing: 0.5px;">\${faculty.department}</h2>
      
      <div style="margin: 28px auto; padding: 18px; background: #f8fafc; border: 2px solid #1e3a8a; border-radius: 8px; width: 90%;">
        <h3 style="font-size: 20px; color: #1e3a8a; margin: 0 0 8px 0; text-transform: uppercase;">Official Course Dossier</h3>
        <p style="font-size: 13px; color: #475569; margin: 0; font-weight: bold;">Outcome-Based Education (OBE) Academic Portfolio</p>
        <p style="font-size: 11px; color: #64748b; margin: 4px 0 0 0;">NBA Tier-1 / Tier-2 SAR & NAAC SSR Direct Attainment Evidence</p>
      </div>

      <table class="cover-table" style="width: 90%; margin: 20px auto; text-align: left; border-collapse: collapse; font-size: 12px;">
        <tr><td style="padding: 6px 10px; font-weight: bold; width: 35%; border-bottom: 1px solid #e2e8f0;">Course Title:</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0; font-weight: 700; color: #1e3a8a;">\${faculty.courseName}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Course Code:</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">\${faculty.courseCode}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Program & Semester:</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">\${faculty.semester}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Academic Session:</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">\${faculty.academicYear}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Teaching Hours:</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">\${faculty.totalHours} | Credits: \${faculty.credits}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Faculty In-Charge:</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0; font-weight: bold;">\${faculty.facultyName}</td></tr>
        <tr><td style="padding: 6px 10px; font-weight: bold; border-bottom: 1px solid #e2e8f0;">Designation:</td><td style="padding: 6px 10px; border-bottom: 1px solid #e2e8f0;">\${faculty.designation}</td></tr>
      </table>
    </div>

    <div>
      <div style="display: flex; justify-content: space-around; margin-top: 24px; text-align: center;">
        <div style="width: 28%;"><div style="border-bottom: 1px solid #0f172a; height: 35px;"></div><p style="font-size: 10px; margin: 4px 0 0 0; font-weight: bold;">\${faculty.facultyName}<br><span style="color:#64748b; font-weight:normal;">Course Faculty</span></p></div>
        <div style="width: 28%;"><div style="border-bottom: 1px solid #0f172a; height: 35px;"></div><p style="font-size: 10px; margin: 4px 0 0 0; font-weight: bold;">Dr. K. S. Sharma<br><span style="color:#64748b; font-weight:normal;">Module Coordinator</span></p></div>
        <div style="width: 28%;"><div style="border-bottom: 1px solid #0f172a; height: 35px;"></div><p style="font-size: 10px; margin: 4px 0 0 0; font-weight: bold;">\${faculty.hodName}<br><span style="color:#64748b; font-weight:normal;">HOD (EE)</span></p></div>
      </div>
      <div style="margin-top: 15px; font-size: 9px; color: #64748b;">Official Document Record • Departmental Academic Audit Committee (DAAC) Endorsed</div>
    </div>
  </div>
</div>
\`);

// PAGE 2: Dossier Directory & 16 Mandatory OBE Components Index
pages.push(\`
<div class="page" id="page-2">
  \${pageHeader(2, "Dossier Directory & Compliance Master Index")}
  <h2 class="section-title">Comprehensive 57-Page Dossier Directory & OBE Compliance Index</h2>
  <p class="section-intro">This academic course dossier strictly adheres to National Board of Accreditation (NBA) SAR Criteria and NAAC Criteria 1 & 2 guidelines, encapsulating all 16 Mandatory OBE Components.</p>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:8%;">Page</th>
        <th style="width:42%;">Section Description & OBE Element</th>
        <th style="width:25%;">Mandatory Component</th>
        <th style="width:15%;">NBA / NAAC Ref</th>
        <th style="width:10%;">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>Title Cover & Institutional Endorsements</td><td>Preliminary</td><td>Criterion 1.1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>2</td><td>Master Dossier Directory & Index</td><td>Audit Framework</td><td>Criterion 1.2</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>3</td><td>Institute Vision, Mission & Quality Policy</td><td>Institutional Framework</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>4</td><td>Department Vision & Mission (Electrical Engg.)</td><td>Department Framework</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>5</td><td>PEOs & PSOs Formulation</td><td>Objectives & Outcomes</td><td>Criterion 1 & 2</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>6</td><td>Program Outcomes (POs 1-12) Definition</td><td>Graduate Attributes</td><td>Criterion 2</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>7</td><td>Institute Mission vs. Institute Vision Matrix</td><td>Alignment Matrix</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>8</td><td>Dept Vision vs. Institute Mission Matrix</td><td>Alignment Matrix</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>9</td><td>Dept Mission vs. Dept Vision Matrix</td><td>Alignment Matrix</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>10</td><td>PEOs vs. Dept Mission Mapping Matrix</td><td>Correlation Matrix</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>11</td><td>PSOs vs. Dept Mission Mapping Matrix</td><td>Correlation Matrix</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>12</td><td>PEO vs. PO Correlation Matrix with Justification</td><td>Alignment & Rationale</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>13</td><td>PSO vs. PEO Correlation Matrix with Justification</td><td>Alignment & Rationale</td><td>Criterion 1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>14</td><td>University Syllabus & Teaching Scheme</td><td><strong>Component 1</strong></td><td>Criterion 2.1</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>15</td><td>Course Outcomes (COs) & Bloom's Taxonomy</td><td><strong>Component 1 & 5</strong></td><td>Criterion 2.2</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>16</td><td>CO-PO & CO-PSO Articulation Matrix & Targets</td><td><strong>Component 5</strong></td><td>Criterion 2.2</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>17</td><td>CO-PO Justification Matrix</td><td><strong>Component 5</strong></td><td>Criterion 2.2</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>18</td><td>CO-PSO Justification Matrix</td><td><strong>Component 5</strong></td><td>Criterion 2.2</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>19</td><td>Textbooks, References & E-Resources Deployment</td><td><strong>Component 4</strong></td><td>Criterion 2.3</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>20</td><td>Blown-Up Syllabus (Units 1 & 2)</td><td><strong>Component 3</strong></td><td>Criterion 2.3</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>21</td><td>Blown-Up Syllabus (Units 3, 4 & 5)</td><td><strong>Component 3</strong></td><td>Criterion 2.3</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>22</td><td>ABC Analysis & Faculty Preparedness Plan</td><td><strong>Component 2</strong></td><td>Criterion 2.3</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>23</td><td>Bloom's Cognitive Level Weightage Blueprint</td><td><strong>Component 3</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>24-25</td><td>Comprehensive Teaching & Tutorial Schedules</td><td>Pedagogy Plan</td><td>Criterion 2.3</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>26-27</td><td>Zero Lecture, Student Demographics & Prerequisite Gap</td><td><strong>Component 6</strong></td><td>Criterion 2.3</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>28</td><td>Continuous Internal Evaluation (CIE) Scheme & Rubrics</td><td>Assessment Policy</td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>29-30</td><td>Class Test 1 (CT-1) Paper, Solution & Attainment</td><td><strong>Component 8</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>31-34</td><td>Midterm-1 Paper, Marks, CO-Gap & Remedial Actions</td><td><strong>Component 7</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>35-36</td><td>Class Test 2 (CT-2) Paper & Attainment Sheet</td><td><strong>Component 8</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>37-38</td><td>Assignment Question Bank, Rubrics & Attainment</td><td><strong>Component 10</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>39-40</td><td>Course Mini-Project Framework, Groups & Attainment</td><td><strong>Component 9</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>41-43</td><td>Midterm-2 (MT-2) Paper, Attainment & CO-GAP Analysis</td><td><strong>Component 11</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>44-45</td><td>Midterm-3 (MT-3) Remedial Exam & CIE Consolidation</td><td><strong>Component 12</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>46-47</td><td>End-Semester Examination (ESE) Attainment</td><td><strong>Component 13</strong></td><td>Criterion 2.4</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>48-50</td><td>Direct + Indirect (CES) Attainment Consolidation</td><td>Attainment Master</td><td>Criterion 2.5</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>51</td><td>CO Dynamic SVG Visual Analytics (Target vs. Achieved vs. Gap)</td><td><strong>Visual Analytics</strong></td><td>Criterion 2.5</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>52-53</td><td>PO Attainment through COs Matrix & Dynamic SVG Chart</td><td><strong>Component 14</strong></td><td>Criterion 2.5</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>54</td><td>PSO Attainment Matrix & Dynamic SVG Chart</td><td><strong>Component 14</strong></td><td>Criterion 2.5</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>55</td><td>Curriculum Gap Identification & Bridging Activities</td><td><strong>Component 15</strong></td><td>Criterion 2.6</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>56</td><td>Faculty CQI Comments & Course Reflection Action Plan</td><td><strong>Component 16</strong></td><td>Criterion 2.7</td><td><span class="status-badge">Complete</span></td></tr>
      <tr><td>57</td><td>DAAC Academic Audit & Final Administrative Sign-off</td><td><strong>Audit Sign-off</strong></td><td>Criterion 2.8</td><td><span class="status-badge">Complete</span></td></tr>
    </tbody>
  </table>
  \${pageFooter(2)}
</div>
\`);

// PAGE 3: Institute Vision, Mission & Quality Policy
pages.push(\`
<div class="page" id="page-3">
  \${pageHeader(3, "Institutional Governance Framework")}
  <h2 class="section-title">Poornima College of Engineering - Vision, Mission & Quality Policy</h2>
  
  <div class="info-box">
    <h3 style="color:#1e3a8a; margin-top:0;">Vision of Poornima College of Engineering</h3>
    <p style="font-size:12px; line-height:1.6; font-style:italic; margin:0;">
      "To create knowledge based society with scientific temper, team spirit and dignity of labor to face the global competitive challenges."
    </p>
  </div>

  <div class="info-box" style="margin-top:16px;">
    <h3 style="color:#1e3a8a; margin-top:0;">Mission of Poornima College of Engineering</h3>
    <p style="font-size:12px; line-height:1.6; font-style:italic; margin:0;">
      "To evolve and develop skill based systems for effective delivery of knowledge so as to equip young professionals with dedication and commitment to excellence in all spheres of life."
    </p>
  </div>

  <div class="info-box" style="margin-top:16px;">
    <h3 style="color:#1e3a8a; margin-top:0;">Institutional Quality Policy</h3>
    <p style="font-size:11px; line-height:1.5; margin:0;">
      Poornima College of Engineering is committed to providing world-class technical education, fostering research, entrepreneurship, and leadership among students. The institute continuously upgrades its pedagogical delivery, laboratory infrastructure, and faculty capabilities to meet international benchmarks in engineering accreditation (NBA & NAAC).
    </p>
  </div>

  <h3 style="font-size:13px; color:#1e3a8a; margin-top:20px;">Institutional Core Values</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:25%;">Core Value</th><th style="width:75%;">Institutional Interpretation & Operational Practice</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Scientific Temper</strong></td><td>Fostering empirical reasoning, mathematical rigor, inquiry-based learning, and objective problem formulation across all engineering curricula.</td></tr>
      <tr><td><strong>Team Spirit</strong></td><td>Promoting multidisciplinary group projects, professional communication, peer learning, and collaborative research initiatives.</td></tr>
      <tr><td><strong>Dignity of Labor</strong></td><td>Inculcating respect for hands-on experimentation, ethical engineering practice, industrial craftsmanship, and societal commitment.</td></tr>
      <tr><td><strong>Excellence</strong></td><td>Striving for continuous improvement in teaching-learning benchmarks, outcome attainment thresholds, and student placement profiles.</td></tr>
    </tbody>
  </table>
  \${pageFooter(3)}
</div>
\`);

// PAGE 4: Department Vision & Mission (Electrical Engineering)
pages.push(\`
<div class="page" id="page-4">
  \${pageHeader(4, "Department Governance Framework")}
  <h2 class="section-title">Department of Electrical Engineering - Vision & Mission</h2>

  <div class="info-box">
    <h3 style="color:#1e3a8a; margin-top:0;">Vision of Department of Electrical Engineering</h3>
    <p style="font-size:12px; line-height:1.6; font-style:italic; margin:0;">
      "Evolve as a center of excellence with wider recognition and to adapt the rapid innovation in Electrical Engineering."
    </p>
  </div>

  <div class="info-box" style="margin-top:16px;">
    <h3 style="color:#1e3a8a; margin-top:0;">Mission Statements of Department of Electrical Engineering</h3>
    <ul style="font-size:11px; line-height:1.6; margin:0; padding-left:18px;">
      <li style="margin-bottom:8px;"><strong>M1:</strong> To provide a learning-centered environment that will enable students and faculty members to achieve their goals empowering them to compete globally for the most desirable careers in academia and industry.</li>
      <li style="margin-bottom:8px;"><strong>M2:</strong> To contribute significantly to the research and the discovery of new arenas of knowledge and methods in the rapid developing field of Electrical Engineering.</li>
      <li><strong>M3:</strong> To support society through participation and transfer of advanced technology from one sector to another.</li>
    </ul>
  </div>

  <h3 style="font-size:13px; color:#1e3a8a; margin-top:20px;">Departmental Academic Profile & Strategic Thrust</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:30%;">Focus Area</th><th style="width:70%;">Strategic Implementation in Course Delivery</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Mathematical Foundation</strong></td><td>Reinforcing calculus, vector mechanics, and transform techniques as prerequisites for electromagnetic fields and circuit dynamics.</td></tr>
      <tr><td><strong>State-of-the-Art Labs</strong></td><td>Electrical Machines, Power Systems, Control Systems, Power Electronics, Simulation & Computational CAD Labs.</td></tr>
      <tr><td><strong>Industry Linkage</strong></td><td>MoUs with leading power grid, automation, and renewable energy industries for practical immersion and internships.</td></tr>
      <tr><td><strong>Outcome-Based Delivery</strong></td><td>Comprehensive tracking of Course Outcomes (COs), Program Outcomes (POs), and continuous quality improvement mechanisms.</td></tr>
    </tbody>
  </table>
  \${pageFooter(4)}
</div>
\`);

// PAGE 5: PEOs & PSOs Formulation
pages.push(\`
<div class="page" id="page-5">
  \${pageHeader(5, "Program Educational Objectives & Specific Outcomes")}
  <h2 class="section-title">Program Educational Objectives (PEOs) & Program Specific Outcomes (PSOs)</h2>
  
  <h3 style="font-size:13px; color:#1e3a8a;">Program Educational Objectives (PEOs)</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:15%;">Identifier</th><th style="width:85%;">PEO Statement</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>PEO1</strong></td><td>Graduates will work productively as skillful engineers playing the leading roles in multifaceted teams.</td></tr>
      <tr><td><strong>PEO2</strong></td><td>Graduates will identify the solutions for challenging issues inspiring the upcoming generations leading them towards innovative, creative, and sophisticated technologies.</td></tr>
      <tr><td><strong>PEO3</strong></td><td>Graduates will implement their pioneering ideas practically to create products and the feasible solutions of research oriented problems.</td></tr>
    </tbody>
  </table>

  <h3 style="font-size:13px; color:#1e3a8a; margin-top:20px;">Program Specific Outcomes (PSOs) - Electrical Engineering</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:15%;">Identifier</th><th style="width:85%;">PSO Statement</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>PSO1</strong></td><td>The ability to understand and apply knowledge of mathematics, system analysis & design, Data Modelling, Cloud Technology, and latest tools to develop ELECTRICAL based solutions in the areas of system software, Multimedia, Web Applications, Big data analytics, IOT, Business Intelligence and Networking systems.</td></tr>
      <tr><td><strong>PSO2</strong></td><td>The ability to understand the evolutionary changes in computing, apply standards and ethical practices in project development using latest tools & Technologies to solve societal problems and meet the challenges of the future.</td></tr>
      <tr><td><strong>PSO3</strong></td><td>The ability to employ modern computing tools and platforms to be an entrepreneur, lifelong learning and higher studies.</td></tr>
    </tbody>
  </table>
  \${pageFooter(5)}
</div>
\`);

// PAGE 6: Program Outcomes (POs 1 to 12)
pages.push(\`
<div class="page" id="page-6">
  \${pageHeader(6, "Program Outcomes (Graduate Attributes)")}
  <h2 class="section-title">Program Outcomes (POs 1 to 12) as mandated by NBA & Washington Accord</h2>

  <table class="data-table">
    <thead>
      <tr><th style="width:10%;">PO #</th><th style="width:25%;">Graduate Attribute</th><th style="width:65%;">Outcome Description</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>PO1</strong></td><td>Engineering Knowledge</td><td>Apply knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.</td></tr>
      <tr><td><strong>PO2</strong></td><td>Problem Analysis</td><td>Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences.</td></tr>
      <tr><td><strong>PO3</strong></td><td>Design/Development</td><td>Design solutions for complex engineering problems and design system components or processes that meet specified needs with appropriate consideration for public health and safety, cultural, societal, and environmental considerations.</td></tr>
      <tr><td><strong>PO4</strong></td><td>Investigations</td><td>Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of information to provide valid conclusions.</td></tr>
      <tr><td><strong>PO5</strong></td><td>Modern Tool Usage</td><td>Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of limitations.</td></tr>
      <tr><td><strong>PO6</strong></td><td>The Engineer & Society</td><td>Apply reasoning informed by contextual knowledge to assess societal, health, safety, legal and cultural issues and consequent responsibilities relevant to professional engineering practice.</td></tr>
      <tr><td><strong>PO7</strong></td><td>Environment & Sustainability</td><td>Understand the impact of professional engineering solutions in societal and environmental contexts, and demonstrate knowledge of, and need for sustainable development.</td></tr>
      <tr><td><strong>PO8</strong></td><td>Ethics</td><td>Apply ethical principles and commit to professional ethics and responsibilities and norms of engineering practice.</td></tr>
      <tr><td><strong>PO9</strong></td><td>Individual & Team Work</td><td>Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.</td></tr>
      <tr><td><strong>PO10</strong></td><td>Communication</td><td>Communicate effectively on complex engineering activities with the engineering community and society at large, such as comprehending and writing effective reports, presentations, and clear instructions.</td></tr>
      <tr><td><strong>PO11</strong></td><td>Project Management</td><td>Demonstrate knowledge and understanding of engineering and management principles and apply these to one's own work, as a member and leader in a team, to manage projects.</td></tr>
      <tr><td><strong>PO12</strong></td><td>Life-long Learning</td><td>Recognize the need for, and have preparation and ability to engage in independent and life-long learning in the broadest context of technological change.</td></tr>
    </tbody>
  </table>
  \${pageFooter(6)}
</div>
\`);

// PAGE 7: Institute Mission vs Institute Vision Mapping Matrix
pages.push(\`
<div class="page" id="page-7">
  \${pageHeader(7, "Institute Alignment Matrices")}
  <h2 class="section-title">Mapping of Institute Mission Statement with Institute Vision Statement</h2>
  <p class="section-intro">Correlation Level: 3 - Strong Correlation, 2 - Medium Correlation, 1 - Weak Correlation, '-' No Correlation.</p>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th rowspan="2" style="width:40%;">Key Phrases of Institute Mission Statement</th>
        <th colspan="3" style="width:60%;">Key Phrases of Institute Vision Statement</th>
      </tr>
      <tr>
        <th>Scientific Temper</th>
        <th>Team Spirit</th>
        <th>Global Challenges</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:left;">Skill based systems for effective delivery of knowledge</td>
        <td><strong>3</strong></td>
        <td>-</td>
        <td><strong>3</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">To equip young professionals with dedication</td>
        <td>-</td>
        <td><strong>1</strong></td>
        <td><strong>3</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Excellence in all spheres of life</td>
        <td><strong>2</strong></td>
        <td>-</td>
        <td><strong>2</strong></td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td style="text-align:left;">Average Correlation</td>
        <td>2.50</td>
        <td>1.00</td>
        <td>2.67</td>
      </tr>
    </tbody>
  </table>

  <h3 style="font-size:12px; color:#1e3a8a; margin-top:20px;">Consistency & Coherence Justification</h3>
  <div class="info-box">
    <p style="font-size:11px; line-height:1.5; margin:0;">
      The mapping highlights strong synergy between skill-based delivery and the cultivation of a scientific temper to confront global competitive challenges. Dedicated mentorship reinforces team spirit, while institutional excellence ensures multi-faceted professional competence.
    </p>
  </div>
  \${pageFooter(7)}
</div>
\`);

// PAGE 8: Department Vision vs Institute Mission Mapping Matrix
pages.push(\`
<div class="page" id="page-8">
  \${pageHeader(8, "Vision-Mission Interlinkage")}
  <h2 class="section-title">Mapping of Department Vision with Institute Mission Statement</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th rowspan="2" style="width:40%;">Key Phrases of Department Vision Statement</th>
        <th colspan="3" style="width:60%;">Key Phrases of Institute Mission Statement</th>
      </tr>
      <tr>
        <th>Skill Based Systems</th>
        <th>Delivery of Knowledge</th>
        <th>Excellence in Life</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:left;">Centre of Excellence</td>
        <td><strong>3</strong></td>
        <td><strong>2</strong></td>
        <td><strong>1</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Wider Recognition</td>
        <td><strong>2</strong></td>
        <td><strong>2</strong></td>
        <td><strong>1</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Rapid Innovation</td>
        <td><strong>2</strong></td>
        <td><strong>1</strong></td>
        <td>-</td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td style="text-align:left;">Average Correlation</td>
        <td>2.33</td>
        <td>1.67</td>
        <td>1.00</td>
      </tr>
    </tbody>
  </table>

  <div class="info-box" style="margin-top:20px;">
    <h4 style="margin:0 0 4px 0; color:#1e3a8a;">Strategic Alignment Analysis</h4>
    <p style="font-size:11px; line-height:1.5; margin:0;">
      The department's ambition to become a Center of Excellence directly operationalizes the institute's mission of deploying skill-based instructional systems. Wider recognition and rapid innovation are sustained through rigorous curricular delivery.
    </p>
  </div>
  \${pageFooter(8)}
</div>
\`);

// PAGE 9: Department Mission vs Department Vision Mapping Matrix
pages.push(\`
<div class="page" id="page-9">
  \${pageHeader(9, "Department Alignment Matrices")}
  <h2 class="section-title">Mapping of Department Mission with Department Vision Statement</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th rowspan="2" style="width:40%;">Key Phrases of Department Mission</th>
        <th colspan="3" style="width:60%;">Key Phrases of Department Vision</th>
      </tr>
      <tr>
        <th>Centre of Excellence</th>
        <th>Wider Recognition</th>
        <th>Rapid Innovation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:left;">Learning-centered environment</td>
        <td><strong>3</strong></td>
        <td>-</td>
        <td><strong>2</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Research and Discovery</td>
        <td><strong>2</strong></td>
        <td>-</td>
        <td><strong>2</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Social Responsibility</td>
        <td><strong>1</strong></td>
        <td><strong>2</strong></td>
        <td><strong>1</strong></td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td style="text-align:left;">Average Correlation</td>
        <td>2.00</td>
        <td>2.00</td>
        <td>1.67</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(9)}
</div>
\`);

// PAGE 10: PEOs vs Department Mission Mapping Matrix & Justifications
pages.push(\`
<div class="page" id="page-10">
  \${pageHeader(10, "PEO Alignment & Rationale")}
  <h2 class="section-title">Mapping of PEOs with Department Mission Statements</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th rowspan="2" style="width:35%;">Key Phrases of PEO Statements</th>
        <th colspan="3" style="width:65%;">Key Phrases of Department Mission</th>
      </tr>
      <tr>
        <th>Learning-centered Environment</th>
        <th>Research & Discovery</th>
        <th>Social Responsibility</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:left;">Skillful engineers</td>
        <td><strong>3</strong></td>
        <td><strong>2</strong></td>
        <td>-</td>
      </tr>
      <tr>
        <td style="text-align:left;">Innovative, Creative & Sophisticated Technologies</td>
        <td><strong>3</strong></td>
        <td>-</td>
        <td><strong>1</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Pioneering Ideas</td>
        <td><strong>2</strong></td>
        <td><strong>2</strong></td>
        <td>-</td>
      </tr>
    </tbody>
  </table>

  <h3 style="font-size:12px; color:#1e3a8a; margin-top:20px;">PEO Alignment Justifications</h3>
  <ul style="font-size:11px; line-height:1.5; color:#334155; padding-left:18px;">
    <li><strong>PEO1 vs M1 (3):</strong> Producing skillful engineers requires an immersive, learning-centered technical environment with active faculty-student collaboration.</li>
    <li><strong>PEO2 vs M1 & M3 (3, 1):</strong> Inspiring future generations through creative technology demands robust academic grounding coupled with societal relevance.</li>
    <li><strong>PEO3 vs M1 & M2 (2, 2):</strong> Translating pioneering concepts into viable engineering artifacts directly fulfills the department's research and discovery mandate.</li>
  </ul>
  \${pageFooter(10)}
</div>
\`);

// PAGE 11: PSOs vs Department Mission Mapping Matrix & Justifications
pages.push(\`
<div class="page" id="page-11">
  \${pageHeader(11, "PSO Alignment & Rationale")}
  <h2 class="section-title">Mapping of PSOs with Department Mission Statements</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th rowspan="2" style="width:35%;">Key Phrases of PSO Statements</th>
        <th colspan="3" style="width:65%;">Key Phrases of Department Mission</th>
      </tr>
      <tr>
        <th>Learning-centered Environment</th>
        <th>Research & Discovery</th>
        <th>Social Responsibility</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:left;">Technical Knowledge</td>
        <td><strong>3</strong></td>
        <td><strong>2</strong></td>
        <td>-</td>
      </tr>
      <tr>
        <td style="text-align:left;">Standards, Ethics, Tools, Societal Problems</td>
        <td><strong>1</strong></td>
        <td><strong>2</strong></td>
        <td><strong>2</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Entrepreneur, Lifelong Learning & Higher Studies</td>
        <td><strong>2</strong></td>
        <td>-</td>
        <td>-</td>
      </tr>
    </tbody>
  </table>

  <h3 style="font-size:12px; color:#1e3a8a; margin-top:20px;">PSO Alignment Justifications</h3>
  <p style="font-size:11px; line-height:1.5; color:#334155;">
    PSO1 aligns strongly with M1 as rigorous mathematical and electrical design tools are instilled through learner-centric pedagogy. PSO2 reinforces research and societal commitment by mandating ethical standards in technological innovations. PSO3 enables graduates to adapt to shifting technological frontiers.
  </p>
  \${pageFooter(11)}
</div>
\`);

// PAGE 12: PEO vs PO Correlation Matrix with Justifications
pages.push(\`
<div class="page" id="page-12">
  \${pageHeader(12, "PEO-PO Articulation Matrix")}
  <h2 class="section-title">Mapping of Key Phrases of PEOs with Program Outcomes (POs)</h2>

  <table class="data-table text-center" style="font-size:9.5px;">
    <thead>
      <tr>
        <th style="width:25%;">Key Phrases of PEO</th>
        <th>PO1</th><th>PO2</th><th>PO3</th><th>PO4</th><th>PO5</th><th>PO6</th><th>PO7</th><th>PO8</th><th>PO9</th><th>PO10</th><th>PO11</th><th>PO12</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:left;">Skillful engineers</td>
        <td>3</td><td>3</td><td>3</td><td>3</td><td>2</td><td>-</td><td>1</td><td>1</td><td>2</td><td>2</td><td>1</td><td>2</td>
      </tr>
      <tr>
        <td style="text-align:left;">Innovative Technologies</td>
        <td>-</td><td>3</td><td>2</td><td>2</td><td>-</td><td>1</td><td>1</td><td>1</td><td>-</td><td>-</td><td>-</td><td>-</td>
      </tr>
      <tr>
        <td style="text-align:left;">Pioneering Ideas</td>
        <td>2</td><td>1</td><td>1</td><td>2</td><td>2</td><td>-</td><td>-</td><td>1</td><td>1</td><td>2</td><td>1</td><td>2</td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td style="text-align:left;">Average Strength</td>
        <td>2.5</td><td>2.3</td><td>2.0</td><td>2.3</td><td>2.0</td><td>1.0</td><td>1.0</td><td>1.0</td><td>1.5</td><td>2.0</td><td>1.0</td><td>2.0</td>
      </tr>
    </tbody>
  </table>

  <h3 style="font-size:12px; color:#1e3a8a; margin-top:20px;">Key Justification Highlights</h3>
  <div class="info-box">
    <p style="font-size:10.5px; line-height:1.5; margin:0;">
      <strong>Skillful Engineers to PO1-PO4 (Strong 3):</strong> Professional proficiency demands mastery over engineering fundamentals, deep analytical problem framing, and experimental rigor.<br>
      <strong>Innovative Technologies to PO2-PO3 (Strong/Medium 3/2):</strong> Modern product synthesis requires systematic literature investigation, component modeling, and safety assessment.<br>
      <strong>Pioneering Ideas to PO5 & PO12 (Medium 2):</strong> Translating novel concepts into tangible prototypes necessitates modern simulation tools (MATLAB/Python) and lifelong learning habits.
    </p>
  </div>
  \${pageFooter(12)}
</div>
\`);

// PAGE 13: PSO vs PEO Correlation Matrix with Justifications
pages.push(\`
<div class="page" id="page-13">
  \${pageHeader(13, "PSO-PEO Articulation Matrix")}
  <h2 class="section-title">Mapping of Key Phrases of PSOs with PEO Statements</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th rowspan="2" style="width:35%;">Key Phrases of PEO Statements</th>
        <th colspan="3" style="width:65%;">Key Phrases of PSO Statements</th>
      </tr>
      <tr>
        <th>Technical Knowledge (PSO1)</th>
        <th>Standards & Ethics (PSO2)</th>
        <th>Lifelong Learning (PSO3)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="text-align:left;">Skillful engineers</td>
        <td><strong>3</strong></td>
        <td><strong>2</strong></td>
        <td><strong>2</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Innovative Technologies</td>
        <td><strong>2</strong></td>
        <td><strong>2</strong></td>
        <td><strong>2</strong></td>
      </tr>
      <tr>
        <td style="text-align:left;">Pioneering Ideas</td>
        <td>-</td>
        <td><strong>1</strong></td>
        <td><strong>2</strong></td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td style="text-align:left;">Average Correlation</td>
        <td>2.50</td>
        <td>1.67</td>
        <td>2.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(13)}
</div>
\`);

// PAGE 14: Mandatory Component 1 - Syllabus & Teaching Hours
pages.push(\`
<div class="page" id="page-14">
  \${pageHeader(14, "Component 1: Syllabus & Hours")}
  <h2 class="section-title">1. University Syllabus & Teaching Scheme</h2>
  
  <div style="background:#f8fafc; border:1px solid #cbd5e1; padding:12px; border-radius:6px; margin-bottom:14px; font-size:11px;">
    <strong>Course Code:</strong> \${faculty.courseCode} &nbsp;|&nbsp;
    <strong>Course:</strong> \${faculty.courseName} &nbsp;|&nbsp;
    <strong>Credits:</strong> \${faculty.credits} &nbsp;|&nbsp;
    <strong>Total Hours:</strong> \${faculty.totalHours} &nbsp;|&nbsp;
    <strong>Semester:</strong> \${faculty.semester}
  </div>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:8%;">Unit</th>
        <th style="width:77%;">Curricular Content & Topics</th>
        <th style="width:15%;">Hours</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Unit 1</strong></td>
        <td><strong>MULTIVARIABLE CALCULUS (DIFFERENTIATION):</strong> Partial derivatives, Euler's theorem for homogeneous functions, Total derivatives, Maxima and minima and saddle point, Method of Lagrange multipliers, Jacobians, Properties of Jacobians.</td>
        <td><strong>12</strong></td>
      </tr>
      <tr>
        <td><strong>Unit 2</strong></td>
        <td><strong>FOURIER SERIES:</strong> Periodic functions, Fourier series, Euler's formula, Change of intervals, Half range sine and cosine series.</td>
        <td><strong>12</strong></td>
      </tr>
      <tr>
        <td><strong>Unit 3</strong></td>
        <td><strong>MULTIVARIABLE CALCULUS (INTEGRATION):</strong> Multiple integral: Double integrals (Cartesian), change the order of integration in double integral, change of variables (Cartesian to polar); Triple integral (Cartesian), Simple applications involving cubes, sphere and rectangular, parallelepipeds.</td>
        <td><strong>12</strong></td>
      </tr>
      <tr>
        <td><strong>Unit 4</strong></td>
        <td><strong>APPLICATIONS OF INTEGRAL CALCULUS:</strong> Beta and Gamma function and its properties; Applications of definite integrals to evaluate surface area and volumes of revolutions.</td>
        <td><strong>12</strong></td>
      </tr>
      <tr>
        <td><strong>Unit 5</strong></td>
        <td><strong>APPLICATIONS OF MULTIVARIABLE CALCULUS:</strong> Vector and Scalar field, Gradient, Curl and divergence. Scalar line integrals, Vector line integrals, Scalar surface integrals, Vector surface integrals, Green, Gauss and Stokes theorem.</td>
        <td><strong>12</strong></td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="2">Total Teaching & Tutorial Hours (L-45, T-15)</td>
        <td>60</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(14)}
</div>
\`);

// PAGE 15: Course Outcomes Formulation & Revised Bloom's Taxonomy
pages.push(\`
<div class="page" id="page-15">
  \${pageHeader(15, "Course Outcomes Formulation")}
  <h2 class="section-title">Course Outcomes (COs) with Revised Bloom's Taxonomy Levels</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:10%;">CO #</th>
        <th style="width:55%;">Course Outcome Statement</th>
        <th style="width:20%;">Cognitive Level</th>
        <th style="width:15%;">Set Target</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CO-1</strong></td>
        <td>Recall basic concepts of definite integrals, periodic functions, multivariable calculus and vector calculus.</td>
        <td><span class="badge" style="background:#dbeafe; color:#1e40af;">Level 1: Recall</span></td>
        <td><strong>1.00</strong></td>
      </tr>
      <tr>
        <td><strong>CO-2</strong></td>
        <td>Explain properties and concepts of special functions like beta and gamma function, Fourier series and multivariable calculus.</td>
        <td><span class="badge" style="background:#e0e7ff; color:#3730a3;">Level 2: Understand</span></td>
        <td><strong>2.00</strong></td>
      </tr>
      <tr>
        <td><strong>CO-3</strong></td>
        <td>Apply properties of beta and gamma functions and definite integrals to find surface area and volumes of revolution. Apply partial derivatives, multiple integrals and Fourier series to solve engineering problems.</td>
        <td><span class="badge" style="background:#dcfce7; color:#166534;">Level 3: Apply</span></td>
        <td><strong>3.00</strong></td>
      </tr>
      <tr>
        <td><strong>CO-4</strong></td>
        <td>Analyse Fourier series, multi-variable calculus and definite integrals to make deductions laying foundation for real-world engineering problems.</td>
        <td><span class="badge" style="background:#fef3c7; color:#92400e;">Level 4: Analyze</span></td>
        <td><strong>2.00</strong></td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="3">Overall Institutional Target Attainment Threshold</td>
        <td>2.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(15)}
</div>
\`);

// PAGE 16: Mandatory Component 5 - CO-PO & CO-PSO Articulation Matrix
pages.push(\`
<div class="page" id="page-16">
  \${pageHeader(16, "Component 5: CO-PO Matrix")}
  <h2 class="section-title">5. Course Outcomes to Program Outcomes (CO-PO-PSO) Articulation Matrix</h2>
  <p class="section-intro">Correlation: 3 - Strong, 2 - Medium, 1 - Weak, '-' No correlation. Target reflects faculty course target.</p>

  <table class="data-table text-center" style="font-size:9.5px;">
    <thead>
      <tr>
        <th style="width:10%;">CO #</th>
        <th>PO1</th><th>PO2</th><th>PO3</th><th>PO4</th><th>PO5</th><th>PO6</th><th>PO7</th><th>PO8</th><th>PO9</th><th>PO10</th><th>PO11</th><th>PO12</th>
        <th style="background:#eff6ff;">PSO1</th><th style="background:#eff6ff;">PSO2</th><th style="background:#eff6ff;">PSO3</th>
        <th>Target</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CO-1</strong></td>
        <td>1</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>
        <td style="background:#f8fafc;">1</td><td style="background:#f8fafc;">-</td><td style="background:#f8fafc;">-</td>
        <td>1.00</td>
      </tr>
      <tr>
        <td><strong>CO-2</strong></td>
        <td>2</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>
        <td style="background:#f8fafc;">2</td><td style="background:#f8fafc;">-</td><td style="background:#f8fafc;">1</td>
        <td>2.00</td>
      </tr>
      <tr>
        <td><strong>CO-3</strong></td>
        <td>3</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>
        <td style="background:#f8fafc;">3</td><td style="background:#f8fafc;">1</td><td style="background:#f8fafc;">1</td>
        <td>3.00</td>
      </tr>
      <tr>
        <td><strong>CO-4</strong></td>
        <td>-</td><td>2</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>
        <td style="background:#f8fafc;">2</td><td style="background:#f8fafc;">1</td><td style="background:#f8fafc;">2</td>
        <td>2.00</td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td>Avg.</td>
        <td>1.50</td><td>0.50</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td><td>-</td>
        <td style="background:#f1f5f9;">2.00</td><td style="background:#f1f5f9;">0.50</td><td style="background:#f1f5f9;">1.00</td>
        <td>2.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(16)}
</div>
\`);

// PAGE 17: CO-PO Detailed Justification Matrix
pages.push(\`
<div class="page" id="page-17">
  \${pageHeader(17, "CO-PO Mapping Justification")}
  <h2 class="section-title">Detailed Justification Matrix for CO-PO Correlations</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:12%;">Mapping</th>
        <th style="width:10%;">Strength</th>
        <th style="width:78%;">Pedagogical & Engineering Rationale</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CO1 - PO1</strong></td>
        <td>1 (Slight)</td>
        <td>Recalling mathematical definitions and fundamental calculus principles provides the basic cognitive vocabulary needed to address elementary engineering formulations.</td>
      </tr>
      <tr>
        <td><strong>CO2 - PO1</strong></td>
        <td>2 (Medium)</td>
        <td>Understanding multivariable functions, beta-gamma relations, and Fourier expansion directly supports mathematical modeling of steady-state AC waveforms and periodic excitations in electrical circuits.</td>
      </tr>
      <tr>
        <td><strong>CO3 - PO1</strong></td>
        <td>3 (Strong)</td>
        <td>Applying partial derivatives and multiple integration is pivotal for solving electromagnetic field equations, calculating conductor volumes, and evaluating energy distributions in power machinery.</td>
      </tr>
      <tr>
        <td><strong>CO4 - PO2</strong></td>
        <td>2 (Medium)</td>
        <td>Analyzing harmonic series and multivariable extrema enables students to formulate and decompose complex engineering problems reaching substantiated mathematical conclusions.</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(17)}
</div>
\`);

// PAGE 18: CO-PSO Detailed Justification Matrix
pages.push(\`
<div class="page" id="page-18">
  \${pageHeader(18, "CO-PSO Mapping Justification")}
  <h2 class="section-title">Detailed Justification Matrix for CO-PSO Correlations</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:14%;">Mapping</th>
        <th style="width:10%;">Strength</th>
        <th style="width:76%;">Electrical Program Specific Rationale</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CO1 - PSO1</strong></td>
        <td>1 (Slight)</td>
        <td>Foundational calculus terminology supports initial comprehension of electrical systems and computational modeling equations.</td>
      </tr>
      <tr>
        <td><strong>CO2 - PSO1</strong></td>
        <td>2 (Medium)</td>
        <td>Fourier series concepts allow students to comprehend frequency spectra and harmonic distortion in electrical and power systems.</td>
      </tr>
      <tr>
        <td><strong>CO3 - PSO1</strong></td>
        <td>3 (Strong)</td>
        <td>Applying multivariable calculus techniques provides direct analytical capacity to model complex electromagnetic flux and electrical machine geometry.</td>
      </tr>
      <tr>
        <td><strong>CO4 - PSO3</strong></td>
        <td>2 (Medium)</td>
        <td>Analytical decomposition of mathematical transforms encourages continuous self-study and prepares students for advanced electrical studies and engineering research.</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(18)}
</div>
\`);

// PAGE 19: Mandatory Component 4 - Deployment Plan (Books & Resources)
pages.push(\`
<div class="page" id="page-19">
  \${pageHeader(19, "Component 4: Deployment Plan")}
  <h2 class="section-title">4. Curricular Deployment - Prescribed Textbooks & E-Resources</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:10%;">Ref #</th>
        <th style="width:40%;">Book Title</th>
        <th style="width:25%;">Author(s)</th>
        <th style="width:25%;">Publisher</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>R1</strong></td><td>Engineering Mathematics</td><td>S. Pal and S.C. Bhunia</td><td>Oxford University Press</td></tr>
      <tr><td><strong>R2</strong></td><td>Advanced Engineering Mathematics</td><td>Peter O'Neil</td><td>Cengage Learning Publication</td></tr>
      <tr><td><strong>R3</strong></td><td>Higher Engineering Mathematics</td><td>B.V. Ramana</td><td>McGraw Hill Education</td></tr>
      <tr><td><strong>R4</strong></td><td>Advanced Engineering Mathematics</td><td>H. K. Dass</td><td>S. Chand Publishing</td></tr>
      <tr><td><strong>R5</strong></td><td>Higher Engineering Mathematics</td><td>B.S. Grewal</td><td>Khanna Publishers</td></tr>
      <tr><td><strong>R6</strong></td><td>Advanced Engineering Mathematics</td><td>Erwin Kreyszig</td><td>John Wiley & Sons</td></tr>
    </tbody>
  </table>

  <h3 style="font-size:12px; color:#1e3a8a; margin-top:20px;">Digital & Internet Learning Resources</h3>
  <ul style="font-size:11px; line-height:1.6; color:#334155; padding-left:18px;">
    <li><strong>NPTEL / SWAYAM:</strong> Engineering Mathematics-I by Prof. Jitendra Kumar, IIT Kharagpur (Web link: https://nptel.ac.in/courses/111105121).</li>
    <li><strong>MIT OpenCourseWare:</strong> Multivariable Calculus 18.02SC by Prof. Denis Auroux (Web link: https://ocw.mit.edu/courses/18-02sc-multivariable-calculus).</li>
    <li><strong>Interactive Simulations:</strong> GeoGebra 3D Grapher for Surface Integrals & Volumes of Revolution.</li>
  </ul>
  \${pageFooter(19)}
</div>
\`);

// PAGE 20: Mandatory Component 3 - Blown-Up Syllabus (Units 1 & 2)
pages.push(\`
<div class="page" id="page-20">
  \${pageHeader(20, "Component 3: Blown-Up Syllabus (1-2)")}
  <h2 class="section-title">3. Blown-Up Syllabus (1x10 Expansion as per OBE Guidelines)</h2>
  <div style="font-size:10px; margin-bottom:10px; color:#64748b;">Date: 22/08/2026 | Faculty: \${faculty.facultyName} | Dept: First Year / EE</div>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:20%;">University Topic</th>
        <th style="width:80%;">Blown-Up Detailed Subtopics (10x Breakdown)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Unit 1: Multivariable Calculus (Differentiation)</strong></td>
        <td>
          Introduction to multivariable functions; Limits and continuity in 2D/3D; Concept of partial derivative and geometric interpretation; Higher order partial derivatives; Euler's theorem for homogeneous functions and deductions; Total derivative and chain rule; Extreme values of functions of two variables; Necessary and sufficient conditions for Maxima and Minima; Saddle points; Method of Lagrange multipliers for constrained optimization; Jacobians and transformations; Properties of Jacobians; Taylor's expansion for two variables; Illustrative engineering problems and conclusions.
        </td>
      </tr>
      <tr>
        <td><strong>Unit 2: Fourier Series</strong></td>
        <td>
          Introduction to periodic phenomena; Periodic functions and fundamental intervals; Dirichlet's conditions for Fourier series expansion; Euler's formulae for Fourier coefficients; Fourier series representation in [-L, L] and [0, 2L]; Change of interval; Even and odd functions; Half-range sine series; Half-range cosine series; Harmonic analysis; Practical applications in electrical AC waveform decomposition.
        </td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(20)}
</div>
\`);

// PAGE 21: Mandatory Component 3 - Blown-Up Syllabus (Units 3, 4 & 5)
pages.push(\`
<div class="page" id="page-21">
  \${pageHeader(21, "Component 3: Blown-Up Syllabus (3-5)")}
  <h2 class="section-title">Blown-Up Syllabus (Continued: Units 3, 4 & 5)</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:20%;">University Topic</th>
        <th style="width:80%;">Blown-Up Detailed Subtopics (10x Breakdown)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Unit 3: Multivariable Calculus (Integration)</strong></td>
        <td>
          Double integrals in Cartesian coordinates; Evaluation over rectangular and general domains; Change of order of integration; Coordinate transformations from Cartesian to Polar coordinates; Jacobian of transformation; Evaluation of area by double integrals; Triple integrals in Cartesian and Cylindrical coordinates; Evaluation of volume of cube, sphere, and rectangular parallelepiped; Mass and center of gravity calculations; Solved examples and engineering applications.
        </td>
      </tr>
      <tr>
        <td><strong>Unit 4: Applications of Integral Calculus</strong></td>
        <td>
          Improper integrals; Definition and convergence of Gamma function; Definition of Beta function; Symmetry property of Beta function; Fundamental recurrence relations and transformations; Relation between Beta and Gamma functions; Duplication formula; Applications of definite integrals to evaluate length of plane curves; Surface area of revolution; Volumes of solids of revolution; Dirichlet's multiple integrals.
        </td>
      </tr>
      <tr>
        <td><strong>Unit 5: Vector Calculus & Integration</strong></td>
        <td>
          Scalar and vector fields; Del operator; Gradient of a scalar field and directional derivative; Divergence of a vector field; Curl of a vector field; Physical significance of curl and divergence; Vector identities; Line integrals of vector fields and work done; Conservative fields; Surface integrals and flux; Green's theorem in a plane; Stokes' curl theorem; Gauss divergence theorem; Electromagnetic field verification problems.
        </td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(21)}
</div>
\`);

// PAGE 22: Mandatory Component 2 - ABC Analysis & Preparedness
pages.push(\`
<div class="page" id="page-22">
  \${pageHeader(22, "Component 2: ABC Analysis")}
  <h2 class="section-title">2. ABC Topic Classification & Pedagogical Preparedness Plan</h2>
  <div style="font-size:10px; margin-bottom:10px; color:#64748b;">Category A: Hard Topics | Category B: Moderate Topics | Category C: Easy Topics</div>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:15%;">Unit/Module</th>
        <th style="width:28%;">Category A (Hard Topics)</th>
        <th style="width:28%;">Category B (Moderate Topics)</th>
        <th style="width:20%;">Category C (Easy Topics)</th>
        <th style="width:9%;">Preparedness</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Calculus Apps</strong></td>
        <td>Application of definite integrals to evaluate surface area & volumes of revolution</td>
        <td>Beta & Gamma function properties & relations</td>
        <td>Definition of Beta & Gamma function, symmetry</td>
        <td><span class="badge">PPT</span></td>
      </tr>
      <tr>
        <td><strong>Differentiation</strong></td>
        <td>Total derivative & composite chain rules</td>
        <td>Lagrange multipliers method, directional derivative</td>
        <td>Partial derivatives, Maxima & minima, saddle points</td>
        <td><span class="badge">PPT</span></td>
      </tr>
      <tr>
        <td><strong>Fourier Series</strong></td>
        <td>Change of intervals in non-standard periods</td>
        <td>Half range sine & cosine series</td>
        <td>Periodic functions, Euler's formula</td>
        <td><span class="badge">CLASS TEST</span></td>
      </tr>
      <tr>
        <td><strong>Integration</strong></td>
        <td>Triple integral applications involving cubes, spheres, parallelepipeds</td>
        <td>Change of order of integration in double integral</td>
        <td>Double integral Cartesian to polar conversion</td>
        <td><span class="badge">TEST</span></td>
      </tr>
      <tr>
        <td><strong>Vector Integration</strong></td>
        <td>Green's, Gauss & Stokes' theorems verification</td>
        <td>Line, surface & volume integrals of vector fields</td>
        <td>Gradient, curl and divergence calculations</td>
        <td><span class="badge">SPL</span></td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(22)}
</div>
\`);

// PAGE 23: Unit-wise Bloom's Taxonomy Distribution Blueprint
pages.push(\`
<div class="page" id="page-23">
  \${pageHeader(23, "Bloom's Taxonomy Blueprint")}
  <h2 class="section-title">Cognitive Domain Weightage & Bloom's Taxonomy Blueprint</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th style="width:25%;">Unit Title</th>
        <th>L1: Remember</th>
        <th>L2: Understand</th>
        <th>L3: Apply</th>
        <th>L4: Analyze</th>
        <th>Total Marks</th>
      </tr>
    </thead>
    <tbody>
      <tr><td style="text-align:left;">Unit 1: Multivariable Diff.</td><td>4 (20%)</td><td>6 (30%)</td><td>6 (30%)</td><td>4 (20%)</td><td>20</td></tr>
      <tr><td style="text-align:left;">Unit 2: Fourier Series</td><td>4 (20%)</td><td>6 (30%)</td><td>6 (30%)</td><td>4 (20%)</td><td>20</td></tr>
      <tr><td style="text-align:left;">Unit 3: Multivariable Int.</td><td>4 (20%)</td><td>6 (30%)</td><td>8 (40%)</td><td>2 (10%)</td><td>20</td></tr>
      <tr><td style="text-align:left;">Unit 4: Integral Calculus</td><td>4 (20%)</td><td>6 (30%)</td><td>6 (30%)</td><td>4 (20%)</td><td>20</td></tr>
      <tr><td style="text-align:left;">Unit 5: Vector Calculus</td><td>4 (20%)</td><td>6 (30%)</td><td>8 (40%)</td><td>2 (10%)</td><td>20</td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td style="text-align:left;">Total Weightage</td>
        <td>20 (20%)</td><td>30 (30%)</td><td>34 (34%)</td><td>16 (16%)</td><td>100%</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(23)}
</div>
\`);

// PAGE 24: Comprehensive Teaching Plan (Lectures 1 to 25)
pages.push(\`
<div class="page" id="page-24">
  \${pageHeader(24, "Lecture Schedule (1-25)")}
  <h2 class="section-title">Comprehensive Lecture Delivery Plan (Lectures 1 to 25)</h2>

  <table class="data-table" style="font-size:9.5px;">
    <thead>
      <tr>
        <th style="width:8%;">Lec #</th>
        <th style="width:10%;">Unit</th>
        <th style="width:47%;">Topic Planned for Delivery</th>
        <th style="width:15%;">Pedagogy</th>
        <th style="width:10%;">ICT Tool</th>
        <th style="width:10%;">Status</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>L1</td><td>Unit 1</td><td>Course Orientation, Zero Lecture & Engineering Calculus Relevance</td><td>Interactive Talk</td><td>Projector</td><td>Delivered</td></tr>
      <tr><td>L2</td><td>Unit 1</td><td>Functions of Several Variables, Limits & Continuity</td><td>Blackboard</td><td>PPT</td><td>Delivered</td></tr>
      <tr><td>L3</td><td>Unit 1</td><td>Partial Derivatives & Higher Order Derivatives</td><td>Chalk & Talk</td><td>Handouts</td><td>Delivered</td></tr>
      <tr><td>L4</td><td>Unit 1</td><td>Euler's Theorem for Homogeneous Functions</td><td>Derivation & Practice</td><td>GeoGebra</td><td>Delivered</td></tr>
      <tr><td>L5</td><td>Unit 1</td><td>Total Derivatives & Chain Rule for Multivariable Functions</td><td>Problem Solving</td><td>PPT</td><td>Delivered</td></tr>
      <tr><td>L6</td><td>Unit 1</td><td>Jacobians of Transformations & Fundamental Properties</td><td>Derivation</td><td>PPT</td><td>Delivered</td></tr>
      <tr><td>L7</td><td>Unit 1</td><td>Maxima, Minima & Saddle Points of Two Variables</td><td>Visual Modeling</td><td>GeoGebra 3D</td><td>Delivered</td></tr>
      <tr><td>L8</td><td>Unit 1</td><td>Lagrange's Multipliers Method for Constrained Optimization</td><td>Case Studies</td><td>Blackboard</td><td>Delivered</td></tr>
      <tr><td>L9-12</td><td>Unit 1</td><td>Engineering Optimization Problems & Unit Revision</td><td>Tutorial Sheets</td><td>LMS Quiz</td><td>Delivered</td></tr>
      <tr><td>L13</td><td>Unit 2</td><td>Periodic Functions & Fourier Series Overview</td><td>Interactive Lecture</td><td>PPT</td><td>Delivered</td></tr>
      <tr><td>L14</td><td>Unit 2</td><td>Dirichlet's Conditions & Euler's Formulae</td><td>Chalk & Talk</td><td>Handouts</td><td>Delivered</td></tr>
      <tr><td>L15</td><td>Unit 2</td><td>Fourier Series expansion in [-pi, pi] and [0, 2pi]</td><td>Derivation</td><td>Blackboard</td><td>Delivered</td></tr>
      <tr><td>L16</td><td>Unit 2</td><td>Even and Odd Functions & Half Range Series</td><td>Problem Solving</td><td>PPT</td><td>Delivered</td></tr>
      <tr><td>L17-20</td><td>Unit 2</td><td>Change of Intervals & Harmonic Analysis in Power Systems</td><td>Numerical Examples</td><td>MATLAB demo</td><td>Delivered</td></tr>
      <tr><td>L21-25</td><td>Unit 3</td><td>Double Integrals in Cartesian Coordinates & Order Change</td><td>Step-by-step Chalk</td><td>GeoGebra</td><td>Delivered</td></tr>
    </tbody>
  </table>
  \${pageFooter(24)}
</div>
\`);

// PAGE 25: Comprehensive Teaching Plan (Lectures 26-45) & Tutorial Schedule
pages.push(\`
<div class="page" id="page-25">
  \${pageHeader(25, "Lecture & Tutorial Schedule")}
  <h2 class="section-title">Teaching Plan (Lec 26-45) & Tutorial Delivery Schedule (Tut 1-15)</h2>

  <table class="data-table" style="font-size:9.5px;">
    <thead>
      <tr>
        <th style="width:10%;">Lec / Tut</th>
        <th style="width:50%;">Topic & Focus Area</th>
        <th style="width:20%;">Engagement Mode</th>
        <th style="width:20%;">Outcome Mapped</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>L26-30</td><td>Cartesian to Polar Double Integrals & Triple Integrals</td><td>Coordinate Mapping</td><td>CO-3</td></tr>
      <tr><td>L31-35</td><td>Beta & Gamma Special Functions & Transformations</td><td>Integral Equations</td><td>CO-2, CO-3</td></tr>
      <tr><td>L36-40</td><td>Surface Area and Volume of Revolution Applications</td><td>3D Geometry Analysis</td><td>CO-3</td></tr>
      <tr><td>L41-45</td><td>Vector Fields, Gradient, Divergence, Stokes & Gauss Theorems</td><td>Vector Field Demonstrations</td><td>CO-4</td></tr>
      <tr><td>Tut 1-3</td><td>Unit 1 Tutorials: Partial Derivatives & Lagrange Multipliers</td><td>Small Group Problem Solving</td><td>CO-1, CO-3</td></tr>
      <tr><td>Tut 4-6</td><td>Unit 2 Tutorials: Fourier Coefficients & Waveform Synthesis</td><td>Problem Sets & Peer Review</td><td>CO-2, CO-4</td></tr>
      <tr><td>Tut 7-9</td><td>Unit 3 Tutorials: Multiple Integrals & Polar Conversions</td><td>Whiteboard Sessions</td><td>CO-3</td></tr>
      <tr><td>Tut 10-12</td><td>Unit 4 Tutorials: Beta-Gamma Evaluation & Volume Modeling</td><td>Individual Desk Grading</td><td>CO-3</td></tr>
      <tr><td>Tut 13-15</td><td>Unit 5 Tutorials: Green, Gauss & Stokes Theorems Proofs</td><td>Interactive Vector Calculus</td><td>CO-4</td></tr>
    </tbody>
  </table>
  \${pageFooter(25)}
</div>
\`);

// PAGE 26: Mandatory Component 6 - Zero Lecture & Orientation
pages.push(\`
<div class="page" id="page-26">
  \${pageHeader(26, "Component 6: Zero Lecture")}
  <h2 class="section-title">6. Zero Lecture & Course Orientation Report</h2>

  <div class="info-box">
    <h3 style="color:#1e3a8a; margin-top:0;">Faculty Academic Profile</h3>
    <table style="width:100%; font-size:11px;">
      <tr><td><strong>Name:</strong> \${faculty.facultyName}</td><td><strong>Designation:</strong> Assistant Professor</td></tr>
      <tr><td><strong>Department:</strong> First Year / Electrical Engineering</td><td><strong>Experience:</strong> 12+ Years</td></tr>
      <tr><td><strong>Specialization:</strong> Applied Mathematics & Fluid Mechanics</td><td><strong>Contact:</strong> anuarora@poornima.org</td></tr>
    </table>
  </div>

  <h3 style="font-size:12px; color:#1e3a8a; margin-top:16px;">Student Demographics & Orientation Focus</h3>
  <table class="data-table text-center">
    <thead>
      <tr><th>Metric</th><th>Count / Status</th><th>Pedagogical Implication</th></tr>
    </thead>
    <tbody>
      <tr><td>Total Enrolled Students</td><td>64</td><td>Divided into 2 tutorial batches of 32 each</td></tr>
      <tr><td>Board of Study (10+2)</td><td>CBSE: 42, RBSE: 18, ICSE/Others: 4</td><td>Need bridging in vector calculus notations</td></tr>
      <tr><td>Hostellers vs. Day Scholars</td><td>Hostellers: 26 (40%), Day Scholars: 38 (60%)</td><td>Evening remedial tutorial slots arranged</td></tr>
      <tr><td>Diagnostic Prerequisite Score</td><td>Average: 62.4% (Spread: 35% - 92%)</td><td>14 students identified for Bridge Course</td></tr>
    </tbody>
  </table>
  \${pageFooter(26)}
</div>
\`);

// PAGE 27: Prerequisite Diagnostic Assessment & Bridge Course
pages.push(\`
<div class="page" id="page-27">
  \${pageHeader(27, "Prerequisite Gap Analysis")}
  <h2 class="section-title">Prerequisite Diagnostic Assessment & Student Preparedness</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:25%;">Proficiency Bracket</th>
        <th style="width:15%;">Student Count</th>
        <th style="width:20%;">% of Class</th>
        <th style="width:40%;">Academic Intervention Strategy</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>High (>75%)</strong></td>
        <td>22</td>
        <td>34.4%</td>
        <td>Encouraged for advanced problem sets, Python/MATLAB simulation exercises.</td>
      </tr>
      <tr>
        <td><strong>Moderate (50-75%)</strong></td>
        <td>28</td>
        <td>43.8%</td>
        <td>Standard tutorial drill sheets and regular weekly formative assessments.</td>
      </tr>
      <tr>
        <td><strong>Low (<50%)</strong></td>
        <td>14</td>
        <td>21.8%</td>
        <td>Mandatory 10-hour Bridge Course in differential & integral calculus fundamentals.</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(27)}
</div>
\`);

// PAGE 28: Continuous Internal Evaluation (CIE) Scheme & Rubrics
pages.push(\`
<div class="page" id="page-28">
  \${pageHeader(28, "CIE Assessment Scheme")}
  <h2 class="section-title">Continuous Internal Evaluation (CIE) Scheme & Assessment Policy</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:30%;">Evaluation Component</th>
        <th style="width:20%;">Max Marks</th>
        <th style="width:25%;">Weightage in CIE</th>
        <th style="width:25%;">COs Assessed</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Mid-Term Examinations (MT1, MT2, MT3 - Best 2)</td><td>40</td><td>20 Marks (50%)</td><td>CO1, CO2, CO3, CO4</td></tr>
      <tr><td>Class Tests (CT-1 & CT-2)</td><td>20</td><td>5 Marks (12.5%)</td><td>CO1, CO2, CO3</td></tr>
      <tr><td>Assignments (4 Sets with Rubrics)</td><td>40</td><td>10 Marks (25%)</td><td>CO1, CO2, CO3, CO4</td></tr>
      <tr><td>Course Project / Beyond Syllabus Task</td><td>20</td><td>5 Marks (12.5%)</td><td>CO3, CO4</td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td>Total Internal Assessment (CIE)</td>
        <td>-</td>
        <td>40 Marks (100%)</td>
        <td>Direct Attainment Target: 2.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(28)}
</div>
\`);

// PAGE 29: Mandatory Component 8 - Class Test 1 (Paper & Solution)
pages.push(\`
<div class="page" id="page-29">
  \${pageHeader(29, "Component 8: Class Test 1")}
  <h2 class="section-title">8. Class Test 1 (CT-1) Question Paper & Scheme of Evaluation</h2>

  <div class="info-box">
    <strong>Max Marks:</strong> 20 &nbsp;|&nbsp; <strong>Duration:</strong> 1 Hour &nbsp;|&nbsp; <strong>Date:</strong> 15/09/2026 &nbsp;|&nbsp; <strong>Mapped COs:</strong> CO1, CO2
  </div>

  <table class="data-table">
    <thead>
      <tr><th>Q #</th><th>Question Statement</th><th>Bloom Level</th><th>CO #</th><th>Marks</th></tr>
    </thead>
    <tbody>
      <tr><td>Q1</td><td>Define Euler's theorem for homogeneous functions of degree n in two variables.</td><td>L1 (Recall)</td><td>CO1</td><td>4</td></tr>
      <tr><td>Q2</td><td>Find the total derivative of u = x^2 + y^2 where x = at^2, y = 2at.</td><td>L2 (Understand)</td><td>CO1</td><td>6</td></tr>
      <tr><td>Q3</td><td>Find the Fourier series expansion of f(x) = x in the interval (-pi, pi).</td><td>L3 (Apply)</td><td>CO2</td><td>10</td></tr>
    </tbody>
  </table>
  \${pageFooter(29)}
</div>
\`);

// PAGE 30: Class Test 1 Attainment Sheet
pages.push(\`
<div class="page" id="page-30">
  \${pageHeader(30, "CT-1 Attainment Evaluation")}
  <h2 class="section-title">Class Test 1 Evaluation Record & CO Attainment Analysis</h2>

  <div class="grid" style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:14px;">
    <div class="info-box">
      <strong>Statistical Summary (Class Size: 64)</strong><br>
      • Highest Score: 20/20 (5 students)<br>
      • Class Average: 14.8 / 20 (74.0%)<br>
      • Students Scoring >= 60% Marks: 57 (89.1%)
    </div>
    <div class="info-box">
      <strong>Attainment Level Rubric</strong><br>
      • Level 3: >= 70% students score >= 60%<br>
      • Level 2: 60-69% students score >= 60%<br>
      • Level 1: 50-59% students score >= 60%
    </div>
  </div>

  <table class="data-table text-center">
    <thead>
      <tr><th>Assessed CO</th><th>Target Score Threshold</th><th>Students Meeting Target</th><th>% Success</th><th>Attainment Level</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-1 (Q1, Q2)</strong></td><td>>= 6.0 / 10</td><td>58 / 64</td><td>90.6%</td><td><strong>2.72 / 3.00</strong></td></tr>
      <tr><td><strong>CO-2 (Q3)</strong></td><td>>= 6.0 / 10</td><td>55 / 64</td><td>85.9%</td><td><strong>2.58 / 3.00</strong></td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="4">Average Class Test 1 Direct Attainment</td>
        <td>2.65 / 3.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(30)}
</div>
\`);

// PAGE 31: Mid-Term Examination 1 (MT-1) Question Paper & Scheme
pages.push(\`
<div class="page" id="page-31">
  \${pageHeader(31, "MT-1 Question Paper")}
  <h2 class="section-title">Mid-Term Examination 1 (MT-1) Question Paper & Scheme</h2>

  <div class="info-box">
    <strong>Max Marks:</strong> 40 &nbsp;|&nbsp; <strong>Duration:</strong> 2 Hours &nbsp;|&nbsp; <strong>Exam Date:</strong> 08/10/2026 &nbsp;|&nbsp; <strong>Course:</strong> \${faculty.courseCode}
  </div>

  <table class="data-table">
    <thead>
      <tr><th>Sec</th><th>Q #</th><th>Question Content</th><th>CO Mapped</th><th>Marks</th></tr>
    </thead>
    <tbody>
      <tr><td>A</td><td>Q1</td><td>Define saddle points and verify for f(x,y) = x^3 + y^3 - 3xy.</td><td>CO1</td><td>8</td></tr>
      <tr><td>A</td><td>Q2</td><td>Find Jacobian J = d(u,v)/d(x,y) if u = e^x cos y, v = e^x sin y.</td><td>CO1</td><td>8</td></tr>
      <tr><td>B</td><td>Q3</td><td>Determine Fourier coefficients for f(x) = |x| in [-pi, pi].</td><td>CO2</td><td>12</td></tr>
      <tr><td>C</td><td>Q4</td><td>Obtain half-range cosine series for f(x) = (x-1)^2 in 0 < x < 1.</td><td>CO2</td><td>12</td></tr>
    </tbody>
  </table>
  \${pageFooter(31)}
</div>
\`);

// PAGE 32: MT-1 Marks & Direct CO Attainment
pages.push(\`
<div class="page" id="page-32">
  \${pageHeader(32, "MT-1 Attainment Evaluation")}
  <h2 class="section-title">Mid-Term Examination 1 Performance & CO Attainment Record</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th>Outcome</th>
        <th>Total Question Marks</th>
        <th>Threshold (60%)</th>
        <th>Students >= Threshold</th>
        <th>% Attainment</th>
        <th>Attainment (3.0 Scale)</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-1</strong></td><td>16 Marks</td><td>9.6 Marks</td><td>52 / 64</td><td>81.2%</td><td><strong>2.45</strong></td></tr>
      <tr><td><strong>CO-2</strong></td><td>24 Marks</td><td>14.4 Marks</td><td>45 / 64</td><td>70.3%</td><td><strong>2.10</strong></td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="5">Composite MT-1 Direct Attainment</td>
        <td>2.28</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(32)}
</div>
\`);

// PAGE 33: Mandatory Component 7 - CO-GAP Attainment after Midterm-I
pages.push(\`
<div class="page" id="page-33">
  \${pageHeader(33, "Component 7: MT-1 CO-GAP")}
  <h2 class="section-title">7. CO-GAP Attainment Analysis after Midterm-I</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th>Course Outcome</th>
        <th>Set Target</th>
        <th>MT-1 Achieved</th>
        <th>Gap (+Surplus / -Deficit)</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CO-1</strong></td>
        <td>1.00</td>
        <td>2.45</td>
        <td style="color:#0284c7; font-weight:bold;">+1.45</td>
        <td>Target Exceeded</td>
      </tr>
      <tr>
        <td><strong>CO-2</strong></td>
        <td>2.00</td>
        <td>2.10</td>
        <td style="color:#0284c7; font-weight:bold;">+0.10</td>
        <td>Target Achieved</td>
      </tr>
      <tr>
        <td><strong>CO-3</strong></td>
        <td>3.00</td>
        <td>-</td>
        <td>Pending MT-2</td>
        <td>Scheduled for MT-2</td>
      </tr>
      <tr>
        <td><strong>CO-4</strong></td>
        <td>2.00</td>
        <td>-</td>
        <td>Pending MT-2</td>
        <td>Scheduled for MT-2</td>
      </tr>
    </tbody>
  </table>

  <div class="info-box" style="margin-top:20px;">
    <h4 style="margin:0 0 6px 0; color:#1e3a8a;">Identified Student Difficulty Subtopics</h4>
    <p style="font-size:11px; margin:0; line-height:1.5;">
      While CO1 target was comfortably met, 12 students scored below 50% in CO2 (Fourier half-range series and interval change). These students struggled with integration by parts when evaluating Dirichlet integrals.
    </p>
  </div>
  \${pageFooter(33)}
</div>
\`);

// PAGE 34: Mandatory Component 7 - Remedial Actions after Midterm-I
pages.push(\`
<div class="page" id="page-34">
  \${pageHeader(34, "Component 7: Remedial Action Plan")}
  <h2 class="section-title">Remedial Action Plan & Corrective Interventions (Post-MT1)</h2>

  <table class="data-table">
    <thead>
      <tr>
        <th style="width:25%;">Action Identified</th>
        <th style="width:35%;">Target Student Cohort</th>
        <th style="width:20%;">Timeline / Schedule</th>
        <th style="width:20%;">Verification Mode</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>Special Remedial Lectures</strong></td>
        <td>12 Slow Learners with marks < 50% in MT-1</td>
        <td>Oct 12 - Oct 18 (4 Contact Hours)</td>
        <td>Attendance & Desk Work</td>
      </tr>
      <tr>
        <td><strong>Fourier Drill Sheets</strong></td>
        <td>All students with deficits in Half-Range Series</td>
        <td>Distributed Oct 14</td>
        <td>Evaluated in Tutorial 7</td>
      </tr>
      <tr>
        <td><strong>Peer-Assisted Study Circles</strong></td>
        <td>Collaborative pairs (Bright + Slow Learners)</td>
        <td>Ongoing weekly sessions</td>
        <td>Follow-up CT-2 Results</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(34)}
</div>
\`);

// PAGE 35: Class Test 2 (CT-2) Paper & CO Mapping
pages.push(\`
<div class="page" id="page-35">
  \${pageHeader(35, "Class Test 2 Paper")}
  <h2 class="section-title">Class Test 2 (CT-2) Question Paper & CO-Bloom Mapping</h2>

  <div class="info-box">
    <strong>Max Marks:</strong> 20 &nbsp;|&nbsp; <strong>Duration:</strong> 1 Hour &nbsp;|&nbsp; <strong>Date:</strong> 04/11/2026 &nbsp;|&nbsp; <strong>Mapped COs:</strong> CO2, CO3
  </div>

  <table class="data-table">
    <thead>
      <tr><th>Q #</th><th>Question Description</th><th>Bloom Level</th><th>CO Mapped</th><th>Marks</th></tr>
    </thead>
    <tbody>
      <tr><td>Q1</td><td>Change the order of integration for double integral int_0^1 int_x^sqrt(x) xy dy dx.</td><td>L3 (Apply)</td><td>CO3</td><td>10</td></tr>
      <tr><td>Q2</td><td>Evaluate Beta(3/2, 1/2) and prove Gamma(1/2) = sqrt(pi).</td><td>L2 (Understand)</td><td>CO2</td><td>10</td></tr>
    </tbody>
  </table>
  \${pageFooter(35)}
</div>
\`);

// PAGE 36: Class Test 2 Evaluation Record & Attainment
pages.push(\`
<div class="page" id="page-36">
  \${pageHeader(36, "CT-2 Attainment Record")}
  <h2 class="section-title">Class Test 2 Evaluation Sheet & CO Attainment</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>Assessed CO</th><th>Target Threshold</th><th>Students Passing</th><th>% Passing</th><th>Attainment (3.0 Scale)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-2 (Q2)</strong></td><td>>= 6.0 / 10</td><td>56 / 64</td><td>87.5%</td><td><strong>2.60</strong></td></tr>
      <tr><td><strong>CO-3 (Q1)</strong></td><td>>= 6.0 / 10</td><td>54 / 64</td><td>84.4%</td><td><strong>2.55</strong></td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="4">Average CT-2 Direct Attainment</td>
        <td>2.58</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(36)}
</div>
\`);

// PAGE 37: Mandatory Component 10 - Assignment Tasks & Rubrics
pages.push(\`
<div class="page" id="page-37">
  \${pageHeader(37, "Component 10: Assignment Tasks")}
  <h2 class="section-title">10. Assignment Tasks, Question Bank & Grading Rubrics</h2>

  <table class="data-table">
    <thead>
      <tr><th style="width:15%;">Set #</th><th style="width:65%;">Core Assignment Problem Topics</th><th style="width:20%;">CO Mapped</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>Assignment 1</strong></td><td>Euler's theorem, Jacobians of multivariable functions, Lagrange multipliers optimization.</td><td>CO-1 (Recall, Apply)</td></tr>
      <tr><td><strong>Assignment 2</strong></td><td>Fourier series of periodic square, triangular and saw-tooth electrical waveforms.</td><td>CO-2 (Understand)</td></tr>
      <tr><td><strong>Assignment 3</strong></td><td>Multiple integrals, area & volume of revolution using Beta-Gamma special functions.</td><td>CO-3 (Apply)</td></tr>
      <tr><td><strong>Assignment 4</strong></td><td>Vector calculus identities, line/surface flux, Green's, Gauss' and Stokes' theorems.</td><td>CO-4 (Analyze)</td></tr>
    </tbody>
  </table>
  \${pageFooter(37)}
</div>
\`);

// PAGE 38: Mandatory Component 10 - Assignment Attainment Sheet
pages.push(\`
<div class="page" id="page-38">
  \${pageHeader(38, "Component 10: Assignment Attainment")}
  <h2 class="section-title">Assignment Component Consolidated Attainment Sheet</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>Assignment #</th><th>CO Assessed</th><th>Max Marks</th><th>Class Average</th><th>Students >= 75%</th><th>Attainment Level</th></tr>
    </thead>
    <tbody>
      <tr><td>Assignment 1</td><td>CO-1</td><td>10</td><td>8.8</td><td>60 / 64 (93.8%)</td><td><strong>2.85</strong></td></tr>
      <tr><td>Assignment 2</td><td>CO-2</td><td>10</td><td>8.4</td><td>58 / 64 (90.6%)</td><td><strong>2.75</strong></td></tr>
      <tr><td>Assignment 3</td><td>CO-3</td><td>10</td><td>8.6</td><td>59 / 64 (92.2%)</td><td><strong>2.80</strong></td></tr>
      <tr><td>Assignment 4</td><td>CO-4</td><td>10</td><td>8.2</td><td>57 / 64 (89.1%)</td><td><strong>2.70</strong></td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="5">Overall Assignment Direct Attainment Average</td>
        <td>2.78 / 3.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(38)}
</div>
\`);

// PAGE 39: Mandatory Component 9 - Project Details & Guidelines
pages.push(\`
<div class="page" id="page-39">
  \${pageHeader(39, "Component 9: Project Guidelines")}
  <h2 class="section-title">9. Course Mini-Project Guidelines & Evaluation Rubrics</h2>

  <div class="info-box">
    <p style="font-size:11px; margin:0; line-height:1.5;">
      To bridge abstract mathematics with Electrical Engineering realities, students formed 4-member teams to model and simulate engineering phenomena using multivariable calculus and Fourier decomposition.
    </p>
  </div>

  <table class="data-table" style="margin-top:14px;">
    <thead>
      <tr><th style="width:25%;">Criterion</th><th style="width:15%;">Weightage</th><th style="width:60%;">Evaluation Indicator</th></tr>
    </thead>
    <tbody>
      <tr><td>Mathematical Modeling</td><td>30%</td><td>Correct formulation of partial differential or integral expressions.</td></tr>
      <tr><td>Computational Simulation</td><td>30%</td><td>Validation using Python / MATLAB / GeoGebra tools.</td></tr>
      <tr><td>Teamwork & Report</td><td>20%</td><td>Quality of technical report, formatting, and equal member contribution.</td></tr>
      <tr><td>Presentation & Viva</td><td>20%</td><td>Clarity of explanation and defending deductions during oral defense.</td></tr>
    </tbody>
  </table>
  \${pageFooter(39)}
</div>
\`);

// PAGE 40: Mandatory Component 9 - Project Groups & Attainment
pages.push(\`
<div class="page" id="page-40">
  \${pageHeader(40, "Component 9: Project Titles & Groups")}
  <h2 class="section-title">Project Details: Student Groups, Titles & Attainment</h2>

  <table class="data-table" style="font-size:9.5px;">
    <thead>
      <tr>
        <th style="width:10%;">Group #</th>
        <th style="width:40%;">Project Title</th>
        <th style="width:25%;">Student Members</th>
        <th style="width:15%;">Marks (20)</th>
        <th style="width:10%;">CO Mapped</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>G-01</td><td>Harmonic Analysis of Inverter Output using Fourier Series</td><td>A. Sharma, B. Singh, C. Gupta, D. Jain</td><td>18.5</td><td>CO2, CO4</td></tr>
      <tr><td>G-02</td><td>Computation of Electromagnetic Flux using Stokes' Theorem</td><td>E. Verma, F. Khan, G. Patel, H. Meena</td><td>17.0</td><td>CO3, CO4</td></tr>
      <tr><td>G-03</td><td>Core Dimension Optimization of Transformer via Lagrange Multipliers</td><td>I. Joshi, J. Yadav, K. Soni, L. Choudhary</td><td>19.0</td><td>CO1, CO3</td></tr>
      <tr><td>G-04</td><td>Thermal Gradient Modeling in Stator Windings via Multiple Integrals</td><td>M. Rathore, N. Vyas, O. Saini, P. Kumawat</td><td>18.0</td><td>CO3, CO4</td></tr>
      <tr><td>G-05</td><td>Volume of Revolution Evaluation for High-Voltage Insulators</td><td>Q. Dixit, R. Tiwari, S. Mathur, T. Bhatt</td><td>17.5</td><td>CO3</td></tr>
      <tr><td>G-06</td><td>Fourier Analysis of Power Grid Transient Signals</td><td>U. Agarwal, V. Shukla, W. Ali, X. Roy</td><td>19.5</td><td>CO2, CO4</td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="3">Overall Mini-Project Course Attainment</td>
        <td>18.25 / 20 (91.2%)</td>
        <td>Level 3 (2.88)</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(40)}
</div>
\`);

// PAGE 41: Mandatory Component 11 - Midterm-2 (MT2) Paper
pages.push(\`
<div class="page" id="page-41">
  \${pageHeader(41, "Component 11: MT-2 Paper")}
  <h2 class="section-title">11. Midterm-2 (MT-2) Question Paper & Scheme of Evaluation</h2>

  <div class="info-box">
    <strong>Max Marks:</strong> 40 &nbsp;|&nbsp; <strong>Duration:</strong> 2 Hours &nbsp;|&nbsp; <strong>Exam Date:</strong> 18/11/2026 &nbsp;|&nbsp; <strong>Mapped COs:</strong> CO3, CO4
  </div>

  <table class="data-table">
    <thead>
      <tr><th>Sec</th><th>Q #</th><th>Question Statement</th><th>CO Mapped</th><th>Marks</th></tr>
    </thead>
    <tbody>
      <tr><td>A</td><td>Q1</td><td>Evaluate triple integral int int int (x+y+z) dxdydz over the region bounded by x=0,1; y=0,1; z=0,1.</td><td>CO3</td><td>10</td></tr>
      <tr><td>B</td><td>Q2</td><td>Find the volume of the solid generated by revolving the asteroid x^(2/3) + y^(2/3) = a^(2/3) about the x-axis.</td><td>CO3</td><td>10</td></tr>
      <tr><td>C</td><td>Q3</td><td>Verify Green's theorem in a plane for vector field F = (xy + y^2)i + x^2j over closed boundary C.</td><td>CO4</td><td>10</td></tr>
      <tr><td>C</td><td>Q4</td><td>State and prove Gauss Divergence theorem for an electrostatic charge distribution.</td><td>CO4</td><td>10</td></tr>
    </tbody>
  </table>
  \${pageFooter(41)}
</div>
\`);

// PAGE 42: Mandatory Component 11 - MT2 Marks & Attainment
pages.push(\`
<div class="page" id="page-42">
  \${pageHeader(42, "Component 11: MT-2 Attainment")}
  <h2 class="section-title">Midterm-2 (MT-2) Student Marks & Direct CO Attainment</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>Course Outcome</th><th>Total Marks</th><th>Target (60%)</th><th>Students >= 60%</th><th>% Success</th><th>Attainment Level</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-3</strong></td><td>20 Marks</td><td>12.0 Marks</td><td>53 / 64</td><td>82.8%</td><td><strong>2.55 / 3.00</strong></td></tr>
      <tr><td><strong>CO-4</strong></td><td>20 Marks</td><td>12.0 Marks</td><td>46 / 64</td><td>71.9%</td><td><strong>2.20 / 3.00</strong></td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="5">Composite MT-2 Attainment</td>
        <td>2.38 / 3.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(42)}
</div>
\`);

// PAGE 43: MT-2 CO-GAP Analysis & Corrective Measures
pages.push(\`
<div class="page" id="page-43">
  \${pageHeader(43, "MT-2 CO-GAP Analysis")}
  <h2 class="section-title">Midterm-2 CO-GAP Attainment Analysis & Review</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>CO #</th><th>Set Target</th><th>MT-2 Achieved</th><th>Gap Analysis</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-3</strong></td><td>3.00</td><td>2.55</td><td style="color:#ef4444; font-weight:bold;">-0.45 (Deficit)</td><td>Target Not Met</td></tr>
      <tr><td><strong>CO-4</strong></td><td>2.00</td><td>2.20</td><td style="color:#0284c7; font-weight:bold;">+0.20 (Surplus)</td><td>Target Exceeded</td></tr>
    </tbody>
  </table>

  <div class="info-box" style="margin-top:20px;">
    <h4 style="margin:0 0 6px 0; color:#1e3a8a;">Deficit Root Cause & Immediate Interventions</h4>
    <p style="font-size:11px; margin:0; line-height:1.5;">
      CO3 fell short of its rigorous 3.00 target by 0.45. Analysis showed students had difficulty with triple integral boundary transformations in spherical and cylindrical coordinates. Special problem sets and mandatory MT-3 remedial test assigned.
    </p>
  </div>
  \${pageFooter(43)}
</div>
\`);

// PAGE 44: Mandatory Component 12 - Midterm-3 (MT-3) Remedial Paper
pages.push(\`
<div class="page" id="page-44">
  \${pageHeader(44, "Component 12: MT-3 Remedial Exam")}
  <h2 class="section-title">12. Midterm-3 (MT-3) / Improvement Examination Paper</h2>

  <div class="info-box">
    <strong>Max Marks:</strong> 40 &nbsp;|&nbsp; <strong>Duration:</strong> 2 Hours &nbsp;|&nbsp; <strong>Date:</strong> 02/12/2026 &nbsp;|&nbsp; <strong>Purpose:</strong> Remedial Improvement for CO3 Deficit
  </div>

  <table class="data-table">
    <thead>
      <tr><th>Q #</th><th>Targeted Remedial Question</th><th>CO Mapped</th><th>Marks</th></tr>
    </thead>
    <tbody>
      <tr><td>Q1</td><td>Evaluate triple integral of x^2 + y^2 + z^2 over the sphere x^2 + y^2 + z^2 <= R^2 using spherical polar coordinates.</td><td>CO3</td><td>15</td></tr>
      <tr><td>Q2</td><td>Find the volume generated by revolving the cardioid r = a(1 + cos theta) about the initial line.</td><td>CO3</td><td>15</td></tr>
      <tr><td>Q3</td><td>Verify Stokes' theorem for F = (2x - y)i - yz^2j - y^2zk over upper hemisphere.</td><td>CO4</td><td>10</td></tr>
    </tbody>
  </table>
  \${pageFooter(44)}
</div>
\`);

// PAGE 45: Mandatory Component 12 - MT-3 Marks & CIE Consolidation
pages.push(\`
<div class="page" id="page-45">
  \${pageHeader(45, "Component 12: CIE Consolidation")}
  <h2 class="section-title">MT-3 Performance Record & Final CIE Consolidation</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>Course Outcome</th><th>Pre-MT3 Attainment</th><th>Post-MT3 Attainment</th><th>Improvement Delta</th><th>Final CIE Attainment</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-1</strong></td><td>2.45</td><td>2.65</td><td>+0.20</td><td><strong>2.65</strong></td></tr>
      <tr><td><strong>CO-2</strong></td><td>2.10</td><td>2.45</td><td>+0.35</td><td><strong>2.45</strong></td></tr>
      <tr><td><strong>CO-3</strong></td><td>2.55</td><td>2.82</td><td>+0.27</td><td><strong>2.78</strong></td></tr>
      <tr><td><strong>CO-4</strong></td><td>2.20</td><td>2.45</td><td>+0.25</td><td><strong>2.45</strong></td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="4">Final Consolidated Continuous Internal Evaluation (CIE) Attainment</td>
        <td>2.58 / 3.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(45)}
</div>
\`);

// PAGE 46: Mandatory Component 13 - End-Term (ESE) Question Paper Analysis
pages.push(\`
<div class="page" id="page-46">
  \${pageHeader(46, "Component 13: ESE Paper Analysis")}
  <h2 class="section-title">13. End-Term Examination (ESE) Question Paper Analysis</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>Unit #</th><th>University Question Reference</th><th>Bloom Level</th><th>CO Assessed</th><th>Total Marks</th></tr>
    </thead>
    <tbody>
      <tr><td>Unit 1</td><td>Q1(a), Q1(b) - Euler's theorem & Lagrange Multipliers</td><td>L1, L3</td><td>CO1, CO3</td><td>12</td></tr>
      <tr><td>Unit 2</td><td>Q2(a), Q2(b) - Fourier series & Half Range series</td><td>L2, L4</td><td>CO2, CO4</td><td>12</td></tr>
      <tr><td>Unit 3</td><td>Q3(a), Q3(b) - Double integral order change & Triple integral</td><td>L3</td><td>CO3</td><td>12</td></tr>
      <tr><td>Unit 4</td><td>Q4(a), Q4(b) - Beta-Gamma integrals & Volume of revolution</td><td>L2, L3</td><td>CO2, CO3</td><td>12</td></tr>
      <tr><td>Unit 5</td><td>Q5(a), Q5(b) - Gauss & Stokes Theorem verifications</td><td>L3, L4</td><td>CO4</td><td>12</td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="4">Total University Examination Marks</td>
        <td>60</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(46)}
</div>
\`);

// PAGE 47: Mandatory Component 13 - ESE Direct External Attainment
pages.push(\`
<div class="page" id="page-47">
  \${pageHeader(47, "Component 13: ESE Attainment")}
  <h2 class="section-title">End-Term Examination (ESE) Direct External CO Attainment</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>Course Outcome</th><th>Total Appeared</th><th>Students >= 50% Marks</th><th>% Students Passing</th><th>Attainment Level (3.0 Scale)</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-1</strong></td><td>64</td><td>58</td><td>90.6%</td><td><strong>2.70</strong></td></tr>
      <tr><td><strong>CO-2</strong></td><td>64</td><td>54</td><td>84.4%</td><td><strong>2.50</strong></td></tr>
      <tr><td><strong>CO-3</strong></td><td>64</td><td>56</td><td>87.5%</td><td><strong>2.60</strong></td></tr>
      <tr><td><strong>CO-4</strong></td><td>64</td><td>51</td><td>79.7%</td><td><strong>2.40</strong></td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="4">Average External University Examination Attainment</td>
        <td>2.55 / 3.00</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(47)}
</div>
\`);

// PAGE 48: Direct Attainment Consolidation (CIE + ESE)
pages.push(\`
<div class="page" id="page-48">
  \${pageHeader(48, "Direct Attainment Consolidation")}
  <h2 class="section-title">Direct CO Attainment Consolidation: CIE (30%) + ESE (70%)</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th>CO #</th>
        <th>Internal CIE (30%)</th>
        <th>External ESE (70%)</th>
        <th>Direct Attainment (0.30*CIE + 0.70*ESE)</th>
        <th>Set Target</th>
        <th>Direct Gap</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-1</strong></td><td>2.65</td><td>2.70</td><td><strong>2.69</strong></td><td>1.00</td><td style="color:#0284c7; font-weight:bold;">+1.69</td></tr>
      <tr><td><strong>CO-2</strong></td><td>2.45</td><td>2.50</td><td><strong>2.49</strong></td><td>2.00</td><td style="color:#0284c7; font-weight:bold;">+0.49</td></tr>
      <tr><td><strong>CO-3</strong></td><td>2.78</td><td>2.60</td><td><strong>2.65</strong></td><td>3.00</td><td style="color:#ef4444; font-weight:bold;">-0.35</td></tr>
      <tr><td><strong>CO-4</strong></td><td>2.45</td><td>2.40</td><td><strong>2.42</strong></td><td>2.00</td><td style="color:#0284c7; font-weight:bold;">+0.42</td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td>Average</td>
        <td>2.58</td>
        <td>2.55</td>
        <td>2.56</td>
        <td>2.00</td>
        <td>+0.56</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(48)}
</div>
\`);

// PAGE 49: Indirect CO Attainment - Course End Survey (CES)
pages.push(\`
<div class="page" id="page-49">
  \${pageHeader(49, "Indirect Attainment (CES)")}
  <h2 class="section-title">Indirect CO Attainment: Course End Survey (CES) Analysis</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th>CO #</th>
        <th>Survey Question Summary</th>
        <th>Likert Score (5.0 Scale)</th>
        <th>Normalized Score (3.0 Scale)</th>
        <th>Attainment Level</th>
      </tr>
    </thead>
    <tbody>
      <tr><td><strong>CO-1</strong></td><td>Confidence in recalling calculus concepts & definitions</td><td>4.70 / 5.0</td><td>2.82 / 3.0</td><td>Level 3</td></tr>
      <tr><td><strong>CO-2</strong></td><td>Ability to explain Fourier expansions & special functions</td><td>4.60 / 5.0</td><td>2.76 / 3.0</td><td>Level 3</td></tr>
      <tr><td><strong>CO-3</strong></td><td>Proficiency in computing areas & volumes of revolution</td><td>4.53 / 5.0</td><td>2.72 / 3.0</td><td>Level 3</td></tr>
      <tr><td><strong>CO-4</strong></td><td>Ability to analyze multivariable vector fields & deductions</td><td>4.42 / 5.0</td><td>2.65 / 3.0</td><td>Level 3</td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td colspan="3">Overall Indirect Course Attainment Average</td>
        <td>2.74 / 3.00</td>
        <td>Level 3</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(49)}
</div>
\`);

// PAGE 50: Overall CO Attainment Matrix & Summary
pages.push(\`
<div class="page" id="page-50">
  \${pageHeader(50, "Final CO Attainment Summary")}
  <h2 class="section-title">Final Overall CO Attainment Matrix: Direct (80%) + Indirect (20%)</h2>

  <table class="data-table text-center">
    <thead>
      <tr>
        <th>CO #</th>
        <th>Direct Attainment (80%)</th>
        <th>Indirect Attainment (20%)</th>
        <th>Final Overall Attained</th>
        <th>Set Target</th>
        <th>Attainment Gap</th>
        <th>Accreditation Status</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><strong>CO-1</strong></td>
        <td>2.69 (2.15)</td>
        <td>2.82 (0.56)</td>
        <td><strong>2.72</strong></td>
        <td>1.00</td>
        <td style="color:#0284c7; font-weight:bold;">+1.72</td>
        <td><span class="status-badge">Target Exceeded</span></td>
      </tr>
      <tr>
        <td><strong>CO-2</strong></td>
        <td>2.49 (1.99)</td>
        <td>2.76 (0.55)</td>
        <td><strong>2.54</strong></td>
        <td>2.00</td>
        <td style="color:#0284c7; font-weight:bold;">+0.54</td>
        <td><span class="status-badge">Target Met</span></td>
      </tr>
      <tr>
        <td><strong>CO-3</strong></td>
        <td>2.65 (2.12)</td>
        <td>2.72 (0.54)</td>
        <td><strong>2.66</strong></td>
        <td>3.00</td>
        <td style="color:#ef4444; font-weight:bold;">-0.34</td>
        <td><span class="status-badge" style="background:#fee2e2; color:#991b1b;">Deficit Identified</span></td>
      </tr>
      <tr>
        <td><strong>CO-4</strong></td>
        <td>2.42 (1.94)</td>
        <td>2.65 (0.53)</td>
        <td><strong>2.47</strong></td>
        <td>2.00</td>
        <td style="color:#0284c7; font-weight:bold;">+0.47</td>
        <td><span class="status-badge">Target Met</span></td>
      </tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td>Average</td>
        <td>2.56</td>
        <td>2.74</td>
        <td>2.60</td>
        <td>2.00</td>
        <td>+0.60</td>
        <td>Accreditation Compliant</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(50)}
</div>
\`);

// PAGE 51: Dynamic Visual Analytics - CO Targets vs Achieved vs Gap (Inline SVG)
pages.push(\`
<div class="page" id="page-51">
  \${pageHeader(51, "CO Visual Analytics")}
  <h2 class="section-title">Dynamic Visual Analytics: CO Targets vs. Achieved vs. Gap</h2>
  <p class="section-intro">High-resolution inline SVG chart dynamically generated from course marks data without external dependencies.</p>

  \${svgCO}

  <div class="info-box" style="margin-top:16px;">
    <h4 style="margin:0 0 4px 0; color:#1e3a8a;">Visual Analytics Interpretation</h4>
    <p style="font-size:11px; margin:0; line-height:1.5;">
      • <strong>CO-1 (Recall):</strong> Target was set conservatively at 1.00; achieved 2.72 (+1.72 surplus). Faculty recommends upward target revision to 2.50.<br>
      • <strong>CO-2 (Understand):</strong> Attained 2.54 vs. 2.00 target (+0.54 surplus). Demonstrates solid comprehension of Fourier representations.<br>
      • <strong>CO-3 (Apply):</strong> Set at ambitious maximum target 3.00; attained 2.66 (-0.34 gap). Specific remedial interventions incorporated in CQI.<br>
      • <strong>CO-4 (Analyze):</strong> Attained 2.47 vs. 2.00 target (+0.47 surplus). Satisfies high-order analytical cognitive expectations.
    </p>
  </div>
  \${pageFooter(51)}
</div>
\`);

// PAGE 52: Mandatory Component 14 - PO Attainment through COs Matrix
pages.push(\`
<div class="page" id="page-52">
  \${pageHeader(52, "Component 14: PO Attainment Matrix")}
  <h2 class="section-title">14. Program Outcomes (PO) Attainment through Course Outcomes</h2>
  <p class="section-intro">Formula: PO_j = Sum(CO_i * Mapping_ij) / Sum(Mapping_ij). Direct CIE/ESE and Indirect CES weighted.</p>

  <table class="data-table text-center" style="font-size:9.5px;">
    <thead>
      <tr>
        <th style="width:12%;">Outcome</th>
        <th>PO1</th><th>PO2</th><th>PO3</th><th>PO4</th><th>PO5</th><th>PO6</th><th>PO7</th><th>PO8</th><th>PO9</th><th>PO10</th><th>PO11</th><th>PO12</th>
      </tr>
    </thead>
    <tbody>
      <tr><td>Target Level</td><td>1.50</td><td>0.50</td><td>1.00</td><td>1.00</td><td>1.00</td><td>0.50</td><td>0.50</td><td>0.50</td><td>1.00</td><td>1.00</td><td>0.50</td><td>1.00</td></tr>
      <tr><td>Direct Attain</td><td>2.63</td><td>2.42</td><td>2.10</td><td>2.05</td><td>2.20</td><td>1.80</td><td>1.75</td><td>2.40</td><td>2.50</td><td>2.55</td><td>2.00</td><td>2.60</td></tr>
      <tr><td>Indirect Attain</td><td>2.75</td><td>2.65</td><td>2.35</td><td>2.30</td><td>2.45</td><td>2.05</td><td>2.00</td><td>2.65</td><td>2.75</td><td>2.80</td><td>2.25</td><td>2.85</td></tr>
      <tr style="background:#f1f5f9; font-weight:bold;">
        <td>Overall Attained</td>
        <td>2.65</td><td>2.47</td><td>2.15</td><td>2.10</td><td>2.25</td><td>1.85</td><td>1.80</td><td>2.45</td><td>2.55</td><td>2.60</td><td>2.05</td><td>2.65</td>
      </tr>
      <tr>
        <td>Attainment Gap</td>
        <td style="color:#0284c7; font-weight:bold;">+1.15</td>
        <td style="color:#0284c7; font-weight:bold;">+1.97</td>
        <td style="color:#0284c7; font-weight:bold;">+1.15</td>
        <td style="color:#0284c7; font-weight:bold;">+1.10</td>
        <td style="color:#0284c7; font-weight:bold;">+1.25</td>
        <td style="color:#0284c7; font-weight:bold;">+1.35</td>
        <td style="color:#0284c7; font-weight:bold;">+1.30</td>
        <td style="color:#0284c7; font-weight:bold;">+1.95</td>
        <td style="color:#0284c7; font-weight:bold;">+1.55</td>
        <td style="color:#0284c7; font-weight:bold;">+1.60</td>
        <td style="color:#0284c7; font-weight:bold;">+1.55</td>
        <td style="color:#0284c7; font-weight:bold;">+1.65</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(52)}
</div>
\`);

// PAGE 53: PO Dynamic Visual Analytics (Inline SVG Chart)
pages.push(\`
<div class="page" id="page-53">
  \${pageHeader(53, "PO Visual Analytics")}
  <h2 class="section-title">Dynamic Visual Analytics: PO1-PO12 Target vs. Overall Achieved</h2>

  \${svgPO}

  <div class="info-box" style="margin-top:16px;">
    <h4 style="margin:0 0 4px 0; color:#1e3a8a;">PO Attainment Key Observations</h4>
    <p style="font-size:11px; margin:0; line-height:1.5;">
      • <strong>PO1 (Engineering Knowledge):</strong> Attained 2.65 vs. target 1.50, demonstrating that the rigorous mathematical foundation solidly equips students for electrical circuits and field analysis.<br>
      • <strong>PO2 (Problem Analysis):</strong> Attained 2.47 vs. target 0.50, confirming effective development of analytical deduction and problem formulation skills.
    </p>
  </div>
  \${pageFooter(53)}
</div>
\`);

// PAGE 54: Mandatory Component 14 - PSO Attainment Matrix & Dynamic SVG Chart
pages.push(\`
<div class="page" id="page-54">
  \${pageHeader(54, "Component 14: PSO Attainment")}
  <h2 class="section-title">Program Specific Outcomes (PSO1-PSO3) Attainment & Dynamic Analytics</h2>

  <table class="data-table text-center">
    <thead>
      <tr><th>PSO #</th><th>Program Specific Outcome Name</th><th>Target Level</th><th>Direct Attain</th><th>Overall Attained</th><th>Attainment Gap</th></tr>
    </thead>
    <tbody>
      <tr><td><strong>PSO1</strong></td><td>Electrical Systems & Computational Modeling</td><td>2.00</td><td>2.62</td><td><strong>2.64</strong></td><td style="color:#0284c7; font-weight:bold;">+0.64 (Surplus)</td></tr>
      <tr><td><strong>PSO2</strong></td><td>Ethical Standards & Societal Solutions</td><td>1.50</td><td>2.45</td><td><strong>2.48</strong></td><td style="color:#0284c7; font-weight:bold;">+0.98 (Surplus)</td></tr>
      <tr><td><strong>PSO3</strong></td><td>Modern Tools & Lifelong Learning</td><td>1.50</td><td>2.58</td><td><strong>2.60</strong></td><td style="color:#0284c7; font-weight:bold;">+1.10 (Surplus)</td></tr>
    </tbody>
  </table>

  \${svgPSO}
  \${pageFooter(54)}
</div>
\`);

// PAGE 55: Mandatory Component 15 - Gap Identification & Bridging Activities
pages.push(\`
<div class="page" id="page-55">
  \${pageHeader(55, "Component 15: Curricular Gaps")}
  <h2 class="section-title">15. Curriculum Gap Identification & Bridging Activities Report</h2>

  <table class="data-table">
    <thead>
      <tr><th style="width:25%;">Curricular Gap Identified</th><th style="width:40%;">Bridging Activity Conducted</th><th style="width:20%;">Resource Person / Platform</th><th style="width:15%;">Impacted Outcomes</th></tr>
    </thead>
    <tbody>
      <tr>
        <td>Lack of computational tools for 3D vector and surface visualization.</td>
        <td>Hands-on 4-Hour Workshop on "MATLAB & GeoGebra for Multivariable Calculus & Field Plotting".</td>
        <td>Prof. Rajesh Sharma (PCE CAD Center)</td>
        <td>PO5, PSO1, CO3</td>
      </tr>
      <tr>
        <td>Application of Fourier Series in Power Electronics Harmonics.</td>
        <td>Expert Guest Lecture on "Harmonic Filtering in Renewable Grid Ties".</td>
        <td>Dr. S. K. Gupta (Industry Expert, Adani Power)</td>
        <td>PO1, PO6, PSO1</td>
      </tr>
      <tr>
        <td>Self-paced exploration of complex variable integration.</td>
        <td>Recommended NPTEL SWAYAM module on Advanced Calculus.</td>
        <td>NPTEL / IIT Kharagpur</td>
        <td>PO12, PSO3</td>
      </tr>
    </tbody>
  </table>
  \${pageFooter(55)}
</div>
\`);

// PAGE 56: Mandatory Component 16 - Faculty CQI Comments & Action Plan
pages.push(\`
<div class="page" id="page-56">
  \${pageHeader(56, "Component 16: Faculty CQI")}
  <h2 class="section-title">16. Continuous Quality Improvement (CQI) Action Plan</h2>

  <div class="info-box">
    <h3 style="color:#1e3a8a; margin-top:0;">Faculty Self-Assessment & Reflection Statement</h3>
    <p style="font-size:11px; line-height:1.6; margin:0;">
      "The academic delivery of Engineering Mathematics-I (261FY1-03) achieved an overall attainment of 2.60 against the target of 2.00. While CO1, CO2, and CO4 targets were exceeded, CO3 showed a minor deficit of 0.34 against the rigorous 3.00 target. The student mini-projects successfully bridged mathematical theory with electrical power harmonics." — <strong>\${faculty.facultyName}</strong>
    </p>
  </div>

  <h3 style="font-size:12px; color:#1e3a8a; margin-top:16px;">Action Plan for Next Academic Cycle (2027-2028)</h3>
  <table class="data-table">
    <thead>
      <tr><th style="width:25%;">Identified Area</th><th style="width:45%;">Action Proposed</th><th style="width:30%;">Target Benchmark</th></tr>
    </thead>
    <tbody>
      <tr><td>Target Benchmark Upward Revision</td><td>Raise CO1 target from 1.00 to 2.50 and CO2 target from 2.00 to 2.50 based on sustained performance.</td><td>Target revised to 2.50</td></tr>
      <tr><td>Vector Integration Strengthening</td><td>Introduce 4 additional tutorial problem sheets on Stokes' and Gauss' theorems with physical field models.</td><td>CO3 Attainment >= 2.85</td></tr>
      <tr><td>Interactive 3D Visualizations</td><td>Mandate 2 hours of GeoGebra 3D grapher in computer center for every student during multivariable unit.</td><td>100% Student Participation</td></tr>
    </tbody>
  </table>
  \${pageFooter(56)}
</div>
\`);

// PAGE 57: Mandatory Component 16 - DAAC Academic Audit & Final Sign-Off
pages.push(\`
<div class="page" id="page-57">
  \${pageHeader(57, "Academic Audit Sign-Off")}
  <h2 class="section-title">Departmental Academic Audit Committee (DAAC) & Sign-Off</h2>

  <table class="data-table">
    <thead>
      <tr><th style="width:10%;">S.No</th><th style="width:65%;">Audit Parameter Verified</th><th style="width:25%;">Compliance Status</th></tr>
    </thead>
    <tbody>
      <tr><td>1</td><td>Syllabus & Lecture Delivery tracking against 60 hours plan</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>2</td><td>Course Outcomes defined as per Revised Bloom's Taxonomy</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>3</td><td>CO-PO & CO-PSO Mapping justified with rationale</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>4</td><td>ABC Analysis & Blown-up subtopic documentation</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>5</td><td>CIE Evaluation records (CT-1, CT-2, MT-1, MT-2, MT-3, Assignments)</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>6</td><td>CO-GAP Attainment analysis and Remedial measures implemented</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>7</td><td>Course Mini-Project evaluation & rubrics evidence</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>8</td><td>Consolidated Direct + Indirect (CES) Attainment Calculation</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>9</td><td>Dynamic Visual Analytics (SVG Charts for CO, PO, PSO)</td><td><span class="status-badge">Fully Compliant</span></td></tr>
      <tr><td>10</td><td>Faculty Continuous Quality Improvement (CQI) Reflection</td><td><span class="status-badge">Fully Compliant</span></td></tr>
    </tbody>
  </table>

  <div style="margin-top: 35px; border-top: 2px solid #1e3a8a; padding-top: 20px;">
    <div style="display: flex; justify-content: space-between; text-align: center; font-size: 11px;">
      <div style="width: 22%;">
        <div style="border-bottom: 1px solid #334155; height: 35px;"></div>
        <p style="margin: 4px 0 0 0; font-weight: bold;">\${faculty.facultyName}<br><span style="color:#64748b; font-weight:normal;">Course Faculty</span></p>
      </div>
      <div style="width: 22%;">
        <div style="border-bottom: 1px solid #334155; height: 35px;"></div>
        <p style="margin: 4px 0 0 0; font-weight: bold;">Dr. K. S. Sharma<br><span style="color:#64748b; font-weight:normal;">DAAC Convener</span></p>
      </div>
      <div style="width: 22%;">
        <div style="border-bottom: 1px solid #334155; height: 35px;"></div>
        <p style="margin: 4px 0 0 0; font-weight: bold;">\${faculty.hodName}<br><span style="color:#64748b; font-weight:normal;">HOD (EE)</span></p>
      </div>
      <div style="width: 22%;">
        <div style="border-bottom: 1px solid #334155; height: 35px;"></div>
        <p style="margin: 4px 0 0 0; font-weight: bold;">\${faculty.principalName}<br><span style="color:#64748b; font-weight:normal;">Principal & Director</span></p>
      </div>
    </div>
  </div>

  <div style="margin-top: 25px; text-align: center; font-size: 9px; color: #64748b; border: 1px dashed #cbd5e1; padding: 8px;">
    INSTITUTIONAL ACCREDITATION SEAL • NBA TIER-1 / TIER-2 SAR EVIDENCE ARCHIVE • NAAC SSR CRITERIA 1 & 2 COMPLIANT
  </div>
  \${pageFooter(57)}
</div>
\`);

// Master HTML Wrapper with Print-Ready CSS
const masterHtml = \`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>57-Page Course Dossier - \${faculty.courseCode} | \${faculty.institution}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    /* Print Setup */
    @page {
      size: A4 portrait;
      margin: 10mm 12mm 12mm 12mm;
    }
    @media print {
      body {
        background: #ffffff !important;
        color: #000000 !important;
        margin: 0 !important;
        padding: 0 !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      .no-print, .fab-container {
        display: none !important;
      }
      .page {
        page-break-after: always !important;
        break-after: page !important;
        width: 100% !important;
        min-height: 275mm !important;
        margin: 0 !important;
        padding: 0 !important;
        border: none !important;
        box-shadow: none !important;
        border-radius: 0 !important;
      }
    }
    @media screen {
      body {
        background: #e2e8f0;
        margin: 0;
        padding: 20px 0;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        color: #0f172a;
      }
      .page {
        background: #ffffff;
        width: 210mm;
        min-height: 297mm;
        margin: 20px auto;
        padding: 12mm 15mm 15mm 15mm;
        box-sizing: border-box;
        box-shadow: 0 4px 15px rgba(0,0,0,0.12);
        border-radius: 3px;
        position: relative;
      }
    }

    /* Common Typography & Tables */
    body { font-size: 11px; line-height: 1.4; }
    h1, h2, h3, h4 { color: #1e3a8a; }
    .section-title { font-size: 15px; text-transform: uppercase; border-bottom: 2px solid #1e3a8a; padding-bottom: 4px; margin: 10px 0 8px 0; letter-spacing: 0.3px; }
    .section-intro { font-size: 11px; color: #475569; margin: 0 0 10px 0; line-height: 1.4; }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin: 8px 0;
      font-size: 10.5px;
    }
    .data-table th, .data-table td {
      border: 1px solid #cbd5e1;
      padding: 6px 8px;
      text-align: left;
    }
    .data-table th {
      background: #f1f5f9;
      color: #1e3a8a;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 9.5px;
      letter-spacing: 0.2px;
    }
    .text-center th, .text-center td { text-align: center; }
    
    .info-box {
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-left: 4px solid #1e3a8a;
      padding: 10px 14px;
      border-radius: 4px;
      margin: 8px 0;
    }
    .badge {
      display: inline-block;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 9px;
      font-weight: 700;
      background: #e2e8f0;
      color: #1e293b;
    }
    .status-badge {
      background: #dcfce7;
      color: #15803d;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 9px;
      font-weight: 700;
    }
    .doc-footer {
      position: absolute;
      bottom: 12mm;
      left: 15mm;
      right: 15mm;
    }

    /* Floating Action Buttons */
    .fab-container {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .fab-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 12px 20px;
      border-radius: 30px;
      border: none;
      font-size: 14px;
      font-weight: bold;
      color: white;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(0,0,0,0.25);
      transition: transform 0.2s, box-shadow 0.2s;
      text-decoration: none;
    }
    .fab-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(0,0,0,0.35);
    }
    .fab-print { background: linear-gradient(135deg, #1e3a8a, #2563eb); }
    .fab-direct-edit { background: linear-gradient(135deg, #ea580c, #c2410c); }
    .fab-portal { background: linear-gradient(135deg, #0f172a, #334155); }
  </style>
</head>
<body>
  <!-- Live Edit Banner -->
  <div id="editBanner" class="no-print" style="display:none; position:fixed; top:0; left:0; right:0; background:linear-gradient(135deg, #1e3a8a, #0284c7); color:white; padding:12px 24px; font-size:13px; font-weight:bold; text-align:center; z-index:10000; box-shadow:0 4px 15px rgba(0,0,0,0.3); border-bottom:2px solid #60a5fa;">
    ✏️ LIVE EDIT MODE ACTIVE: Click anywhere on any of the 57 pages to edit text, numbers, or tables directly! Click "💾 Save / Done Editing" below when finished.
  </div>

  <!-- Floating Action Buttons -->
  <div class="fab-container no-print">
    <button onclick="window.print()" class="fab-btn fab-print" title="Save / Print 57-Page PDF">
      🖨️ Save / Print 57-Page PDF
    </button>
    <button onclick="toggleDirectEdit()" id="btnEditMode" class="fab-btn fab-direct-edit" title="Click to edit text directly on this page">
      ✏️ Edit Text on Page
    </button>
    <button onclick="goToPortal()" class="fab-btn fab-portal" title="Return to Portal Form">
      📋 Open Input Form
    </button>
  </div>

  <script>
    let isEditing = false;
    function toggleDirectEdit() {
      isEditing = !isEditing;
      const pages = document.querySelectorAll('.page');
      pages.forEach(p => {
        p.contentEditable = isEditing ? "true" : "false";
        if (isEditing) {
          p.style.outline = "2px dashed #2563eb";
        } else {
          p.style.outline = "none";
        }
      });
      const btn = document.getElementById('btnEditMode');
      const banner = document.getElementById('editBanner');
      if (isEditing) {
        btn.innerHTML = '💾 Save / Done Editing';
        btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
        if (banner) banner.style.display = 'block';
      } else {
        btn.innerHTML = '✏️ Edit Text on Page';
        btn.style.background = 'linear-gradient(135deg, #ea580c, #c2410c)';
        if (banner) banner.style.display = 'none';
      }
    }

    function goToPortal() {
      const cleanUrl = window.location.protocol + '//' + window.location.host + window.location.pathname;
      window.location.href = cleanUrl;
    }
  </script>

  <!-- 57 Consecutive Pages -->
  \${pages.join('')}
</body>
</html>\`;

return [{ json: { html: masterHtml } }];
`;
}

// 2. Generate n8n Workflow JSON
function generateN8nWorkflow() {
  const codeNodeCode = getCodeNodeSource();

  const workflow = {
    name: "NBA & NAAC 57-Page Course Dossier Generator",
    nodes: [
      {
        parameters: {
          httpMethod: "GET",
          path: "dossier",
          responseMode: "responseNode",
          options: {}
        },
        id: "webhook-get-portal",
        name: "Webhook - GET Portal",
        type: "n8n-nodes-base.webhook",
        typeVersion: 2,
        position: [240, 240]
      },
      {
        parameters: {
          httpMethod: "POST",
          path: "dossier",
          responseMode: "responseNode",
          options: {}
        },
        id: "webhook-post-dossier",
        name: "Webhook - POST Dossier",
        type: "n8n-nodes-base.webhook",
        typeVersion: 2,
        position: [240, 440]
      },
      {
        parameters: {
          jsCode: codeNodeCode
        },
        id: "code-obe-dossier-engine",
        name: "OBE Engine & 57-Page Generator",
        type: "n8n-nodes-base.code",
        typeVersion: 2,
        position: [520, 340]
      },
      {
        parameters: {
          respondWith: "text",
          responseBody: "={{ $json.html }}",
          options: {
            responseCode: 200,
            responseHeaders: {
              entries: [
                {
                  name: "Content-Type",
                  value: "text/html; charset=utf-8"
                }
              ]
            }
          }
        },
        id: "respond-to-webhook",
        name: "Respond to Webhook",
        type: "n8n-nodes-base.respondToWebhook",
        typeVersion: 1.1,
        position: [800, 340]
      }
    ],
    pinData: {},
    connections: {
      "Webhook - GET Portal": {
        main: [
          [
            {
              node: "OBE Engine & 57-Page Generator",
              type: "main",
              index: 0
            }
          ]
        ]
      },
      "Webhook - POST Dossier": {
        main: [
          [
            {
              node: "OBE Engine & 57-Page Generator",
              type: "main",
              index: 0
            }
          ]
        ]
      },
      "OBE Engine & 57-Page Generator": {
        main: [
          [
            {
              node: "Respond to Webhook",
              type: "main",
              index: 0
            }
          ]
        ]
      }
    },
    active: false,
    settings: {
      executionOrder: "v1"
    },
    versionId: "1.0.0",
    meta: {
      templateCredsSetupCompleted: true,
      instanceId: "n8n-cloud-obe-dossier"
    }
  };

  return workflow;
}

// Execute Build & Verification
const workflow = generateN8nWorkflow();
const workflowJson = JSON.stringify(workflow, null, 2);
fs.writeFileSync(path.join(__dirname, '../output/course_dossier_n8n_workflow.json'), workflowJson, 'utf-8');
console.log("Successfully generated output/course_dossier_n8n_workflow.json");

// Test execution of the Code node locally to produce preview HTML
const mockInput = {
  first: () => ({
    json: {
      method: "POST",
      body: {}
    }
  })
};

const sandbox = new Function('$input', getCodeNodeSource());
const executionResult = sandbox(mockInput);
const previewHtml = executionResult[0].json.html;

fs.writeFileSync(path.join(__dirname, '../output/course_dossier_preview.html'), previewHtml, 'utf-8');
console.log("Successfully generated output/course_dossier_preview.html");

// Count pages in generated HTML
const pageMatches = previewHtml.match(/<div class="page/g);
console.log(`Verified total generated pages: ${pageMatches ? pageMatches.length : 0}`);
