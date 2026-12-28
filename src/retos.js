/* ══ Retos de los 8 laboratorios de umh8788: se GENERAN y se CORRIGEN por código (lógica pura, sin DOM; se prueba en Node: tests/retos_test.cjs).
   Un reto guarda DATOS, no frases: el enunciado es una referencia a LABS[lab].retos[plantilla] y sus huecos ({0}, {1}…) son números,
   textos {es,en,pt} o plantillas anidadas {t, a}. La interfaz lo traduce al pintar, en el idioma del momento.
   Misma semilla → mismo reto (el profesorado puede reproducir cualquier variante). ══ */

/* semilla a partir de un texto (FNV-1a de 32 bits) */
function hashStr(s) { let h = 0x811c9dc5; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
const elige = (r, a) => a[Math.floor(r() * a.length)];
function mezcla(a, r) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; }
/* opción múltiple: la correcta y los distractores, mezclados; devuelve {opc, ok} */
function om(r, buena, malas) { const o = mezcla([buena, ...malas], r); return {opc: o, ok: o.indexOf(buena)}; }
const entre = (r, a, b, paso = 1) => a + Math.floor(r() * (Math.floor((b - a) / paso) + 1)) * paso;

/* formato de números dentro de los retos: cadenas ya con la coma o el punto de cada idioma, para que la interfaz no redondee */
const fx = (x, d = 1) => { const s = Number(x).toFixed(d); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };
const nfr = (x, d = 1) => Math.abs(x - Math.round(x)) < 1e-9 ? Math.round(x) : fx(x, d);
const num2 = x => { const s = String(+Number(x).toPrecision(6)); return {es: s.replace('.', ','), en: s, pt: s.replace('.', ',')}; };

/* plantillas de post-test de cada laboratorio (la «pre» es el reto de predicción, siempre el primero) */
const PLANTILLAS = {funcion: ['child', 'meld', 'afirma'], bclc: ['estadio', 'tto', 'afirma'], milan: ['milan', 'suma', 'afirma'], remanente: ['vht', 'pct', 'umbral', 'afirma'],
  fong: ['score', 'factor', 'afirma'], resec: ['grupo', 'fistula', 'afirma'], nmpi: ['tipo', 'cond', 'afirma'], bismuth: ['tipo', 'afirma']};
/* tema del programa que trabaja cada plantilla */
const _T = (lab, tema) => Object.fromEntries(['pre', ...PLANTILLAS[lab]].map(p => [p, tema]));
const TEMA_PL = {funcion: _T('funcion', '1.1'), bclc: _T('bclc', '1.2'), milan: _T('milan', '1.3'), remanente: _T('remanente', '1.4'), fong: _T('fong', '1.5'), resec: _T('resec', '2.1'), nmpi: _T('nmpi', '2.2'), bismuth: _T('bismuth', '3.1')};

const tpl = (t, ...a) => ({t, a});                        // plantilla anidada: se rellena al pintar
const VF = v => v ? LABS.meta.vf.v : LABS.meta.vf.f;
/* reto de clasificación a partir de un banco [{k, txt, …}] y un diccionario de categorías; n = número de opciones */
function deBanco(r, banco, cats, n = 4, por = null) {
  const x = elige(r, banco), otras = mezcla(Object.keys(cats).filter(k => k !== String(x.k)), r).slice(0, n - 1);
  return {tipo: 'om', ...om(r, cats[x.k], otras.map(k => cats[k])), a: [x.txt], solA: [x.txt, cats[x.k], por ? x[por] : ''], clave: [cats[x.k]], data: {i: banco.indexOf(x), k: x.k}};
}
const deAfirma = (r, lista) => { const x = elige(r, lista); return {tipo: 'vf', ok: x.v, a: [x.txt], solA: [x.txt, VF(x.v), x.por], clave: [], data: {i: lista.indexOf(x)}}; };
/* opción múltiple con textos sencillos (cadenas iguales en los tres idiomas) */
const deTextos = (r, ok, todas, n = 4) => ({tipo: 'om', ...om(r, ok, mezcla(todas.filter(x => x !== ok), r).slice(0, n - 1)), clave: [ok]});
const deDic = (r, dic, k, n = 4) => ({tipo: 'om', ...om(r, dic[k], mezcla(Object.keys(dic).filter(x => String(x) !== String(k)), r).slice(0, n - 1).map(x => dic[x])), clave: [dic[k]]});

/* generadores: cada uno recibe el PRNG de su semilla y devuelve el reto como datos. Las cifras salen de src/nucleo.js.
   «clave» y «numeros» son lo que el tutor no puede decir. */
const preDe = lab => r => { const O = LABS[lab].preOp; return {tipo: 'om', ...om(r, O[0], O.slice(1)), clave: [O[0]]}; };
const NMPI_ALTO = ['ictericia', 'nodulo5', 'conducto10'], NMPI_PRE = ['tam3', 'nodulo', 'paredes', 'conducto5', 'cambio', 'adenopatias', 'ca199', 'crec', 'pancreatitis'];
const nmpiDe = ks => ({ictericia: ks.includes('ictericia'), nodulo: ks.includes('nodulo5') ? 6 : ks.includes('nodulo') ? 3 : 0, conducto: ks.includes('conducto10') ? 11 : ks.includes('conducto5') ? 7 : 3, tam: ks.includes('tam3') ? 3.5 : 1.5,
  paredes: ks.includes('paredes'), cambio: ks.includes('cambio'), adenopatias: ks.includes('adenopatias'), ca199: ks.includes('ca199'), crec: ks.includes('crec') ? 6 : 0, pancreatitis: ks.includes('pancreatitis')});
const pacFong = (r, o) => { const F = LABS.fong; return tpl(F.pac, o.ganglios ? F.gang.si : F.gang.no, o.intervalo, o.numero, num2(o.tamano), o.cea); };
const GEN = {
  funcion: {
    pre: preDe('funcion'),
    child: r => { const F = LABS.funcion, o = {bili: elige(r, [0.8, 1.5, 2.4, 3.5, 5]), alb: elige(r, [2.5, 3, 3.3, 3.8, 4.2]), inr: elige(r, [1.1, 1.5, 1.9, 2.5]), ascitis: entre(r, 0, 2), ence: entre(r, 0, 2)}, c = childPugh(o);
      const q = tpl(F.pac, num2(o.bili), num2(o.alb), num2(o.inr), F.grado[o.ascitis], F.grado[o.ence]);
      return {...deDic(r, F.clase, c.clase, 3), a: [q], solA: [q, c.p, F.clase[c.clase]], data: o}; },
    meld: r => { const o = {bili: elige(r, [0.8, 1.2, 2, 3.5, 6]), inr: elige(r, [1, 1.3, 1.6, 2.2]), creat: elige(r, [0.7, 1, 1.4, 2, 3])}, v = meld(o);
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [num2(o.bili), num2(o.inr), num2(o.creat)], solA: [num2(o.bili), num2(o.inr), num2(o.creat), v], numeros: [v], data: o}; },
    afirma: r => deAfirma(r, LABS.funcion.afirma)
  },
  bclc: {
    pre: preDe('bclc'),
    estadio: r => { const B = LABS.bclc, k = elige(r, ['0', 'A', 'B', 'C', 'D']);
      const o = k === '0' ? {n: 1, tam: elige(r, [1.2, 1.8, 2]), ps: 0, child: 'A'} : k === 'A' ? (r() < 0.5 ? {n: 1, tam: elige(r, [3, 4.5, 7]), ps: 0, child: elige(r, ['A', 'B'])} : {n: entre(r, 2, 3), tam: elige(r, [2, 2.5, 3]), ps: 0, child: 'A'}) : k === 'B' ? {n: entre(r, 2, 6), tam: elige(r, [3.5, 4, 6]), ps: 0, child: elige(r, ['A', 'B'])} : k === 'C' ? {n: entre(r, 1, 4), tam: elige(r, [3, 5, 8]), ps: elige(r, [0, 1, 2]), child: elige(r, ['A', 'B']), invasion: true} : {n: entre(r, 1, 4), tam: elige(r, [2, 4, 6]), ps: elige(r, [0, 1, 3]), child: 'C'};
      if (k === 'C' && o.ps > 0 && r() < 0.5) o.invasion = false; const e = bclc(o), q = tpl(B.pac, o.n, num2(o.tam), o.ps, o.child, o.invasion ? B.inv.si : B.inv.no);
      return {...deDic(r, B.est, e, 4), a: [q], solA: [q, B.est[e]], data: o}; },
    tto: r => { const B = LABS.bclc, e = elige(r, ['0', 'A', 'B', 'C', 'D']);
      return {...deDic(r, B.tto, e, 4), a: [B.est[e]], solA: [B.est[e], B.tto[e]], data: {e}}; },
    afirma: r => deAfirma(r, LABS.bclc.afirma)
  },
  milan: {
    pre: preDe('milan'),
    milan: r => { const M = LABS.milan, o = {n: entre(r, 1, 5), tam: elige(r, [2, 2.5, 3, 3.5, 4, 4.5, 5, 6]), invasion: r() < 0.15}, k = milan(o) ? 'dentro' : upToSeven(o) ? 'up7' : 'fuera', q = tpl(M.pac, o.n, num2(o.tam), o.invasion ? M.inv.si : M.inv.no);
      return {...deDic(r, M.res, k, 3), a: [q], solA: [q, M.res[k]], data: o}; },
    suma: r => { const n = entre(r, 1, 6), tam = elige(r, [1.5, 2, 2.5, 3, 4, 5]), v = redondea(n + tam, 1);
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [n, num2(tam)], solA: [n, num2(tam), num2(v)], numeros: [v], data: {n, tam}}; },
    afirma: r => deAfirma(r, LABS.milan.afirma)
  },
  remanente: {
    pre: preDe('remanente'),
    vht: r => { const t = entre(r, 150, 190), w = entre(r, 50, 100), sc = scMosteller(t, w), v = Math.round(vhtEst(sc));
      return {tipo: 'num', ok: v, tolAbs: 15, unidad: 'mL', a: [t, w], solA: [t, w, num2(redondea(sc, 2)), v], numeros: [v], data: {t, w}}; },
    pct: r => { const vht = entre(r, 1200, 1900, 10), flr = entre(r, 250, 800, 10), v = redondea(pctRemanente(flr, vht), 1);
      return {tipo: 'num', ok: v, tolAbs: 0.15, unidad: '%', a: [flr, vht], solA: [flr, vht, nfr(v)], numeros: [v], data: {flr, vht}}; },
    umbral: r => { const R = LABS.remanente, k = elige(r, ['sano', 'quimio', 'cirrosis']);
      return {...deDic(r, R.umbral, k, 3), a: [R.estado[k]], solA: [R.estado[k], R.umbral[k]], data: {k}}; },
    afirma: r => deAfirma(r, LABS.remanente.afirma)
  },
  fong: {
    pre: preDe('fong'),
    score: r => { const F = LABS.fong, o = {ganglios: r() < 0.5, intervalo: elige(r, [6, 10, 18, 30]), numero: elige(r, [1, 1, 2, 4]), cea: elige(r, [5, 40, 150, 250, 600]), tamano: elige(r, [2, 3.5, 5, 6, 8])}, v = fongDe(o), q = pacFong(r, o);
      return {tipo: 'num', ok: v, tolAbs: 0.01, unidad: '', a: [q], solA: [q, v, v >= 3 ? F.riesgo.alto : F.riesgo.bajo], numeros: [v], data: o}; },
    factor: r => { const F = LABS.fong, k = elige(r, FONG), o = {ganglios: k === 'ganglios', intervalo: k === 'intervalo' ? elige(r, [5, 8, 11]) : elige(r, [14, 24, 36]), numero: k === 'numero' ? elige(r, [2, 3]) : 1, cea: k === 'cea' ? elige(r, [250, 400]) : elige(r, [5, 30, 120]), tamano: k === 'tamano' ? elige(r, [6, 7.5]) : elige(r, [2, 3, 4.5])}, q = pacFong(r, o);
      return {...deDic(r, F.fac, k, 4), a: [q], solA: [q, F.fac[k]], data: o}; },
    afirma: r => deAfirma(r, LABS.fong.afirma)
  },
  resec: {
    pre: preDe('resec'),
    grupo: r => { const R = LABS.resec, o = {art: elige(r, ['no', 'no', 'menos180', 'mas180']), ven: elige(r, ['no', 'menos180', 'mas180rec', 'norec'])}, k = resecPanc(o);
      return {...deDic(r, R.grupo, k, 3), a: [R.art[o.art], R.ven[o.ven]], solA: [R.art[o.art], R.ven[o.ven], R.grupo[k]], data: o}; },
    fistula: r => deBanco(r, LABS.resec.casos, LABS.resec.fis, 3, 'por'),
    afirma: r => deAfirma(r, LABS.resec.afirma)
  },
  nmpi: {
    pre: preDe('nmpi'),
    tipo: r => { const N = LABS.nmpi, k = elige(r, ['alto', 'preoc', 'preoc']), h = elige(r, k === 'alto' ? NMPI_ALTO : NMPI_PRE);
      return {...deDic(r, N.tipo, k, 3), a: [N.hall[h]], solA: [N.hall[h], N.tipo[k]], data: {h}}; },
    cond: r => { const N = LABS.nmpi, k = elige(r, ['cirugia', 'eus', 'seguir']), ks = k === 'cirugia' ? [elige(r, NMPI_ALTO), ...(r() < 0.5 ? [elige(r, NMPI_PRE)] : [])] : k === 'eus' ? mezcla(NMPI_PRE, r).slice(0, entre(r, 1, 2)) : [];
      const x = nmpi(nmpiDe(ks)), desc = ks.length ? {j: ks.map(h => N.hall[h])} : N.sinHall;
      return {...deDic(r, N.cond, x.conducta, 3), a: [desc], solA: [desc, N.cond[x.conducta]], data: {ks}}; },
    afirma: r => deAfirma(r, LABS.nmpi.afirma)
  },
  bismuth: {
    pre: preDe('bismuth'),
    tipo: r => { const B = LABS.bismuth, k = elige(r, ['I', 'II', 'IIIa', 'IIIb', 'IV']);
      return {...deDic(r, B.tipo, k, 4), a: [B.tipoD[k]], solA: [B.tipoD[k], B.tipo[k]], data: {k}}; },
    afirma: r => deAfirma(r, LABS.bismuth.afirma)
  }
};

/* reto completo a partir de laboratorio, plantilla y semilla */
function nuevoReto(lab, pl, seed) {
  const s = seed >>> 0, g = GEN[lab][pl](prng(s), s);
  return {id: `${lab}.${pl}#${s}`, lab, pl, seed: s, pre: pl === 'pre', tema: g.tema || TEMA_PL[lab][pl], tipo: g.tipo, a: g.a || [], opc: g.opc, ok: g.ok,
    tolAbs: g.tolAbs, tolRel: g.tolRel, unidad: g.unidad || '', pares: g.pares, orden: g.orden, pistaA: g.pistaA || g.a || [], solA: g.solA || g.a || [],
    clave: g.clave || [], numeros: g.numeros || [], data: g.data || {}};
}
/* corrección: el código decide; devuelve si es correcta y la puntuación con la penalización del programa (para el simulacro) */
function corrige(reto, resp) { const p = puntuaItem(reto, resp); return {ok: p === 1, p}; }

/* siguiente plantilla dentro de un laboratorio: primero las que tocan repaso (Leitner), luego la caja más baja y la más antigua;
   nunca la misma dos veces seguidas (práctica intercalada). Devuelve también el motivo, para enseñarlo. */
function eligePlantilla(lab, cajas, ultima, ahora = Date.now()) {
  const pls = PLANTILLAS[lab], est = pls.map((pl, i) => { const c = cajas[lab + '.' + pl]; return {pl, i, nueva: !c, toca: tocaRepasar(c, ahora), caja: c ? c.caja : 0, ts: c ? c.ts : 0}; });
  const cand = est.filter(e => e.pl !== ultima || pls.length === 1);
  cand.sort((a, b) => (b.toca - a.toca) || (a.caja - b.caja) || (a.ts - b.ts) || (a.i - b.i));
  const e = cand[0]; return {pl: e.pl, motivo: e.nueva ? 'nueva' : e.toca ? 'toca_repaso' : 'menor_caja'};
}
/* repasos pendientes en todos los laboratorios (plantillas ya vistas a las que les toca según su caja) */
const pendientesRepaso = (cajas, ahora = Date.now()) => Object.keys(cajas).filter(k => tocaRepasar(cajas[k], ahora)).sort((a, b) => cajas[a].caja - cajas[b].caja || cajas[a].ts - cajas[b].ts);

/* pre/post por laboratorio: pre = reto de predicción; post = primeros 3 retos de práctica. Solo cuentan los laboratorios con los dos. */
function prePost(labs) {
  const pares = Object.keys(labs || {}).map(k => labs[k]).filter(l => l && l.pre && l.post && l.post.length).map(l => ({pre: l.pre.ok ? 1 : 0, post: media(l.post.slice(0, 3).map(x => x.ok ? 1 : 0))}));
  if (!pares.length) return {n: 0, pre: null, post: null, g: null};
  const pre = media(pares.map(x => x.pre)), post = media(pares.map(x => x.post));
  return {n: pares.length, pre: redondea(pre * 100, 0), post: redondea(post * 100, 0), g: gananciaNorm(pre * 100, post * 100, 100)};
}

/* ── registro exportado y panel del profesorado ── */
const ESQUEMA = 'umh8788-registro';
const DICCIONARIO = [
  ['esquema', 'texto', 'Siempre «umh8788-registro»'], ['version', 'entero', 'Versión del formato'], ['app', 'texto', 'Identificador de la app (umh8788)'],
  ['pid', 'texto', 'Seudónimo aleatorio creado en el navegador; no identifica a la persona'], ['dia', 'fecha', 'Día de la exportación (AAAA-MM-DD), sin hora'], ['idioma', 'texto', 'Idioma de la interfaz (es, en, pt)'],
  ['eventos[].t', 'entero', 'Segundos desde el primer evento registrado'], ['eventos[].v', 'texto', 'Tipo: respuesta, pista, solucion, tutor, explicacion, experimento, casos (descarga de los casos clínicos)'],
  ['eventos[].lab', 'texto', 'Laboratorio (funcion, bclc, milan, remanente, fong, resec, nmpi, bismuth)'], ['eventos[].pl', 'texto', 'Plantilla del reto (pre = predicción)'],
  ['eventos[].tema', 'texto', 'Tema del programa (1.1–1.5, 2.1–2.2, 3.1)'], ['eventos[].ok', 'lógico', 'Respuesta correcta (solo en «respuesta»)'], ['eventos[].pre', 'lógico', 'Es el reto de predicción (pre-test)'],
  ['eventos[].ms', 'entero', 'Milisegundos desde que se mostró el reto hasta la respuesta'], ['eventos[].pistas', 'entero', 'Pistas vistas antes de responder'],
  ['eventos[].conf', 'entero', 'Confianza declarada en la predicción (1 = poca, 3 = mucha)'], ['eventos[].conceptos', 'entero', 'Conceptos clave detectados en la explicación (no se exporta el texto salvo que la persona lo marque)'],
  ['eventos[].texto', 'texto', 'Solo si la persona lo autoriza: texto de su explicación'], ['eventos[].n', 'entero', 'En «busqueda», resultados que dio PubMed (no se exporta la ecuación); en «informe», ecuaciones incluidas; en «proyecto» e «importa617», apartados'], ['resumen.pre', 'número', '% de acierto en las predicciones (laboratorios con pre y post)'],
  ['resumen.post', 'número', '% de acierto en los 3 primeros retos de práctica de esos laboratorios'], ['resumen.g', 'número', 'Ganancia normalizada de Hake: (post − pre) / (100 − pre)'],
  ['resumen.dominio', 'objeto', 'Probabilidad de dominio (BKT con olvido) por tema al exportar']
];
function validaRegistro(j) { return !!(j && j.esquema === ESQUEMA && Array.isArray(j.eventos) && typeof j.pid === 'string'); }
const pearson = (x, y) => { const n = x.length; if (n < 3) return null; const mx = media(x), my = media(y); let sxy = 0, sx = 0, sy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sx += (x[i] - mx) ** 2; sy += (y[i] - my) ** 2; } return sx && sy ? redondea(sxy / Math.sqrt(sx * sy), 2) : null; };
/* agrega los registros de varios estudiantes: dificultad (p) y discriminación (correlación ítem-resto) por plantilla, dominio por tema y propuestas */
function agrega(regs) {
  const ok = regs.filter(validaRegistro), por = {}, est = [];
  ok.forEach(j => { const resp = j.eventos.filter(e => e.v === 'respuesta'), m = {}; resp.forEach(e => { const k = e.lab + '.' + e.pl; (m[k] = m[k] || []).push(e.ok ? 1 : 0); }); est.push({m, todos: resp.map(e => e.ok ? 1 : 0)}); });
  const claves = [...new Set(est.flatMap(e => Object.keys(e.m)))].sort();
  claves.forEach(k => {
    const con = est.filter(e => e.m[k]), it = con.map(e => media(e.m[k])), resto = con.map(e => { const o = Object.keys(e.m).filter(x => x !== k).flatMap(x => e.m[x]); return o.length ? media(o) : null; });
    const v = it.map((x, i) => [x, resto[i]]).filter(x => x[1] !== null);
    por[k] = {n: con.length, intentos: con.reduce((s, e) => s + e.m[k].length, 0), p: con.length ? redondea(media(it), 2) : null, disc: pearson(v.map(x => x[0]), v.map(x => x[1]))};
  });
  const res = ok.map(j => j.resumen || {}), num = a => a.filter(x => typeof x === 'number');
  const dom = {}; ok.forEach(j => Object.entries((j.resumen || {}).dominio || {}).forEach(([t, p]) => (dom[t] = dom[t] || []).push(p)));
  const domM = {}; Object.keys(dom).sort().forEach(t => domM[t] = redondea(media(dom[t]), 2));
  const propuestas = [];
  Object.entries(por).forEach(([k, x]) => {
    if (x.n >= 3 && x.p !== null && x.p < 0.3) propuestas.push({tipo: 'dificil', k, v: x.p});
    if (x.n >= 5 && x.p !== null && x.p > 0.95) propuestas.push({tipo: 'facil', k, v: x.p});
    if (x.n >= 5 && x.disc !== null && x.disc < 0.1) propuestas.push({tipo: 'discrimina', k, v: x.disc});
  });
  Object.entries(domM).forEach(([t, p]) => { if (dom[t].length >= 3 && p < 0.4) propuestas.push({tipo: 'tema', k: t, v: p}); });
  const pre = num(res.map(x => x.pre)), post = num(res.map(x => x.post)), g = num(res.map(x => x.g));
  return {n: ok.length, descartados: regs.length - ok.length, pre: pre.length ? redondea(media(pre), 1) : null, post: post.length ? redondea(media(post), 1) : null,
    g: g.length ? redondea(media(g), 2) : null, nG: g.length, items: por, dominio: domM, propuestas};
}

/* ¿un labs.json cargado por el profesorado tiene la misma forma que el original? (mismas claves y textos en los tres idiomas) */
function validaLabs(nuevo, base = LABS) {
  const errores = [];
  const recorre = (a, b, ruta) => {
    if (errores.length > 20) return;
    if (b && typeof b === 'object' && !Array.isArray(b) && 'es' in b && typeof b.es === 'string') {
      ['es', 'en', 'pt'].forEach(l => { if (!a || typeof a[l] !== 'string' || !a[l].trim()) errores.push(ruta + '.' + l); });
      const hu = s => [...new Set(String(s).match(/\{\d+\}/g) || [])].sort().join();
      if (a && ['es', 'en', 'pt'].some(l => typeof a[l] === 'string' && a[l].trim() && hu(a[l]) !== hu(b.es))) errores.push(ruta + ' {n}'); return;
    }
    if (Array.isArray(b)) { if (!Array.isArray(a) || a.length !== b.length) { errores.push(ruta + '[]'); return; } b.forEach((x, i) => recorre(a[i], x, ruta + '[' + i + ']')); return; }
    if (b && typeof b === 'object') { if (!a || typeof a !== 'object') { errores.push(ruta); return; } Object.keys(b).forEach(k => recorre(a[k], b[k], ruta ? ruta + '.' + k : k)); return; }
    if (typeof a !== typeof b) errores.push(ruta);
  };
  recorre(nuevo, base, ''); return errores;
}

if (typeof module !== 'undefined') module.exports = {hashStr, mezcla, om, PLANTILLAS, TEMA_PL, GEN, nuevoReto, corrige, eligePlantilla, pendientesRepaso, prePost, ESQUEMA, DICCIONARIO, validaRegistro, agrega, validaLabs, pearson};
