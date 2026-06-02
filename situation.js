// Situation Room — agent state machine, exposure tally, timeline, slider, approval

(function () {
  SG.renderNav('situation');
  SG.renderActivityBar();

  const D = SG_DATA;
  const run = D.activeRun;

  // ---------- Timeline render ----------
  function renderTimeline() {
    const bars = document.getElementById('timeline-bars');
    const axis = document.getElementById('timeline-axis');
    const max = Math.max(...D.demandTimeline.map(b => b.vol));
    bars.innerHTML = D.demandTimeline.map(b => {
      const h = (b.vol / max) * 100;
      return `<div class="timeline-bar ${b.atRisk ? 'risk' : ''}" style="height:${h}%" title="${b.week} · ${b.vol} t"></div>`;
    }).join('');
    axis.innerHTML = D.demandTimeline.filter((_, i) => i % 2 === 0)
      .map(b => `<span>${b.week}</span>`).join('');

    // Compute shaded at-risk window position based on which bars are atRisk
    const total = D.demandTimeline.length;
    const firstRisk = D.demandTimeline.findIndex(b => b.atRisk);
    const lastRisk = D.demandTimeline.length - 1 - [...D.demandTimeline].reverse().findIndex(b => b.atRisk);
    const shade = document.getElementById('timeline-shade');
    const padPct = 4 / 100; // matches 4px padding ratio approx
    const leftPct = (firstRisk / total) * 100;
    const widthPct = ((lastRisk - firstRisk + 1) / total) * 100;
    shade.style.left = leftPct + '%';
    shade.style.width = widthPct + '%';
  }

  function renderSkuList() {
    const el = document.getElementById('sku-list');
    el.innerHTML = D.affectedSkus.map(s => `
      <div class="sku-row">
        <span><b style="color:var(--slate);">${s.sku}</b> <span class="muted">${s.desc}</span></span>
        <span class="qty">${s.qty}</span>
        <span class="at-risk">${s.risk}</span>
      </div>
    `).join('');
  }

  renderTimeline();
  renderSkuList();

  // ---------- Exposure tally tick-up ----------
  function tickExposure(to, durationMs = 2200) {
    const el = document.getElementById('exposure-tally');
    const from = run.exposureCurrent;
    const start = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - start) / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      const v = from + (to - from) * eased;
      run.exposureCurrent = v;
      el.textContent = '$' + (v / 1_000_000).toFixed(2) + 'M';
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ---------- Agent rail render ----------
  // Each agent gets a runtime state: queued | working | done
  const agentState = D.agents.map(a => ({ ...a, state: 'queued', displayLog: [] }));

  function renderAgents() {
    const list = document.getElementById('agents-list');
    list.innerHTML = agentState.map((a, i) => `
      <div class="agent-card ${a.state === 'working' ? 'active' : ''} ${a.state === 'done' ? 'done' : ''}"
           data-idx="${i}">
        <div class="agent-head">
          <div class="agent-icon">${a.icon}</div>
          <div class="agent-name">${a.name}</div>
          <div class="agent-status">${stateLabel(a.state)}</div>
        </div>
        <div class="agent-log">
          ${(a.displayLog.length ? a.displayLog : ['Queued — awaiting handoff']).map(l => `<div class="log-line">${l}</div>`).join('')}
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.agent-card').forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.idx, 10);
        SG.openAgentDetail(D.agents[idx]);
      });
    });

    const workingCount = agentState.filter(a => a.state === 'working').length;
    const doneCount = agentState.filter(a => a.state === 'done').length;
    document.getElementById('rail-status-text').textContent =
      workingCount > 0 ? `${workingCount} working · ${doneCount} done`
      : (doneCount === agentState.length ? 'All agents complete' : `${doneCount} / ${agentState.length} complete`);
  }

  function progressLine(id) {
    return ({
      demand:   'Reading open orders & forecast horizon…',
      market:   'Pulling tariff schedule + commodity ticks…',
      sourcing: 'Querying supplier registry…',
      scenario: 'Modeling stay vs. switch vs. dual…',
      po:       'Drafting POs and approval request…'
    })[id] || 'Working…';
  }

  function stateLabel(s) {
    return s === 'working' ? 'Working' : s === 'done' ? 'Done' : s === 'handoff' ? 'Handoff' : 'Queued';
  }

  renderAgents();

  // ---------- Agent run sequence ----------
  let runTimer = null;
  function startRun() {
    // reset
    agentState.forEach(a => { a.state = 'queued'; a.displayLog = []; });
    run.exposureCurrent = 0;
    document.getElementById('exposure-tally').textContent = '$0.00M';
    document.getElementById('value-banner').classList.remove('show');
    renderAgents();

    const exposureSteps = [0.21, 0.55, 0.78, 0.92, 1.0]; // share of $1.9M revealed by each agent
    let i = 0;

    function advance() {
      if (i > 0) {
        // finish previous agent
        agentState[i - 1].state = 'done';
      }
      if (i >= agentState.length) {
        renderAgents();
        // final state
        showFinalState();
        return;
      }
      // start agent i
      const ag = agentState[i];
      ag.state = 'working';
      // While working, show a progress-sounding line first; flip to the real log mid-tick.
      ag.displayLog = [progressLine(ag.id)];
      renderAgents();

      // exposure tally tick during this agent's work
      const target = run.exposureTarget * exposureSteps[i];
      tickExposure(target, 1500);

      // mid-step: surface the first real log line
      setTimeout(() => {
        ag.displayLog = [ag.logs[0]];
        renderAgents();
      }, 900);
      setTimeout(() => {
        if (ag.logs[1]) ag.displayLog = [ag.logs[0], ag.logs[1]];
        renderAgents();
      }, 1700);

      i++;
      // pause for human approval before PO Orchestration completes its final log?
      // Per brief: ONE human-in-the-loop pause around the dual-source split.
      // We pause after Scenario completes, before PO Orchestration completes.
      if (i === 4) {
        // after Scenario starts working (idx 3, now 'working'), wait for it to complete + open approval
        runTimer = setTimeout(() => {
          agentState[3].state = 'done';
          renderAgents();
          // PO Orchestration begins
          const po = agentState[4];
          po.state = 'working';
          po.displayLog = [progressLine(po.id)];
          renderAgents();
          tickExposure(run.exposureTarget, 1400);
          setTimeout(() => {
            po.displayLog = [po.logs[0]];
            renderAgents();
          }, 900);
          // pause for human
          setTimeout(() => {
            po.displayLog = [po.logs[0], 'Awaiting human approval on dual-source split…'];
            renderAgents();
            openApproval();
          }, 1700);
        }, 2400);
      } else {
        runTimer = setTimeout(advance, 2400);
      }
    }
    advance();
  }

  function completePO() {
    const po = agentState[4];
    po.state = 'done';
    po.displayLog = D.agents[4].logs;
    renderAgents();
    showFinalState();
  }

  function showFinalState() {
    document.getElementById('value-banner').classList.add('show');
    SG.pushActivity({
      ts: 'Just now',
      ag: '⎙',
      text: `<b>PO Orchestration</b> staged dual-source PO for cold-rolled steel · Mill B ${run.splitMillB}% / Mill A ${run.splitIncumbent}% · margin protected: $${Math.round(run.marginProtected/1000)}K.`
    });
  }

  // ---------- Replay ----------
  document.getElementById('replay-btn').addEventListener('click', () => {
    clearTimeout(runTimer);
    document.getElementById('approval-modal').classList.remove('open');
    startRun();
  });

  // ---------- Approval modal ----------
  const approval = document.getElementById('approval-modal');
  const slider = document.getElementById('split-slider');
  const spB = document.getElementById('sp-b');
  const spA = document.getElementById('sp-a');
  const sliderVal = document.getElementById('slider-val');
  const approvalMargin = document.getElementById('approval-margin');
  const approvalLead = document.getElementById('approval-lead');
  const approvalRisk = document.getElementById('approval-risk');

  function computeFromSplit(bPct) {
    // Mill B price delta +9%, Mill A +18%. Calibrated so 70/30 → $410K protected
    // (per the active scenario). Implied baseline = 410,000 / 0.063 ≈ $6.51M of
    // at-risk spend exposed to the price delta over the next 90 days.
    const baseline = 6_510_000;
    const blended = (bPct / 100) * 9 + ((100 - bPct) / 100) * 18;
    const protectedM = ((18 - blended) / 100) * baseline; // in dollars
    // Stockout risk: if Mill B share > 80% they're capacity-strained; if Mill A share too small, contract risk; etc.
    let risk = 'Low';
    let riskColor = 'var(--green)';
    if (bPct >= 95) { risk = 'Medium · capacity'; riskColor = 'var(--amber)'; }
    else if (bPct <= 10) { risk = 'Medium · price'; riskColor = 'var(--amber)'; }
    else if (bPct <= 25) { risk = 'Low-Med'; riskColor = 'var(--amber)'; }
    // Lead time Δ: calibrated so 70/30 → +4 d (per active scenario brief).
    // 100% Mill B → +0 d; 100% Mill A → +13 d (Mill A's slipped 6 wk vs Mill B's 5 wk
    // plus the +3 wk slip, blended across the pull-forward window).
    const leadDelta = Math.round(((100 - bPct) / 100) * 13.3);
    // Total $ commit at this split. 1,400 t total · unit prices implied from PO values
    // (Mill B $2,357/t · Mill A $2,810/t). At 70/30 the math lands at $3.49M as drafted.
    const totalT = 1400;
    const unitB = 2357, unitA = 2810;
    const totalCommit = (bPct / 100) * totalT * unitB + ((100 - bPct) / 100) * totalT * unitA;
    return { protectedM, risk, riskColor, leadDelta, blended, totalCommit };
  }

  function updateSplitUI(bPct) {
    spB.textContent = bPct + '%';
    spA.textContent = (100 - bPct) + '%';
    sliderVal.textContent = bPct + '%';
    slider.style.setProperty('--val', bPct + '%');
    const { protectedM, risk, riskColor, leadDelta, totalCommit } = computeFromSplit(bPct);
    approvalMargin.textContent = '$' + Math.round(protectedM / 1000) + 'K';
    approvalLead.textContent = (leadDelta >= 0 ? '+' : '') + leadDelta + ' d';
    approvalRisk.textContent = risk;
    approvalRisk.style.color = riskColor;
    updateAuthorityUI(totalCommit, protectedM);
  }

  // ----- Spend authority strip + callout (live tier change) -----
  function updateAuthorityUI(totalCommit, protectedM) {
    const tier = D.tierFor(totalCommit);
    document.getElementById('auth-commit').textContent = SG.fmt.money(totalCommit);
    // Repaint strip
    const strip = document.getElementById('auth-strip');
    const tierOrder = ['agent', 'buyer', 'manager', 'cfo'];
    const curIdx = tierOrder.indexOf(tier.id);
    strip.querySelectorAll('.tier-segment').forEach(seg => {
      seg.classList.remove('cleared', 'current', 'over');
      const idx = tierOrder.indexOf(seg.dataset.tier);
      if (idx < curIdx) seg.classList.add('cleared');
      else if (idx === curIdx) seg.classList.add('current');
      else seg.classList.add('cleared'); // higher tiers also "cleared" visually (open path)
    });
    // Callout copy + button label change based on tier
    const callout = document.getElementById('auth-callout');
    const text = document.getElementById('auth-text');
    const approveBtn = document.getElementById('approval-approve');
    callout.classList.remove('cfo', 'ok');
    if (tier.id === 'cfo') {
      callout.classList.add('cfo');
      text.innerHTML = `At this split the plan is <b>${SG.fmt.money(totalCommit)}</b> — exceeds the Procurement Manager auto-approve limit of <b>$250K</b>. <b>CFO approval required</b> before agents release the POs.`;
      approveBtn.textContent = 'Approve & route to CFO';
    } else if (tier.id === 'manager') {
      callout.classList.add('ok');
      text.innerHTML = `At this split the plan is <b>${SG.fmt.money(totalCommit)}</b> — within the Procurement Manager auto-approve band ($50K–$250K). <b>${tier.actor}</b> owns the decision.`;
      approveBtn.textContent = 'Approve as Mgr · release POs';
    } else if (tier.id === 'buyer') {
      callout.classList.add('ok');
      text.innerHTML = `At this split the plan is <b>${SG.fmt.money(totalCommit)}</b> — within the Buyer auto-approve band (≤ $50K). <b>${tier.actor}</b> owns the decision.`;
      approveBtn.textContent = 'Approve as Buyer · release POs';
    } else {
      callout.classList.add('ok');
      text.innerHTML = `At this split the plan is <b>${SG.fmt.money(totalCommit)}</b> — agents may stage drafts but not commit. <b>Buyer review</b> required.`;
      approveBtn.textContent = 'Stage & request review';
    }
  }

  slider.addEventListener('input', (e) => {
    const v = parseInt(e.target.value, 10);
    updateSplitUI(v);
  });

  function openApproval() {
    updateSplitUI(parseInt(slider.value, 10));
    approval.classList.add('open');
  }
  function closeApproval(decision) {
    approval.classList.remove('open');
    const v = parseInt(slider.value, 10);
    const { protectedM, leadDelta } = computeFromSplit(v);
    run.splitMillB = v;
    run.splitIncumbent = 100 - v;
    run.marginProtected = protectedM;

    // Update callout + dual scenario card + value banner figures
    document.getElementById('cl-split').textContent = `${v}% Mill B / ${100 - v}% Incumbent`;
    document.getElementById('cl-margin').textContent = '$' + Math.round(protectedM / 1000) + 'K';
    document.getElementById('dual-meta').innerHTML =
      `${leadDelta >= 0 ? '+' : ''}${leadDelta} d lead · no stockout · <b style="color:var(--green);">$${Math.round(protectedM/1000)}K protected</b>`;
    document.getElementById('vb-margin').textContent = '$' + Math.round(protectedM / 1000) + 'K';

    if (decision === 'approve') {
      SG.toast(`Dual-source plan approved · ${v}% Mill B / ${100 - v}% Mill A`);
      SG.pushActivity({
        ts: 'Just now', ag: '✓',
        text: `<b>Human approval</b> — dual-source split approved at ${v}% Mill B / ${100 - v}% Mill A. POs released.`
      });
    } else if (decision === 'reject') {
      SG.toast('Plan rejected. PO Orchestration will draft an alternate.');
      SG.pushActivity({
        ts: 'Just now', ag: '✕',
        text: `<b>Human approval</b> — dual-source plan rejected. Returning to Scenario Agent for re-modeling.`
      });
    } else if (decision === 'adjust') {
      // remain open
      approval.classList.add('open');
      return;
    }
    completePO();
  }

  document.getElementById('approval-approve').addEventListener('click', () => closeApproval('approve'));
  document.getElementById('approval-reject').addEventListener('click', () => closeApproval('reject'));
  document.getElementById('approval-adjust').addEventListener('click', () => {
    // visual nudge — the slider IS the adjust control
    slider.focus();
    SG.toast('Use the slider to adjust the Mill B share, then Approve.');
  });
  document.getElementById('approval-close').addEventListener('click', () => closeApproval('reject'));
  approval.addEventListener('click', (e) => { if (e.target === approval) closeApproval('reject'); });

  // ---------- Callout buttons ----------
  document.getElementById('approve-btn').addEventListener('click', openApproval);
  document.getElementById('adjust-btn').addEventListener('click', openApproval);
  document.getElementById('view-pos-btn').addEventListener('click', () => {
    SG.toast('PO-26-0418 (Mill B · 980 t) and PO-26-0419 (Mill A · 420 t) staged in ERP.');
  });

  // ---------- Scenario card click — re-rank ----------
  document.querySelectorAll('.scenario-card').forEach(c => {
    c.addEventListener('click', () => {
      const scn = c.dataset.scn;
      const labels = {
        stay:  'Stay-the-course modeled · margin impact -$1.90M. Held for reference only.',
        switch:'100%-switch modeled · capacity risk above 1,400 t/mo at Mill B.',
        dual:  'Dual-source 70/30 is the current recommendation.'
      };
      SG.toast(labels[scn]);
    });
  });

  // ---------- Direct an agent ----------
  document.getElementById('prompt-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('prompt-input');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    // Find an agent target heuristically; default to Sourcing
    let target = agentState.find(a => text.toLowerCase().includes(a.name.toLowerCase().split(' ')[0]));
    if (!target) target = agentState[2]; // Sourcing
    // Animate: target goes back to working
    target.state = 'working';
    target.displayLog = [`Prompt received: "${text}"`];
    renderAgents();
    setTimeout(() => {
      target.displayLog = [
        `Prompt received: "${text}"`,
        target.id === 'sourcing'
          ? 'Found candidate: Heartland Re-Rolled Mills · 7 wk · +6% · needs qualification'
          : `Result returned to feed. See activity log.`
      ];
      target.state = 'done';
      renderAgents();
      SG.pushActivity({
        ts: 'Just now', ag: target.icon,
        text: `<b>${target.name}</b> · directed by user: "${text}" — result added to feed.`
      });
    }, 1600);
  });

  // ---------- PO panel render ----------
  function stateClass(s) { return s.toLowerCase().replace(/\s+/g, '-'); }

  function renderPOPanel() {
    const list = document.getElementById('po-list');
    list.innerHTML = D.purchaseOrders.map(po => `
      <div class="po-row" data-po="${po.id}">
        <span class="po-id">${po.id}</span>
        <span class="po-supplier">
          <div class="sup-name">${po.supplier}</div>
          <div class="sup-notes">${po.notes}</div>
        </span>
        <span class="po-value">${SG.fmt.money(po.value)}</span>
        <span class="po-qty">${po.qty}</span>
        <span class="po-state"><span class="state-pill ${stateClass(po.state)}"><span class="dot"></span>${po.state.toUpperCase()}</span></span>
        <span class="po-action">›</span>
      </div>
    `).join('');
    list.querySelectorAll('.po-row').forEach(row => {
      row.addEventListener('click', () => openPODetail(row.dataset.po));
    });
  }

  // ---------- PO detail modal ----------
  function openPODetail(poId) {
    const po = D.purchaseOrders.find(p => p.id === poId);
    if (!po) return;
    let modal = document.getElementById('po-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.className = 'modal-backdrop';
      modal.id = 'po-modal';
      modal.innerHTML = `
        <div class="modal" style="max-width: 640px;">
          <div class="modal-head">
            <div class="modal-title" id="po-title">PO</div>
            <button class="modal-close" aria-label="Close">×</button>
          </div>
          <div class="modal-body" id="po-body"></div>
          <div class="modal-foot" id="po-foot"></div>
        </div>
      `;
      document.body.appendChild(modal);
      const close = () => modal.classList.remove('open');
      modal.querySelector('.modal-close').addEventListener('click', close);
      modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    }
    const steps = ['Drafted', 'Sent', 'Acknowledged', 'Confirmed'];
    const stateIdx = steps.indexOf(po.state);
    const isException = stateIdx === -1; // Back-ordered or Declined
    const trackHTML = steps.map((s, i) => {
      let cls = '';
      if (isException) {
        // For exception POs, mark first 2 (Drafted, Sent) as done, then "exception" at Acknowledged step (where it broke)
        if (i <= 1) cls = 'done';
        else if (i === 2) cls = 'exception';
      } else {
        if (i < stateIdx) cls = 'done';
        else if (i === stateIdx) cls = 'current';
      }
      return `<div class="lifecycle-step ${cls}"><div class="ls-label">${s}</div></div>`;
    }).join('');

    const tier = D.tierFor(po.value);
    document.getElementById('po-title').textContent = `${po.id} · ${po.supplier}`;
    document.getElementById('po-body').innerHTML = `
      <div class="reason-section">
        <div class="reason-label">Status</div>
        <div style="display:flex; gap:10px; align-items:center; margin-top:6px;">
          <span class="state-pill ${stateClass(po.state)}"><span class="dot"></span>${po.state.toUpperCase()}</span>
          <span class="mono" style="font-size:11px; color:var(--text-soft);">drafted ${po.drafted} · event ${po.eventId}</span>
        </div>
      </div>
      <div class="reason-section">
        <div class="reason-label">Lifecycle</div>
        <div class="lifecycle-track">${trackHTML}</div>
        ${isException ? `<div class="esc-rec"><div class="esc-rec-label">SUPPLIER FLAG · ${po.state.toUpperCase()}</div>${po.notes}</div>` : ''}
      </div>
      <div class="reason-section">
        <div class="reason-label">Commit</div>
        <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:14px; margin-top:6px;">
          <div><div class="stat-label">Qty</div><div class="mono" style="color:var(--slate); font-weight:600;">${po.qty}</div></div>
          <div><div class="stat-label">Value</div><div class="mono" style="color:var(--slate); font-weight:600;">${SG.fmt.moneyFull(po.value)}</div></div>
          <div><div class="stat-label">Lead time</div><div class="mono" style="color:var(--slate); font-weight:600;">${po.leadTime}</div></div>
        </div>
      </div>
      <div class="reason-section">
        <div class="reason-label">Authority</div>
        <div style="margin-top:6px; font-size:13px; color:var(--text);">
          Released under <b style="color:var(--slate);">${tier.actor}</b> authority · ${tier.note}
        </div>
      </div>
    `;
    const foot = document.getElementById('po-foot');
    if (po.state === 'Back-ordered') {
      foot.innerHTML = `
        <button class="btn btn-ghost" id="po-close">Close</button>
        <button class="btn btn-secondary" id="po-accept-partial">Accept partial (2,800 lb)</button>
        <button class="btn btn-primary" id="po-surface-alt">Surface alternate → Sourcing</button>
      `;
      foot.querySelector('#po-surface-alt').addEventListener('click', () => {
        modal.classList.remove('open');
        SG.toast('Sourcing Agent re-pulled. Candidate: Polar Refrigerants Co. (qual lead 3 wk).');
        SG.pushActivity({
          ts: 'Just now', ag: '⎓',
          text: `<b>Sourcing Agent</b> · ${po.id} back-ordered → surfaced alternate <b>Polar Refrigerants Co.</b> (needs qualification, ~3 wk).`
        });
      });
      foot.querySelector('#po-accept-partial').addEventListener('click', () => {
        modal.classList.remove('open');
        SG.toast('Partial allocation accepted. PO-26-0411 amended to 2,800 lb / 5 wk.');
      });
      foot.querySelector('#po-close').addEventListener('click', () => modal.classList.remove('open'));
    } else if (po.state === 'Declined') {
      foot.innerHTML = `
        <button class="btn btn-ghost" id="po-close">Close</button>
        <button class="btn btn-secondary" id="po-rfq">Re-issue RFQ</button>
        <button class="btn btn-primary" id="po-escalate">Escalate to CFO</button>
      `;
      foot.querySelector('#po-rfq').addEventListener('click', () => { modal.classList.remove('open'); SG.toast('RFQ re-issued to CoolChem with revised tariff terms.'); });
      foot.querySelector('#po-escalate').addEventListener('click', () => { modal.classList.remove('open'); SG.toast('Escalation routed to CFO · M. Tanaka.'); });
      foot.querySelector('#po-close').addEventListener('click', () => modal.classList.remove('open'));
    } else {
      foot.innerHTML = `
        <button class="btn btn-ghost" id="po-close">Close</button>
        <button class="btn btn-secondary" id="po-resend">Resend to supplier portal</button>
      `;
      foot.querySelector('#po-resend').addEventListener('click', () => { modal.classList.remove('open'); SG.toast(`${po.id} re-pushed to supplier portal.`); });
      foot.querySelector('#po-close').addEventListener('click', () => modal.classList.remove('open'));
    }
    modal.classList.add('open');
  }

  renderPOPanel();

  // ---------- Automation rules wiring ----------
  function fmtMoneyShort(v) {
    if (v >= 1_000_000) return '$' + (v/1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    return '$' + Math.round(v/1000) + 'K';
  }
  function setRuleFill(slider) {
    const min = parseFloat(slider.min);
    const max = parseFloat(slider.max);
    const v = parseFloat(slider.value);
    const pct = ((v - min) / (max - min)) * 100;
    slider.style.setProperty('--val', pct + '%');
  }
  function bindRule(id, key, isMoney, isConf) {
    const slider = document.getElementById(id);
    const valEl = document.getElementById('rv-' + id.slice(2));
    setRuleFill(slider);
    slider.addEventListener('input', e => {
      const v = isConf ? parseFloat(e.target.value) : parseInt(e.target.value, 10);
      D.automationRules[key] = v;
      valEl.textContent = isConf ? v.toFixed(2) : fmtMoneyShort(v);
      setRuleFill(slider);
      flagRulesDirty();
    });
  }
  function flagRulesDirty() {
    const el = document.getElementById('rules-saved');
    el.textContent = 'Updated · applies to next run';
    el.style.color = 'var(--amber)';
    clearTimeout(window._rulesT);
    window._rulesT = setTimeout(() => {
      el.textContent = 'Saved · applies to next run';
      el.style.color = '';
    }, 1600);
  }
  bindRule('r-auto',        'autoStageLimit',      true, false);
  bindRule('r-review',      'buyerReviewLimit',    true, false);
  bindRule('r-conf-auto',   'minConfidenceAuto',   false, true);
  bindRule('r-conf-review', 'minConfidenceReview', false, true);
  document.getElementById('r-qualified').addEventListener('change', e => {
    D.automationRules.requireQualified = e.target.checked; flagRulesDirty();
  });
  document.getElementById('r-single').addEventListener('change', e => {
    D.automationRules.holdSingleSource = e.target.checked; flagRulesDirty();
  });

  // ---------- Kick off the run on load ----------
  setTimeout(startRun, 600);
})();
