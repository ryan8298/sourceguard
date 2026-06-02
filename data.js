// SourceGuard mock data layer — client-side only

window.SG_DATA = (function () {

  const costEvents = [
    {
      id: 'evt-2026-018',
      input: 'Cold-rolled steel, A36',
      commodity: 'steel',
      eventType: 'price spike',
      magnitude: '+18%',
      magnitudeNum: 18,
      exposure: 1_900_000,
      status: 'New',
      date: '2026-06-01',
      active: true,
      detail: {
        leadTimeSlip: '+3 weeks',
        affectedSkus: 14,
        atRiskOrders: 22,
        supplier: 'Domestic Mill A',
        narrative: 'Cold-rolled coil futures jumped on a Section 232 tariff revision; Mill A confirmed +18% on the spot tier and a 3-week extension on next pour.'
      }
    },
    { id: 'evt-2026-017', input: 'Copper, C110 bar', commodity: 'copper', eventType: 'price spike', magnitude: '+12%', magnitudeNum: 12, exposure: 840_000, status: 'Actioned', date: '2026-05-22' },
    { id: 'evt-2026-016', input: 'ABS resin, natural', commodity: 'resin', eventType: 'lead-time slip', magnitude: '+4 wk', magnitudeNum: 4, exposure: 520_000, status: 'Closed', date: '2026-05-14' },
    { id: 'evt-2026-015', input: 'R-454B refrigerant', commodity: 'refrigerant', eventType: 'tariff', magnitude: '+22% landed', magnitudeNum: 22, exposure: 1_340_000, status: 'Actioned', date: '2026-05-09' },
    { id: 'evt-2026-014', input: 'Corrugated B-flute', commodity: 'packaging', eventType: 'supplier risk', magnitude: 'single-source', magnitudeNum: 0, exposure: 290_000, status: 'Assessed', date: '2026-05-02' },
    { id: 'evt-2026-013', input: 'Aluminum 6061-T6', commodity: 'aluminum', eventType: 'price spike', magnitude: '+7%', magnitudeNum: 7, exposure: 410_000, status: 'Closed', date: '2026-04-21' },
    { id: 'evt-2026-012', input: 'PVC compound', commodity: 'resin', eventType: 'price spike', magnitude: '+9%', magnitudeNum: 9, exposure: 360_000, status: 'Closed', date: '2026-04-09' },
    { id: 'evt-2026-011', input: 'Stainless 304 sheet', commodity: 'steel', eventType: 'lead-time slip', magnitude: '+2 wk', magnitudeNum: 2, exposure: 220_000, status: 'Closed', date: '2026-03-28' },
    { id: 'evt-2026-010', input: 'Polyurethane foam', commodity: 'foam', eventType: 'supplier risk', magnitude: 'qual loss', magnitudeNum: 0, exposure: 180_000, status: 'Closed', date: '2026-03-12' }
  ];

  const suppliers = [
    { id: 's-mill-a', name: 'Domestic Mill A', category: 'Cold-rolled steel', region: 'US — Midwest', qualification: 'Qualified', priceIndex: 118, leadTime: 6, risk: 'Low-Med', singleSource: false, contractEnd: '2027-03-31',
      notes: 'Incumbent for 14 SKUs of cold-rolled coil. Spot tier just raised +18% on tariff pass-through.',
      history: [
        { date: '2026-06-01', msg: 'Price tier raised +18%, lead time +3 wk', val: '+18%' },
        { date: '2026-04-12', msg: 'Quarterly performance review — on-time 92%', val: '92%' },
        { date: '2025-11-04', msg: 'Contract renewed through Mar 2027', val: '24 mo' }
      ]},
    { id: 's-mill-b', name: 'Mill B, Midwest', category: 'Cold-rolled steel', region: 'US — Midwest', qualification: 'Qualified', priceIndex: 109, leadTime: 5, risk: 'Low', singleSource: false, contractEnd: '—',
      notes: 'Qualified alternate. Capacity confirmed for 70% of monthly volume.',
      history: [
        { date: '2026-06-01', msg: 'Capacity check: 1,400 t/mo available', val: '1,400 t' },
        { date: '2026-02-19', msg: 'Re-qualified after 2nd-line audit', val: 'pass' },
        { date: '2025-09-30', msg: 'First trial order — full QC pass', val: '100%' }
      ]},
    { id: 's-import-c', name: 'Pacific Steel Trading (Import)', category: 'Cold-rolled steel', region: 'APAC', qualification: 'Needs qualification', priceIndex: 104, leadTime: 8, risk: 'Med-High', singleSource: false, contractEnd: '—',
      notes: 'Landed cost beats domestic even with current tariff schedule. Mill of origin requires qualification audit (~6 wks).',
      history: [
        { date: '2026-06-01', msg: 'Landed quote received: +4% vs baseline', val: '+4%' },
        { date: '2026-05-18', msg: 'Initial RFQ sent', val: 'RFQ' }
      ]},
    { id: 's-cu-1', name: 'Coppersmith & Sons', category: 'Copper bar/sheet', region: 'US — Northeast', qualification: 'Qualified', priceIndex: 112, leadTime: 4, risk: 'Low', singleSource: false, contractEnd: '2026-12-31',
      notes: 'Took 60% share during May copper spike; performed within spec.', history: [
        { date: '2026-05-22', msg: 'Awarded 60% of copper pull-forward PO', val: '60%' }
      ]},
    { id: 's-cu-2', name: 'Great Lakes Copper', category: 'Copper bar/sheet', region: 'US — Midwest', qualification: 'Qualified', priceIndex: 108, leadTime: 5, risk: 'Low-Med', singleSource: false, contractEnd: '—', notes: 'Dual-source partner for copper.', history: [] },
    { id: 's-resin-1', name: 'Polymer Source Inc.', category: 'ABS / PVC resin', region: 'US — Gulf', qualification: 'Qualified', priceIndex: 115, leadTime: 5, risk: 'Med', singleSource: false, contractEnd: '2026-09-30', notes: 'ABS lead times normalized after April slip.', history: [] },
    { id: 's-resin-2', name: 'NovaChem Polymers', category: 'ABS / PVC resin', region: 'US — Gulf', qualification: 'Qualified', priceIndex: 110, leadTime: 6, risk: 'Low-Med', singleSource: false, contractEnd: '—', notes: 'Brought in May 2026 as dual-source for ABS.', history: [] },
    { id: 's-pkg-1', name: 'Midwest Corrugated', category: 'Packaging — corrugated', region: 'US — Midwest', qualification: 'Qualified', priceIndex: 100, leadTime: 3, risk: 'Med', singleSource: true, contractEnd: '2026-08-15', notes: 'Currently single-source for B-flute. Flagged.', history: [] },
    { id: 's-ref-1', name: 'CoolChem Distribution', category: 'Refrigerants', region: 'US — Southeast', qualification: 'Qualified', priceIndex: 122, leadTime: 4, risk: 'Med', singleSource: false, contractEnd: '2027-01-31', notes: 'R-454B contract repriced post-tariff.', history: [] },
    { id: 's-ref-2', name: 'Arctic Gas & Specialty', category: 'Refrigerants', region: 'US — Northeast', qualification: 'Qualified', priceIndex: 119, leadTime: 5, risk: 'Low-Med', singleSource: false, contractEnd: '—', notes: 'Dual-source for R-454B since May.', history: [] },
    { id: 's-al-1', name: 'Heartland Aluminum', category: 'Aluminum extrusion', region: 'US — Midwest', qualification: 'Qualified', priceIndex: 107, leadTime: 4, risk: 'Low', singleSource: false, contractEnd: '2026-11-30', notes: '', history: [] },
    { id: 's-foam-1', name: 'Pacific Foam Co.', category: 'Polyurethane foam', region: 'US — West', qualification: 'Qualified', priceIndex: 103, leadTime: 5, risk: 'Low', singleSource: false, contractEnd: '—', notes: '', history: [] }
  ];

  const affectedSkus = [
    { sku: 'CRS-2410-G',  desc: '24" CR sheet, grade A', qty: '1,240 t', risk: '$310k' },
    { sku: 'CRS-1812-G',  desc: '18" CR sheet, grade A', qty: '880 t',   risk: '$245k' },
    { sku: 'TUB-RECT-04', desc: 'Rect. tubing 4x2',     qty: '620 t',   risk: '$188k' },
    { sku: 'FRM-WLD-19',  desc: 'Welded frame, 19" rack',qty: '510 ea',  risk: '$162k' },
    { sku: 'BRK-STMP-07', desc: 'Stamped bracket, type 7',qty: '4,800 ea',risk: '$140k' },
    { sku: 'PNL-CR-3060', desc: 'CR panel 30x60',       qty: '420 t',   risk: '$118k' },
    { sku: 'CRS-COIL-48', desc: 'CR coil, 48" master',  qty: '980 t',   risk: '$110k' },
    { sku: 'ENC-CR-MED',  desc: 'CR enclosure, medium', qty: '350 ea',  risk: '$96k'  }
  ];

  // 12-week horizontal demand timeline (open orders + 90-day forecast in tonnes)
  const demandTimeline = [
    { week: 'W23', vol: 28, atRisk: false }, // current week
    { week: 'W24', vol: 34, atRisk: false },
    { week: 'W25', vol: 42, atRisk: true  }, // lead-time slip pushes risk to start here
    { week: 'W26', vol: 51, atRisk: true  },
    { week: 'W27', vol: 58, atRisk: true  },
    { week: 'W28', vol: 64, atRisk: true  }, // peak at-risk
    { week: 'W29', vol: 49, atRisk: true  },
    { week: 'W30', vol: 38, atRisk: true  },
    { week: 'W31', vol: 32, atRisk: false },
    { week: 'W32', vol: 30, atRisk: false },
    { week: 'W33', vol: 28, atRisk: false },
    { week: 'W34', vol: 26, atRisk: false }
  ];

  // Agent definitions — match the brief exactly
  const agents = [
    {
      id: 'demand',
      name: 'Demand Signal',
      icon: '◷',
      role: 'Reads open orders + 90-day forecast; computes input commitment by week.',
      logs: [
        'Read 22 open orders across 14 SKUs from ERP',
        'Joined 90-day rolling forecast; 1,460 t committed weeks 25–30'
      ],
      handoff: 'Market Watch',
      math: `open_orders        = 22
SKUs_affected      = 14
forecast_horizon   = 90d
committed_input_t  = 1,460  (cold-rolled steel)
risk_window        = W25–W30`,
      confidence: 0.94
    },
    {
      id: 'market',
      name: 'Market Watch',
      icon: '↗',
      role: 'Surfaces tariff + price move + lead-time slip; quantifies exposure $.',
      logs: [
        'Detected Section 232 revision · cold-rolled +18%',
        'Mill A lead time slipped +3 wk · exposure tally: $1.9M'
      ],
      handoff: 'Sourcing',
      math: `price_move         = +18.0%
lead_time_delta    = +3 wk
baseline_spend     = $10.56M (next 90d)
exposure_$         = $1.90M
margin_at_risk     = $1.90M (full pass-through case)`,
      confidence: 0.91
    },
    {
      id: 'sourcing',
      name: 'Sourcing',
      icon: '⊞',
      role: 'Pulls qualified + unqualified alternates from the supplier registry.',
      logs: [
        'Pulled 3 candidates: Mill A · Mill B · Pacific Steel Trading',
        'Capacity-checked Mill B at 1,400 t/mo (covers 70% pull-forward)'
      ],
      handoff: 'Scenario',
      math: `candidates_screened = 3 / 11 in category
mill_b_capacity     = 1,400 t/mo  (need: 980 t/mo)
mill_b_price_delta  = +9%   (vs +18% incumbent)
import_landed_delta = +4%   (needs qualification)
import_qual_lead    = 6 wk`,
      confidence: 0.88
    },
    {
      id: 'scenario',
      name: 'Scenario',
      icon: '◫',
      role: 'Models stay-vs-switch-vs-dual-source; ranks by protected margin.',
      logs: [
        'Modeled 3 scenarios incl. dual-source 70/30',
        'Recommended: dual-source — protects $410K, +4d avg lead'
      ],
      handoff: 'PO Orchestration',
      math: `stay (100% Mill A)     -> margin impact: -$1.90M  · lead +3 wk · baseline
switch (100% Mill B)   -> margin impact: -$0.95M  · lead +0 d  · capacity overflow
dual (70% B / 30% A)   -> margin impact: -$1.49M  · lead +4 d  · no stockout
import-blend (test)    -> margin impact: -$1.40M  · lead +21 d · qual gating
selected               = dual 70/30  (capacity-safe vs switch; $410K vs stay)
protected_vs_stay      = $410K`,
      confidence: 0.86
    },
    {
      id: 'po',
      name: 'PO Orchestration',
      icon: '⎙',
      role: 'Drafts the POs, supplier negotiation email, and internal approval request.',
      logs: [
        'Drafted PO-26-0418 (Mill B · 980 t) and PO-26-0419 (Mill A · 420 t)',
        'Composed approval request — waiting on dual-source split sign-off'
      ],
      handoff: 'Human approval',
      math: `PO-26-0418  Mill B  · 980 t  · 5 wk · $2.31M
PO-26-0419  Mill A  · 420 t  · 6 wk · $1.18M
neg_email_v1        = drafted (to Mill A, anchor: Mill B quote)
approval_request    = drafted, $410K protected margin`,
      confidence: 0.93
    }
  ];

  const initialActivity = [
    { ts: '3h ago',   ag: '⎙', text: '<b>PO Orchestration</b> staged a dual-source PO for ABS resin (NovaChem 60% / Polymer Source 40%).' },
    { ts: '6h ago',   ag: '◫', text: '<b>Scenario</b> closed event <i>evt-2026-017</i> — copper +12% — margin protected: $186K.' },
    { ts: '11h ago',  ag: '↗', text: '<b>Market Watch</b> flagged copper price move +12% across LME 3-mo.' },
    { ts: 'Yesterday',ag: '⎙', text: '<b>PO Orchestration</b> issued PO-26-0411 to Arctic Gas & Specialty for R-454B (dual-source).' },
    { ts: 'Yesterday',ag: '⊞', text: '<b>Sourcing</b> added Arctic Gas & Specialty as qualified alternate for refrigerants.' },
    { ts: '2d ago',   ag: '◷', text: '<b>Demand Signal</b> revised 90-day forecast: ABS demand +8% on new program ramp.' },
    { ts: '4d ago',   ag: '↗', text: '<b>Market Watch</b> closed packaging single-source risk after dual-qual completed.' }
  ];

  // Reports data
  const reports = {
    kpis: {
      marginProtectedMTD: 596_000,
      marginProtectedYTD: 4_280_000,
      exposureAssessed: 12_100_000,
      exposureActioned: 9_640_000,
      avgSourcingCycleHrs: 8.2,        // hours
      dualSourceCoverage: 0.72,         // 72%
      stockoutsAvoided: 6
    },
    marginProtectedByMonth: [
      { m: 'Jan', v: 220 }, { m: 'Feb', v: 410 }, { m: 'Mar', v: 380 },
      { m: 'Apr', v: 520 }, { m: 'May', v: 610 }, { m: 'Jun', v: 596 }
    ],
    exposureFlow: [
      { m: 'Jan', assessed: 980,  actioned: 740 },
      { m: 'Feb', assessed: 1620, actioned: 1380 },
      { m: 'Mar', assessed: 1840, actioned: 1560 },
      { m: 'Apr', assessed: 2210, actioned: 1840 },
      { m: 'May', assessed: 2380, actioned: 2020 },
      { m: 'Jun', assessed: 3070, actioned: 2100 }
    ],
    dualSourceTrend: [
      { m: 'Jan', v: 0.51 }, { m: 'Feb', v: 0.54 }, { m: 'Mar', v: 0.58 },
      { m: 'Apr', v: 0.63 }, { m: 'May', v: 0.69 }, { m: 'Jun', v: 0.72 }
    ],
    categoryCoverage: [
      { cat: 'Cold-rolled steel', cov: 0.82 },
      { cat: 'Copper',            cov: 0.78 },
      { cat: 'Aluminum',          cov: 0.85 },
      { cat: 'ABS / PVC resin',   cov: 0.70 },
      { cat: 'Refrigerants',      cov: 0.65 },
      { cat: 'Packaging',         cov: 0.40 }
    ]
  };

  // Persistent in-memory event state — lets us "actively work" the steel event
  const activeRun = {
    eventId: 'evt-2026-018',
    exposureTarget: 1_900_000,
    exposureCurrent: 0,
    marginProtected: 410_000,
    splitMillB: 70,
    splitIncumbent: 30,
    finalized: false
  };

  // ===== Spend-authority framework =====
  // Plans flow up the tiers based on $ at commit. Agent never silently commits above its tier.
  const spendTiers = [
    { id: 'agent',   label: 'Agent auto-stage', limit: 0,        actor: 'Agent',               note: 'Agents may stage drafts only.' },
    { id: 'buyer',   label: 'Buyer',            limit: 50_000,   actor: 'Buyer · J. Alvarez',  note: 'Auto-approve under $50K when supplier qualified + confidence ≥ 0.80.' },
    { id: 'manager', label: 'Procurement Mgr',  limit: 250_000,  actor: 'Mgr · R. Cole',       note: 'Auto-approve under $250K when supplier qualified + confidence ≥ 0.85.' },
    { id: 'cfo',     label: 'CFO',              limit: 5_000_000,actor: 'CFO · M. Tanaka',     note: 'Required above $250K, or for any single-source dependency.' }
  ];

  // Helper: given $ value, return the tier that owns the decision.
  function tierFor(amount) {
    for (const t of spendTiers) {
      if (amount <= t.limit) return t;
    }
    return spendTiers[spendTiers.length - 1];
  }

  // ===== Automation rules (editable in UI) =====
  const automationRules = {
    autoStageLimit:     50_000,    // auto-stage POs at/under this
    buyerReviewLimit:   250_000,   // single-buyer review band
    minConfidenceAuto:  0.85,      // confidence floor for auto-stage
    minConfidenceReview:0.70,      // below this -> hold for human review
    requireQualified:   true,      // unqualified supplier never auto-stages
    holdSingleSource:   true       // single-source dependencies always escalate
  };

  // Confidence-band labels
  function bandFor(conf, qualified, amount) {
    if (!qualified) return { id: 'hold',   label: 'HOLD · unqualified',  color: 'red' };
    if (conf < automationRules.minConfidenceReview) return { id: 'hold', label: 'HOLD · low confidence', color: 'red' };
    if (conf >= automationRules.minConfidenceAuto && amount <= automationRules.autoStageLimit)
      return { id: 'auto',   label: 'AUTO-STAGE',        color: 'green' };
    if (amount <= automationRules.buyerReviewLimit)
      return { id: 'review', label: 'BUYER REVIEW',      color: 'amber' };
    return { id: 'escalate', label: 'ESCALATE',          color: 'amber' };
  }

  // ===== Purchase orders — lifecycle =====
  // States: Drafted → Sent → Acknowledged → Confirmed   (happy path)
  //                                       → Back-ordered (supplier flag)
  //                                       → Declined     (supplier refuses)
  const purchaseOrders = [
    // Active steel event POs — staged, awaiting approval
    { id: 'PO-26-0418', supplier: 'Mill B, Midwest',     supplierId: 's-mill-b',  qty: '980 t', value: 2_310_000, state: 'Drafted',     leadTime: '5 wk', eventId: 'evt-2026-018', drafted: '4m ago', notes: 'Awaiting human approval on dual-source split.' },
    { id: 'PO-26-0419', supplier: 'Domestic Mill A',     supplierId: 's-mill-a',  qty: '420 t', value: 1_180_000, state: 'Drafted',     leadTime: '6 wk', eventId: 'evt-2026-018', drafted: '4m ago', notes: 'Incumbent share of dual-source plan.' },
    // Recent live POs — different states so the system reads as messy real-world
    { id: 'PO-26-0417', supplier: 'NovaChem Polymers',   supplierId: 's-resin-2', qty: '180 t', value: 410_000,   state: 'Confirmed',   leadTime: '6 wk', eventId: 'evt-2026-016', drafted: '2d ago', notes: 'Ship date confirmed Jun 21.' },
    { id: 'PO-26-0416', supplier: 'Polymer Source Inc.', supplierId: 's-resin-1', qty: '120 t', value: 296_000,   state: 'Acknowledged',leadTime: '5 wk', eventId: 'evt-2026-016', drafted: '2d ago', notes: 'Supplier ack; mill slot pending.' },
    { id: 'PO-26-0414', supplier: 'Coppersmith & Sons',  supplierId: 's-cu-1',    qty: '60 t',  value: 504_000,   state: 'Sent',        leadTime: '4 wk', eventId: 'evt-2026-017', drafted: '5d ago', notes: 'Submitted to supplier portal; no ack yet (SLA 48h).' },
    { id: 'PO-26-0411', supplier: 'Arctic Gas & Specialty', supplierId: 's-ref-2', qty: '4,200 lb', value: 268_000, state: 'Back-ordered', leadTime: '7 wk', eventId: 'evt-2026-015', drafted: '6d ago', notes: 'Supplier reports R-454B allocation cut; offered partial (2,800 lb) in 5 wk.' },
    { id: 'PO-26-0408', supplier: 'CoolChem Distribution', supplierId: 's-ref-1', qty: '3,800 lb', value: 312_000, state: 'Declined',     leadTime: '—',   eventId: 'evt-2026-015', drafted: '8d ago', notes: 'Supplier declined: post-tariff repricing pending. Re-quote requested.' }
  ];

  // ===== Escalations queue =====
  // Things the agents can't confidently resolve.
  const escalations = [
    {
      id: 'esc-001',
      eventId: 'evt-2026-014',
      title: 'Corrugated B-flute — single-source dependency, no qualified substitute',
      reason: 'Midwest Corrugated is the only qualified supplier for B-flute in scope. Qualification of an alternate takes ~6 weeks; current contract reopens Aug 15.',
      recommended: 'Open RFQ + qualification track with Heartland Box Co. (lead 6 wk); negotiate 90-day price hold with incumbent in parallel.',
      band: { id: 'hold', label: 'HOLD · single-source', color: 'red' },
      confidence: 0.62,
      owner: 'CFO',
      raised: '4d ago',
      actions: ['Approve exception', 'Request qualification', 'Escalate to CFO']
    },
    {
      id: 'esc-002',
      eventId: 'evt-2026-015',
      title: 'R-454B refrigerant — supplier declined re-quote',
      reason: 'CoolChem Distribution declined PO-26-0408 pending post-tariff repricing. Arctic Gas back-ordered partial. No third qualified source within 4-week lead.',
      recommended: 'Approve emergency RFQ to two unqualified Mexican distributors (qual lead ~3 wk) and pull forward 6 weeks of stock at Arctic’s partial-allocation price.',
      band: { id: 'escalate', label: 'ESCALATE · no qualified alt', color: 'amber' },
      confidence: 0.71,
      owner: 'CFO',
      raised: '1d ago',
      actions: ['Approve exception', 'Request qualification', 'Escalate to CFO']
    },
    {
      id: 'esc-003',
      eventId: 'evt-2026-018',
      title: 'Cold-rolled steel — plan exceeds spend authority',
      reason: 'Dual-source plan totals $3.49M committed across two POs. This exceeds Procurement Manager auto-approve limit ($250K). CFO approval required before release.',
      recommended: 'Route to CFO for sign-off on the dual-source split; agents will not release POs until decision logged.',
      band: { id: 'escalate', label: 'ESCALATE · over authority', color: 'amber' },
      confidence: 0.86,
      owner: 'CFO',
      raised: 'Just now',
      actions: ['Approve exception', 'Approve with conditions', 'Reject']
    },
    {
      id: 'esc-004',
      eventId: 'evt-2026-013',
      title: 'Aluminum 6061-T6 — all options above margin floor',
      reason: 'Spot quotes from all three qualified mills are above the 12% margin-floor threshold set in policy. No path to in-policy commit this cycle.',
      recommended: 'Request a one-cycle margin-floor waiver from CFO; hedge 30% of next-quarter volume on Comex.',
      band: { id: 'hold', label: 'HOLD · margin floor', color: 'red' },
      confidence: 0.74,
      owner: 'CFO',
      raised: '9d ago',
      actions: ['Approve exception', 'Reject', 'Escalate to CFO']
    }
  ];

  // ===== Audit log =====
  // Per-event timeline of every agent assessment, sourcing rec, scenario, PO action, human approval.
  // Each row: ts, actor, action, confidence (if applicable), authority applied, eventId, detail.
  const auditLog = [
    // Active steel event
    { ts: '2026-06-01 19:08:24', eventId: 'evt-2026-018', actor: 'Demand Signal Agent',  action: 'Exposure assessed',           conf: 0.94, authority: 'Read-only',     detail: '22 open orders · 14 SKUs · 1,460 t committed weeks W25–W30.' },
    { ts: '2026-06-01 19:08:41', eventId: 'evt-2026-018', actor: 'Market Watch Agent',   action: 'Cost event quantified',       conf: 0.91, authority: 'Read-only',     detail: '+18% price · +3 wk lead slip · exposure $1.90M (full pass-through).' },
    { ts: '2026-06-01 19:08:58', eventId: 'evt-2026-018', actor: 'Sourcing Agent',       action: 'Alternates returned',         conf: 0.88, authority: 'Read-only',     detail: '3 candidates: Mill A (incumbent) · Mill B (qualified) · Pacific Steel Trading (needs qual).' },
    { ts: '2026-06-01 19:09:14', eventId: 'evt-2026-018', actor: 'Scenario Agent',       action: 'Scenarios modeled',           conf: 0.86, authority: 'Read-only',     detail: 'Stay -$1.90M · Switch -$0.95M (capacity overflow) · Dual 70/30 -$1.49M (recommended, $410K protected).' },
    { ts: '2026-06-01 19:09:32', eventId: 'evt-2026-018', actor: 'PO Orchestration Agent', action: 'POs drafted',                conf: 0.93, authority: 'Stage only',    detail: 'PO-26-0418 Mill B $2.31M · PO-26-0419 Mill A $1.18M. Total commit $3.49M.' },
    { ts: '2026-06-01 19:09:33', eventId: 'evt-2026-018', actor: 'Spend Authority',     action: 'Authority check',             conf: null, authority: 'CFO required',  detail: '$3.49M total exceeds Procurement Manager limit ($250K). Routed to CFO.' },

    // Copper event (Actioned)
    { ts: '2026-05-22 11:14:02', eventId: 'evt-2026-017', actor: 'Market Watch Agent',   action: 'Cost event quantified',       conf: 0.89, authority: 'Read-only',     detail: '+12% on LME 3-mo copper · exposure $840K.' },
    { ts: '2026-05-22 11:14:38', eventId: 'evt-2026-017', actor: 'Scenario Agent',       action: 'Scenarios modeled',           conf: 0.83, authority: 'Read-only',     detail: 'Dual-source 60/40 Coppersmith/Great Lakes — protects $186K.' },
    { ts: '2026-05-22 11:15:09', eventId: 'evt-2026-017', actor: 'PO Orchestration Agent', action: 'PO sent',                   conf: 0.91, authority: 'Auto-stage',    detail: 'PO-26-0414 Coppersmith $504K — over $250K limit, routed to CFO.' },
    { ts: '2026-05-22 13:02:55', eventId: 'evt-2026-017', actor: 'Mgr · R. Cole',         action: 'Approval logged',             conf: null, authority: 'Manager',       detail: 'Plan approved at 60/40 split. PO-26-0414 released.' },

    // ABS resin (Closed)
    { ts: '2026-05-14 09:22:11', eventId: 'evt-2026-016', actor: 'Market Watch Agent',   action: 'Lead-time slip detected',     conf: 0.92, authority: 'Read-only',     detail: 'ABS lead time +4 wk — exposure $520K.' },
    { ts: '2026-05-14 09:24:30', eventId: 'evt-2026-016', actor: 'PO Orchestration Agent', action: 'PO drafted',                conf: 0.94, authority: 'Auto-stage',    detail: 'PO-26-0417 NovaChem $410K, PO-26-0416 Polymer Source $296K. Total $706K, routed to CFO.' },
    { ts: '2026-05-14 14:00:01', eventId: 'evt-2026-016', actor: 'CFO · M. Tanaka',       action: 'Approval logged',             conf: null, authority: 'CFO',           detail: 'Dual-source approved. POs released.' },
    { ts: '2026-05-18 08:11:42', eventId: 'evt-2026-016', actor: 'NovaChem Polymers',    action: 'PO Confirmed',                conf: null, authority: 'Supplier',      detail: 'PO-26-0417 confirmed; ship date Jun 21.' },

    // Refrigerant (Actioned, messy)
    { ts: '2026-05-09 10:01:18', eventId: 'evt-2026-015', actor: 'Market Watch Agent',   action: 'Tariff change ingested',      conf: 0.95, authority: 'Read-only',     detail: 'R-454B tariff +22% landed effective Jul 1 — exposure $1.34M.' },
    { ts: '2026-05-25 16:45:00', eventId: 'evt-2026-015', actor: 'CoolChem Distribution',action: 'PO Declined',                 conf: null, authority: 'Supplier',      detail: 'PO-26-0408 declined pending repricing.' },
    { ts: '2026-05-26 09:30:00', eventId: 'evt-2026-015', actor: 'Sourcing Agent',       action: 'Alternate re-pulled',         conf: 0.78, authority: 'Read-only',     detail: 'Pivoted to Arctic Gas & Specialty; PO-26-0411 issued.' },
    { ts: '2026-05-30 14:20:00', eventId: 'evt-2026-015', actor: 'Arctic Gas & Specialty', action: 'PO Back-ordered',           conf: null, authority: 'Supplier',      detail: 'Allocation cut; partial (2,800 lb) offered in 5 wk. Escalation esc-002 raised.' },

    // Packaging (Assessed)
    { ts: '2026-05-02 08:00:00', eventId: 'evt-2026-014', actor: 'Sourcing Agent',       action: 'Single-source flagged',       conf: 0.69, authority: 'Read-only',     detail: 'Midwest Corrugated is sole qualified B-flute supplier. Escalation esc-001 raised.' }
  ];

  return {
    costEvents,
    suppliers,
    affectedSkus,
    demandTimeline,
    agents,
    initialActivity,
    reports,
    activeRun,
    spendTiers,
    tierFor,
    automationRules,
    bandFor,
    purchaseOrders,
    escalations,
    auditLog
  };
})();
