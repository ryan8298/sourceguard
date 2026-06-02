# SourceGuard

A procurement situation-room demo: cost-event triage, sourcing, scenario modeling, spend-authority controls, supplier-response tracking, escalations, and an exportable audit log — all client-side with mock data.

## Pages
- **Situation Room** — live agent run, alternatives & scenarios, dual-source approval modal, automation rules, PO lifecycle
- **Cost Events** — worklist of detected cost-input changes
- **Suppliers** — supplier registry with qualification status
- **Escalations** — decisions the agents won't make on their own
- **Audit Log** — per-event filterable log with CSV export
- **Reports** — margin protection, agent run history, exposure charts

## Stack
Plain HTML, CSS, and vanilla JavaScript. No build step. No backend. Open `index.html` in a browser.

## Local preview
```bash
python3 -m http.server 8765
# open http://localhost:8765/index.html
```
