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

  return {
    costEvents,
    suppliers,
    affectedSkus,
    demandTimeline,
    agents,
    initialActivity,
    reports,
    activeRun
  };
})();
