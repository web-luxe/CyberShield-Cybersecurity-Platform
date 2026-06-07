/* ===================================
   CYBERSHIELD — PREMIUM JAVASCRIPT
   =================================== */

(function () {
  'use strict';

  /* ===== PRELOADER ===== */
  const preloader = document.getElementById('preloader');
  const statusEl = document.getElementById('preloader-status');
  const statuses = [
    'INITIALIZING SECURE CONNECTION...',
    'LOADING THREAT INTELLIGENCE...',
    'ESTABLISHING ENCRYPTED CHANNEL...',
    'ACTIVATING SECURITY SENSORS...',
    'SYSTEM READY'
  ];
  let si = 0;
  const statusInterval = setInterval(() => {
    si++;
    if (si < statuses.length && statusEl) statusEl.textContent = statuses[si];
    if (si >= statuses.length - 1) clearInterval(statusInterval);
  }, 500);
  window.addEventListener('load', () => {
    setTimeout(() => {
      if (preloader) preloader.classList.add('hidden');
    }, 2600);
  });

  /* ===== CURSOR ===== */
  const cursorGlow = document.getElementById('cursor-glow');
  const cursorDot = document.getElementById('cursor-dot');
  let mx = 0, my = 0, gx = 0, gy = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    if (cursorDot) {
      cursorDot.style.left = mx + 'px';
      cursorDot.style.top = my + 'px';
    }
  });
  function animCursor() {
    gx += (mx - gx) * 0.08;
    gy += (my - gy) * 0.08;
    if (cursorGlow) {
      cursorGlow.style.left = gx + 'px';
      cursorGlow.style.top = gy + 'px';
    }
    requestAnimationFrame(animCursor);
  }
  animCursor();

  /* ===== NAVBAR ===== */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  });
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }

  /* ===== GRID CANVAS ===== */
  const gridCanvas = document.getElementById('grid-canvas');
  if (gridCanvas) {
    const gc = gridCanvas.getContext('2d');
    function resizeGrid() {
      gridCanvas.width = gridCanvas.offsetWidth;
      gridCanvas.height = gridCanvas.offsetHeight;
    }
    resizeGrid();
    window.addEventListener('resize', resizeGrid);

    const particles = [];
    const PARTICLE_COUNT = 60;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particles.push({
        x: Math.random() * gridCanvas.width,
        y: Math.random() * gridCanvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 1.5 + 0.5,
        a: Math.random()
      });
    }

    let gridT = 0;
    function drawGrid() {
      gridT += 0.005;
      gc.clearRect(0, 0, gridCanvas.width, gridCanvas.height);

      // Grid lines
      const gSize = 60;
      gc.strokeStyle = 'rgba(0,229,255,0.04)';
      gc.lineWidth = 1;
      for (let x = 0; x < gridCanvas.width; x += gSize) {
        gc.beginPath(); gc.moveTo(x, 0); gc.lineTo(x, gridCanvas.height); gc.stroke();
      }
      for (let y = 0; y < gridCanvas.height; y += gSize) {
        gc.beginPath(); gc.moveTo(0, y); gc.lineTo(gridCanvas.width, y); gc.stroke();
      }

      // Animated scan lines
      const sl1 = (gridT * 80) % (gridCanvas.height + 200) - 100;
      gc.strokeStyle = 'rgba(0,229,255,0.06)';
      gc.lineWidth = 1;
      gc.beginPath(); gc.moveTo(0, sl1); gc.lineTo(gridCanvas.width, sl1); gc.stroke();

      // Particles
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = gridCanvas.width;
        if (p.x > gridCanvas.width) p.x = 0;
        if (p.y < 0) p.y = gridCanvas.height;
        if (p.y > gridCanvas.height) p.y = 0;
        gc.beginPath();
        gc.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        gc.fillStyle = `rgba(0,229,255,${p.a * 0.5})`;
        gc.fill();
      });

      // Connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            gc.strokeStyle = `rgba(0,229,255,${(1 - dist / 100) * 0.08})`;
            gc.lineWidth = 0.5;
            gc.beginPath();
            gc.moveTo(particles[i].x, particles[i].y);
            gc.lineTo(particles[j].x, particles[j].y);
            gc.stroke();
          }
        }
      }
      requestAnimationFrame(drawGrid);
    }
    drawGrid();
  }

  /* ===== SOC CLOCK ===== */
  function updateSOCTime() {
    const el = document.getElementById('soc-time');
    if (el) {
      const now = new Date();
      const h = String(now.getUTCHours()).padStart(2, '0');
      const m = String(now.getUTCMinutes()).padStart(2, '0');
      const s = String(now.getUTCSeconds()).padStart(2, '0');
      el.textContent = `${h}:${m}:${s} UTC`;
    }
  }
  setInterval(updateSOCTime, 1000);
  updateSOCTime();

  /* ===== BLOCKED COUNTER ===== */
  let blockedCount = 847293;
  const blockedEl = document.getElementById('blocked-num');
  function updateBlocked() {
    blockedCount += Math.floor(Math.random() * 5);
    if (blockedEl) blockedEl.textContent = blockedCount.toLocaleString();
  }
  setInterval(updateBlocked, 2000 + Math.random() * 2000);
  if (blockedEl) blockedEl.textContent = blockedCount.toLocaleString();

  /* ===== SPARKLINE ===== */
  const sparklineEl = document.getElementById('sparkline');
  if (sparklineEl) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(svgNS, 'svg');
    svg.setAttribute('viewBox', '0 0 90 20');
    svg.setAttribute('width', '90'); svg.setAttribute('height', '20');
    const sparkData = Array.from({ length: 12 }, () => Math.random() * 14 + 3);
    const pts = sparkData.map((v, i) => `${i * 8},${20 - v}`).join(' ');
    const pl = document.createElementNS(svgNS, 'polyline');
    pl.setAttribute('points', pts);
    pl.setAttribute('fill', 'none');
    pl.setAttribute('stroke', '#00E5FF');
    pl.setAttribute('stroke-width', '1.5');
    pl.setAttribute('stroke-linecap', 'round');
    svg.appendChild(pl);
    sparklineEl.appendChild(svg);
  }

  /* ===== ALERT FEED ===== */
  const alertData = [
    { sev: 'critical', msg: 'SQLi attempt blocked — /api/v2/users' },
    { sev: 'high', msg: 'Brute force: 2,401 login attempts' },
    { sev: 'medium', msg: 'Port scan detected from 185.x.x.x' },
    { sev: 'critical', msg: 'Ransomware signature match — quarantined' },
    { sev: 'low', msg: 'Unusual data exfil volume detected' },
    { sev: 'high', msg: 'CVE-2024-xxxx exploit attempt blocked' },
    { sev: 'medium', msg: 'DNS tunneling attempt — flagged' },
    { sev: 'critical', msg: 'C2 callback blocked — malware contained' },
  ];
  let alertIdx = 0;
  const alertList = document.getElementById('alert-list');
  const alertCountEl = document.getElementById('alert-count');
  let alertTotal = 0;
  function addAlert() {
    if (!alertList) return;
    const a = alertData[alertIdx % alertData.length];
    alertIdx++;
    alertTotal++;
    if (alertCountEl) alertCountEl.textContent = alertTotal + ' ALERTS';
    const div = document.createElement('div');
    div.className = `alert-item ${a.sev}`;
    div.innerHTML = `<span class="alert-sev ${a.sev}">${a.sev.toUpperCase()}</span><span class="alert-msg">${a.msg}</span>`;
    alertList.insertBefore(div, alertList.firstChild);
    const items = alertList.querySelectorAll('.alert-item');
    if (items.length > 5) items[items.length - 1].remove();
  }
  for (let i = 0; i < 4; i++) addAlert();
  setInterval(addAlert, 3500 + Math.random() * 2000);

  /* ===== THREAT MAP (SOC) ===== */
  const attackLinesG = document.getElementById('attack-lines');
  const attackDotsG = document.getElementById('attack-dots');
  const mapPoints = [
    { x: 62, y: 65 }, { x: 80, y: 115 }, { x: 195, y: 44 },
    { x: 200, y: 95 }, { x: 280, y: 55 }, { x: 350, y: 130 },
    { x: 100, y: 62 }
  ];
  const defensePoint = { x: 210, y: 68 };
  function addMapAttack() {
    if (!attackLinesG || !attackDotsG) return;
    const src = mapPoints[Math.floor(Math.random() * mapPoints.length)];
    const svgNS = 'http://www.w3.org/2000/svg';
    const colors = ['#FF4444', '#FF8C00', '#FFD700', '#00E5FF'];
    const col = colors[Math.floor(Math.random() * colors.length)];

    const line = document.createElementNS(svgNS, 'line');
    line.setAttribute('x1', src.x); line.setAttribute('y1', src.y);
    line.setAttribute('x2', defensePoint.x); line.setAttribute('y2', defensePoint.y);
    line.setAttribute('stroke', col); line.setAttribute('stroke-width', '0.8');
    line.setAttribute('stroke-opacity', '0.6');
    line.setAttribute('stroke-dasharray', '4 3');
    attackLinesG.appendChild(line);

    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', src.x); dot.setAttribute('cy', src.y);
    dot.setAttribute('r', '2.5');
    dot.setAttribute('fill', col);
    attackDotsG.appendChild(dot);

    setTimeout(() => {
      line.remove(); dot.remove();
    }, 3000 + Math.random() * 2000);
  }
  setInterval(addMapAttack, 800 + Math.random() * 600);

  /* ===== THREAT GRAPH (SOC) ===== */
  const threatGraphCanvas = document.getElementById('threat-graph');
  if (threatGraphCanvas) {
    const tgc = threatGraphCanvas.getContext('2d');
    const tgData = Array.from({ length: 48 }, () => Math.floor(Math.random() * 70 + 10));
    function drawThreatGraph() {
      const w = threatGraphCanvas.width; const h = threatGraphCanvas.height;
      tgc.clearRect(0, 0, w, h);
      const max = Math.max(...tgData);
      const bw = w / tgData.length;
      tgData.forEach((v, i) => {
        const bh = (v / max) * (h - 8);
        const x = i * bw; const y = h - bh;
        const grad = tgc.createLinearGradient(0, y, 0, h);
        grad.addColorStop(0, 'rgba(0,229,255,0.8)');
        grad.addColorStop(1, 'rgba(0,229,255,0.1)');
        tgc.fillStyle = grad;
        tgc.fillRect(x + 0.5, y, bw - 1, bh);
      });
      // Line overlay
      tgc.beginPath();
      tgData.forEach((v, i) => {
        const x = i * bw + bw / 2;
        const y = h - (v / max) * (h - 8);
        i === 0 ? tgc.moveTo(x, y) : tgc.lineTo(x, y);
      });
      tgc.strokeStyle = 'rgba(0,229,255,0.9)';
      tgc.lineWidth = 1.5;
      tgc.stroke();
    }
    drawThreatGraph();
    setInterval(() => {
      tgData.shift();
      tgData.push(Math.floor(Math.random() * 70 + 10));
      drawThreatGraph();
    }, 2000);
  }

  /* ===== TC WORLD MAP ===== */
  const tcWorld = document.getElementById('tc-world');
  if (tcWorld) {
    const wc = tcWorld.getContext('2d');
    const W = tcWorld.width; const H = tcWorld.height;
    const tcAttacks = [];

    const regionDots = [
      { x: 130, y: 110 }, { x: 155, y: 145 }, { x: 310, y: 70 },
      { x: 320, y: 125 }, { x: 430, y: 85 }, { x: 510, y: 110 },
      { x: 220, y: 80 }, { x: 340, y: 55 }, { x: 395, y: 95 },
      { x: 260, y: 135 }, { x: 180, y: 95 }, { x: 450, y: 180 }
    ];
    const protectedPt = { x: 340, y: 95 };

    function drawWorldMap() {
      wc.clearRect(0, 0, W, H);

      // Background grid
      wc.strokeStyle = 'rgba(0,229,255,0.04)';
      wc.lineWidth = 1;
      for (let x = 0; x < W; x += 40) { wc.beginPath(); wc.moveTo(x, 0); wc.lineTo(x, H); wc.stroke(); }
      for (let y = 0; y < H; y += 40) { wc.beginPath(); wc.moveTo(0, y); wc.lineTo(W, y); wc.stroke(); }

      // Lat/long circles
      wc.strokeStyle = 'rgba(0,229,255,0.06)'; wc.lineWidth = 0.5;
      for (let r = 60; r < 350; r += 60) {
        wc.beginPath(); wc.arc(W / 2, H / 2, r, 0, Math.PI * 2); wc.stroke();
      }

      // Region dots
      regionDots.forEach(d => {
        wc.beginPath(); wc.arc(d.x, d.y, 3, 0, Math.PI * 2);
        wc.fillStyle = 'rgba(0,229,255,0.3)'; wc.fill();
      });

      // Protected node
      wc.beginPath(); wc.arc(protectedPt.x, protectedPt.y, 8, 0, Math.PI * 2);
      wc.fillStyle = 'rgba(0,255,153,0.15)'; wc.fill();
      wc.beginPath(); wc.arc(protectedPt.x, protectedPt.y, 5, 0, Math.PI * 2);
      wc.fillStyle = 'rgba(0,255,153,0.8)'; wc.fill();

      // Attack arcs
      const now = Date.now();
      tcAttacks.forEach((atk, idx) => {
        const progress = (now - atk.startTime) / atk.duration;
        if (progress >= 1) { tcAttacks.splice(idx, 1); return; }
        const x = atk.x0 + (atk.x1 - atk.x0) * progress;
        const y = atk.y0 + (atk.y1 - atk.y0) * progress - Math.sin(progress * Math.PI) * 40;
        wc.beginPath();
        wc.moveTo(atk.x0, atk.y0);
        wc.quadraticCurveTo(
          (atk.x0 + atk.x1) / 2, Math.min(atk.y0, atk.y1) - 40,
          atk.x0 + (atk.x1 - atk.x0) * progress,
          atk.y0 + (atk.y1 - atk.y0) * progress - Math.sin(progress * Math.PI) * 40
        );
        wc.strokeStyle = `${atk.color}${Math.floor((1 - progress) * 255).toString(16).padStart(2, '0')}`;
        wc.lineWidth = 1.2; wc.stroke();
        wc.beginPath(); wc.arc(x, y, 2.5, 0, Math.PI * 2);
        wc.fillStyle = atk.color; wc.fill();
      });

      requestAnimationFrame(drawWorldMap);
    }
    drawWorldMap();

    function spawnTCAttack() {
      const src = regionDots[Math.floor(Math.random() * regionDots.length)];
      const colors = ['#FF4444', '#FF8C00', '#FFD700', '#FF4444'];
      tcAttacks.push({
        x0: src.x, y0: src.y,
        x1: protectedPt.x, y1: protectedPt.y,
        color: colors[Math.floor(Math.random() * colors.length)],
        startTime: Date.now(),
        duration: 1800 + Math.random() * 1200
      });
    }
    setInterval(spawnTCAttack, 600 + Math.random() * 500);

    // TC Blocked counter
    let tcBlockedN = 2847293;
    const tcBlockedEl = document.getElementById('tc-blocked');
    setInterval(() => {
      tcBlockedN += Math.floor(Math.random() * 8);
      if (tcBlockedEl) tcBlockedEl.textContent = tcBlockedN.toLocaleString();
    }, 1800);
    if (tcBlockedEl) tcBlockedEl.textContent = tcBlockedN.toLocaleString();
  }

  /* ===== TC ALERTS ===== */
  const tcAlertData = [
    { type: 'DDoS Attempt', loc: 'São Paulo, BR', sev: 'critical' },
    { type: 'SQLi Attack', loc: 'Moscow, RU', sev: 'critical' },
    { type: 'Ransomware', loc: 'Kuala Lumpur, MY', sev: 'high' },
    { type: 'Phishing', loc: 'Lagos, NG', sev: 'medium' },
    { type: 'Credential Stuffing', loc: 'Tehran, IR', sev: 'high' },
    { type: 'C2 Callback', loc: 'Beijing, CN', sev: 'critical' },
    { type: 'Port Scan', loc: 'Amsterdam, NL', sev: 'medium' },
    { type: 'XSS Attempt', loc: 'Bucharest, RO', sev: 'medium' },
    { type: 'Exploit Kit', loc: 'Jakarta, ID', sev: 'high' },
    { type: 'Botnet Activity', loc: 'Buenos Aires, AR', sev: 'high' },
  ];
  let tcAlertIdx = 0;
  const tcAlertList = document.getElementById('tc-alert-list');
  function addTCAlert() {
    if (!tcAlertList) return;
    const a = tcAlertData[tcAlertIdx % tcAlertData.length];
    tcAlertIdx++;
    const now = new Date();
    const t = `${String(now.getUTCHours()).padStart(2,'0')}:${String(now.getUTCMinutes()).padStart(2,'0')}:${String(now.getUTCSeconds()).padStart(2,'0')}`;
    const div = document.createElement('div');
    div.className = `tc-alert-item ${a.sev}`;
    div.innerHTML = `<span class="tc-alert-type">${a.type}</span><span class="tc-alert-loc">${a.loc}</span><span class="tc-alert-time">${t}</span>`;
    tcAlertList.insertBefore(div, tcAlertList.firstChild);
    const items = tcAlertList.querySelectorAll('.tc-alert-item');
    if (items.length > 8) items[items.length - 1].remove();
  }
  for (let i = 0; i < 5; i++) setTimeout(() => addTCAlert(), i * 100);
  setInterval(addTCAlert, 2200 + Math.random() * 1500);

  /* ===== TC TIMELINE ===== */
  const tlListEl = document.getElementById('tl-list');
  const tlData = [
    { col: 'red', evt: 'DDoS attack mitigated — 142Gbps', time: '2 min ago' },
    { col: 'yellow', evt: 'Phishing domain blacklisted', time: '7 min ago' },
    { col: 'cyan', evt: 'Zero-day signature deployed', time: '15 min ago' },
    { col: 'green', evt: 'Incident INC-7818 resolved', time: '28 min ago' },
    { col: 'yellow', evt: 'Anomaly detected — quarantine pending', time: '41 min ago' },
  ];
  if (tlListEl) {
    tlData.forEach(t => {
      const d = document.createElement('div');
      d.className = 'tl-item';
      d.innerHTML = `<span class="tl-dot ${t.col}"></span><div class="tl-content"><span class="tl-evt">${t.evt}</span><span class="tl-time">${t.time}</span></div>`;
      tlListEl.appendChild(d);
    });
  }

  /* ===== METRIC COUNTERS ===== */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimal || 0);
    const duration = 2000;
    const start = performance.now();
    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = target * eased;
      el.textContent = val.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ===== SCROLL REVEAL + COUNTERS ===== */
  const revealEls = document.querySelectorAll('.reveal');
  const metricEls = document.querySelectorAll('.metric-num[data-target]');
  const countersDone = new Set();

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach(el => observer.observe(el));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !countersDone.has(entry.target)) {
        countersDone.add(entry.target);
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });

  metricEls.forEach(el => counterObserver.observe(el));

  /* ===== CASE CHARTS ===== */
  function drawCaseChart(id, color, data) {
    const canvas = document.getElementById(id);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width; const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const max = Math.max(...data);
    const step = w / (data.length - 1);

    // Gradient fill
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, color + '44');
    grad.addColorStop(1, color + '00');
    ctx.beginPath();
    data.forEach((v, i) => {
      const x = i * step; const y = h - (v / max) * (h - 10) - 5;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();

    // Line
    ctx.beginPath();
    data.forEach((v, i) => {
      const x = i * step; const y = h - (v / max) * (h - 10) - 5;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color; ctx.lineWidth = 2;
    ctx.lineJoin = 'round'; ctx.stroke();
  }

  const caseObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        drawCaseChart('case-chart-1', '#00E5FF', [20, 35, 28, 60, 45, 80, 65, 90, 72, 95, 88, 100]);
        drawCaseChart('case-chart-2', '#00FF99', [30, 25, 40, 35, 50, 45, 65, 60, 75, 70, 85, 80]);
        drawCaseChart('case-chart-3', '#3B82F6', [10, 20, 15, 35, 45, 40, 60, 55, 70, 65, 85, 90]);
        caseObserver.disconnect();
      }
    });
  }, { threshold: 0.2 });
  const caseSec = document.getElementById('case-studies');
  if (caseSec) caseObserver.observe(caseSec);

  /* ===== FAQ ACCORDION ===== */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        openItem.classList.remove('open');
        const ans = openItem.querySelector('.faq-a');
        if (ans) ans.style.maxHeight = '0';
      });
      if (!isOpen) {
        item.classList.add('open');
        const ans = item.querySelector('.faq-a');
        if (ans) ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  /* ===== BENTO ART (canvas-based micro-visuals) ===== */
  function drawBentoArt() {
    // Art: Threat radar
    const artThreat = document.getElementById('art-threat');
    if (artThreat) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 200 200');
      svg.style.width = '100%'; svg.style.height = '100%';
      // Radar circles
      [80, 60, 40, 20].forEach((r, i) => {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', 100); c.setAttribute('cy', 100); c.setAttribute('r', r);
        c.setAttribute('stroke', `rgba(0,229,255,${0.1 + i * 0.05})`);
        c.setAttribute('stroke-width', '1'); c.setAttribute('fill', 'none');
        svg.appendChild(c);
      });
      // Radar sweep
      const sweep = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      sweep.setAttribute('d', 'M100 100 L180 100 A80 80 0 0 1 100 20 Z');
      sweep.setAttribute('fill', 'url(#swg)');
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const grad = document.createElementNS('http://www.w3.org/2000/svg', 'radialGradient');
      grad.setAttribute('id', 'swg');
      const s1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      s1.setAttribute('offset', '0%'); s1.setAttribute('stop-color', '#00E5FF'); s1.setAttribute('stop-opacity', '0.3');
      const s2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
      s2.setAttribute('offset', '100%'); s2.setAttribute('stop-color', '#00E5FF'); s2.setAttribute('stop-opacity', '0');
      grad.appendChild(s1); grad.appendChild(s2); defs.appendChild(grad); svg.appendChild(defs); svg.appendChild(sweep);
      let ang = 0;
      setInterval(() => {
        ang = (ang + 3) % 360;
        const rad = ang * Math.PI / 180;
        const x2 = 100 + 80 * Math.cos(rad);
        const y2 = 100 + 80 * Math.sin(rad);
        const x3 = 100 + 80 * Math.cos(rad - 0.6);
        const y3 = 100 + 80 * Math.sin(rad - 0.6);
        sweep.setAttribute('d', `M100 100 L${x2} ${y2} A80 80 0 0 0 ${x3} ${y3} Z`);
      }, 50);
      artThreat.appendChild(svg);
    }

    // Art: Cloud dots
    const artCloud = document.getElementById('art-cloud');
    if (artCloud) {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 180 180'); svg.style.width = '100%'; svg.style.height = '100%';
      for (let i = 0; i < 20; i++) {
        const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        c.setAttribute('cx', Math.random() * 180); c.setAttribute('cy', Math.random() * 180);
        c.setAttribute('r', Math.random() * 3 + 1);
        c.setAttribute('fill', `rgba(59,130,246,${Math.random() * 0.5 + 0.2})`);
        svg.appendChild(c);
      }
      artCloud.appendChild(svg);
    }
  }
  drawBentoArt();

  /* ===== CONTACT FORM ===== */
  const formSubmit = document.getElementById('form-submit');
  if (formSubmit) {
    formSubmit.addEventListener('click', () => {
      const name = document.getElementById('f-name');
      const email = document.getElementById('f-email');
      if (!name || !email || !name.value || !email.value) {
        formSubmit.textContent = 'Please fill required fields';
        formSubmit.style.background = 'rgba(255,68,68,0.3)';
        formSubmit.style.color = '#FF4444';
        setTimeout(() => {
          formSubmit.innerHTML = 'Submit Audit Request <span>→</span>';
          formSubmit.style.background = '';
          formSubmit.style.color = '';
        }, 2000);
        return;
      }
      formSubmit.innerHTML = '<span>✓</span> Request Received — We\'ll contact you within 24 hours';
      formSubmit.style.background = 'linear-gradient(135deg, #00FF99, #00BB77)';
      formSubmit.style.color = '#050505';
      formSubmit.disabled = true;
    });
  }

  /* ===== SMOOTH ANCHOR SCROLL ===== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (navLinks) navLinks.classList.remove('open');
      }
    });
  });

  /* ===== HOVER GLOW ON CARDS ===== */
  document.querySelectorAll('.bento-card, .metric-card, .case-card, .price-card, .testi-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(0,229,255,0.04) 0%, rgba(10,17,32,0.75) 70%)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  /* ===== SCORE RING ANIMATION ===== */
  const scoreArc = document.querySelector('.score-arc');
  if (scoreArc) {
    const circumference = 213.6;
    const score = 94;
    const offset = circumference * (1 - score / 100);
    setTimeout(() => { scoreArc.style.strokeDashoffset = offset; }, 500);
  }

})();