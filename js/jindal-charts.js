/* ==========================================================================
   JINDAL STAINLESS LTD — INTERACTIVE FINANCIAL CHART EXPLORER
   Zero external dependencies. Data verified directly from workbook v2.1.
   ========================================================================== */
(function () {
  const container = document.getElementById('jindal-chart-stage');
  const readout = document.getElementById('jindal-chart-readout');
  const summaryEl = document.getElementById('jindal-chart-summary');
  const buttons = document.querySelectorAll('[data-chart-view]');

  if (!container || !buttons.length) return;

  const DATASETS = {
    sales: {
      title: 'Sales Trajectory & 2033 Forecast (INR Crores)',
      summary: 'Sales grew 5.56x from ₹6,932.90 Cr (FY15) to ₹38,562.47 Cr (FY24). Linear trend projects ₹52,777.96 Cr by FY29E (+₹3,653.67 Cr/yr), reaching ₹67,435.15 Cr by FY33E (95% range: ₹54,781.55–₹80,088.75 Cr).',
      unit: '₹ Cr',
      splitIndex: 9,
      labels: ['FY15', 'FY16', 'FY17', 'FY18', 'FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25E', 'FY26E', 'FY27E', 'FY28E', 'FY29E', 'FY30E', 'FY31E', 'FY32E', 'FY33E'],
      values: [6932.90, 7143.61, 9278.66, 11637.74, 13557.33, 12950.87, 12188.46, 32732.65, 35697.03, 38562.47, 38163.29, 41816.96, 45470.63, 49124.29, 52777.96, 56504.67, 60148.16, 63791.65, 67435.15],
      lower: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 52777.96, 46955.84, 49467.97, 52085.07, 54781.55],
      upper: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 52777.96, 66053.50, 70828.35, 75498.24, 80088.75]
    },
    ebitda: {
      title: 'EBITDA Trajectory & Confidence Bounds (INR Crores)',
      summary: 'EBITDA expanded from ₹368.40 Cr (5.31% margin) in FY15 to ₹4,704.29 Cr (12.20% margin) in FY24. Linear projection estimates ₹6,658.23 Cr by FY29E and ₹8,642.94 Cr by FY33E (range: ₹7,050.33–₹10,235.55 Cr).',
      unit: '₹ Cr',
      splitIndex: 9,
      labels: ['FY15', 'FY16', 'FY17', 'FY18', 'FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25E', 'FY26E', 'FY27E', 'FY28E', 'FY29E', 'FY30E', 'FY31E', 'FY32E', 'FY33E'],
      values: [368.40, 572.76, 1165.83, 1343.24, 1164.91, 1131.62, 1424.31, 5090.48, 3586.09, 4704.29, 4720.09, 5204.63, 5689.16, 6173.70, 6658.23, 7198.92, 7680.26, 8161.60, 8642.94],
      lower: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 6658.23, 5644.06, 6112.91, 6581.67, 7050.33],
      upper: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, 6658.23, 8753.77, 9247.60, 9741.53, 10235.55]
    },
    eps: {
      title: 'Operating EPS Historical & Linear Trend (INR / Share)',
      summary: 'Derived Operating EPS turned positive from -₹43.52 (FY15) to ₹28.81 (FY24), peaking at ₹55.91 in FY22. Linear regression trend projects ₹47.02 in FY25E rising to ₹77.22 in FY29E (+₹7.55/share/yr).',
      unit: '₹ / sh',
      splitIndex: 9,
      labels: ['FY15', 'FY16', 'FY17', 'FY18', 'FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25E', 'FY26E', 'FY27E', 'FY28E', 'FY29E'],
      values: [-43.52, -23.44, 0.51, 5.91, 2.09, 0.58, 5.56, 55.91, 22.44, 28.81, 47.02, 54.57, 62.12, 69.67, 77.22]
    },
    roce: {
      title: 'Return on Capital Employed & EBITDA Margin (%)',
      summary: 'ROCE improved from -0.38% (FY15) to a 31.32% peak (FY22) and 18.74% (FY24), averaging 13.26% over 10 years. EBITDA margin averaged 10.43% (median 10.79%) and stood at 12.20% in FY24.',
      unit: '%',
      splitIndex: null,
      labels: ['FY15', 'FY16', 'FY17', 'FY18', 'FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24'],
      values: [-0.38, 2.13, 10.91, 13.68, 11.66, 10.67, 15.87, 31.32, 18.01, 18.74],
      secondaryLabel: 'EBITDA Margin (%)',
      secondary: [5.31, 8.02, 12.56, 11.54, 8.59, 8.74, 11.69, 15.55, 10.05, 12.20]
    },
    quarterly: {
      title: 'Quarterly Sales & Operating Profit (Mar 2022 – Jun 2024)',
      summary: 'Across 10 recent quarters, sales averaged ₹9,206 Cr (peaking at ₹10,183.96 Cr in Jun-23). In Jun-24, sales reached ₹9,429.76 Cr with ₹1,210.29 Cr Operating Profit (12.83% margin) and ₹648.06 Cr Net Profit.',
      unit: '₹ Cr',
      splitIndex: null,
      labels: ['Mar-22', 'Jun-22', 'Sep-22', 'Dec-22', 'Mar-23', 'Jun-23', 'Sep-23', 'Dec-23', 'Mar-24', 'Jun-24'],
      values: [9725.91, 8118.59, 8750.86, 9062.50, 9765.08, 10183.96, 9797.04, 9127.45, 9454.02, 9429.76],
      secondaryLabel: 'Operating Profit (₹ Cr)',
      secondary: [1412.22, 889.15, 684.71, 868.30, 1143.93, 1192.37, 1230.57, 1246.17, 1035.18, 1210.29]
    }
  };

  function formatVal(val, unit) {
    const abs = Math.abs(val).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    const sign = val < 0 ? '-' : '';
    if (unit === '%') return sign + abs + '%';
    if (unit === '₹ / sh') return sign + '₹' + abs;
    return sign + '₹' + abs + ' Cr';
  }

  function renderChart(key) {
    const d = DATASETS[key];
    if (!d) return;

    if (summaryEl) summaryEl.textContent = d.summary;

    const w = 880;
    const h = 340;
    const padL = 72;
    const padR = 26;
    const padT = 36;
    const padB = 46;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    const allNums = d.values.slice();
    if (d.upper) d.upper.forEach(function (v) { if (v !== null) allNums.push(v); });
    if (d.lower) d.lower.forEach(function (v) { if (v !== null) allNums.push(v); });
    if (d.secondary) d.secondary.forEach(function (v) { allNums.push(v); });

    let minY = Math.min(0, Math.min.apply(null, allNums));
    let maxY = Math.max.apply(null, allNums);
    const padRange = (maxY - minY) * 0.1 || 10;
    maxY = maxY + padRange;
    if (minY < 0) minY = minY - padRange * 0.35;

    function xPos(idx) {
      if (d.values.length === 1) return padL + plotW / 2;
      return padL + (idx / (d.values.length - 1)) * plotW;
    }

    function yPos(val) {
      return padT + ((maxY - val) / (maxY - minY)) * plotH;
    }

    let svg = '<svg viewBox="0 0 ' + w + ' ' + h + '" class="interactive-chart-svg" role="img" aria-label="' + d.title + '">';

    // Horizontal gridlines (4 steps)
    for (let i = 0; i <= 4; i++) {
      const val = minY + ((maxY - minY) * i) / 4;
      const y = yPos(val);
      svg += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="#8FA3C7" stroke-opacity="0.18" stroke-width="1"/>';
      const labelTxt = d.unit === '%' ? val.toFixed(0) + '%' : (Math.abs(val) >= 1000 ? (val / 1000).toFixed(0) + 'k' : val.toFixed(0));
      svg += '<text x="' + (padL - 10) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" fill="#8FA3C7" font-size="11" font-family="Inter, sans-serif">' + labelTxt + '</text>';
    }

    // Zero baseline if negative values exist
    if (minY < 0) {
      const zy = yPos(0);
      svg += '<line x1="' + padL + '" y1="' + zy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + zy.toFixed(1) + '" stroke="#8FA3C7" stroke-opacity="0.5" stroke-width="1"/>';
    }

    // Forecast split line
    if (d.splitIndex !== null) {
      const sx = xPos(d.splitIndex);
      svg += '<line x1="' + sx.toFixed(1) + '" y1="' + padT + '" x2="' + sx.toFixed(1) + '" y2="' + (h - padB) + '" stroke="#E8743B" stroke-opacity="0.45" stroke-dasharray="4 4" stroke-width="1"/>';
      svg += '<text x="' + (sx + 8).toFixed(1) + '" y="' + (padT + 12) + '" fill="#E8743B" font-size="10" letter-spacing="1" font-family="Inter, sans-serif">FORECAST</text>';
    }

    // Confidence band polygon
    if (d.upper && d.lower) {
      const upPts = [];
      const loPts = [];
      for (let i = 0; i < d.labels.length; i++) {
        if (d.upper[i] !== null && d.lower[i] !== null) {
          upPts.push(xPos(i).toFixed(1) + ',' + yPos(d.upper[i]).toFixed(1));
          loPts.unshift(xPos(i).toFixed(1) + ',' + yPos(d.lower[i]).toFixed(1));
        }
      }
      if (upPts.length) {
        svg += '<polygon points="' + upPts.concat(loPts).join(' ') + '" fill="#8FA3C7" fill-opacity="0.16"/>';
      }
    }

    // Secondary line (if present)
    if (d.secondary) {
      const secPts = d.secondary.map(function (v, idx) {
        return xPos(idx).toFixed(1) + ',' + yPos(v).toFixed(1);
      }).join(' ');
      svg += '<polyline points="' + secPts + '" fill="none" stroke="#8FA3C7" stroke-width="2" stroke-dasharray="5 3"/>';
    }

    // Primary line (split into historical + forecast if splitIndex set)
    if (d.splitIndex !== null) {
      const histPts = d.values.slice(0, d.splitIndex + 1).map(function (v, idx) {
        return xPos(idx).toFixed(1) + ',' + yPos(v).toFixed(1);
      }).join(' ');
      const fcPts = d.values.slice(d.splitIndex).map(function (v, idx) {
        return xPos(idx + d.splitIndex).toFixed(1) + ',' + yPos(v).toFixed(1);
      }).join(' ');
      svg += '<polyline points="' + histPts + '" fill="none" stroke="#FFFFFF" stroke-width="2.5"/>';
      svg += '<polyline points="' + fcPts + '" fill="none" stroke="#E8743B" stroke-width="2.5" stroke-dasharray="6 4"/>';
    } else {
      const pts = d.values.map(function (v, idx) {
        return xPos(idx).toFixed(1) + ',' + yPos(v).toFixed(1);
      }).join(' ');
      svg += '<polyline points="' + pts + '" fill="none" stroke="#E8743B" stroke-width="2.5"/>';
    }

    // Interactive points & X labels
    d.values.forEach(function (val, idx) {
      const cx = xPos(idx);
      const cy = yPos(val);
      const isFc = d.splitIndex !== null && idx > d.splitIndex;
      const fillCol = isFc || d.splitIndex === null ? '#E8743B' : '#FFFFFF';
      svg += '<circle class="chart-node" data-idx="' + idx + '" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="5" fill="' + fillCol + '" stroke="#0A0F1E" stroke-width="1.5" tabindex="0"/>';

      const step = d.labels.length > 14 ? 3 : 2;
      if (idx % step === 0 || idx === d.labels.length - 1 || idx === d.splitIndex) {
        svg += '<text x="' + cx.toFixed(1) + '" y="' + (h - 16) + '" text-anchor="middle" fill="' + (isFc ? '#E8743B' : '#8FA3C7') + '" font-size="10.5" font-family="Inter, sans-serif">' + d.labels[idx] + '</text>';
      }
    });

    svg += '</svg>';
    container.innerHTML = svg;

    function updateReadout(idx) {
      if (!readout) return;
      const lbl = d.labels[idx];
      let text = lbl + ': ' + formatVal(d.values[idx], d.unit);
      if (d.secondary && d.secondary[idx] !== undefined) {
        text += '  |  ' + d.secondaryLabel + ': ' + formatVal(d.secondary[idx], d.unit);
      }
      if (d.lower && d.lower[idx] !== null && d.upper[idx] !== null && idx > 14) {
        text += '  |  95% Bounds: ' + formatVal(d.lower[idx], d.unit) + ' to ' + formatVal(d.upper[idx], d.unit);
      }
      readout.textContent = text;
    }

    updateReadout(d.values.length - 1);

    container.querySelectorAll('.chart-node').forEach(function (node) {
      const idx = Number(node.getAttribute('data-idx'));
      node.addEventListener('mouseenter', function () { updateReadout(idx); });
      node.addEventListener('focus', function () { updateReadout(idx); });
      node.addEventListener('click', function () { updateReadout(idx); });
    });
  }

  buttons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const view = btn.getAttribute('data-chart-view');
      buttons.forEach(function (b) {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');
      renderChart(view);
    });
  });

  renderChart('sales');
})();
