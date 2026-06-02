// Shared shell + utilities

(function () {
  const PAGES = [
    { id: 'situation',   label: 'Situation Room', href: 'index.html' },
    { id: 'events',      label: 'Cost Events',    href: 'events.html' },
    { id: 'suppliers',   label: 'Suppliers',      href: 'suppliers.html' },
    { id: 'escalations', label: 'Escalations',    href: 'escalations.html' },
    { id: 'audit',       label: 'Audit Log',      href: 'audit.html' },
    { id: 'reports',     label: 'Reports',        href: 'reports.html' }
  ];

  window.SG = {
    fmt: {
      money(v) {
        if (v == null) return '—';
        const abs = Math.abs(v);
        if (abs >= 1_000_000) return '$' + (v / 1_000_000).toFixed(2) + 'M';
        if (abs >= 1_000) return '$' + (v / 1_000).toFixed(0) + 'K';
        return '$' + v.toFixed(0);
      },
      moneyFull(v) {
        if (v == null) return '—';
        return '$' + Math.round(v).toLocaleString('en-US');
      },
      pct(v, digits = 0) { return (v * 100).toFixed(digits) + '%'; },
      date(d) {
        const dt = new Date(d);
        return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
      }
    },
    renderNav(activeId) {
      const html = `
        <a href="index.html" class="wordmark" aria-label="SourceGuard home">
          <svg class="wordmark-mark" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M2 6 L11 2 L20 6 L20 13 C20 17.5 16 19.5 11 21 C6 19.5 2 17.5 2 13 Z"
                  stroke="#1E2A33" stroke-width="1.6" stroke-linejoin="round"/>
            <path d="M7 11 L10.2 14 L15.5 8.5" stroke="#6FB7BC" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          SourceGuard
        </a>
        <div class="nav-sections">
          ${PAGES.map(p => {
            let badge = '';
            if (p.id === 'escalations' && window.SG_DATA && SG_DATA.escalations) {
              badge = ` <span class="nav-badge">${SG_DATA.escalations.length}</span>`;
            }
            return `<a href="${p.href}" class="nav-link ${p.id === activeId ? 'active' : ''}">${p.label}${badge}</a>`;
          }).join('')}
        </div>
        <div class="nav-meta">
          <span><span class="live-dot"></span> Live</span>
          <span id="nav-clock">—</span>
        </div>
      `;
      const nav = document.createElement('nav');
      nav.className = 'nav';
      nav.innerHTML = html;
      document.body.insertBefore(nav, document.body.firstChild);

      const clock = nav.querySelector('#nav-clock');
      const tick = () => {
        const now = new Date();
        clock.textContent = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }) + ' CDT';
      };
      tick();
      setInterval(tick, 30_000);
    },

    // Activity log bar — rendered above page content's footer area
    renderActivityBar() {
      const bar = document.createElement('div');
      bar.className = 'activity-bar';
      bar.id = 'activity-bar';
      bar.innerHTML = `
        <button class="activity-toggle" id="activity-toggle">
          <span><span class="chev">›</span> &nbsp; Activity history <span id="activity-count" class="mono" style="color:var(--text-soft); margin-left:8px;">${SG_DATA.initialActivity.length} entries</span></span>
          <span class="mono" style="font-size:10.5px;">All events · All agents</span>
        </button>
        <div class="activity-feed" id="activity-feed"></div>
      `;
      document.body.appendChild(bar);

      const feed = bar.querySelector('#activity-feed');
      const refresh = () => {
        feed.innerHTML = SG_DATA.initialActivity.map(it => `
          <div class="activity-item">
            <span class="ts">${it.ts}</span>
            <span class="ag">${it.ag}</span>
            <span class="msg">${it.text}</span>
          </div>
        `).join('');
        bar.querySelector('#activity-count').textContent = SG_DATA.initialActivity.length + ' entries';
      };
      refresh();
      window.SG.refreshActivity = refresh;

      bar.querySelector('#activity-toggle').addEventListener('click', () => {
        bar.classList.toggle('open');
      });
    },

    pushActivity(entry) {
      SG_DATA.initialActivity.unshift(entry);
      if (window.SG.refreshActivity) window.SG.refreshActivity();
    },

    toast(text) {
      let el = document.getElementById('sg-toast');
      if (!el) {
        el = document.createElement('div');
        el.id = 'sg-toast';
        el.className = 'toast';
        document.body.appendChild(el);
      }
      el.innerHTML = `<span class="ti">✓</span><span>${text}</span>`;
      el.classList.add('show');
      clearTimeout(window._toastT);
      window._toastT = setTimeout(() => el.classList.remove('show'), 2800);
    },

    // Agent detail modal — used across pages
    openAgentDetail(agent) {
      const m = document.getElementById('agent-modal') || createAgentModal();
      m.querySelector('.modal-title').textContent = agent.name + ' Agent';
      m.querySelector('#am-role').textContent = agent.role;
      m.querySelector('#am-math').innerHTML = agent.math
        .split('\n').map(line => {
          const [k, ...rest] = line.split('=');
          if (rest.length === 0) return `<span class="v">${line}</span>`;
          const v = rest.join('=');
          let cls = 'v';
          if (/-\$|\+3|risk/.test(v)) cls = 'v';
          if (/protected|pass|100%/.test(v)) cls = 'pos';
          if (/-\$/.test(v)) cls = 'neg';
          return `<span class="k">${k}=</span><span class="${cls}">${v}</span>`;
        }).join('\n');
      m.querySelector('#am-conf-fill').style.width = (agent.confidence * 100) + '%';
      m.querySelector('#am-conf-num').textContent = Math.round(agent.confidence * 100) + '%';
      m.querySelector('#am-handoff').innerHTML = `
        <span class="mono" style="color:var(--text-soft); font-size:11px;">HANDOFF</span>
        <span>${agent.name}</span><span class="arrow">→</span><span><b>${agent.handoff}</b></span>
      `;
      m.querySelector('#am-logs').innerHTML = agent.logs.map(l =>
        `<div class="agent-log" style="padding-left:0; margin-bottom:6px;"><div class="log-line">${l}</div></div>`
      ).join('');
      m.classList.add('open');
    }
  };

  function createAgentModal() {
    const m = document.createElement('div');
    m.className = 'modal-backdrop';
    m.id = 'agent-modal';
    m.innerHTML = `
      <div class="modal">
        <div class="modal-head">
          <div class="modal-title">Agent</div>
          <button class="modal-close" aria-label="Close">×</button>
        </div>
        <div class="modal-body">
          <div class="reason-section">
            <div class="reason-label">Role</div>
            <div class="reason-text" id="am-role"></div>
          </div>
          <div class="reason-section">
            <div class="reason-label">Recent activity</div>
            <div id="am-logs"></div>
          </div>
          <div class="reason-section">
            <div class="reason-label">Signal &amp; exposure math</div>
            <div class="reason-math" id="am-math"></div>
          </div>
          <div class="reason-section">
            <div class="reason-label">Confidence</div>
            <div class="confidence-num"><span>Model agreement</span><span id="am-conf-num">—</span></div>
            <div class="confidence-bar"><div class="confidence-fill" id="am-conf-fill" style="width:0"></div></div>
          </div>
          <div class="reason-section">
            <div class="reason-label">Next handoff</div>
            <div class="handoff-row" id="am-handoff"></div>
          </div>
        </div>
        <div class="modal-foot">
          <button class="btn btn-ghost" id="am-cancel">Close</button>
        </div>
      </div>
    `;
    document.body.appendChild(m);
    const close = () => m.classList.remove('open');
    m.querySelector('.modal-close').addEventListener('click', close);
    m.querySelector('#am-cancel').addEventListener('click', close);
    m.addEventListener('click', (e) => { if (e.target === m) close(); });
    return m;
  }
})();
