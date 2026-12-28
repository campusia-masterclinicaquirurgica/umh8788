/* ══ umh8788 · los ocho simuladores. Dibujos en SVG a mano; los cálculos salen de src/nucleo.js ══ */
const SIM = {};
const CL = {rojo: '#BD2A34', rosa: '#E7A9AD', azul: '#1D6A9C', verde: '#2B7157', ambar: '#A66A00', gris: '#5F5759', tinta: '#1F1B1C', claro: '#E9E2E1', morado: '#6A4C93'};
const r1 = v => Math.round(v * 10) / 10;
const esc1 = (lo, hi, a, b) => v => a + (v - lo) / (hi - lo) * (b - a);
const dec = (v, d = 2) => isFinite(v) ? v.toLocaleString(locale(), {minimumFractionDigits: d, maximumFractionDigits: d}) : '∞';
const por = (v, d = 1) => dec(v * 100, d) + ' %';
const pval = p => p < 0.001 ? '< ' + dec(0.001, 3) : dec(p, 3);
const lectura = pares => `<div class="fa-read">${pares.map(([k, v]) => `<div><small>${esc(k)}</small><b>${v}</b></div>`).join('')}</div>`;
const sl = (id, k, v, min, max, step, lbl, unidad = '') => `<label>${esc(lbl)} <output id="o-${id}-${k}">${fmtN(v)} ${unidad}</output><input type="range" data-k="${k}" min="${min}" max="${max}" step="${step}" value="${v}" aria-label="${esc(lbl)}"></label>`;
const segB = (k, ops, val, et = '') => `<div class="seg" role="group"${et ? ` aria-label="${esc(et)}"` : ''}>${ops.map(([v, txt]) => `<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${String(val) === String(v)}">${esc(txt)}</button>`).join('')}</div>`;
const svgT = (w, h, tit, dentro) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(tit)}"><title>${esc(tit)}</title>${dentro}</svg>`;
/* enlaza controles: los deslizadores repintan solo lo calculado; los botones, todo el simulador */
function enlaza(id, box, recalcula) {
  const Sm = lab(id).sim;
  box.querySelectorAll('input[type=range][data-k]').forEach(i => i.oninput = () => { Sm[i.dataset.k] = +i.value; recalcula(); experimento(id); });
  box.querySelectorAll('button[data-k][data-v]').forEach(b => b.onclick = () => { const {k, v} = b.dataset; Sm[k] = isNaN(+v) ? v : +v; experimento(id); pintaSim(id); const q = $('sim-' + id).querySelector(`[data-k="${k}"][data-v="${v}"]`); if (q) q.focus({preventScroll: true}); });
}
const salida = (id, k, v, u = '') => { const o = $('o-' + id + '-' + k); if (o) o.textContent = (typeof v === 'string' ? v : fmtN(v)) + (u ? ' ' + u : ''); };
const ini = (Sm, o) => { Object.keys(o).forEach(k => { if (Sm[k] === undefined) Sm[k] = o[k]; }); return Sm; };

const barra = (v, c, et) => `<div class="fa-bar" style="--c:${c}" role="img" aria-label="${esc(et + ': ' + por(v, 0))}"><span style="width:${Math.max(0.5, v * 100)}%"></span></div>`;
const sn = () => [[1, t('sí')], [0, t('no')]];
const fila = (Sm, et, k, ops) => `<div class="fa-ctl"><span>${esc(et)}</span>${segB(k, ops, Sm[k], et)}</div>`;
const big = (c, txt, id = '') => `<div class="fa-big" style="--c:${c}"${id ? ` id="${id}"` : ''} aria-live="polite">${esc(txt)}</div>`;

/* 1 · Child-Pugh y MELD */
SIM.funcion = {pinta(box) {
  const F = LABS.funcion, Sm = ini(lab('funcion').sim, {bili: 1.8, alb: 3.2, inr: 1.4, creat: 1, ascitis: 1, ence: 0});
  box.innerHTML = `<h3>${ico('scale')} ${esc(t('Analítica y clínica'))}</h3><div class="fa-ctl">${sl('funcion', 'bili', Sm.bili, 0.3, 10, 0.1, t('Bilirrubina'), 'mg/dL')}</div><div class="fa-ctl">${sl('funcion', 'alb', Sm.alb, 1.5, 5, 0.1, t('Albúmina'), 'g/dL')}</div>
    <div class="fa-ctl">${sl('funcion', 'inr', Sm.inr, 0.8, 4, 0.1, 'INR')}</div><div class="fa-ctl">${sl('funcion', 'creat', Sm.creat, 0.4, 5, 0.1, t('Creatinina'), 'mg/dL')}</div>
    ${fila(Sm, t('Ascitis'), 'ascitis', [0, 1, 2].map(g => [g, L(F.grado[g])]))}${fila(Sm, t('Encefalopatía'), 'ence', [0, 1, 2].map(g => [g, L(F.grado[g])]))}<div id="fu-out" aria-live="polite"></div>`;
  const pinta = () => { const c = childPugh(Sm), m = meld(Sm);
    $('fu-out').innerHTML = `${big(c.clase === 'C' ? CL.rojo : c.clase === 'B' ? '#865300' : CL.verde, t('{0} puntos', c.p) + ' · ' + L(F.clase[c.clase]))}${lectura([['MELD', String(m)]])}`; };
  enlaza('funcion', box, () => { [['bili', 'mg/dL'], ['alb', 'g/dL'], ['inr', ''], ['creat', 'mg/dL']].forEach(([k, u]) => salida('funcion', k, Sm[k], u)); pinta(); }); pinta();
}};

/* 2 · BCLC */
SIM.bclc = {pinta(box) {
  const B = LABS.bclc, Sm = ini(lab('bclc').sim, {n: 1, tam: 4, ps: 0, child: 'A', invasion: 0, extra: 0});
  box.innerHTML = `<h3>${ico('layers')} ${esc(t('Tumor, hígado y paciente'))}</h3><div class="fa-ctl">${sl('bclc', 'n', Sm.n, 1, 8, 1, t('Número de nódulos'))}</div><div class="fa-ctl">${sl('bclc', 'tam', Sm.tam, 0.5, 15, 0.5, t('Tamaño del mayor'), 'cm')}</div>
    ${fila(Sm, t('Invasión portal'), 'invasion', sn())}${fila(Sm, t('Diseminación extrahepática'), 'extra', sn())}${fila(Sm, 'ECOG', 'ps', [0, 1, 2, 3, 4].map(x => [x, String(x)]))}${fila(Sm, 'Child-Pugh', 'child', ['A', 'B', 'C'].map(x => [x, x]))}<div id="bc-out" aria-live="polite"></div><p class="help">${esc(L(B.nota))}</p>`;
  const pinta = () => { const e = bclc({...Sm, invasion: !!Sm.invasion, extra: !!Sm.extra});
    $('bc-out').innerHTML = `${big(e === 'D' || e === 'C' ? CL.rojo : e === 'B' ? '#865300' : CL.verde, L(B.est[e]))}<div class="fa-fb ok">${esc(L(B.tto[e]))}</div>`; };
  enlaza('bclc', box, () => { salida('bclc', 'n', Sm.n); salida('bclc', 'tam', Sm.tam, 'cm'); pinta(); }); pinta();
}};

/* 3 · Milán y up-to-seven */
SIM.milan = {pinta(box) {
  const M = LABS.milan, Sm = ini(lab('milan').sim, {n: 2, tam: 3.5, invasion: 0});
  box.innerHTML = `<h3>${ico('route')} ${esc(t('Carga tumoral'))}</h3><div class="fa-ctl">${sl('milan', 'n', Sm.n, 1, 8, 1, t('Número de nódulos'))}</div><div class="fa-ctl">${sl('milan', 'tam', Sm.tam, 0.5, 10, 0.5, t('Tamaño del mayor'), 'cm')}</div>${fila(Sm, t('Invasión vascular'), 'invasion', sn())}<div id="mi-out" aria-live="polite"></div>`;
  const pinta = () => { const o = {...Sm, invasion: !!Sm.invasion}, k = milan(o) ? 'dentro' : upToSeven(o) ? 'up7' : 'fuera';
    $('mi-out').innerHTML = `${lectura([[t('Número + tamaño del mayor'), dec(Sm.n + Sm.tam, 1)]])}${big(k === 'dentro' ? CL.verde : k === 'up7' ? '#865300' : CL.rojo, L(M.res[k]))}`; };
  enlaza('milan', box, () => { salida('milan', 'n', Sm.n); salida('milan', 'tam', Sm.tam, 'cm'); pinta(); }); pinta();
}};

/* 4 · remanente hepático */
SIM.remanente = {pinta(box) {
  const R = LABS.remanente, Sm = ini(lab('remanente').sim, {talla: 170, peso: 75, flr: 400, estado: 'sano'});
  box.innerHTML = `<h3>${ico('chart')} ${esc(t('Volumen y remanente'))}</h3><div class="fa-ctl">${sl('remanente', 'talla', Sm.talla, 140, 200, 1, t('Talla'), 'cm')}</div><div class="fa-ctl">${sl('remanente', 'peso', Sm.peso, 40, 130, 1, t('Peso'), 'kg')}</div>
    <div class="fa-ctl">${sl('remanente', 'flr', Sm.flr, 100, 1200, 10, t('Volumen del remanente (TC)'), 'mL')}</div>${fila(Sm, t('Estado del hígado'), 'estado', Object.keys(R.estado).map(k => [k, L(R.estado[k])]))}<div id="re-out" aria-live="polite"></div>`;
  const pinta = () => { const sc = scMosteller(Sm.talla, Sm.peso), v = vhtEst(sc), p = pctRemanente(Sm.flr, v), u = UMBRAL_FLR[Sm.estado], ok = p >= u, W = 460, H = 60, X = esc1(0, 60, 20, W - 20);
    const dib = `<rect x="${X(0)}" y="20" width="${X(Math.min(p, 60)) - X(0)}" height="18" fill="${ok ? CL.verde : CL.rojo}"/><line x1="${X(u)}" x2="${X(u)}" y1="12" y2="46" stroke="${CL.tinta}" stroke-dasharray="3 2"/><text x="${X(u)}" y="58" font-size="11" text-anchor="middle" fill="${CL.gris}">${u} %</text>`;
    $('re-out').innerHTML = `${lectura([[t('Superficie corporal'), dec(sc, 2) + ' m²'], [t('Volumen total estandarizado'), dec(v, 0) + ' mL'], [t('Remanente'), dec(p, 1) + ' %']])}<div class="fa-fig">${svgT(W, H, t('Remanente frente al umbral'), dib)}</div>${big(ok ? CL.verde : CL.rojo, ok ? t('Remanente suficiente') : t('Insuficiente: valorar embolización portal o resección en dos tiempos'))}`; };
  enlaza('remanente', box, () => { salida('remanente', 'talla', Sm.talla, 'cm'); salida('remanente', 'peso', Sm.peso, 'kg'); salida('remanente', 'flr', Sm.flr, 'mL'); pinta(); }); pinta();
}};

/* 5 · Fong */
SIM.fong = {pinta(box) {
  const F = LABS.fong, Sm = ini(lab('fong').sim, {ganglios: 1, intervalo: 0, numero: 1, cea: 0, tamano: 0});
  const v = FONG.filter(k => Sm[k]).length;
  box.innerHTML = `<h3>${ico('target')} ${esc(t('Factores de Fong'))}</h3>${FONG.map(k => fila(Sm, cap(L(F.fac[k])), k, sn())).join('')}${big(v >= 3 ? CL.rojo : CL.verde, t('Puntuación {0}', v) + ' · ' + L(v >= 3 ? F.riesgo.alto : F.riesgo.bajo))}
    <p class="help">${esc(t('Predice el riesgo de recidiva tras la resección; no contraindica la cirugía por sí sola.'))}</p>`;
  enlaza('fong', box, () => {});
}};

/* 6 · resecabilidad del páncreas */
SIM.resec = {pinta(box) {
  const R = LABS.resec, Sm = ini(lab('resec').sim, {art: 'menos180', ven: 'no'}), k = resecPanc(Sm);
  box.innerHTML = `<h3>${ico('help')} ${esc(t('Contacto vascular en la TC'))}</h3>${fila(Sm, t('Arteria mesentérica superior o tronco celíaco'), 'art', Object.keys(R.art).map(x => [x, L(R.art[x])]))}${fila(Sm, t('Vena mesentérica superior o porta'), 'ven', Object.keys(R.ven).map(x => [x, L(R.ven[x])]))}
    ${big(k === 'la' ? CL.rojo : k === 'br' ? '#865300' : CL.verde, L(R.grupo[k]))}<div class="fa-fb ok">${esc(L(R.trata[k]))}</div><p class="help">${esc(t('Clasificación anatómica simplificada; el consenso añade criterios biológicos (CA 19-9) y del estado general.'))}</p>`;
  enlaza('resec', box, () => {});
}};

/* 7 · NMPI */
SIM.nmpi = {pinta(box) {
  const N = LABS.nmpi, Sm = ini(lab('nmpi').sim, {ictericia: 0, nodulo: 0, conducto: 4, tam: 2.5, paredes: 0, cambio: 0, adenopatias: 0, ca199: 0, crec: 0, pancreatitis: 0});
  box.innerHTML = `<h3>${ico('users')} ${esc(t('Hallazgos'))}</h3><div class="fa-ctl">${sl('nmpi', 'tam', Sm.tam, 0.5, 6, 0.1, t('Tamaño del quiste'), 'cm')}</div><div class="fa-ctl">${sl('nmpi', 'conducto', Sm.conducto, 1, 15, 1, t('Conducto pancreático principal'), 'mm')}</div>
    <div class="fa-ctl">${sl('nmpi', 'nodulo', Sm.nodulo, 0, 12, 1, t('Nódulo mural captante'), 'mm')}</div><div class="fa-ctl">${sl('nmpi', 'crec', Sm.crec, 0, 12, 1, t('Crecimiento en 2 años'), 'mm')}</div>
    ${['ictericia', 'paredes', 'cambio', 'adenopatias', 'ca199', 'pancreatitis'].map(k => fila(Sm, cap(L(N.hall[k])), k, sn())).join('')}<div id="nm-out" aria-live="polite"></div>`;
  const pinta = () => { const x = nmpi({...Sm, ictericia: !!Sm.ictericia, paredes: !!Sm.paredes, cambio: !!Sm.cambio, adenopatias: !!Sm.adenopatias, ca199: !!Sm.ca199, pancreatitis: !!Sm.pancreatitis});
    const li = (ks, tit) => ks.length ? `<p><b>${esc(tit)}</b></p><ul class="fa-tareas">${ks.map(k => `<li>${esc(cap(L(N.hall[k])))}</li>`).join('')}</ul>` : '';
    $('nm-out').innerHTML = `${big(x.conducta === 'cirugia' ? CL.rojo : x.conducta === 'eus' ? '#865300' : CL.verde, L(N.cond[x.conducta]))}${li(x.alto, L(N.tipo.alto))}${li(x.preoc, L(N.tipo.preoc))}`; };
  enlaza('nmpi', box, () => { salida('nmpi', 'tam', Sm.tam, 'cm'); ['conducto', 'nodulo', 'crec'].forEach(k => salida('nmpi', k, Sm[k], 'mm')); pinta(); }); pinta();
}};

/* 8 · Bismuth-Corlette */
SIM.bismuth = {pinta(box) {
  const B = LABS.bismuth, Sm = ini(lab('bismuth').sim, {conf: 1, dcho: 0, izq: 0}), k = bismuth({conf: !!Sm.conf, dcho: !!Sm.dcho, izq: !!Sm.izq});
  const W = 300, H = 170, c = (on) => on ? CL.rojo : CL.claro;
  const dib = `<path d="M150 160 L150 95" stroke="${c(true)}" stroke-width="14" fill="none"/><path d="M150 95 L150 80" stroke="${c(Sm.conf)}" stroke-width="14"/><path d="M150 80 L90 30" stroke="${c(Sm.conf && Sm.dcho)}" stroke-width="12" fill="none"/><path d="M150 80 L210 30" stroke="${c(Sm.conf && Sm.izq)}" stroke-width="12" fill="none"/>
    <text x="70" y="22" font-size="12" fill="${CL.tinta}">${esc(t('derecho'))}</text><text x="200" y="22" font-size="12" fill="${CL.tinta}">${esc(t('izquierdo'))}</text><text x="160" y="140" font-size="12" fill="${CL.tinta}">${esc(t('colédoco'))}</text>`;
  box.innerHTML = `<h3>${ico('layers')} ${esc(t('Extensión del tumor'))}</h3>${fila(Sm, t('Alcanza la confluencia'), 'conf', sn())}${Sm.conf ? fila(Sm, t('Conducto hepático derecho'), 'dcho', sn()) + fila(Sm, t('Conducto hepático izquierdo'), 'izq', sn()) : ''}
    <div class="fa-fig">${svgT(W, H, t('Vía biliar hiliar: en rojo, la extensión del tumor'), dib)}</div>${big(k === 'IV' ? CL.rojo : CL.azul, L(B.tipo[k]) + ' · ' + L(B.tipoD[k]))}`;
  enlaza('bismuth', box, () => {});
}};
