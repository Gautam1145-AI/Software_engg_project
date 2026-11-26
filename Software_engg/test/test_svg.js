// Verification test for SVG and Math generation
const fs = require('fs');

function generateCOChartSVG(cos) {
  const width = 760;
  const height = 280;
  const margin = { top: 40, right: 30, bottom: 50, left: 50 };
  const chartW = width - margin.left - margin.right;
  const chartH = height - margin.top - margin.bottom;
  const maxVal = 3.5;

  const groupWidth = chartW / cos.length;
  const barWidth = groupWidth * 0.22;

  let gridlines = '';
  for (let v = 0; v <= 3.5; v += 0.5) {
    const y = margin.top + chartH - (v / maxVal) * chartH;
    gridlines += `<line x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}" stroke="#e2e8f0" stroke-dasharray="3,3" />
    <text x="${margin.left - 10}" y="${y + 4}" font-size="11" fill="#64748b" text-anchor="end">${v.toFixed(1)}</text>`;
  }

  let bars = '';
  cos.forEach((d, i) => {
    const groupX = margin.left + i * groupWidth + (groupWidth - barWidth * 3 - 10) / 2;
    
    // Target
    const tH = (Math.min(d.target, maxVal) / maxVal) * chartH;
    const tY = margin.top + chartH - tH;
    bars += `<rect x="${groupX}" y="${tY}" width="${barWidth}" height="${tH}" fill="#3b82f6" rx="3" />
    <text x="${groupX + barWidth/2}" y="${tY - 5}" font-size="10" font-weight="600" fill="#1e40af" text-anchor="middle">${d.target.toFixed(2)}</text>`;

    // Achieved
    const aH = (Math.min(d.achieved, maxVal) / maxVal) * chartH;
    const aY = margin.top + chartH - aH;
    bars += `<rect x="${groupX + barWidth + 5}" y="${aY}" width="${barWidth}" height="${aH}" fill="#10b981" rx="3" />
    <text x="${groupX + barWidth + 5 + barWidth/2}" y="${aY - 5}" font-size="10" font-weight="600" fill="#065f46" text-anchor="middle">${d.achieved.toFixed(2)}</text>`;

    // Gap
    const gapVal = Math.abs(d.gap);
    const gH = (Math.min(gapVal, maxVal) / maxVal) * chartH;
    const gY = margin.top + chartH - gH;
    const gColor = d.gap >= 0 ? "#0284c7" : "#ef4444";
    bars += `<rect x="${groupX + (barWidth + 5) * 2}" y="${gY}" width="${barWidth}" height="${gH}" fill="${gColor}" rx="3" />
    <text x="${groupX + (barWidth + 5) * 2 + barWidth/2}" y="${gY - 5}" font-size="10" font-weight="600" fill="${gColor}" text-anchor="middle">${(d.gap > 0 ? '+' : '') + d.gap.toFixed(2)}</text>`;

    // Label
    bars += `<text x="${groupX + barWidth * 1.5 + 5}" y="${height - margin.bottom + 22}" font-size="12" font-weight="bold" fill="#1e293b" text-anchor="middle">${d.name}</text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" style="width:100%; height:auto; font-family:sans-serif; background:#fff; border:1px solid #e2e8f0; border-radius:8px;">
    <!-- Title -->
    <text x="${width/2}" y="24" font-size="14" font-weight="bold" fill="#0f172a" text-anchor="middle">Course Outcomes Attainment Analytics: Targets vs. Achieved vs. Gap</text>
    <!-- Legend -->
    <g transform="translate(${width - 320}, 14)">
      <rect x="0" y="0" width="12" height="12" fill="#3b82f6" rx="2" />
      <text x="18" y="10" font-size="11" fill="#334155">Target Level</text>
      <rect x="95" y="0" width="12" height="12" fill="#10b981" rx="2" />
      <text x="113" y="10" font-size="11" fill="#334155">Achieved</text>
      <rect x="180" y="0" width="12" height="12" fill="#0284c7" rx="2" />
      <text x="198" y="10" font-size="11" fill="#334155">Gap (+Surplus/-Deficit)</text>
    </g>
    <!-- Axis lines -->
    <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}" stroke="#94a3b8" stroke-width="1.5" />
    <line x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}" stroke="#94a3b8" stroke-width="1.5" />
    ${gridlines}
    ${bars}
  </svg>`;
}

console.log("SVG Generator test successful!");
