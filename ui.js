// ui.js — Interfaz: filas de entrada, tabla, métricas y procedimiento

const fmt = n => parseFloat(n.toFixed(4));

// ── FILAS DE ENTRADA ──────────────────────────────────────────────

function addRow() {
  const container = document.getElementById('rows-container');
  const idx = container.children.length + 1;
  const div = document.createElement('div');
  div.className = 'input-row';
  div.innerHTML = `
    <label>#${idx}</label>
    <input type="number" step="any" placeholder="X${idx}" class="inp-x">
    <input type="number" step="any" placeholder="Y${idx}" class="inp-y">
  `;
  container.appendChild(div);
}

function removeRow() {
  const container = document.getElementById('rows-container');
  if (container.children.length > 2) container.lastChild.remove();
}

// ── CALCULAR ──────────────────────────────────────────────────────

function calcular() {
  const xs = [...document.querySelectorAll('.inp-x')].map(i => parseFloat(i.value));
  const ys = [...document.querySelectorAll('.inp-y')].map(i => parseFloat(i.value));

  if (xs.some(isNaN) || ys.some(isNaN)) {
    alert('Por favor completa todos los campos con números válidos.');
    return;
  }

  const res = calcularCorrelacion(xs, ys);
  renderTabla(xs, ys, res);
  renderMetricas(res);
  renderProcedimiento(xs, ys, res);
  renderResultadoFinal(res);

  document.getElementById('table-section').classList.remove('hidden');
  document.getElementById('results-section').classList.remove('hidden');
}

// ── TABLA COMPLETA ────────────────────────────────────────────────

function renderTabla(xs, ys, res) {
  const tbody = document.getElementById('table-body');
  const tfoot = document.getElementById('table-foot');

  tbody.innerHTML = xs.map((x, i) => `
    <tr>
      <td>${fmt(x)}</td>
      <td>${fmt(ys[i])}</td>
      <td>${fmt(x * ys[i])}</td>
      <td>${fmt(x * x)}</td>
      <td>${fmt(ys[i] * ys[i])}</td>
    </tr>
  `).join('');

  tfoot.innerHTML = `
    <tr>
      <td>Σ = ${fmt(res.sumX)}</td>
      <td>Σ = ${fmt(res.sumY)}</td>
      <td>Σ = ${fmt(res.sumXY)}</td>
      <td>Σ = ${fmt(res.sumX2)}</td>
      <td>Σ = ${fmt(res.sumY2)}</td>
    </tr>
    <tr>
      <td>x̄ = ${fmt(res.mx)}</td>
      <td>ȳ = ${fmt(res.my)}</td>
      <td>n = ${res.n}</td>
      <td>x̄² = ${fmt(res.mx**2)}</td>
      <td>ȳ² = ${fmt(res.my**2)}</td>
    </tr>
  `;
}

// ── MÉTRICAS ──────────────────────────────────────────────────────

function renderMetricas(res) {
  const items = [
    { label: 'x̄ (Media X)',   value: fmt(res.mx),  cls: 'm-x'   },
    { label: 'ȳ (Media Y)',   value: fmt(res.my),  cls: 'm-y'   },
    { label: 'x̄²',           value: fmt(res.mx**2), cls: 'm-x2' },
    { label: 'ȳ²',           value: fmt(res.my**2), cls: 'm-y2' },
    { label: 'Sxy',          value: fmt(res.sxy), cls: 'm-sxy'  },
    { label: 'Sx',           value: fmt(res.sx),  cls: 'm-sx'   },
    { label: 'Sy',           value: fmt(res.sy),  cls: 'm-sy'   },
    { label: 'r',            value: fmt(res.r),   cls: 'm-r'    },
  ];

  document.getElementById('metrics-grid').innerHTML = items.map(it => `
    <div class="metric-box ${it.cls}">
      <div class="label">${it.label}</div>
      <div class="value">${it.value}</div>
    </div>
  `).join('');
}

// ── PROCEDIMIENTO ─────────────────────────────────────────────────

function renderProcedimiento(xs, ys, res) {
  const { n, sumXY, sumX2, sumY2, mx, my, sxy, sx, sy, r } = res;

  document.getElementById('procedimiento').innerHTML = `
    <h3>PASO 1 — Medias</h3>
    <p>x̄ = ΣX / n = <span class="formula">${fmt(res.sumX)} / ${n}</span> = <span class="step-result">${fmt(mx)}</span></p>
    <p>ȳ = ΣY / n = <span class="formula">${fmt(res.sumY)} / ${n}</span> = <span class="step-result">${fmt(my)}</span></p>

    <h3>PASO 2 — Covarianza Sxy</h3>
    <p>Sxy = ΣXY/n − x̄·ȳ</p>
    <p>Sxy = <span class="formula">${fmt(sumXY)}/${n} − ${fmt(mx)}·${fmt(my)}</span></p>
    <p>Sxy = <span class="formula">${fmt(sumXY/n)} − ${fmt(mx*my)}</span> = <span class="step-result">${fmt(sxy)}</span></p>

    <h3>PASO 3 — Desviación estándar Sx</h3>
    <p>Sx = √( ΣX²/n − x̄² )</p>
    <p>Sx = √( <span class="formula">${fmt(sumX2)}/${n} − ${fmt(mx**2)}</span> )</p>
    <p>Sx = √<span class="formula">${fmt(sumX2/n - mx**2)}</span> = <span class="step-result">${fmt(sx)}</span></p>

    <h3>PASO 4 — Desviación estándar Sy</h3>
    <p>Sy = √( ΣY²/n − ȳ² )</p>
    <p>Sy = √( <span class="formula">${fmt(sumY2)}/${n} − ${fmt(my**2)}</span> )</p>
    <p>Sy = √<span class="formula">${fmt(sumY2/n - my**2)}</span> = <span class="step-result">${fmt(sy)}</span></p>

    <h3>PASO 5 — Coeficiente r</h3>
    <p>r = Sxy / (Sx · Sy)</p>
    <p>r = <span class="formula">${fmt(sxy)} / (${fmt(sx)} · ${fmt(sy)})</span></p>
    <p>r = <span class="formula">${fmt(sxy)} / ${fmt(sx*sy)}</span> = <span class="step-result">${fmt(r)}</span></p>
  `;
}

// ── RESULTADO FINAL ───────────────────────────────────────────────

function renderResultadoFinal(res) {
  const tipo = tipoDeCorrelacion(res.r);
  document.getElementById('result-final').innerHTML = `
    <div class="r-valor">r = ${fmt(res.r)}</div>
    <div class="r-tipo">⟶ ${tipo}</div>
  `;
}

// ── TOGGLE PROCEDIMIENTO ──────────────────────────────────────────

function toggleProcedimiento() {
  const proc = document.getElementById('procedimiento');
  const btn  = document.getElementById('toggle-btn');
  const hidden = proc.classList.toggle('hidden');
  btn.textContent = hidden ? '📋 Ver procedimiento paso a paso' : '🔼 Ocultar procedimiento';
}

// ── INICIO: Crear 5 filas por defecto ─────────────────────────────

(function init() {
  for (let i = 0; i < 5; i++) addRow();
})();
