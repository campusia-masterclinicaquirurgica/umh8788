/* ══ umh8788 · «Mis casos clínicos»: la evaluación de la guía (90 %) es plantear y resolver casos clínicos; foros, 10 %.
   La guía nombra casos de «patología esófago-gástrica maligna, colorrectal maligna y carcinomatosis peritoneal», que parece copiado de otra asignatura:
   aquí los casos son de las tres unidades de la guía. Se guarda en este navegador; las comprobaciones son de forma y la nota la pone el profesorado. ══ */
const TIPOS_CASO = {
  hcc: {n: _('Carcinoma hepatocelular', 'Hepatocellular carcinoma', 'Carcinoma hepatocelular'),
    fict: _('Hombre de 62 años con cirrosis por virus C tratada, Child-Pugh A (5 puntos), ECOG 0. En la ecografía de cribado aparece un nódulo de 3,8 cm en el segmento VI con realce arterial y lavado en la RM; AFP 85 ng/mL. Sin invasión vascular ni lesiones extrahepáticas. Caso ficticio.', 'A 62-year-old man with treated hepatitis C cirrhosis, Child-Pugh A (5 points), ECOG 0. Screening ultrasound shows a 3.8 cm nodule in segment VI with arterial enhancement and washout on MRI; AFP 85 ng/mL. No vascular invasion or extrahepatic lesions. Fictional case.', 'Homem de 62 anos com cirrose por vírus C tratada, Child-Pugh A (5 pontos), ECOG 0. Na ecografia de rastreio surge um nódulo de 3,8 cm no segmento VI com realce arterial e lavagem na RM; AFP 85 ng/mL. Sem invasão vascular nem lesões extra-hepáticas. Caso fictício.')},
  mhc: {n: _('Metástasis hepáticas colorrectales', 'Colorectal liver metastases', 'Metástases hepáticas colorretais'),
    fict: _('Mujer de 58 años operada hace 10 meses de un adenocarcinoma de sigma pT3N1. Aparecen tres metástasis hepáticas en el lóbulo derecho, la mayor de 4 cm; CEA 45 ng/mL. RAS no mutado. El remanente izquierdo estimado es del 24 % tras seis ciclos de quimioterapia. Caso ficticio.', 'A 58-year-old woman operated on 10 months ago for a pT3N1 sigmoid adenocarcinoma. Three liver metastases appear in the right lobe, the largest 4 cm; CEA 45 ng/mL. RAS wild type. The estimated left remnant is 24% after six cycles of chemotherapy. Fictional case.', 'Mulher de 58 anos operada há 10 meses a um adenocarcinoma do sigmoide pT3N1. Surgem três metástases hepáticas no lobo direito, a maior de 4 cm; CEA 45 ng/mL. RAS não mutado. O remanescente esquerdo estimado é de 24 % após seis ciclos de quimioterapia. Caso fictício.')},
  pan: {n: _('Adenocarcinoma de páncreas', 'Pancreatic adenocarcinoma', 'Adenocarcinoma do pâncreas'),
    fict: _('Hombre de 67 años con ictericia indolora y pérdida de 6 kg. TC: masa de 3 cm en la cabeza del páncreas con contacto de 120° con la vena mesentérica superior, sin deformarla, y sin contacto arterial. CA 19-9 de 380 U/mL con bilirrubina de 9 mg/dL. Caso ficticio.', 'A 67-year-old man with painless jaundice and 6 kg weight loss. CT: 3 cm mass in the pancreatic head with 120° contact with the superior mesenteric vein, without distortion, and no arterial contact. CA 19-9 380 U/mL with bilirubin 9 mg/dL. Fictional case.', 'Homem de 67 anos com icterícia indolor e perda de 6 kg. TC: massa de 3 cm na cabeça do pâncreas com contacto de 120° com a veia mesentérica superior, sem a deformar, e sem contacto arterial. CA 19-9 de 380 U/mL com bilirrubina de 9 mg/dL. Caso fictício.')},
  bil: {n: _('Tumores de la vía biliar', 'Bile duct tumours', 'Tumores da via biliar'),
    fict: _('Mujer de 70 años con ictericia y prurito. La colangio-RM muestra una estenosis hiliar que alcanza la confluencia y se extiende al conducto hepático derecho; atrofia del lóbulo derecho. Sin invasión de la arteria hepática izquierda. Caso ficticio.', 'A 70-year-old woman with jaundice and pruritus. MRCP shows a hilar stricture reaching the confluence and extending into the right hepatic duct; right lobe atrophy. No invasion of the left hepatic artery. Fictional case.', 'Mulher de 70 anos com icterícia e prurido. A colangio-RM mostra uma estenose hilar que atinge a confluência e se estende ao ducto hepático direito; atrofia do lobo direito. Sem invasão da artéria hepática esquerda. Caso fictício.')}
};
const SECC_CASO = [
  ['pres', 'Presentación del caso', 'Edad, antecedentes, síntomas y hallazgos que importan para decidir.', 40],
  ['diag', 'Diagnóstico y estudio de extensión', 'Qué pruebas pides, en qué orden y por qué; qué añade cada una.', 40],
  ['estadio', 'Estadificación y función', 'Estadio o clasificación con su justificación (BCLC, Child-Pugh, resecabilidad, Bismuth-Corlette o remanente, según el caso).', 15],
  ['comite', 'Propuesta al comité de tumores', 'Tratamiento multidisciplinar por estadio y por las características del paciente, con alternativas.', 60],
  ['seg', 'Seguimiento', 'Qué pruebas, con qué intervalo y durante cuánto tiempo, y qué harías ante una recidiva.', 25],
  ['refs', 'Bibliografía', 'Una referencia por línea: guías y ensayos que apoyan tu propuesta.', 0]
];
function chkCaso(X) {
  const refs = String(X.refs || '').split('\n').filter(l => l.trim().length > 15).length;
  return [...SECC_CASO.filter(s => s[3]).map(([k, n, , m]) => [wcnt(X[k]) >= m, t('{0}: al menos {1} palabras', t(n), m)]), [refs >= 2, t('Al menos dos referencias')]];
}
function pintaCasos() {
  const S0 = S.casos || (S.casos = {tipo: 'hcc', d: {hcc: {}, mhc: {}, pan: {}, bil: {}}}), box = $('casoBox'), X = S0.d[S0.tipo], TC = TIPOS_CASO[S0.tipo];
  const calc = `<p class="help">${esc(t('Calcula la clasificación en el laboratorio correspondiente y cópiala aquí.'))}</p>`;
  box.innerHTML = `<p>${esc(t('La guía evalúa el planteamiento y la resolución de casos clínicos (90 %) y la participación en los foros (10 %). Prepara aquí un caso de cada tipo, con la estructura de una presentación al comité de tumores.') + ' ' + t('Ojo: la guía nombra casos esofagogástricos, colorrectales y de carcinomatosis, que parece copiado de otra asignatura; confirma los temas con el profesorado.'))}</p>
    <div class="fa-ctl"><span>${esc(t('Tipo de caso'))}</span>${segB('tipo', Object.keys(TIPOS_CASO).map(k => [k, L(TIPOS_CASO[k].n)]), S0.tipo, t('Tipo de caso'))}</div>
    <details class="fa-det"><summary>${esc(t('¿Aún no tienes caso? Practica con uno ficticio'))}</summary><p class="fa-pre-w">${esc(L(TC.fict))}</p><button class="btn btn-ghost btn-sm" type="button" id="csFict">${esc(t('Usar este caso para practicar'))}</button></details>
    ${SECC_CASO.map(([k, n, ayuda]) => `<div class="field"><label for="cs-${k}">${esc(t(n))}</label><p class="help">${esc(t(ayuda))}</p>${k === 'estadio' ? calc : ''}<textarea class="fa-ta" id="cs-${k}" data-f="${k}" rows="${k === 'comite' ? 6 : 3}">${esc(X[k] || '')}</textarea></div>`).join('')}
    <div id="csChk" role="status"></div><div class="actions"><button class="btn btn-primary" type="button" id="csWord">${ico('download')}${esc(t('Descargar los cuatro casos en Word'))}</button></div>
    <p class="help">${esc(t('Las comprobaciones son de forma. Los casos ficticios sirven para practicar: la nota la pone el profesorado con los casos que proponga.'))}</p>`;
  const chk = () => { const C = chkCaso(X); $('csChk').innerHTML = `<p class="help">${esc(t('{0} de {1} comprobaciones', C.filter(c => c[0]).length, C.length))}</p><ul class="fa-tareas">${C.map(([ok, txt]) => `<li class="${ok ? 'v-bien' : ''}">${ok ? '✓' : '○'} ${esc(txt)}</li>`).join('')}</ul>`; }; chk();
  box.querySelectorAll('button[data-k="tipo"]').forEach(b => b.onclick = () => { S0.tipo = b.dataset.v; guarda(); pintaCasos(); box.querySelector(`button[data-k="tipo"][data-v="${S0.tipo}"]`).focus(); });
  box.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { X[i.dataset.f] = i.value; guarda(); chk(); });
  $('csFict').onclick = () => { if (String(X.pres || '').trim()) return toast(t('La presentación ya tiene texto: bórrala si quieres usar el caso ficticio.'), 6000); X.pres = L(TC.fict); $('cs-pres').value = X.pres; guarda(); chk(); toast(t('Caso ficticio puesto como presentación')); };
  $('csWord').onclick = async () => {
    const pend = '*' + t('Pendiente') + '*', md0 = Object.keys(TIPOS_CASO).map(k => { const Y = S0.d[k]; return `## ${t('Caso')} ${L(TIPOS_CASO[k].n).toLowerCase()}\n\n` + SECC_CASO.map(([s, n]) => `### ${t(n)}\n\n${String(Y[s] || '').trim() || pend}`).join('\n\n'); }).join('\n\n');
    dl('umh8788_casos_clinicos.docx', await wordDeMarkdown(md0, {titulo: t('Casos clínicos'), kicker: 'UMH 8788', pie: 'umh8788 · UMH 8788'}), 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    registro({v: 'casos', n: Object.values(S0.d).filter(Y => chkCaso(Y).every(c => c[0])).length});
  };
}
