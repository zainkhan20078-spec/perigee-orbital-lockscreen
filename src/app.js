'use strict';

/**
 * 1. CURATED MISSION PRESETS (JSON STATE SCHEMAS)
 * Dynamically anchored relative to current execution timestamp so the lock screen
 * is immediately alive with resolved, active, and pending milestones on load.
 */
const createMissionPresets = () => {
  const now = Date.now();
  const HOUR = 3600 * 1000;

  return [
    {
      id: 'artemis-iii',
      name: 'ARTEMIS-III',
      code: 'PERIGEE-09 // T-MINUS',
      title: 'ARTEMIS LUNAR INSERTION',
      startTimeISO: new Date(now - 54 * HOUR).toISOString(),
      targetTimeISO: new Date(now + 38 * HOUR + 28 * 60000 + 45000).toISOString(),
      milestones: [
        {
          id: 'ms-01',
          code: 'PHASE 01',
          title: 'Cryogenic Propellant Load',
          thresholdRatio: 0.20,
          deltaLabel: 'T-72H'
        },
        {
          id: 'ms-02',
          code: 'PHASE 02',
          title: 'Trans-Lunar Injection Burn',
          thresholdRatio: 0.48,
          deltaLabel: 'T-42H'
        },
        {
          id: 'ms-03',
          code: 'PHASE 03',
          title: 'Perigee Navigation Lock',
          thresholdRatio: 0.75,
          deltaLabel: 'T-18H'
        },
        {
          id: 'ms-04',
          code: 'PHASE 04',
          title: 'Lunar Descent Ignition',
          thresholdRatio: 0.98,
          deltaLabel: 'T-00H'
        }
      ]
    },
    {
      id: 'core-freeze',
      name: 'KERNEL-V4',
      code: 'RELEASE-GATE // RC-09',
      title: 'PRODUCTION KERNEL FREEZE',
      startTimeISO: new Date(now - 30 * HOUR).toISOString(),
      targetTimeISO: new Date(now + 18 * HOUR + 14 * 60000).toISOString(),
      milestones: [
        {
          id: 'ms-k1',
          code: 'GATE 01',
          title: 'Zero-Allocation Fuzz Audit',
          thresholdRatio: 0.25,
          deltaLabel: 'PASS'
        },
        {
          id: 'ms-k2',
          code: 'GATE 02',
          title: 'Deterministic Canary Rollout',
          thresholdRatio: 0.55,
          deltaLabel: 'ACTIVE'
        },
        {
          id: 'ms-k3',
          code: 'GATE 03',
          title: 'Global Edge Edge-Cache Lock',
          thresholdRatio: 0.82,
          deltaLabel: 'T-06H'
        },
        {
          id: 'ms-k4',
          code: 'GATE 04',
          title: 'Mainnet Immutable Tag',
          thresholdRatio: 0.99,
          deltaLabel: 'T-00H'
        }
      ]
    },
    {
      id: 'solstice-ultra',
      name: 'APEX-RUN',
      code: 'ENDURANCE // PEAK-01',
      title: 'CHAMONIX ULTRA START LINE',
      startTimeISO: new Date(now - 16 * HOUR).toISOString(),
      targetTimeISO: new Date(now + 64 * HOUR + 40 * 60000).toISOString(),
      milestones: [
        {
          id: 'ms-s1',
          code: 'STAGE 01',
          title: 'Altitude Acclimatization',
          thresholdRatio: 0.18,
          deltaLabel: 'DONE'
        },
        {
          id: 'ms-s2',
          code: 'STAGE 02',
          title: 'Metabolic Glycogen Load',
          thresholdRatio: 0.45,
          deltaLabel: 'SYNC'
        },
        {
          id: 'ms-s3',
          code: 'STAGE 03',
          title: 'Mandatory Alpine Kit Check',
          thresholdRatio: 0.76,
          deltaLabel: 'T-12H'
        },
        {
          id: 'ms-s4',
          code: 'STAGE 04',
          title: 'Alpine Start Gun Telemetry',
          thresholdRatio: 0.99,
          deltaLabel: 'T-00H'
        }
      ]
    }
  ];
};

/**
 * 2. HARDWARE-ACCELERATED ORBITAL CANVAS PARTICLE FIELD
 * Renders subtle depth-layered orbital dust & apogee vectors synced to DPR.
 */
class OrbitalCanvasRenderer {
  constructor(canvasEl) {
    this.canvas = canvasEl;
    this.ctx = canvasEl.getContext('2d', { alpha: true });
    this.particles = [];
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = 0;
    this.height = 0;
    this.resize();
    window.addEventListener('resize', () => this.resize(), { passive: true });
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.initParticles();
  }

  initParticles() {
    const count = Math.min(64, Math.max(28, Math.floor((this.width * this.height) / 22000)));
    this.particles = Array.from({ length: count }, () => ({
      angle: Math.random() * Math.PI * 2,
      radius: 60 + Math.random() * Math.max(this.width, this.height) * 0.48,
      speed: (0.00012 + Math.random() * 0.00038) * (Math.random() > 0.2 ? 1 : -1),
      size: 0.7 + Math.random() * 1.5,
      alpha: 0.12 + Math.random() * 0.45,
      tint: Math.random() > 0.78 ? 'amber' : 'slate'
    }));
  }

  renderFrame(dtMs) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    const cx = this.width * 0.5;
    const cy = this.height * 0.46;

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.angle += p.speed * (dtMs * 0.06);
      const x = cx + Math.cos(p.angle) * p.radius;
      const y = cy + Math.sin(p.angle) * (p.radius * 0.82);

      if (x < -10 || x > this.width + 10 || y < -10 || y > this.height + 10) continue;

      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle =
        p.tint === 'amber'
          ? `rgba(245, 158, 11, ${p.alpha})`
          : `rgba(148, 163, 184, ${p.alpha})`;
      ctx.fill();
    }
  }
}

/**
 * 3. JSON-DRIVEN MILESTONE STATE MACHINE (DocumentFragment Batch Pipeline)
 * Injects chronologically sorted milestones via DocumentFragment and updates
 * resolved / active / pending states without unnecessary DOM rebuilds.
 */
class MilestoneStateMachine {
  constructor(listElement, summaryBadgeElement, svgMarkersGroup, onMilestoneSelect) {
    this.listEl = listElement;
    this.summaryBadgeEl = summaryBadgeElement;
    this.svgMarkersGroup = svgMarkersGroup;
    this.onMilestoneSelect = onMilestoneSelect;
    this.milestones = [];
    this.nodeRefs = new Map();
    this.svgMarkerRefs = new Map();
    this.lastSignature = '';
  }

  /**
   * Batch-injects sorted milestone DOM nodes using a DocumentFragment
   * and plots matching angular markers onto the SVG orbital ring.
   */
  loadSchema(milestonesArray) {
    this.milestones = [...milestonesArray].sort(
      (a, b) => a.thresholdRatio - b.thresholdRatio
    );
    this.nodeRefs.clear();
    this.svgMarkerRefs.clear();
    this.lastSignature = '';

    // 1. Build HTML Milestone Cards inside a DocumentFragment
    const docFrag = document.createDocumentFragment();

    this.milestones.forEach((ms, idx) => {
      const li = document.createElement('li');
      li.className = 'milestone-node';
      li.dataset.id = ms.id;
      li.dataset.state = 'pending';
      li.tabIndex = 0;
      li.setAttribute('role', 'button');
      li.setAttribute('aria-label', `${ms.code}: ${ms.title}`);

      const pctText = `${Math.round(ms.thresholdRatio * 100)}%`;

      li.innerHTML = `
        <div class="node-top-row">
          <span class="node-phase-code">${ms.code}</span>
          <span class="node-status-indicator" data-role="glyph">○</span>
        </div>
        <div class="node-title" title="${ms.title}">${ms.title}</div>
        <div class="node-meta">
          <span>ORBIT ${pctText}</span>
          <span data-role="delta">${ms.deltaLabel}</span>
        </div>
      `;

      li.addEventListener('click', () => {
        if (typeof this.onMilestoneSelect === 'function') {
          this.onMilestoneSelect(ms, idx);
        }
      });

      li.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (typeof this.onMilestoneSelect === 'function') {
            this.onMilestoneSelect(ms, idx);
          }
        }
      });

      this.nodeRefs.set(ms.id, {
        root: li,
        glyph: li.querySelector('[data-role="glyph"]'),
        delta: li.querySelector('[data-role="delta"]')
      });

      docFrag.appendChild(li);
    });

    this.listEl.replaceChildren(docFrag);

    // 2. Build SVG Orbital Perimeter Milestone Markers via DocumentFragment
    const svgNS = 'http://www.w3.org/2000/svg';
    const svgFrag = document.createDocumentFragment();
    const radius = 166;
    const center = 180;

    this.milestones.forEach((ms) => {
      const angleRad = ms.thresholdRatio * Math.PI * 2;
      const cx = center + radius * Math.cos(angleRad);
      const cy = center + radius * Math.sin(angleRad);

      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', cx.toFixed(2));
      circle.setAttribute('cy', cy.toFixed(2));
      circle.setAttribute('r', '4');
      circle.setAttribute('fill', '#1E293B');
      circle.setAttribute('stroke', '#475569');
      circle.setAttribute('stroke-width', '2');

      this.svgMarkerRefs.set(ms.id, circle);
      svgFrag.appendChild(circle);
    });

    this.svgMarkersGroup.replaceChildren(svgFrag);
  }

  /**
   * Evaluates current normalized progress (0.0 -> 1.0) and updates only changed states.
   */
  evaluate(progressRatio) {
    let activeAssigned = false;
    let resolvedCount = 0;
    const states = [];

    for (let i = 0; i < this.milestones.length; i++) {
      const ms = this.milestones[i];
      let state = 'pending';

      if (progressRatio >= ms.thresholdRatio) {
        state = 'resolved';
        resolvedCount++;
      } else if (!activeAssigned) {
        state = 'active';
        activeAssigned = true;
      }

      states.push(`${ms.id}:${state}`);

      const ref = this.nodeRefs.get(ms.id);
      const svgDot = this.svgMarkerRefs.get(ms.id);

      if (ref && ref.root.dataset.state !== state) {
        ref.root.dataset.state = state;
        if (state === 'resolved') {
          ref.glyph.textContent = '✓';
          if (svgDot) {
            svgDot.setAttribute('fill', '#10B981');
            svgDot.setAttribute('stroke', '#059669');
            svgDot.setAttribute('r', '4.5');
          }
        } else if (state === 'active') {
          ref.glyph.textContent = '●';
          if (svgDot) {
            svgDot.setAttribute('fill', '#F59E0B');
            svgDot.setAttribute('stroke', '#FDE68A');
            svgDot.setAttribute('r', '5.5');
          }
        } else {
          ref.glyph.textContent = '○';
          if (svgDot) {
            svgDot.setAttribute('fill', '#0F172A');
            svgDot.setAttribute('stroke', '#475569');
            svgDot.setAttribute('r', '3.8');
          }
        }
      }
    }

    const signature = `${resolvedCount}/${this.milestones.length}`;
    if (this.lastSignature !== signature) {
      this.lastSignature = signature;
      this.summaryBadgeEl.textContent = `${signature} RESOLVED`;
    }
  }
}

/**
 * 4. HIGH-PRECISION TEMPORAL ENGINE (requestAnimationFrame)
 * Calculates drift-free delta time against an ISO 8601 timestamp and updates
 * DOM & SVG ephemeris vectors with memoized writes.
 */
class TemporalEngine {
  constructor({ onTick }) {
    this.onTick = onTick;
    this.startEpoch = 0;
    this.targetEpoch = 0;
    this.rafId = null;
    this.lastFramePerf = performance.now();
    this.scrubRatio = null; // null = Live real-time mode; [0..1] = Interactive simulation mode
    this.frameCount = 0;
    this.fpsLastSample = performance.now();
    this.measuredFps = 60;
  }

  setMissionBounds(startISO, targetISO) {
    this.startEpoch = Date.parse(startISO);
    this.targetEpoch = Date.parse(targetISO);
  }

  setScrubRatio(ratioOrNull) {
    this.scrubRatio = ratioOrNull;
  }

  start() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    const loop = (nowPerf) => {
      const dtFrame = nowPerf - this.lastFramePerf;
      this.lastFramePerf = nowPerf;

      // Calculate live rAF FPS cadence every 500ms
      this.frameCount++;
      if (nowPerf - this.fpsLastSample >= 500) {
        this.measuredFps = Math.min(
          240,
          Math.round((this.frameCount * 1000) / (nowPerf - this.fpsLastSample))
        );
        this.frameCount = 0;
        this.fpsLastSample = nowPerf;
      }

      const totalSpan = Math.max(1000, this.targetEpoch - this.startEpoch);
      let simulatedNow = Date.now();

      if (this.scrubRatio !== null) {
        simulatedNow = this.startEpoch + totalSpan * this.scrubRatio;
      }

      const remainingMs = Math.max(0, this.targetEpoch - simulatedNow);
      const elapsedMs = Math.max(0, simulatedNow - this.startEpoch);
      const progressRatio = Math.min(1, Math.max(0, elapsedMs / totalSpan));

      // Decompose remainingMs into Days, Hours, Minutes, Seconds, Milliseconds
      const totalSeconds = Math.floor(remainingMs / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
      const milliseconds = Math.floor(remainingMs % 1000);

      this.onTick({
        days,
        hours,
        minutes,
        seconds,
        milliseconds,
        remainingMs,
        progressRatio,
        dtFrame,
        measuredFps: this.measuredFps,
        isLive: this.scrubRatio === null
      });

      this.rafId = requestAnimationFrame(loop);
    };

    this.rafId = requestAnimationFrame(loop);
  }
}

/**
 * 5. MASTER LOCK SCREEN UI CONTROLLER
 * Orchestrates SVG dial geometry, DOM memoization, OS clock sync, and modals.
 */
class LockScreenApp {
  constructor() {
    this.presets = createMissionPresets();
    this.activePresetIndex = 0;
    this.themes = ['obsidian-amber', 'cryo-cyan', 'crimson-redline'];
    this.activeThemeIndex = 0;

    // Cache DOM References
    this.dom = {
      days: document.getElementById('cd-days'),
      hours: document.getElementById('cd-hours'),
      minutes: document.getElementById('cd-minutes'),
      seconds: document.getElementById('cd-seconds'),
      milliseconds: document.getElementById('cd-milliseconds'),
      progressPct: document.getElementById('cd-progress-pct'),
      missionCode: document.getElementById('mission-code-label'),
      deadlineTitle: document.getElementById('deadline-title'),
      targetIsoDisplay: document.getElementById('target-iso-display'),
      activePresetName: document.getElementById('active-preset-name'),
      fpsTelemetry: document.getElementById('fps-telemetry'),
      osSystemDate: document.getElementById('os-system-date'),
      osSystemTime: document.getElementById('os-system-time'),
      svgTicks: document.getElementById('svg-degree-ticks'),
      svgMissionProgress: document.getElementById('svg-mission-progress'),
      svgSecondsArc: document.getElementById('svg-seconds-arc'),
      svgSatellite: document.getElementById('svg-satellite'),
      svgMilestoneMarkers: document.getElementById('svg-milestone-markers'),
      milestoneList: document.getElementById('milestone-list'),
      milestoneSummaryBadge: document.getElementById('milestone-summary-badge'),
      scrubber: document.getElementById('temporal-scrubber'),
      scrubModeIndicator: document.getElementById('scrub-mode-indicator'),
      btnResetLive: document.getElementById('btn-reset-live'),
      btnPresetCycle: document.getElementById('btn-preset-cycle'),
      btnThemeCycle: document.getElementById('btn-theme-cycle'),
      btnToggleBlueprint: document.getElementById('btn-toggle-blueprint'),
      btnOpenPayload: document.getElementById('btn-open-payload'),
      btnClosePayload: document.getElementById('btn-close-payload'),
      payloadModal: document.getElementById('payload-modal'),
      btnCopyJson: document.getElementById('btn-copy-json'),
      btnCopyPrompt: document.getElementById('btn-copy-prompt'),
      metaTitlePreview: document.getElementById('meta-title-preview'),
      metaPromptPreview: document.getElementById('meta-prompt-preview'),
      jsonPayloadViewer: document.getElementById('json-payload-viewer'),
      btnOpenCustomizer: document.getElementById('btn-open-customizer'),
      btnCloseCustomizer: document.getElementById('btn-close-customizer'),
      btnCancelCustomizer: document.getElementById('btn-cancel-customizer'),
      customizerModal: document.getElementById('customizer-modal'),
      customDeadlineForm: document.getElementById('custom-deadline-form'),
      inputMissionTitle: document.getElementById('input-mission-title'),
      inputMissionCode: document.getElementById('input-mission-code'),
      inputTargetHours: document.getElementById('input-target-hours')
    };

    // Memoization cache to prevent redundant DOM text updates on 60Hz+ frames
    this.memo = {
      days: '',
      hours: '',
      minutes: '',
      seconds: '',
      pct: '',
      fps: 0
    };

    this.buildSvgHorologicalTicks();
    this.canvasRenderer = new OrbitalCanvasRenderer(
      document.getElementById('orbital-canvas')
    );

    this.milestoneMachine = new MilestoneStateMachine(
      this.dom.milestoneList,
      this.dom.milestoneSummaryBadge,
      this.dom.svgMilestoneMarkers,
      (milestone) => {
        // Clicking any milestone scrubs slightly past its threshold so user can inspect state transitions
        const targetRatio = Math.min(1, milestone.thresholdRatio + 0.01);
        this.dom.scrubber.value = String(Math.round(targetRatio * 1000));
        this.applyScrubFromRatio(targetRatio);
      }
    );

    this.temporalEngine = new TemporalEngine({
      onTick: (telemetry) => this.renderTelemetryFrame(telemetry)
    });

    this.populateDeliverableMetadataModal();
    this.bindEvents();
    this.loadPreset(0);
    this.updateNativeOsClock();
    this.temporalEngine.start();
  }

  /**
   * Generates 60 precision horological degree ticks around the SVG outer bezel using a DocumentFragment.
   */
  buildSvgHorologicalTicks() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const frag = document.createDocumentFragment();
    const center = 180;
    const outerR = 176;

    for (let i = 0; i < 60; i++) {
      const isMajor = i % 5 === 0;
      const innerR = isMajor ? 169 : 172.5;
      const angle = (i / 60) * Math.PI * 2;
      const x1 = center + innerR * Math.cos(angle);
      const y1 = center + innerR * Math.sin(angle);
      const x2 = center + outerR * Math.cos(angle);
      const y2 = center + outerR * Math.sin(angle);

      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', x1.toFixed(2));
      line.setAttribute('y1', y1.toFixed(2));
      line.setAttribute('x2', x2.toFixed(2));
      line.setAttribute('y2', y2.toFixed(2));
      line.setAttribute(
        'stroke',
        isMajor ? 'rgba(248, 250, 252, 0.32)' : 'rgba(148, 163, 184, 0.14)'
      );
      line.setAttribute('stroke-width', isMajor ? '1.5' : '1');
      frag.appendChild(line);
    }

    this.dom.svgTicks.replaceChildren(frag);
  }

  loadPreset(index) {
    this.activePresetIndex = index % this.presets.length;
    const preset = this.presets[this.activePresetIndex];

    this.dom.missionCode.textContent = preset.code;
    this.dom.deadlineTitle.textContent = preset.title;
    this.dom.targetIsoDisplay.textContent = preset.targetTimeISO;
    this.dom.activePresetName.textContent = preset.name;

    this.temporalEngine.setMissionBounds(preset.startTimeISO, preset.targetTimeISO);
    this.temporalEngine.setScrubRatio(null);
    this.dom.scrubModeIndicator.textContent = '[LIVE rAF]';
    this.dom.scrubModeIndicator.className = 'hide-sm text-emerald-400';

    this.milestoneMachine.loadSchema(preset.milestones);
  }

  applyScrubFromRatio(ratio) {
    this.temporalEngine.setScrubRatio(ratio);
    this.dom.scrubModeIndicator.textContent = `[SIM ${Math.round(ratio * 100)}%]`;
    this.dom.scrubModeIndicator.className = 'hide-sm text-amber-400';
  }

  renderTelemetryFrame(t) {
    // 1. Update Tabular Countdown Digits (Memoized to avoid unnecessary DOM reflows)
    const dStr = String(t.days).padStart(3, '0');
    const hStr = String(t.hours).padStart(2, '0');
    const mStr = String(t.minutes).padStart(2, '0');
    const sStr = String(t.seconds).padStart(2, '0');
    const msStr = `.${String(t.milliseconds).padStart(3, '0')}`;
    const pctStr = `${(t.progressRatio * 100).toFixed(1)}%`;

    if (this.memo.days !== dStr) {
      this.memo.days = dStr;
      this.dom.days.textContent = dStr;
    }
    if (this.memo.hours !== hStr) {
      this.memo.hours = hStr;
      this.dom.hours.textContent = hStr;
    }
    if (this.memo.minutes !== mStr) {
      this.memo.minutes = mStr;
      this.dom.minutes.textContent = mStr;
    }
    if (this.memo.seconds !== sStr) {
      this.memo.seconds = sStr;
      this.dom.seconds.textContent = sStr;
      this.updateNativeOsClock();
    }

    this.dom.milliseconds.textContent = msStr;

    if (this.memo.pct !== pctStr) {
      this.memo.pct = pctStr;
      this.dom.progressPct.textContent = pctStr;
    }

    if (this.memo.fps !== t.measuredFps) {
      this.memo.fps = t.measuredFps;
      this.dom.fpsTelemetry.textContent = `${t.measuredFps} FPS`;
    }

    // Keep scrubber thumb synced when in Live rAF mode
    if (t.isLive) {
      this.dom.scrubber.value = String(Math.round(t.progressRatio * 1000));
    }

    // 2. Update Concentric SVG Progress Ring & Orbiting Seconds Satellite
    const missionCircumference = 1043.01; // 2 * PI * 166
    const missionOffset = missionCircumference * (1 - t.progressRatio);
    this.dom.svgMissionProgress.style.strokeDashoffset = missionOffset.toFixed(2);

    const subSecondFraction = (t.seconds + t.milliseconds / 1000) / 60;
    const secondsCircumference = 892.21; // 2 * PI * 142
    const secondsOffset = secondsCircumference * (1 - subSecondFraction);
    this.dom.svgSecondsArc.style.strokeDashoffset = secondsOffset.toFixed(2);

    // Position orbiting satellite along r=166 at current progress angle
    const satAngle = t.progressRatio * Math.PI * 2;
    const satX = 180 + 166 * Math.cos(satAngle);
    const satY = 180 + 166 * Math.sin(satAngle);
    this.dom.svgSatellite.setAttribute('cx', satX.toFixed(2));
    this.dom.svgSatellite.setAttribute('cy', satY.toFixed(2));

    // 3. Evaluate Milestone State Machine
    this.milestoneMachine.evaluate(t.progressRatio);

    // 4. Advance Subtle Background Orbital Particle Canvas
    this.canvasRenderer.renderFrame(t.dtFrame);
  }

  updateNativeOsClock() {
    const now = new Date();
    const dateFormatter = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');

    this.dom.osSystemDate.textContent = dateFormatter.format(now).toUpperCase();
    this.dom.osSystemTime.textContent = `${hours}:${minutes}`;
    this.dom.osSystemTime.setAttribute('datetime', now.toISOString());
  }

  populateDeliverableMetadataModal() {
    const rawScript = document.getElementById('project-metadata-payload');
    if (!rawScript) return;
    try {
      const parsed = JSON.parse(rawScript.textContent);
      this.metadataPayload = parsed;
      this.dom.metaTitlePreview.textContent = parsed.projectTitle;
      this.dom.metaPromptPreview.textContent = parsed.generativeCoverImagePrompt;
      this.dom.jsonPayloadViewer.textContent = JSON.stringify(parsed, null, 2);
    } catch (err) {
      console.error('Failed to parse metadata payload:', err);
    }
  }

  bindEvents() {
    // Temporal Scrubber Slider
    this.dom.scrubber.addEventListener('input', (e) => {
      const ratio = Number(e.target.value) / 1000;
      this.applyScrubFromRatio(ratio);
    });

    // Reset to Live rAF Clock
    this.dom.btnResetLive.addEventListener('click', () => {
      this.temporalEngine.setScrubRatio(null);
      this.dom.scrubModeIndicator.textContent = '[LIVE rAF]';
      this.dom.scrubModeIndicator.className = 'hide-sm text-emerald-400';
    });

    // Cycle Presets
    this.dom.btnPresetCycle.addEventListener('click', () => {
      this.loadPreset(this.activePresetIndex + 1);
    });

    // Cycle Color Themes
    this.dom.btnThemeCycle.addEventListener('click', () => {
      this.activeThemeIndex = (this.activeThemeIndex + 1) % this.themes.length;
      document.documentElement.setAttribute(
        'data-theme',
        this.themes[this.activeThemeIndex]
      );
    });

    // Toggle Safe-Area Blueprint Overlay
    this.dom.btnToggleBlueprint.addEventListener('click', () => {
      const isActive = document.body.classList.toggle('show-safe-blueprint');
      this.dom.btnToggleBlueprint.setAttribute('aria-pressed', String(isActive));
    });

    // Open / Close JSON Spec & Metadata Modal
    this.dom.btnOpenPayload.addEventListener('click', () => {
      this.dom.payloadModal.classList.add('is-open');
    });
    this.dom.btnClosePayload.addEventListener('click', () => {
      this.dom.payloadModal.classList.remove('is-open');
    });

    // Copy JSON & Generative Prompt Buttons
    this.dom.btnCopyJson.addEventListener('click', async () => {
      await navigator.clipboard.writeText(
        JSON.stringify(this.metadataPayload, null, 2)
      );
      this.dom.btnCopyJson.textContent = 'COPIED TO CLIPBOARD ✓';
      setTimeout(() => {
        this.dom.btnCopyJson.textContent = 'COPY JSON PAYLOAD';
      }, 1800);
    });

    this.dom.btnCopyPrompt.addEventListener('click', async () => {
      await navigator.clipboard.writeText(
        this.metadataPayload.generativeCoverImagePrompt
      );
      this.dom.btnCopyPrompt.textContent = 'PROMPT COPIED ✓';
      setTimeout(() => {
        this.dom.btnCopyPrompt.textContent = 'COPY PROMPT';
      }, 1800);
    });

    // Open / Close Custom Deadline Modal
    this.dom.btnOpenCustomizer.addEventListener('click', () => {
      const currentPreset = this.presets[this.activePresetIndex];
      this.dom.inputMissionTitle.value = currentPreset.title;
      this.dom.inputMissionCode.value = currentPreset.code;
      this.dom.customizerModal.classList.add('is-open');
    });

    const closeCustomizer = () => {
      this.dom.customizerModal.classList.remove('is-open');
    };
    this.dom.btnCloseCustomizer.addEventListener('click', closeCustomizer);
    this.dom.btnCancelCustomizer.addEventListener('click', closeCustomizer);

    // Apply Custom User Deadline
    this.dom.customDeadlineForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = this.dom.inputMissionTitle.value.trim() || 'CUSTOM MISSION DEADLINE';
      const code = this.dom.inputMissionCode.value.trim() || 'CUSTOM // T-MINUS';
      const hours = Math.max(0.1, Number(this.dom.inputTargetHours.value) || 48);

      const now = Date.now();
      const durationMs = hours * 3600 * 1000;
      // Anchor start 35% in the past so initial state shows progress
      const startISO = new Date(now - durationMs * 0.35).toISOString();
      const targetISO = new Date(now + durationMs * 0.65).toISOString();

      const customPreset = {
        id: 'custom-user',
        name: 'CUSTOM',
        code,
        title: title.toUpperCase(),
        startTimeISO: startISO,
        targetTimeISO: targetISO,
        milestones: [
          { id: 'c-1', code: 'PHASE 01', title: 'Architecture Baseline Lock', thresholdRatio: 0.25, deltaLabel: '25%' },
          { id: 'c-2', code: 'PHASE 02', title: 'Core Telemetry Integration', thresholdRatio: 0.50, deltaLabel: '50%' },
          { id: 'c-3', code: 'PHASE 03', title: 'Final QA Verification Gate', thresholdRatio: 0.80, deltaLabel: '80%' },
          { id: 'c-4', code: 'PHASE 04', title: 'Zero-Hour Deadline Launch', thresholdRatio: 0.99, deltaLabel: '100%' }
        ]
      };

      this.presets.push(customPreset);
      this.loadPreset(this.presets.length - 1);
      closeCustomizer();
    });

    // Close modals on Escape key or backdrop click
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        this.dom.payloadModal.classList.remove('is-open');
        this.dom.customizerModal.classList.remove('is-open');
      }
    });

    [this.dom.payloadModal, this.dom.customizerModal].forEach((modal) => {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('is-open');
      });
    });
  }
}

// Boot Application on DOMContentLoaded
window.addEventListener('DOMContentLoaded', () => {
  window.__PERIGEE_LOCKSCREEN__ = new LockScreenApp();
});
