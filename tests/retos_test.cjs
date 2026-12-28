/* Pruebas de los retos, de los cálculos del núcleo, de las referencias y del panel:  node tests/retos_test.cjs */
const fs = require('fs'), vm = require('vm'), path = require('path');
const src = ['curriculum.js', 'labs.js', 'nucleo.js', 'retos.js'].map(f => fs.readFileSync(path.join(__dirname, '../src', f), 'utf8')).join('\n;\n');
const ctx = vm.createContext({module: {exports: {}}, Math, Number, String, JSON, Object, Array, Set, Date, isFinite, Infinity, NaN, parseFloat, Error, console});
vm.runInContext(src + '\n;globalThis.X = {LABS, MISIONES, TEMAS, RA, CURSO, REFS, PLANTILLAS, TEMA_PL, nuevoReto, corrige, esPregunta, validaLabs, agrega, prePost, ESQUEMA, childPugh, meld, bclc, milan, upToSeven, scMosteller, vhtEst, pctRemanente, fongDe, resecPanc, nmpi, bismuth};', ctx);
const X = ctx.X; let fallos = 0; const ok = (c, m) => { if (!c) fallos++; console.log(c ? '✓' : '✕', m); };
const rt = (x, l) => x === null || x === undefined ? '' : typeof x === 'number' ? String(x) : typeof x === 'string' ? x : Array.isArray(x) ? x.map(y => rt(y, l)).join(' · ') : x.j ? x.j.map(y => rt(y, l)).join('; ') : x.t ? fill(x.t[l], x.a, l) : x[l] !== undefined ? x[l] : JSON.stringify(x);
const fill = (s, a, l) => String(s).replace(/\{(\d+)\}/g, (m, i) => a && a[+i] !== undefined ? rt(a[+i], l) : m);
const labs = Object.keys(X.PLANTILLAS), temas = new Set(X.TEMAS.map(t => t.id)), P = [], N = 300; let total = 0;
ok(labs.length === 8 && labs.every(l => X.MISIONES.some(m => m.id === l)), 'ocho laboratorios, uno por misión');
for (const lab of labs) {
  ok(JSON.stringify(Object.keys(X.LABS[lab].retos).sort()) === JSON.stringify(['pre', ...X.PLANTILLAS[lab]].sort()), lab + ': cada plantilla tiene textos y viceversa');
  for (const pl of ['pre', ...X.PLANTILLAS[lab]]) for (let s = 1; s <= N; s++) {
    total++; const r = X.nuevoReto(lab, pl, s * 7919), T = X.LABS[lab].retos[pl], q = m => P.push(`${lab}.${pl}#${s} ${m}`);
    if (JSON.stringify(r) !== JSON.stringify(X.nuevoReto(lab, pl, s * 7919))) q('no determinista');
    if (!temas.has(r.tema) || !X.MISIONES.find(m => m.id === lab).temas.includes(r.tema)) q('tema ' + r.tema);
    for (const l of ['es', 'en', 'pt']) for (const tx of [fill(T.enun[l], r.a, l), fill(T.sol[l], r.solA, l), ...T.pistas.map(p => fill(p[l], r.pistaA, l)), ...(r.opc || []).map(o => rt(o, l))]) if (!tx || /\{\d\}|undefined|NaN|\[object/.test(tx)) q(l + ' hueco: ' + tx);
    if (r.tipo === 'om') { if (new Set(r.opc.map(o => rt(o, 'es'))).size !== r.opc.length) q('opciones repetidas'); if (r.opc.length < 3) q('pocas opciones'); if (!X.corrige(r, r.ok).ok) q('correcta no pasa'); r.opc.forEach((_o, i) => { if (i !== r.ok && X.corrige(r, i).ok) q('mala pasa'); }); }
    else if (r.tipo === 'vf') { if (!X.corrige(r, r.ok).ok || X.corrige(r, !r.ok).ok) q('vf'); }
    else if (!isFinite(r.ok) || !X.corrige(r, String(r.ok).replace('.', ',')).ok || X.corrige(r, r.ok * 1.2 + 3).ok) q('num ' + r.ok);
  }
}
ok(!P.length, `${total} retos generados: deterministas, sin huecos en 3 idiomas, la correcta pasa y las demás no`); P.slice(0, 12).forEach(x => console.log('   ', x));
/* la posición de la correcta no delata la respuesta */
const pos = [0, 0, 0, 0]; for (let s = 1; s < 800; s++) pos[X.nuevoReto('resec', 'fistula', s * 31).ok]++; ok(Math.min(...pos.slice(0, 3)) > 180, 'la correcta se reparte entre las cuatro posiciones: ' + pos);
/* cálculos del núcleo contra valores hechos a mano */
const CP = o => X.childPugh(o);
ok(CP({}).p === 5 && CP({}).clase === 'A' && CP({bili: 2, alb: 3.5, inr: 1.7}).p === 8 && CP({bili: 3.1, alb: 2.7, inr: 2.4, ascitis: 2, ence: 2}).p === 15 && CP({bili: 2.5, alb: 3, inr: 1.8, ascitis: 1}).clase === 'B' && CP({bili: 3.5, alb: 2.5, inr: 2.5, ascitis: 1}).clase === 'C', 'Child-Pugh en los límites');
ok(X.meld({bili: 1, inr: 1, creat: 1}) === 6 && X.meld({bili: 2, inr: 1.5, creat: 1.2}) === 15 && X.meld({bili: 0.5, inr: 0.9, creat: 0.6}) === 6 && X.meld({bili: 20, inr: 4, creat: 6}) === 40, 'MELD redondeado entre 6 y 40');
const BC = o => X.bclc(o);
ok(BC({n: 1, tam: 2}) === '0' && BC({n: 1, tam: 2.1}) === 'A' && BC({n: 1, tam: 8}) === 'A' && BC({n: 3, tam: 3}) === 'A' && BC({n: 3, tam: 3.1}) === 'B' && BC({n: 4, tam: 2}) === 'B' && BC({n: 1, tam: 2, invasion: true}) === 'C' && BC({n: 1, tam: 2, ps: 1}) === 'C' && BC({ps: 3}) === 'D' && BC({child: 'C'}) === 'D', 'estadios BCLC');
ok(X.milan({n: 1, tam: 5}) && !X.milan({n: 1, tam: 5.5}) && X.milan({n: 3, tam: 3}) && !X.milan({n: 4, tam: 2}) && !X.milan({n: 1, tam: 3, invasion: true}) && X.upToSeven({n: 2, tam: 5}) && !X.upToSeven({n: 3, tam: 4.5}), 'Milán y up-to-seven');
const sc = X.scMosteller(170, 70); ok(Math.abs(sc - 1.8181) < 1e-3 && Math.abs(X.vhtEst(sc) - (-794.41 + 1267.28 * sc)) < 1e-9 && Math.abs(X.pctRemanente(400, 1600) - 25) < 1e-12, 'superficie corporal, volumen hepático y remanente');
ok(X.fongDe({}) === 0 && X.fongDe({ganglios: true, intervalo: 11, numero: 2, cea: 201, tamano: 5.1}) === 5 && X.fongDe({intervalo: 12, cea: 200, tamano: 5}) === 0, 'puntuación de Fong en los cortes');
ok(X.resecPanc({}) === 'r' && X.resecPanc({ven: 'menos180'}) === 'r' && X.resecPanc({ven: 'mas180rec'}) === 'br' && X.resecPanc({art: 'menos180'}) === 'br' && X.resecPanc({art: 'mas180'}) === 'la' && X.resecPanc({ven: 'norec'}) === 'la', 'resecabilidad del páncreas');
const NM = o => X.nmpi(o);
ok(NM({}).conducta === 'seguir' && NM({tam: 3}).conducta === 'eus' && NM({conducto: 5}).preoc.join() === 'conducto5' && NM({conducto: 10}).alto.join() === 'conducto10' && NM({nodulo: 4}).preoc.join() === 'nodulo' && NM({nodulo: 5}).alto.join() === 'nodulo5' && NM({ictericia: true}).conducta === 'cirugia' && NM({crec: 5}).preoc.join() === 'crec', 'Fukuoka: estigmas y signos preocupantes');
ok(X.bismuth({conf: false}) === 'I' && X.bismuth({}) === 'II' && X.bismuth({dcho: true}) === 'IIIa' && X.bismuth({izq: true}) === 'IIIb' && X.bismuth({dcho: true, izq: true}) === 'IV', 'Bismuth-Corlette');
/* panel */
ok(X.validaLabs(JSON.parse(JSON.stringify(X.LABS))).length === 0, 'labs.json original válido'); const roto = JSON.parse(JSON.stringify(X.LABS)); roto.bclc.retos.estadio.enun.en = 'x'; ok(X.validaLabs(roto).length > 0, 'labs.json sin huecos se rechaza');
const reg = {esquema: X.ESQUEMA, pid: 'a', eventos: [{v: 'respuesta', lab: 'fuentes', pl: 'pre', ok: true}], resumen: {pre: 50, post: 80, g: 0.6, dominio: {'1.1': 0.5}}}; const A = X.agrega([reg, reg, {x: 1}]); ok(A.n === 2 && A.descartados === 1 && A.post === 80, 'agregación de registros');
ok(X.RA.length === 4 && X.RA.every(r => r.literal) && X.TEMAS.every(t => X.MISIONES.some(m => m.temas.includes(t.id))), 'los cuatro objetivos literales y todos los temas tienen laboratorio');
console.log(fallos ? fallos + ' FALLOS' : 'Todo correcto'); process.exit(fallos ? 1 : 0);
