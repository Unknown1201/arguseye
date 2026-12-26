/* ==========================================================================
   ARGUSEYE — Multi-Stage Cyberattack Detection, Correlation & Forecasting
   100% Client-Side Simulated SOC Control Room (No External Backend)
   ========================================================================== */

(() => {
  'use strict';

  // ---------------- SYNTHETIC CORPORATE DIRECTORY ----------------
  const EMPLOYEES = [
    { id: 'EMP-1042', user: 'alex.chen', name: 'Alex Chen', dept: 'Finance', device: 'FIN-WS-042', ip: '10.20.14.42' },
    { id: 'EMP-1108', user: 'sarah.williams', name: 'Sarah Williams', dept: 'Human Resources', device: 'HR-LP-108', ip: '10.20.22.18' },
    { id: 'EMP-1215', user: 'daniel.smith', name: 'Daniel Smith', dept: 'Engineering', device: 'ENG-WS-215', ip: '10.20.31.77' },
    { id: 'EMP-1304', user: 'priya.sharma', name: 'Priya Sharma', dept: 'Administration', device: 'ADM-LP-094', ip: '10.20.11.63' },
    { id: 'EMP-1409', user: 'michael.brown', name: 'Michael Brown', dept: 'IT', device: 'IT-SEC-009', ip: '10.20.5.12' }
  ];

  const NORMAL_ACTIVITIES = [
    { cat: 'IDENTITY', src: 'IAM', act: 'Employee logged in via SSO' },
    { cat: 'IDENTITY', src: 'IAM', act: 'Session token renewed' },
    { cat: 'IDENTITY', src: 'IAM', act: 'MFA verification succeeded' },
    { cat: 'IDENTITY', src: 'IAM', act: 'Password verification passed' },
    { cat: 'NETWORK', src: 'NDR', act: 'DNS lookup for internal.corp.local' },
    { cat: 'NETWORK', src: 'NDR', act: 'HTTPS connection to cloud workspace' },
    { cat: 'NETWORK', src: 'NDR', act: 'Internal file server read request' },
    { cat: 'NETWORK', src: 'NDR', act: 'Video conferencing traffic established' },
    { cat: 'OPS', src: 'EDR', act: 'Opened quarterly spreadsheet document' },
    { cat: 'OPS', src: 'DB_AUDIT', act: 'Executed routine read-only query' },
    { cat: 'OPS', src: 'EDR', act: 'Internal email sync completed' },
    { cat: 'OPS', src: 'EDR', act: 'Routine software patch check' }
  ];

  // Documentation-reserved synthetic IPs (RFC 5737)
  const SYNTHETIC_IP_META = {
    '198.51.100.24': { city: 'Example City (Synthetic)', rep: 'UNKNOWN' },
    '203.0.113.88': { city: 'Test Harbor (Synthetic)', rep: 'SUSPICIOUS' },
    '192.0.2.145': { city: 'Sample Metro (Synthetic)', rep: 'UNFAMILIAR' }
  };

  // Multi-stage synthetic attack scenarios
  const SCENARIOS = {
    account_compromise: {
      name: 'Multi-Stage Account Compromise',
      empIndex: 0, // Alex Chen
      extIp: '198.51.100.24',
      steps: [
        { delay: 800, cat: 'MULTIPLE_LOGIN_ATTEMPTS', src: 'IAM', sev: 'HIGH', title: 'Multiple Failed Login Attempts', desc: '14 consecutive unsuccessful password attempts detected in 90 seconds.', destIp: '10.20.1.10', system: 'SSO Identity Gateway' },
        { delay: 2200, cat: 'UNFAMILIAR_LOGIN_LOCATION', src: 'IAM', sev: 'HIGH', title: 'Unfamiliar Login Location', desc: 'Successful authentication from unfamiliar synthetic IP 198.51.100.24.', destIp: '10.20.1.10', system: 'SSO Identity Gateway' },
        { delay: 3600, cat: 'ACCESS_PERMISSIONS_CHANGED', src: 'PAM', sev: 'HIGH', title: 'Access Permissions Changed', desc: 'Account elevated to Finance-DB-Admin role outside change window.', destIp: '10.20.1.25', system: 'Privileged Access Mgmt' },
        { delay: 5000, cat: 'COMPANY_DATABASE_ACCESSED', src: 'DB_AUDIT', sev: 'CRITICAL', title: 'Sensitive Database Accessed', desc: 'Workstation queried restricted Payroll & Finance ledger tables.', destIp: '10.20.8.50', system: 'FIN-CORE-DB' },
        { delay: 6500, cat: 'LARGE_DATA_EXPORT', src: 'DB_AUDIT', sev: 'CRITICAL', title: 'Large Data Export Detected', desc: '1.8 GB compressed archive exported from FIN-CORE-DB to external endpoint.', destIp: '198.51.100.24', system: 'FIN-CORE-DB' }
      ]
    },
    insider_exfil: {
      name: 'Insider Database Exfiltration',
      empIndex: 2, // Daniel Smith
      extIp: '203.0.113.88',
      steps: [
        { delay: 800, cat: 'ABNORMAL_ACCOUNT_ACTIVITY', src: 'IAM', sev: 'MEDIUM', title: 'Abnormal Off-Hours Activity', desc: 'Account initiated session outside baseline working hours.', destIp: '10.20.1.10', system: 'VPN Concentrator' },
        { delay: 2200, cat: 'SUSPICIOUS_FILE_ACCESS', src: 'EDR', sev: 'HIGH', title: 'Suspicious File Enumeration', desc: 'Rapid read access across 420 confidential engineering schematics.', destIp: '10.20.4.12', system: 'ENG-FILE-SRV' },
        { delay: 3600, cat: 'COMPANY_DATABASE_ACCESSED', src: 'DB_AUDIT', sev: 'HIGH', title: 'Source Repository DB Query', desc: 'Bulk export query executed on IP-protected architecture store.', destIp: '10.20.8.90', system: 'ENG-VAULT-DB' },
        { delay: 5100, cat: 'UNUSUAL_NETWORK_CONNECTION', src: 'NDR', sev: 'CRITICAL', title: 'Unusual External Connection', desc: 'High-volume encrypted transfer to unfamiliar IP 203.0.113.88.', destIp: '203.0.113.88', system: 'Edge Firewall' }
      ]
    },
    c2_lateral: {
      name: 'C2 Beacon & Lateral Recon',
      empIndex: 1, // Sarah Williams
      extIp: '192.0.2.145',
      steps: [
        { delay: 800, cat: 'UNUSUAL_NETWORK_CONNECTION', src: 'NDR', sev: 'HIGH', title: 'Unfamiliar External Beacon', desc: 'Periodic outbound HTTPS beacons to synthetic IP 192.0.2.145.', destIp: '192.0.2.145', system: 'Edge Proxy' },
        { delay: 2300, cat: 'ABNORMAL_ACCOUNT_ACTIVITY', src: 'EDR', sev: 'MEDIUM', title: 'Unusual Process Execution', desc: 'Scripting utility spawned from email attachment directory.', destIp: '10.20.22.18', system: 'HR-LP-108' },
        { delay: 3800, cat: 'MULTIPLE_LOGIN_ATTEMPTS', src: 'IAM', sev: 'HIGH', title: 'Internal Auth Probing', desc: 'Repeated authentication attempts targeting internal HR & Finance shares.', destIp: '10.20.4.80', system: 'Active Directory' },
        { delay: 5300, cat: 'ACCESS_PERMISSIONS_CHANGED', src: 'PAM', sev: 'CRITICAL', title: 'Unexpected Group Assignment', desc: 'Local admin token requested on adjacent workstation.', destIp: '10.20.14.42', system: 'Directory Services' }
      ]
    }
  };

  // ---------------- STATE ----------------
  const state = {
    argusOn: false,
    paused: false,
    speed: 1,
    sevFilter: 'ALL',
    srcFilter: 'ALL',
    events: [],
    alerts: [],
    incidents: [],
    predictions: [],
    ipMap: new Map(),
    riskHistory: new Array(28).fill(6),
    counts: { CRITICAL: 0, HIGH: 0, MEDIUM: 0, NORMAL: 0 },
    simTimer: null,
    attackTimers: [],
    demoTimers: [],
    eventSeq: 1,
    eventsLastTick: 0,
    graphPulse: 0,
    animFrame: null
  };

  // ---------------- DOM REFS ----------------
  const el = {
    body: document.body,
    argusToggleBtn: document.getElementById('argusToggleBtn'),
    modeBadgeText: document.getElementById('modeBadgeText'),
    statIntel: document.getElementById('statIntel'),
    sysClock: document.getElementById('sysClock'),
    runAttackBtn: document.getElementById('runAttackBtn'),
    demoModeBtn: document.getElementById('demoModeBtn'),
    stopDemoBtn: document.getElementById('stopDemoBtn'),
    pauseBtn: document.getElementById('pauseBtn'),
    resetBtn: document.getElementById('resetBtn'),
    clearAckBtn: document.getElementById('clearAckBtn'),
    scenarioSelect: document.getElementById('scenarioSelect'),
    speedSelect: document.getElementById('speedSelect'),
    severityFilter: document.getElementById('severityFilter'),
    sourceFilter: document.getElementById('sourceFilter'),
    demoBanner: document.getElementById('demoBanner'),
    demoStepText: document.getElementById('demoStepText'),
    demoProgressBar: document.getElementById('demoProgressBar'),
    initOverlay: document.getElementById('initOverlay'),
    initStepsLog: document.getElementById('initStepsLog'),
    initBar: document.getElementById('initBar'),
    activityFeed: document.getElementById('activityFeed'),
    threatAlertsList: document.getElementById('threatAlertsList'),
    alertCountPill: document.getElementById('alertCountPill'),
    alertsModeBadge: document.getElementById('alertsModeBadge'),
    heroTitle: document.getElementById('heroTitle'),
    heroSubtitle: document.getElementById('heroSubtitle'),
    attackTimeline: document.getElementById('attackTimeline'),
    timelineMeta: document.getElementById('timelineMeta'),
    incidentCardContainer: document.getElementById('incidentCardContainer'),
    attackStoryText: document.getElementById('attackStoryText'),
    storyBadge: document.getElementById('storyBadge'),
    predictiveContent: document.getElementById('predictiveContent'),
    ipIntelList: document.getElementById('ipIntelList'),
    countCrit: document.getElementById('countCrit'),
    countHigh: document.getElementById('countHigh'),
    countMed: document.getElementById('countMed'),
    countNorm: document.getElementById('countNorm'),
    countInc: document.getElementById('countInc'),
    eventRateBadge: document.getElementById('eventRateBadge'),
    correlationCanvas: document.getElementById('correlationCanvas'),
    riskChart: document.getElementById('riskChart'),
    inspectorModal: document.getElementById('inspectorModal'),
    inspectorEyebrow: document.getElementById('inspectorEyebrow'),
    inspectorTitle: document.getElementById('inspectorTitle'),
    inspectorBody: document.getElementById('inspectorBody'),
    closeModalBtn: document.getElementById('closeModalBtn'),
    modalBackdrop: document.getElementById('modalBackdrop')
  };

  // ---------------- HELPERS ----------------
  function nowTime() {
    return new Date().toTimeString().slice(0, 8);
  }

  function makeEventId(prefix = 'EVT') {
    return `${prefix}-${String(state.eventSeq++).padStart(4, '0')}`;
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, s => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[s]));
  }

  // ---------------- NORMAL CORPORATE EVENT ----------------
  function emitNormalEvent() {
    if (state.paused) return;
    const emp = EMPLOYEES[Math.floor(Math.random() * EMPLOYEES.length)];
    const act = NORMAL_ACTIVITIES[Math.floor(Math.random() * NORMAL_ACTIVITIES.length)];
    const evt = {
      id: makeEventId('CORP'),
      ts: nowTime(),
      emp,
      sourceIp: emp.ip,
      destIp: '10.20.0.' + (10 + Math.floor(Math.random() * 80)),
      category: act.cat,
      source: act.src,
      severity: 'NORMAL',
      title: act.act,
      desc: `${emp.name} (${emp.dept}) on ${emp.device} performed routine activity.`,
      isThreat: false
    };
    state.events.unshift(evt);
    if (state.events.length > 220) state.events.pop();
    state.counts.NORMAL++;
    state.eventsLastTick++;
    renderActivityRow(evt);
    updateRiskKPIs();
  }

  // ---------------- THREAT EVENT INJECTION ----------------
  function emitThreatEvent(emp, step, extIp) {
    const useExt = step.cat === 'UNFAMILIAR_LOGIN_LOCATION' || step.cat === 'UNUSUAL_NETWORK_CONNECTION';
    const evt = {
      id: makeEventId('THR'),
      ts: nowTime(),
      emp,
      sourceIp: useExt ? extIp : emp.ip,
      destIp: step.destIp,
      externalIp: extIp,
      category: step.cat,
      source: step.src,
      severity: step.sev,
      title: step.title,
      desc: step.desc,
      system: step.system,
      isThreat: true,
      ack: false,
      incidentId: null
    };

    state.events.unshift(evt);
    state.alerts.unshift(evt);
    state.counts[step.sev] = (state.counts[step.sev] || 0) + 1;
    state.eventsLastTick++;
    state.riskHistory.push(step.sev === 'CRITICAL' ? 92 : step.sev === 'HIGH' ? 68 : 42);
    if (state.riskHistory.length > 28) state.riskHistory.shift();

    // Track IP Intelligence (synthetic)
    if (extIp && SYNTHETIC_IP_META[extIp]) {
      const existing = state.ipMap.get(extIp) || {
        ip: extIp,
        firstSeen: evt.ts,
        city: SYNTHETIC_IP_META[extIp].city,
        rep: SYNTHETIC_IP_META[extIp].rep,
        accounts: new Set(),
        devices: new Set(),
        events: []
      };
      existing.accounts.add(emp.user);
      existing.devices.add(emp.device);
      existing.events.push(evt);
      state.ipMap.set(extIp, existing);
    }

    renderActivityRow(evt);
    if (state.argusOn) {
      runCorrelationEngine();
    }
    renderAlerts();
    renderIpIntel();
    updateRiskKPIs();
    drawRiskChart();
  }

  // ---------------- CORRELATION ENGINE ----------------
  function runCorrelationEngine() {
    const threatEvents = state.alerts.slice().reverse();
    if (threatEvents.length === 0) {
      state.incidents = [];
      state.predictions = [];
      renderArgusViews();
      return;
    }

    // Group by shared employee account & device identifiers
    const groups = new Map();
    threatEvents.forEach(evt => {
      const key = `${evt.emp.user}|${evt.emp.device}`;
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(evt);
    });

    const newIncidents = [];
    let idx = 1;
    groups.forEach((evts) => {
      if (evts.length >= 2) {
        const incId = `INC-2026-0${idx++}`;
        evts.forEach(e => { e.incidentId = incId; });
        const ips = [...new Set(evts.flatMap(e => [e.sourceIp, e.destIp, e.externalIp].filter(Boolean)))];
        const systems = [...new Set(evts.map(e => e.system).filter(Boolean))];
        const cats = new Set(evts.map(e => e.category));

        let label = 'COORDINATED SUSPICIOUS ACTIVITY';
        if (cats.has('LARGE_DATA_EXPORT') || (cats.has('COMPANY_DATABASE_ACCESSED') && cats.has('ACCESS_PERMISSIONS_CHANGED'))) {
          label = 'POSSIBLE MULTI-STAGE ACCOUNT COMPROMISE';
        } else if (cats.has('SUSPICIOUS_FILE_ACCESS')) {
          label = 'POSSIBLE INSIDER DATA EXFILTRATION';
        } else if (cats.has('UNUSUAL_NETWORK_CONNECTION')) {
          label = 'POSSIBLE C2 BEACON & LATERAL RECON';
        }

        const riskScore = Math.min(98, 35 + evts.length * 14 + (cats.has('LARGE_DATA_EXPORT') ? 15 : 0));
        const confidence = Math.min(92, 52 + evts.length * 8);

        newIncidents.push({
          id: incId,
          title: label,
          emp: evts[0].emp,
          firstTs: evts[0].ts,
          lastTs: evts[evts.length - 1].ts,
          ips,
          systems,
          events: evts,
          riskScore,
          confidence
        });
      }
    });

    state.incidents = newIncidents.sort((a, b) => b.riskScore - a.riskScore);
    runPredictiveForecast();
    renderArgusViews();
  }

  // ---------------- HEURISTIC PREDICTIVE FORECASTING ----------------
  function runPredictiveForecast() {
    if (!state.argusOn || state.incidents.length === 0) {
      state.predictions = [];
      return;
    }

    const inc = state.incidents[0];
    const cats = new Set(inc.events.map(e => e.category));
    const preds = [];

    if (cats.has('ACCESS_PERMISSIONS_CHANGED') && !cats.has('LARGE_DATA_EXPORT')) {
      preds.push({
        title: 'Unusual access to sensitive company resources',
        confidence: 76,
        reason: 'The account has shown an unusual authentication pattern followed by an unexpected permission change.',
        action: 'Temporarily restrict elevated privileges and monitor database audit logs closely.'
      });
    } else if (cats.has('LARGE_DATA_EXPORT')) {
      preds.push({
        title: 'Continued unusual data transfers or secondary access',
        confidence: 68,
        reason: 'Observed events indicate elevated access followed by high-volume data movement.',
        action: 'Inspect outbound proxy transfers, revoke active sessions, and verify archive destinations.'
      });
    } else if (cats.has('UNUSUAL_NETWORK_CONNECTION')) {
      preds.push({
        title: 'Potential lateral reconnaissance across internal shares',
        confidence: 64,
        reason: 'External beaconing combined with internal authentication probing matches early staging patterns.',
        action: 'Isolate endpoint telemetry and watch for privilege escalation requests.'
      });
    } else {
      preds.push({
        title: 'Escalation of account permissions or database query',
        confidence: 58,
        reason: 'Repeated suspicious identity events on a single account warrant proactive monitoring.',
        action: 'Require step-up MFA and review recent session origins.'
      });
    }

    state.predictions = preds;
  }

  // ---------------- RENDERING ----------------
  function renderActivityRow(evt) {
    const row = document.createElement('div');
    row.className = 'feed-row' + (evt.isThreat ? (evt.severity === 'CRITICAL' ? ' is-critical' : ' is-threat') : '');
    row.innerHTML = `
      <div class="feed-top">
        <span>${evt.ts} • ${evt.id}</span>
        <span>${evt.source}</span>
      </div>
      <div class="feed-main"><strong>${esc(evt.emp.user)}</strong> (${esc(evt.emp.device)}) — ${esc(evt.title)}</div>
    `;
    el.activityFeed.prepend(row);
    while (el.activityFeed.children.length > 60) {
      el.activityFeed.lastChild.remove();
    }
  }

  function renderAlerts() {
    const filtered = state.alerts.filter(a => {
      if (state.sevFilter !== 'ALL' && a.severity !== state.sevFilter) return false;
      if (state.srcFilter !== 'ALL' && a.source !== state.srcFilter) return false;
      return true;
    });
    el.alertCountPill.textContent = filtered.length;
    el.threatAlertsList.innerHTML = '';

    if (filtered.length === 0) {
      el.threatAlertsList.innerHTML = '<div class="empty-state">No alerts matching current filters. Click "Run Demonstration Attack" to simulate a multi-stage threat.</div>';
      return;
    }

    filtered.forEach(a => {
      const card = document.createElement('div');
      card.className = `alert-card sev-${a.severity} ${state.argusOn && a.incidentId ? 'is-correlated' : ''} ${a.ack ? 'is-ack' : ''}`;
      card.innerHTML = `
        <div class="alert-top">
          <span class="mono">${a.ts} • ${a.source}</span>
          <span class="badge ${a.severity === 'CRITICAL' ? 'badge-red' : 'badge-warn'}">${a.severity}</span>
        </div>
        <div class="alert-title">${esc(a.title)}</div>
        <div class="alert-meta">${esc(a.emp.user)} • ${esc(a.sourceIp)} ${state.argusOn && a.incidentId ? `• <span style="color:var(--cyan)">${a.incidentId}</span>` : ''}</div>
      `;
      card.addEventListener('click', () => openEventInspector(a));
      el.threatAlertsList.appendChild(card);
    });
  }

  function renderIpIntel() {
    if (state.ipMap.size === 0) {
      el.ipIntelList.innerHTML = '<div class="empty-state">No suspicious external origins tracked yet.</div>';
      return;
    }
    el.ipIntelList.innerHTML = '';
    state.ipMap.forEach(info => {
      const card = document.createElement('div');
      card.className = `ip-card ${info.events.length >= 2 ? 'repeat-ip' : ''}`;
      card.innerHTML = `
        <div class="ip-top">
          <span>${info.ip}</span>
          <span class="badge ${info.events.length >= 2 ? 'badge-red' : 'badge-warn'}">${info.events.length} EVENTS</span>
        </div>
        <div class="ip-meta">${esc(info.city)} • REP: ${info.rep}</div>
        <div class="ip-meta mono">ACCT: ${[...info.accounts].join(', ')} • FIRST: ${info.firstSeen}</div>
      `;
      card.addEventListener('click', () => openIpInspector(info));
      el.ipIntelList.appendChild(card);
    });
  }

  function renderArgusViews() {
    if (!state.argusOn) {
      el.heroTitle.textContent = 'ALERT FRAGMENTATION VIEW (ARGUSEYE OFF)';
      el.heroSubtitle.textContent = 'Conventional independent security tools firing unlinked alerts. No automatic cross-event correlation.';
      el.alertsModeBadge.textContent = 'INDEPENDENT';
      el.storyBadge.textContent = 'OFFLINE';
      el.storyBadge.className = 'badge';
      el.timelineMeta.textContent = 'Awaiting correlation...';
      el.attackTimeline.innerHTML = '<div class="empty-state">No correlated incident timeline in standalone mode.</div>';
      el.incidentCardContainer.innerHTML = '<div class="empty-state">Activate ArgusEye to generate unified incident cards and plain-English attack explanations.</div>';
      el.attackStoryText.textContent = 'Operator manual triage required. Separate identity, network, endpoint, and database alerts are currently unlinked.';
      el.predictiveContent.innerHTML = '<div class="empty-state">Disabled while ArgusEye is OFF.</div>';
      return;
    }

    el.heroTitle.textContent = 'ARGUSEYE CORRELATION GRAPH (ENGINE ACTIVE)';
    el.heroSubtitle.textContent = 'Normalizing streams and linking shared accounts, devices, IPs, and timestamps in real time.';
    el.alertsModeBadge.textContent = 'CORRELATED';
    el.storyBadge.textContent = state.incidents.length ? 'INCIDENT LINKED' : 'MONITORING';
    el.storyBadge.className = state.incidents.length ? 'badge badge-cyan' : 'badge badge-green';

    if (state.incidents.length === 0) {
      el.timelineMeta.textContent = 'No multi-stage pattern yet';
      el.attackTimeline.innerHTML = '<div class="empty-state">ArgusEye is watching all streams. Trigger a demonstration attack to watch correlation happen live.</div>';
      el.incidentCardContainer.innerHTML = '<div class="empty-state">No correlated incident detected yet.</div>';
      el.attackStoryText.textContent = 'All monitored corporate streams appear within normal baseline thresholds. No multi-stage threat sequence identified.';
      el.predictiveContent.innerHTML = '<div class="empty-state">Awaiting correlated threat sequence to generate heuristic forecasts.</div>';
      return;
    }

    const inc = state.incidents[0];
    el.timelineMeta.textContent = `${inc.id} • ${inc.events.length} linked events`;

    // Timeline
    el.attackTimeline.innerHTML = '';
    inc.events.forEach(ev => {
      const node = document.createElement('div');
      node.className = 'tl-node';
      node.innerHTML = `
        <div class="tl-time">${ev.ts} • ${ev.source}</div>
        <div class="tl-title">${esc(ev.title)}</div>
        <div class="tl-sub">${esc(ev.severity)} • Observed</div>
      `;
      node.addEventListener('click', () => openEventInspector(ev));
      el.attackTimeline.appendChild(node);
    });

    if (state.predictions.length) {
      const p = state.predictions[0];
      const pNode = document.createElement('div');
      pNode.className = 'tl-node is-pred';
      pNode.innerHTML = `
        <div class="tl-time">FORECAST • ~${p.confidence}%</div>
        <div class="tl-title">${esc(p.title)}</div>
        <div class="tl-sub">Predicted Possible Event</div>
      `;
      el.attackTimeline.appendChild(pNode);
    }

    // Incident Card
    el.incidentCardContainer.innerHTML = `
      <div class="incident-card" id="activeIncidentCard">
        <div class="inc-header">
          <div class="inc-title">▲ ${esc(inc.title)}</div>
          <span class="badge badge-red">RISK ${inc.riskScore}/100 • EST. CONF ${inc.confidence}%</span>
        </div>
        <div class="inc-meta-grid">
          <div class="inc-meta-item"><span>INCIDENT ID</span><strong>${inc.id}</strong></div>
          <div class="inc-meta-item"><span>ACCOUNT</span><strong>${esc(inc.emp.user)}</strong></div>
          <div class="inc-meta-item"><span>DEVICE</span><strong>${esc(inc.emp.device)}</strong></div>
          <div class="inc-meta-item"><span>WINDOW</span><strong>${inc.firstTs} → ${inc.lastTs}</strong></div>
        </div>
      </div>
    `;
    document.getElementById('activeIncidentCard').addEventListener('click', () => openIncidentInspector(inc));

    // Plain-English Attack Story Generator
    const lines = [
      `An unusual sequence of ${inc.events.length} security events was detected for ${inc.emp.name} (${inc.emp.dept}) on workstation ${inc.emp.device}.`
    ];
    inc.events.forEach((e, i) => {
      lines.push(`${i + 1}. [${e.ts}] ${e.title}: ${e.desc}`);
    });
    lines.push(`These events share account (${inc.emp.user}), device (${inc.emp.device}), and network identifiers (${inc.ips.slice(0, 3).join(', ')}) within a compressed time window.`);
    lines.push(`ArgusEye has connected them into ${inc.id} (${inc.title}). Immediate operator review is recommended.`);
    el.attackStoryText.textContent = lines.join('\n\n');

    // Predictive Panel
    el.predictiveContent.innerHTML = state.predictions.map(p => `
      <div class="pred-card">
        <div class="pred-top">
          <span class="pred-label">POSSIBLE NEXT ACTIVITY</span>
          <span class="pred-conf">${p.confidence}% est.</span>
        </div>
        <div class="pred-title">${esc(p.title)}</div>
        <div class="pred-desc"><strong>Reason:</strong> ${esc(p.reason)}</div>
        <div class="pred-action"><strong>Recommended Monitoring:</strong> ${esc(p.action)}</div>
      </div>
    `).join('');
  }

  function updateRiskKPIs() {
    el.countCrit.textContent = state.counts.CRITICAL || 0;
    el.countHigh.textContent = state.counts.HIGH || 0;
    el.countMed.textContent = state.counts.MEDIUM || 0;
    el.countNorm.textContent = state.counts.NORMAL || 0;
    el.countInc.textContent = state.argusOn ? state.incidents.length : 0;
  }

  // ---------------- CANVAS: RISK CHART ----------------
  function drawRiskChart() {
    const canvas = el.riskChart;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const data = state.riskHistory;
    const step = w / Math.max(1, data.length - 1);

    ctx.beginPath();
    ctx.moveTo(0, h);
    data.forEach((v, i) => {
      const y = h - (v / 100) * (h - 10) - 4;
      ctx.lineTo(i * step, y);
    });
    ctx.lineTo(w, h);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, state.argusOn ? 'rgba(0, 229, 255, 0.35)' : 'rgba(245, 158, 11, 0.28)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    data.forEach((v, i) => {
      const y = h - (v / 100) * (h - 10) - 4;
      if (i === 0) ctx.moveTo(i * step, y);
      else ctx.lineTo(i * step, y);
    });
    ctx.strokeStyle = state.argusOn ? '#00e5ff' : '#f59e0b';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // ---------------- CANVAS: CORRELATION GRAPH ----------------
  function drawCorrelationGraph() {
    const canvas = el.correlationCanvas;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    state.graphPulse += 0.04;

    if (!state.argusOn) {
      // Disconnected drifting alert nodes
      const pts = state.alerts.slice(0, 6);
      pts.forEach((a, i) => {
        const x = 110 + (i * 110) % (w - 200);
        const y = 75 + ((i * 55) % 130) + Math.sin(state.graphPulse + i) * 6;
        ctx.beginPath();
        ctx.arc(x, y, 16, 0, Math.PI * 2);
        ctx.fillStyle = a.severity === 'CRITICAL' ? 'rgba(239,68,68,0.22)' : 'rgba(245,158,11,0.22)';
        ctx.fill();
        ctx.strokeStyle = a.severity === 'CRITICAL' ? '#ef4444' : '#f59e0b';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#e8f1ff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(a.source, x, y + 3);
      });
    } else if (state.incidents.length > 0) {
      const inc = state.incidents[0];
      const nodes = [];
      const cx = w / 2, cy = h / 2;

      // Central Identity / Device Hub
      nodes.push({ x: cx, y: cy, label: inc.emp.user, sub: inc.emp.device, color: '#00e5ff', r: 28 });

      // Connected Event Nodes
      const count = inc.events.length;
      inc.events.forEach((ev, i) => {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        nodes.push({
          x: cx + Math.cos(angle) * 185,
          y: cy + Math.sin(angle) * 86,
          label: ev.source,
          sub: ev.ts,
          color: ev.severity === 'CRITICAL' ? '#ef4444' : '#f59e0b',
          r: 18
        });
      });

      // Predicted Node
      if (state.predictions.length) {
        nodes.push({
          x: w - 85,
          y: cy,
          label: 'FORECAST',
          sub: `~${state.predictions[0].confidence}%`,
          color: '#a855f7',
          r: 22,
          dashed: true
        });
      }

      // Animated links from hub
      for (let i = 1; i < nodes.length; i++) {
        ctx.save();
        ctx.beginPath();
        if (nodes[i].dashed) ctx.setLineDash([5, 5]);
        ctx.moveTo(nodes[0].x, nodes[0].y);
        ctx.lineTo(nodes[i].x, nodes[i].y);
        ctx.strokeStyle = nodes[i].dashed ? 'rgba(168,85,247,0.75)' : 'rgba(0,229,255,0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();

        // Moving packet dot
        const t = (state.graphPulse * 0.4 + i * 0.2) % 1;
        const px = nodes[0].x + (nodes[i].x - nodes[0].x) * t;
        const py = nodes[0].y + (nodes[i].y - nodes[0].y) * t;
        ctx.beginPath();
        ctx.arc(px, py, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = nodes[i].dashed ? '#d8b4fe' : '#00e5ff';
        ctx.fill();
      }

      // Draw Nodes
      nodes.forEach(n => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10,16,31,0.92)';
        ctx.fill();
        ctx.strokeStyle = n.color;
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.fillStyle = '#e8f1ff';
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(n.label, n.x, n.y - 1);
        ctx.fillStyle = '#8ea4c8';
        ctx.font = '9px monospace';
        ctx.fillText(n.sub, n.x, n.y + 11);
      });
    } else {
      ctx.fillStyle = '#8ea4c8';
      ctx.font = '12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('ARGUSEYE ACTIVE — WAITING FOR CORRELATED THREAT EVENTS', w / 2, h / 2);
    }

    state.animFrame = requestAnimationFrame(drawCorrelationGraph);
  }

  // ---------------- INSPECTOR MODAL ----------------
  function openModal(eyebrow, title, html) {
    el.inspectorEyebrow.textContent = eyebrow;
    el.inspectorTitle.textContent = title;
    el.inspectorBody.innerHTML = html;
    el.inspectorModal.classList.remove('hidden');
  }

  function openEventInspector(ev) {
    const corrNote = state.argusOn && ev.incidentId
      ? `<div class="detail-box" style="border-color:rgba(0,229,255,0.45)"><span>CORRELATION EVIDENCE</span><strong>Linked to ${ev.incidentId} via shared account (${esc(ev.emp.user)}) and device (${esc(ev.emp.device)}).</strong></div>`
      : `<div class="detail-box"><span>CORRELATION STATUS</span><strong>Unlinked (ArgusEye OFF or single isolated event).</strong></div>`;

    openModal(`EVENT INSPECTOR • ${ev.id}`, ev.title, `
      <div class="detail-grid">
        <div class="detail-box"><span>TIMESTAMP</span><strong>${ev.ts}</strong></div>
        <div class="detail-box"><span>SEVERITY</span><strong>${ev.severity}</strong></div>
        <div class="detail-box"><span>SOURCE TOOL</span><strong>${ev.source}</strong></div>
        <div class="detail-box"><span>CATEGORY</span><strong>${ev.category}</strong></div>
        <div class="detail-box"><span>ACCOUNT</span><strong>${esc(ev.emp.user)} (${esc(ev.emp.dept)})</strong></div>
        <div class="detail-box"><span>DEVICE</span><strong>${esc(ev.emp.device)}</strong></div>
        <div class="detail-box"><span>SOURCE IP</span><strong>${esc(ev.sourceIp)}</strong></div>
        <div class="detail-box"><span>DEST IP</span><strong>${esc(ev.destIp)}</strong></div>
      </div>
      <div class="detail-box"><span>DESCRIPTION</span><strong>${esc(ev.desc)}</strong></div>
      ${corrNote}
      <button id="ackEventBtn" class="btn btn-secondary">${ev.ack ? 'ACKNOWLEDGED' : 'ACKNOWLEDGE ALERT'}</button>
    `);
    document.getElementById('ackEventBtn').addEventListener('click', () => {
      ev.ack = true;
      renderAlerts();
      el.inspectorModal.classList.add('hidden');
    });
  }

  function openIpInspector(info) {
    openModal(`NETWORK ORIGIN INTELLIGENCE • SYNTHETIC IP`, info.ip, `
      <div class="detail-grid">
        <div class="detail-box"><span>SYNTHETIC LOCATION</span><strong>${esc(info.city)}</strong></div>
        <div class="detail-box"><span>REPUTATION (SIM)</span><strong>${info.rep}</strong></div>
        <div class="detail-box"><span>FIRST OBSERVED</span><strong>${info.firstSeen}</strong></div>
        <div class="detail-box"><span>ASSOCIATED EVENTS</span><strong>${info.events.length}</strong></div>
      </div>
      <div class="detail-box"><span>ASSOCIATED ACCOUNTS & DEVICES</span><strong>${[...info.accounts].join(', ')} • ${[...info.devices].join(', ')}</strong></div>
    `);
  }

  function openIncidentInspector(inc) {
    openModal(`INCIDENT RECONSTRUCTION • ${inc.id}`, inc.title, `
      <div class="detail-grid">
        <div class="detail-box"><span>ACCOUNT</span><strong>${esc(inc.emp.name)} (${esc(inc.emp.user)})</strong></div>
        <div class="detail-box"><span>DEVICE</span><strong>${esc(inc.emp.device)}</strong></div>
        <div class="detail-box"><span>RISK SCORE</span><strong>${inc.riskScore}/100</strong></div>
        <div class="detail-box"><span>EST. CONFIDENCE</span><strong>${inc.confidence}%</strong></div>
      </div>
      <div class="detail-box"><span>SYSTEMS INVOLVED</span><strong>${inc.systems.join(', ')}</strong></div>
      <div class="detail-box"><span>CHRONOLOGICAL EVENTS (${inc.events.length})</span>
        ${inc.events.map(e => `<div style="margin-top:4px;font-family:var(--font-mono);font-size:11px;">[${e.ts}] ${e.source}: ${esc(e.title)}</div>`).join('')}
      </div>
    `);
  }

  // ---------------- ARGUSEYE ON/OFF TOGGLE WITH INIT SEQUENCE ----------------
  function toggleArgusEye(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !state.argusOn;
    if (next === state.argusOn) return;

    if (next) {
      el.initOverlay.classList.remove('hidden');
      el.initStepsLog.innerHTML = '';
      el.initBar.style.width = '0%';
      const steps = [
        '1. ARGUSEYE INITIALIZING...',
        '2. CONNECTING TO CORPORATE EVENT STREAMS...',
        '3. NORMALIZING SECURITY EVENTS...',
        '4. CORRELATING IDENTITIES, IP ADDRESSES AND DEVICES...',
        '5. ANALYSING EVENT TIMELINES...',
        '6. EVALUATING THREAT PATTERNS...',
        '7. GENERATING THREAT FORECAST...',
        '8. INCIDENT STORY GENERATED.'
      ];
      steps.forEach((msg, i) => {
        setTimeout(() => {
          const line = document.createElement('div');
          line.textContent = `> ${msg}`;
          el.initStepsLog.appendChild(line);
          el.initBar.style.width = `${((i + 1) / steps.length) * 100}%`;
          if (i === steps.length - 1) {
            setTimeout(() => {
              el.initOverlay.classList.add('hidden');
              state.argusOn = true;
              el.body.classList.replace('mode-off', 'mode-on');
              el.argusToggleBtn.setAttribute('aria-checked', 'true');
              el.modeBadgeText.textContent = 'ON • CORRELATION ACTIVE';
              el.statIntel.textContent = 'CORRELATING';
              el.statIntel.className = 't-value status-cyan';
              runCorrelationEngine();
              renderAlerts();
              updateRiskKPIs();
              drawRiskChart();
            }, 350);
          }
        }, i * 190);
      });
    } else {
      state.argusOn = false;
      el.body.classList.replace('mode-on', 'mode-off');
      el.argusToggleBtn.setAttribute('aria-checked', 'false');
      el.modeBadgeText.textContent = 'OFF • ISOLATED ALERTS';
      el.statIntel.textContent = 'STANDALONE';
      el.statIntel.className = 't-value status-amber';
      renderArgusViews();
      renderAlerts();
      updateRiskKPIs();
      drawRiskChart();
    }
  }

  // ---------------- ATTACK & DEMO RUNNERS ----------------
  function runDemonstrationAttack() {
    state.attackTimers.forEach(clearTimeout);
    state.attackTimers = [];
    const sc = SCENARIOS[el.scenarioSelect.value] || SCENARIOS.account_compromise;
    const emp = EMPLOYEES[sc.empIndex];
    sc.steps.forEach(step => {
      const id = setTimeout(() => emitThreatEvent(emp, step, sc.extIp), step.delay / state.speed);
      state.attackTimers.push(id);
    });
  }

  function startDemoMode() {
    stopDemoMode();
    resetSimulation();
    el.demoBanner.classList.remove('hidden');

    const schedule = [
      { t: 0, pct: 12, text: 'Step 1/4: Baseline corporate activity running. ArgusEye is OFF.' },
      { t: 1600, pct: 35, text: 'Step 2/4: Multi-stage attack launched. Watch separate unlinked alerts appear.' },
      { t: 8800, pct: 70, text: 'Step 3/4: Activating ARGUSEYE ENGINE to correlate the fragmented alerts...' },
      { t: 11200, pct: 100, text: 'Step 4/4: Incident reconstructed! Inspect the Attack Timeline & Predictive Forecast.' }
    ];

    schedule.forEach(s => {
      state.demoTimers.push(setTimeout(() => {
        el.demoStepText.textContent = s.text;
        el.demoProgressBar.style.width = `${s.pct}%`;
        if (s.pct === 35) runDemonstrationAttack();
        if (s.pct === 70) toggleArgusEye(true);
      }, s.t));
    });
  }

  function stopDemoMode() {
    state.demoTimers.forEach(clearTimeout);
    state.demoTimers = [];
    el.demoBanner.classList.add('hidden');
  }

  function resetSimulation() {
    state.attackTimers.forEach(clearTimeout);
    state.attackTimers = [];
    state.events = [];
    state.alerts = [];
    state.incidents = [];
    state.predictions = [];
    state.ipMap.clear();
    state.riskHistory = new Array(28).fill(6);
    state.counts = { CRITICAL: 0, HIGH: 0, MEDIUM: 0, NORMAL: 0 };
    el.activityFeed.innerHTML = '';
    renderAlerts();
    renderIpIntel();
    renderArgusViews();
    updateRiskKPIs();
    drawRiskChart();
  }

  function startSimLoop() {
    clearInterval(state.simTimer);
    state.simTimer = setInterval(() => {
      emitNormalEvent();
    }, 1100 / state.speed);
  }

  // ---------------- EVENT WIRING ----------------
  el.argusToggleBtn.addEventListener('click', () => toggleArgusEye());
  el.runAttackBtn.addEventListener('click', runDemonstrationAttack);
  el.demoModeBtn.addEventListener('click', startDemoMode);
  el.stopDemoBtn.addEventListener('click', stopDemoMode);
  el.resetBtn.addEventListener('click', resetSimulation);
  el.pauseBtn.addEventListener('click', () => {
    state.paused = !state.paused;
    el.pauseBtn.textContent = state.paused ? 'RESUME STREAM' : 'PAUSE STREAM';
  });
  el.clearAckBtn.addEventListener('click', () => {
    state.alerts = state.alerts.filter(a => !a.ack);
    renderAlerts();
  });
  el.speedSelect.addEventListener('change', e => {
    state.speed = Number(e.target.value) || 1;
    startSimLoop();
  });
  el.severityFilter.addEventListener('change', e => { state.sevFilter = e.target.value; renderAlerts(); });
  el.sourceFilter.addEventListener('change', e => { state.srcFilter = e.target.value; renderAlerts(); });
  el.closeModalBtn.addEventListener('click', () => el.inspectorModal.classList.add('hidden'));
  el.modalBackdrop.addEventListener('click', () => el.inspectorModal.classList.add('hidden'));

  // Clock & event-rate ticker
  setInterval(() => {
    el.sysClock.textContent = nowTime();
    el.eventRateBadge.textContent = `${state.eventsLastTick} evt/s`;
    state.eventsLastTick = 0;
  }, 1000);

  // ---------------- BOOT ----------------
  for (let i = 0; i < 6; i++) emitNormalEvent();
  renderAlerts();
  renderArgusViews();
  drawRiskChart();
  drawCorrelationGraph();
  startSimLoop();
})();
