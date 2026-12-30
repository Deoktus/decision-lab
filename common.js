// Shared navigation, toast, and small utility helpers for Decision Lab.
(function () {
  const LABS = [
    { id: 'home', href: 'index.html', label: '홈' },
    { id: 'game', href: '01-game-theory.html', label: '01 게임이론' },
    { id: 'calibration', href: '02-calibration.html', label: '02 판단 보정' },
    { id: 'argument', href: '03-argument-map.html', label: '03 논증 지도' },
    { id: 'monte', href: '04-monte-carlo.html', label: '04 몬테카를로' },
    { id: 'matrix', href: '05-decision-matrix.html', label: '05 결정 매트릭스' },
  ];

  window.renderNav = function renderNav(activeId) {
    const header = document.createElement('header');
    header.className = 'topbar';
    header.innerHTML = `
      <div class="topbar-inner">
        <a class="brand" href="index.html">
          <span class="brand-mark">思</span>
          <span>의사결정 실험실</span>
        </a>
        <nav class="nav-links" aria-label="실험 메뉴">
          ${LABS.map(
            (l) =>
              `<a class="nav-link ${l.id === activeId ? 'active' : ''}" href="${l.href}">${l.label}</a>`
          ).join('')}
        </nav>
      </div>
    `;
    document.body.prepend(header);
  };

  window.toast = function toast(msg) {
    let el = document.getElementById('lab-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'lab-toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  window.escapeHtml = function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  window.downloadJson = function downloadJson(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  window.svgEl = function svgEl(tag, attrs, text) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (const [k, v] of Object.entries(attrs)) {
        el.setAttribute(k, String(v));
      }
    }
    if (text !== undefined) el.textContent = text;
    return el;
  };
})();
