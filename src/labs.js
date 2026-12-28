/* ══ Textos de los laboratorios: el «JSON del profesorado».
   Todo el texto docente de los 8 laboratorios vive aquí, en español, inglés y portugués. El profesorado puede descargarlo desde el panel
   («labs.json»), corregirlo y volver a cargarlo sin tocar el código: la app lo valida y lo guarda en este navegador.
   Huecos {0}, {1}…: los rellena el código con los datos de cada reto.
   Todo lo que no es literal de la guía UMH es una PROPUESTA pendiente de revisión por el profesorado (meta.aviso). Los pacientes y casos de los laboratorios son FICTICIOS. ══ */
const _ = (es, en, pt) => ({es, en, pt});
const _c = (id, txt, es, en, pt) => ({id, txt, sin: {es: es.split('|'), en: en.split('|'), pt: pt.split('|')}});
const _VF = {enun: _('¿Verdadero o falso? {0}', 'True or false? {0}', 'Verdadeiro ou falso? {0}'), pistas: [_('Busca un ejemplo que contradiga la frase.', 'Look for an example that contradicts the statement.', 'Procure um exemplo que contradiga a frase.')], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')};
const _CL = (es, en, pt, pes, pen, ppt) => ({enun: _(es, en, pt), pistas: [_(pes, pen, ppt)], sol: _('{1}. {2}', '{1}. {2}', '{1}. {2}')});
const LABS = {
  meta: {
    version: 1,
    aviso: _('Contenido docente propuesto por el equipo de desarrollo, pendiente de revisión por el profesorado. Los pacientes y casos de los laboratorios son ficticios.', 'Teaching content proposed by the development team, pending review by the teaching staff. The patients and cases in the labs are fictional.', 'Conteúdo didático proposto pela equipa de desenvolvimento, pendente de revisão pelos docentes. Os doentes e casos dos laboratórios são fictícios.'),
    modelo: _('Para aprender: no sustituye a las guías clínicas, al comité de tumores ni al criterio de tu tutor.', 'For learning: it does not replace clinical guidelines, the tumour board or your tutor’s judgement.', 'Para aprender: não substitui as guias clínicas, a reunião multidisciplinar nem o critério do seu tutor.'),
    vf: {v: _('Verdadero', 'True', 'Verdadeiro'), f: _('Falso', 'False', 'Falso')}
  },

  /* ── 1 · Función hepática: Child-Pugh y MELD ── */
  funcion: {
    ciclo: {
      experimenta: _('Mueve la bilirrubina, la albúmina, el INR, la creatinina, la ascitis y la encefalopatía, y mira el Child-Pugh y el MELD.', 'Move bilirubin, albumin, INR, creatinine, ascites and encephalopathy, and see Child-Pugh and MELD.', 'Mova a bilirrubina, a albumina, o INR, a creatinina, a ascite e a encefalopatia, e veja o Child-Pugh e o MELD.'),
      explica: _('Explica qué mide el Child-Pugh, qué añade el MELD y por qué la función hepática decide qué tratamientos caben.', 'Explain what Child-Pugh measures, what MELD adds and why liver function decides which treatments are possible.', 'Explique o que mede o Child-Pugh, o que acrescenta o MELD e porque a função hepática decide que tratamentos cabem.'),
      conceptos: [
        _c('cinco', _('cinco variables del Child-Pugh', 'five Child-Pugh variables', 'cinco variáveis do Child-Pugh'), 'bilirrubina|albumina|inr|ascitis|encefalopatia', 'bilirubin|albumin|inr|ascites|encephalopathy', 'bilirrubina|albumina|inr|ascite|encefalopatia'),
        _c('clase', _('clases A, B y C', 'classes A, B and C', 'classes A, B e C'), 'clase|a b c|5 a 15|child', 'class|a b c|5 to 15|child', 'classe|a b c|5 a 15|child'),
        _c('meld', _('MELD con creatinina', 'MELD with creatinine', 'MELD com creatinina'), 'meld|creatinina|logaritmo|trasplante', 'meld|creatinine|logarithm|transplant', 'meld|creatinina|logaritmo|transplante'),
        _c('decide', _('decide el tratamiento', 'decides treatment', 'decide o tratamento'), 'reseccion|tratamiento|reserva|hipertension portal', 'resection|treatment|reserve|portal hypertension', 'resseccao|tratamento|reserva|hipertensao portal')
      ]
    },
    clase: {A: _('Child-Pugh A', 'Child-Pugh A', 'Child-Pugh A'), B: _('Child-Pugh B', 'Child-Pugh B', 'Child-Pugh B'), C: _('Child-Pugh C', 'Child-Pugh C', 'Child-Pugh C')},
    grado: {0: _('no', 'none', 'não'), 1: _('leve', 'mild', 'ligeira'), 2: _('moderada o grave', 'moderate or severe', 'moderada ou grave')},
    pac: _('bilirrubina {0} mg/dL, albúmina {1} g/dL, INR {2}, ascitis {3}, encefalopatía {4}', 'bilirubin {0} mg/dL, albumin {1} g/dL, INR {2}, ascites {3}, encephalopathy {4}', 'bilirrubina {0} mg/dL, albumina {1} g/dL, INR {2}, ascite {3}, encefalopatia {4}'),
    preOp: [_('En Child-Pugh C no cabe una resección hepática mayor', 'Major liver resection is not an option in Child-Pugh C', 'Em Child-Pugh C não cabe uma ressecção hepática major'), _('El Child-Pugh solo sirve para el pronóstico, no para decidir', 'Child-Pugh only gives prognosis, it does not guide decisions', 'O Child-Pugh só serve para o prognóstico, não para decidir'), _('Cualquier Child permite una hepatectomía mayor', 'Any Child class allows major hepatectomy', 'Qualquer Child permite uma hepatectomia major'), _('El MELD no tiene en cuenta la función renal', 'MELD does not take kidney function into account', 'O MELD não tem em conta a função renal')],
    afirma: [
      {v: true, txt: _('El MELD incluye la bilirrubina, el INR y la creatinina.', 'MELD includes bilirubin, INR and creatinine.', 'O MELD inclui a bilirrubina, o INR e a creatinina.'), por: _('Por eso refleja también la función renal.', 'That is why it also reflects kidney function.', 'Por isso reflete também a função renal.')},
      {v: false, txt: _('El Child-Pugh no tiene en cuenta la ascitis.', 'Child-Pugh does not take ascites into account.', 'O Child-Pugh não tem em conta a ascite.'), por: _('La ascitis y la encefalopatía son dos de sus cinco variables.', 'Ascites and encephalopathy are two of its five variables.', 'A ascite e a encefalopatia são duas das suas cinco variáveis.')},
      {v: true, txt: _('Un Child-Pugh B suma entre 7 y 9 puntos.', 'Child-Pugh B scores 7 to 9 points.', 'Um Child-Pugh B soma entre 7 e 9 pontos.'), por: _('A 5-6, B 7-9, C 10-15.', 'A 5-6, B 7-9, C 10-15.', 'A 5-6, B 7-9, C 10-15.')},
      {v: false, txt: _('Un MELD alto indica poca urgencia para el trasplante.', 'A high MELD means low urgency for transplant.', 'Um MELD alto indica pouca urgência para o transplante.'), por: _('Cuanto más alto, más mortalidad a corto plazo y más prioridad.', 'The higher it is, the higher short-term mortality and priority.', 'Quanto mais alto, mais mortalidade a curto prazo e mais prioridade.')}
    ],
    retos: {
      pre: {enun: _('¿Qué afirmación sobre la función hepática y la cirugía es correcta?', 'Which statement about liver function and surgery is correct?', 'Que afirmação sobre a função hepática e a cirurgia é correta?'),
        pistas: [_('Piensa en qué hígado tolera perder parénquima.', 'Think about which liver can tolerate losing parenchyma.', 'Pense em que fígado tolera perder parênquima.')], sol: _('En Child-Pugh C no cabe una resección hepática mayor.', 'Major liver resection is not an option in Child-Pugh C.', 'Em Child-Pugh C não cabe uma ressecção hepática major.')},
      child: {enun: _('Paciente con {0}. ¿Qué clase de Child-Pugh tiene?', 'Patient with {0}. What Child-Pugh class?', 'Doente com {0}. Que classe de Child-Pugh tem?'),
        pistas: [_('Puntúa de 1 a 3 cada variable y suma: A 5-6, B 7-9, C 10-15.', 'Score each variable 1 to 3 and add: A 5-6, B 7-9, C 10-15.', 'Pontue de 1 a 3 cada variável e some: A 5-6, B 7-9, C 10-15.')], sol: _('{1} puntos: {2}.', '{1} points: {2}.', '{1} pontos: {2}.')},
      meld: {enun: _('Bilirrubina {0} mg/dL, INR {1} y creatinina {2} mg/dL. ¿Cuál es el MELD (redondeado)?', 'Bilirubin {0} mg/dL, INR {1} and creatinine {2} mg/dL. What is the MELD (rounded)?', 'Bilirrubina {0} mg/dL, INR {1} e creatinina {2} mg/dL. Qual é o MELD (arredondado)?'),
        pistas: [_('3,78 ln(bilirrubina) + 11,2 ln(INR) + 9,57 ln(creatinina) + 6,43; los valores menores de 1 cuentan como 1.', '3.78 ln(bilirubin) + 11.2 ln(INR) + 9.57 ln(creatinine) + 6.43; values below 1 count as 1.', '3,78 ln(bilirrubina) + 11,2 ln(INR) + 9,57 ln(creatinina) + 6,43; os valores abaixo de 1 contam como 1.')], sol: _('MELD {3}.', 'MELD {3}.', 'MELD {3}.')},
      afirma: _VF
    }
  },

  /* ── 2 · Carcinoma hepatocelular: BCLC ── */
  bclc: {
    ciclo: {
      experimenta: _('Cambia el número y tamaño de los nódulos, la invasión vascular, la diseminación, el estado general y el Child, y mira el estadio y su tratamiento.', 'Change the number and size of nodules, vascular invasion, spread, performance status and Child class, and see the stage and its treatment.', 'Mude o número e tamanho dos nódulos, a invasão vascular, a disseminação, o estado geral e o Child, e veja o estádio e o seu tratamento.'),
      explica: _('Explica cómo combina el BCLC la carga tumoral, la función hepática y el estado general, y qué tratamiento corresponde a cada estadio.', 'Explain how BCLC combines tumour burden, liver function and performance status, and which treatment fits each stage.', 'Explique como o BCLC combina a carga tumoral, a função hepática e o estado geral, e que tratamento corresponde a cada estádio.'),
      conceptos: [
        _c('tres', _('tumor, hígado y paciente', 'tumour, liver and patient', 'tumor, fígado e doente'), 'carga tumoral|funcion hepatica|estado general|ecog', 'tumour burden|tumor burden|liver function|performance status|ecog', 'carga tumoral|funcao hepatica|estado geral|ecog'),
        _c('precoz', _('0 y A: tratamiento curativo', '0 and A: curative treatment', '0 e A: tratamento curativo'), 'reseccion|ablacion|trasplante|curativ', 'resection|ablation|transplant|curative', 'resseccao|ablacao|transplante|curativ'),
        _c('inter', _('B: quimioembolización', 'B: chemoembolisation', 'B: quimioembolização'), 'tace|quimioembolizacion|intermedio|multinodular', 'tace|chemoembolisation|chemoembolization|intermediate|multinodular', 'tace|quimioembolizacao|intermedio|multinodular'),
        _c('avanz', _('C: sistémico; D: soporte', 'C: systemic; D: supportive', 'C: sistémico; D: suporte'), 'sistemico|inmunoterapia|invasion portal|soporte|paliativ', 'systemic|immunotherapy|portal invasion|supportive|palliative', 'sistemico|imunoterapia|invasao portal|suporte|paliativ')
      ]
    },
    est: {'0': _('BCLC 0 · muy precoz', 'BCLC 0 · very early', 'BCLC 0 · muito precoce'), A: _('BCLC A · precoz', 'BCLC A · early', 'BCLC A · precoce'), B: _('BCLC B · intermedio', 'BCLC B · intermediate', 'BCLC B · intermédio'), C: _('BCLC C · avanzado', 'BCLC C · advanced', 'BCLC C · avançado'), D: _('BCLC D · terminal', 'BCLC D · terminal', 'BCLC D · terminal')},
    tto: {'0': _('Ablación o resección', 'Ablation or resection', 'Ablação ou ressecção'), A: _('Resección, ablación o trasplante', 'Resection, ablation or transplant', 'Ressecção, ablação ou transplante'), B: _('Quimioembolización (o trasplante si cumple criterios ampliados)', 'Chemoembolisation (or transplant if expanded criteria are met)', 'Quimioembolização (ou transplante se cumprir critérios alargados)'), C: _('Tratamiento sistémico', 'Systemic treatment', 'Tratamento sistémico'), D: _('Tratamiento de soporte y paliativo', 'Supportive and palliative care', 'Tratamento de suporte e paliativo')},
    pac: _('{0} nódulo(s), el mayor de {1} cm, ECOG {2}, Child-Pugh {3}{4}', '{0} nodule(s), largest {1} cm, ECOG {2}, Child-Pugh {3}{4}', '{0} nódulo(s), o maior de {1} cm, ECOG {2}, Child-Pugh {3}{4}'),
    inv: {si: _(', con invasión portal', ', with portal invasion', ', com invasão portal'), no: _(', sin invasión ni diseminación', ', no invasion or spread', ', sem invasão nem disseminação')},
    nota: _('Versión simplificada para aprender: el BCLC 2022 también valora la «migración» de tratamiento y la experiencia del centro.', 'Simplified version for learning: BCLC 2022 also considers treatment stage migration and centre expertise.', 'Versão simplificada para aprender: o BCLC 2022 também considera a «migração» de tratamento e a experiência do centro.'),
    preOp: [_('BCLC A: resección, ablación o trasplante', 'BCLC A: resection, ablation or transplant', 'BCLC A: ressecção, ablação ou transplante'), _('BCLC B: quimioembolización', 'BCLC B: chemoembolisation', 'BCLC B: quimioembolização'), _('BCLC C: tratamiento sistémico', 'BCLC C: systemic treatment', 'BCLC C: tratamento sistémico'), _('BCLC D: soporte', 'BCLC D: supportive care', 'BCLC D: suporte')],
    afirma: [
      {v: true, txt: _('La invasión de la porta sitúa al paciente en BCLC C.', 'Portal vein invasion places the patient in BCLC C.', 'A invasão da porta coloca o doente em BCLC C.'), por: _('Igual que la diseminación extrahepática.', 'As does extrahepatic spread.', 'Tal como a disseminação extra-hepática.')},
      {v: false, txt: _('Un ECOG de 1 no cambia el estadio BCLC.', 'ECOG 1 does not change the BCLC stage.', 'Um ECOG de 1 não muda o estádio BCLC.'), por: _('Con síntomas (ECOG 1-2) pasa a BCLC C.', 'With symptoms (ECOG 1-2) it moves to BCLC C.', 'Com sintomas (ECOG 1-2) passa a BCLC C.')},
      {v: true, txt: _('El BCLC 0 es un nódulo único de 2 cm o menos.', 'BCLC 0 is a single nodule of 2 cm or less.', 'O BCLC 0 é um nódulo único de 2 cm ou menos.'), por: _('Con buena función hepática y ECOG 0.', 'With good liver function and ECOG 0.', 'Com boa função hepática e ECOG 0.')},
      {v: false, txt: _('El BCLC B se trata de entrada con tratamiento sistémico.', 'BCLC B is treated with systemic therapy first.', 'O BCLC B trata-se de início com tratamento sistémico.'), por: _('Lo habitual es la quimioembolización.', 'Chemoembolisation is the usual choice.', 'O habitual é a quimioembolização.')}
    ],
    retos: {
      pre: {enun: _('Cirrótico Child A, ECOG 0, con un nódulo único de 4 cm sin invasión. ¿Qué estadio y tratamiento?', 'Child A cirrhotic, ECOG 0, with a single 4 cm nodule and no invasion. Which stage and treatment?', 'Cirrótico Child A, ECOG 0, com um nódulo único de 4 cm sem invasão. Que estádio e tratamento?'),
        pistas: [_('Único y sin invasión: aún es precoz.', 'Single and no invasion: still early.', 'Único e sem invasão: ainda é precoce.')], sol: _('BCLC A: resección, ablación o trasplante.', 'BCLC A: resection, ablation or transplant.', 'BCLC A: ressecção, ablação ou transplante.')},
      estadio: {enun: _('Carcinoma hepatocelular: {0}. ¿Qué estadio BCLC?', 'Hepatocellular carcinoma: {0}. Which BCLC stage?', 'Carcinoma hepatocelular: {0}. Que estádio BCLC?'),
        pistas: [_('Child C o ECOG > 2, D; invasión, diseminación o ECOG 1-2, C; único ≤ 2 cm, 0; único o hasta 3 ≤ 3 cm, A; el resto, B.', 'Child C or ECOG > 2, D; invasion, spread or ECOG 1-2, C; single ≤ 2 cm, 0; single or up to 3 ≤ 3 cm, A; the rest, B.', 'Child C ou ECOG > 2, D; invasão, disseminação ou ECOG 1-2, C; único ≤ 2 cm, 0; único ou até 3 ≤ 3 cm, A; o resto, B.')], sol: _('{1}.', '{1}.', '{1}.')},
      tto: {enun: _('¿Qué tratamiento propone el BCLC para el estadio {0}?', 'Which treatment does BCLC propose for stage {0}?', 'Que tratamento propõe o BCLC para o estádio {0}?'),
        pistas: [_('Curativo en 0 y A; locorregional en B; sistémico en C.', 'Curative in 0 and A; locoregional in B; systemic in C.', 'Curativo em 0 e A; locorregional em B; sistémico em C.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 3 · Trasplante: Milán y up-to-seven ── */
  milan: {
    ciclo: {
      experimenta: _('Cambia el número de nódulos y el tamaño del mayor, añade invasión o diseminación, y mira Milán y «up-to-seven».', 'Change the number of nodules and the size of the largest, add invasion or spread, and see Milan and up-to-seven.', 'Mude o número de nódulos e o tamanho do maior, acrescente invasão ou disseminação, e veja Milão e «up-to-seven».'),
      explica: _('Explica los criterios de Milán, qué amplían los «up-to-seven» y por qué la invasión vascular excluye del trasplante.', 'Explain the Milan criteria, what up-to-seven expands and why vascular invasion excludes transplant.', 'Explique os critérios de Milão, o que ampliam os «up-to-seven» e porque a invasão vascular exclui do transplante.'),
      conceptos: [
        _c('milan', _('único ≤ 5 cm o hasta 3 ≤ 3 cm', 'single ≤ 5 cm or up to 3 ≤ 3 cm', 'único ≤ 5 cm ou até 3 ≤ 3 cm'), '5 cm|3 cm|tres nodulos|unico', '5 cm|3 cm|three nodules|single', '5 cm|3 cm|tres nodulos|unico'),
        _c('siete', _('suma de 7', 'sum of 7', 'soma de 7'), 'siete|7|suma|up-to-seven', 'seven|7|sum|up-to-seven', 'sete|7|soma|up-to-seven'),
        _c('inv', _('sin invasión vascular', 'no vascular invasion', 'sem invasão vascular'), 'invasion vascular|macrovascular|extrahepatic', 'vascular invasion|macrovascular|extrahepatic', 'invasao vascular|macrovascular|extra-hepatic'),
        _c('recid', _('riesgo de recidiva', 'recurrence risk', 'risco de recidiva'), 'recidiva|supervivencia|resultados|afp', 'recurrence|survival|outcomes|afp', 'recidiva|sobrevivencia|resultados|afp')
      ]
    },
    res: {dentro: _('Dentro de Milán', 'Within Milan', 'Dentro de Milão'), up7: _('Fuera de Milán pero dentro de «up-to-seven»', 'Beyond Milan but within up-to-seven', 'Fora de Milão mas dentro de «up-to-seven»'), fuera: _('Fuera de Milán y de «up-to-seven»', 'Beyond Milan and up-to-seven', 'Fora de Milão e de «up-to-seven»')},
    pac: _('{0} nódulo(s), el mayor de {1} cm{2}', '{0} nodule(s), largest {1} cm{2}', '{0} nódulo(s), o maior de {1} cm{2}'),
    inv: {si: _(', con invasión vascular', ', with vascular invasion', ', com invasão vascular'), no: _(', sin invasión', ', no invasion', ', sem invasão')},
    preOp: [_('Sí: uno de 4,5 cm cumple Milán (único ≤ 5 cm)', 'Yes: a 4.5 cm single nodule meets Milan (single ≤ 5 cm)', 'Sim: um de 4,5 cm cumpre Milão (único ≤ 5 cm)'), _('No: ningún nódulo puede superar 3 cm', 'No: no nodule may exceed 3 cm', 'Não: nenhum nódulo pode passar de 3 cm'), _('No: el límite es 2 cm', 'No: the limit is 2 cm', 'Não: o limite é 2 cm'), _('Solo si la AFP es normal', 'Only if AFP is normal', 'Só se a AFP for normal')],
    afirma: [
      {v: true, txt: _('Tres nódulos de 3 cm cumplen los criterios de Milán.', 'Three 3 cm nodules meet the Milan criteria.', 'Três nódulos de 3 cm cumprem os critérios de Milão.'), por: _('Hasta tres, ninguno mayor de 3 cm.', 'Up to three, none over 3 cm.', 'Até três, nenhum maior de 3 cm.')},
      {v: false, txt: _('La invasión vascular macroscópica no impide el trasplante si se cumplen los tamaños.', 'Macroscopic vascular invasion does not prevent transplant if sizes are met.', 'A invasão vascular macroscópica não impede o transplante se se cumprirem os tamanhos.'), por: _('Excluye de los criterios: el riesgo de recidiva es muy alto.', 'It excludes from the criteria: recurrence risk is very high.', 'Exclui dos critérios: o risco de recidiva é muito alto.')},
      {v: true, txt: _('En «up-to-seven», el tamaño del mayor (cm) más el número de nódulos no debe pasar de 7.', 'In up-to-seven, the largest size (cm) plus the number of nodules must not exceed 7.', 'Em «up-to-seven», o tamanho do maior (cm) mais o número de nódulos não deve passar de 7.'), por: _('Y sin invasión microvascular en el estudio original.', 'And no microvascular invasion in the original study.', 'E sem invasão microvascular no estudo original.')},
      {v: false, txt: _('Un nódulo único de 6 cm cumple los criterios de Milán.', 'A single 6 cm nodule meets the Milan criteria.', 'Um nódulo único de 6 cm cumpre os critérios de Milão.'), por: _('El límite del nódulo único es 5 cm.', 'The single-nodule limit is 5 cm.', 'O limite do nódulo único é 5 cm.')}
    ],
    retos: {
      pre: {enun: _('Un cirrótico tiene un carcinoma hepatocelular único de 4,5 cm sin invasión. ¿Cumple los criterios de Milán?', 'A cirrhotic patient has a single 4.5 cm hepatocellular carcinoma without invasion. Are the Milan criteria met?', 'Um cirrótico tem um carcinoma hepatocelular único de 4,5 cm sem invasão. Cumpre os critérios de Milão?'),
        pistas: [_('El límite cambia si es único o múltiple.', 'The limit changes for single or multiple.', 'O limite muda se for único ou múltiplo.')], sol: _('Sí: un nódulo único de hasta 5 cm.', 'Yes: a single nodule up to 5 cm.', 'Sim: um nódulo único até 5 cm.')},
      milan: {enun: _('{0}. ¿Qué criterios cumple?', '{0}. Which criteria are met?', '{0}. Que critérios cumpre?'),
        pistas: [_('Milán: único ≤ 5 cm o hasta 3 ≤ 3 cm. «Up-to-seven»: número + mayor (cm) ≤ 7. Ninguno con invasión.', 'Milan: single ≤ 5 cm or up to 3 ≤ 3 cm. Up-to-seven: number + largest (cm) ≤ 7. Neither with invasion.', 'Milão: único ≤ 5 cm ou até 3 ≤ 3 cm. «Up-to-seven»: número + maior (cm) ≤ 7. Nenhum com invasão.')], sol: _('{1}.', '{1}.', '{1}.')},
      suma: {enun: _('{0} nódulos, el mayor de {1} cm. ¿Cuánto suma para «up-to-seven»?', '{0} nodules, largest {1} cm. What is the up-to-seven sum?', '{0} nódulos, o maior de {1} cm. Quanto soma para «up-to-seven»?'),
        pistas: [_('Número de nódulos más tamaño del mayor en cm.', 'Number of nodules plus largest size in cm.', 'Número de nódulos mais o tamanho do maior em cm.')], sol: _('{2}.', '{2}.', '{2}.')},
      afirma: _VF
    }
  },

  /* ── 4 · Remanente hepático ── */
  remanente: {
    ciclo: {
      experimenta: _('Cambia la talla y el peso, el volumen del remanente y el estado del hígado, y mira si el remanente basta.', 'Change height and weight, remnant volume and the state of the liver, and see whether the remnant is enough.', 'Mude a altura e o peso, o volume do remanescente e o estado do fígado, e veja se o remanescente basta.'),
      explica: _('Explica cómo se estima el remanente hepático, qué umbral se exige según el hígado y qué hacer si no llega.', 'Explain how the future liver remnant is estimated, what threshold is required depending on the liver and what to do if it falls short.', 'Explique como se estima o remanescente hepático, que limiar se exige segundo o fígado e o que fazer se não chegar.'),
      conceptos: [
        _c('vol', _('volumen total estandarizado', 'standardised total volume', 'volume total padronizado'), 'volumen|superficie corporal|estandarizado|vauthey', 'volume|body surface|standardised|standardized|vauthey', 'volume|superficie corporal|padronizado|vauthey'),
        _c('umb', _('20, 30 y 40 %', '20, 30 and 40%', '20, 30 e 40 %'), '20 %|30 %|40 %|umbral', '20%|30%|40%|threshold', '20 %|30 %|40 %|limiar'),
        _c('estado', _('según el hígado', 'depends on the liver', 'segundo o fígado'), 'cirrosis|quimioterapia|sano|esteatosis', 'cirrhosis|chemotherapy|healthy|steatosis', 'cirrose|quimioterapia|sao|esteatose'),
        _c('aumento', _('embolización portal o dos tiempos', 'portal embolisation or two stages', 'embolização portal ou dois tempos'), 'embolizacion portal|dos tiempos|alpps|hipertrofia', 'portal embolisation|portal embolization|two-stage|alpps|hypertrophy', 'embolizacao portal|dois tempos|alpps|hipertrofia')
      ]
    },
    estado: {sano: _('hígado sano', 'healthy liver', 'fígado saudável'), quimio: _('tras quimioterapia intensa', 'after intensive chemotherapy', 'após quimioterapia intensa'), cirrosis: _('cirrosis compensada', 'compensated cirrhosis', 'cirrose compensada')},
    umbral: {sano: _('20 %', '20%', '20 %'), quimio: _('30 %', '30%', '30 %'), cirrosis: _('40 %', '40%', '40 %')},
    preOp: [_('Depende: un 25 % basta en un hígado sano, pero no con cirrosis', 'It depends: 25% is enough in a healthy liver, but not with cirrhosis', 'Depende: 25 % basta num fígado saudável, mas não com cirrose'), _('Sí: siempre basta con más del 20 %', 'Yes: over 20% is always enough', 'Sim: basta sempre mais de 20 %'), _('No: siempre hace falta más del 50 %', 'No: over 50% is always needed', 'Não: é sempre preciso mais de 50 %'), _('El porcentaje no importa, solo el volumen absoluto', 'The percentage does not matter, only absolute volume', 'A percentagem não importa, só o volume absoluto')],
    afirma: [
      {v: true, txt: _('Con cirrosis se suele exigir un remanente de al menos el 40 %.', 'With cirrhosis a remnant of at least 40% is usually required.', 'Com cirrose costuma exigir-se um remanescente de pelo menos 40 %.'), por: _('El hígado enfermo regenera peor.', 'A diseased liver regenerates less well.', 'O fígado doente regenera pior.')},
      {v: false, txt: _('La embolización portal reduce el remanente hepático.', 'Portal vein embolisation reduces the liver remnant.', 'A embolização portal reduz o remanescente hepático.'), por: _('Hace crecer el remanente al embolizar el lado que se va a resecar.', 'It makes the remnant grow by embolising the side to be resected.', 'Faz crescer o remanescente ao embolizar o lado a ressecar.')},
      {v: true, txt: _('La fórmula de Vauthey estima el volumen hepático total a partir de la superficie corporal.', 'The Vauthey formula estimates total liver volume from body surface area.', 'A fórmula de Vauthey estima o volume hepático total a partir da superfície corporal.'), por: _('−794,41 + 1267,28 × superficie corporal.', '−794.41 + 1267.28 × body surface area.', '−794,41 + 1267,28 × superfície corporal.')},
      {v: false, txt: _('Tras quimioterapia intensa basta el mismo remanente que en un hígado sano.', 'After intensive chemotherapy the same remnant as in a healthy liver is enough.', 'Após quimioterapia intensa basta o mesmo remanescente que num fígado saudável.'), por: _('Se suele pedir un 30 %.', 'Around 30% is usually required.', 'Costuma pedir-se 30 %.')}
    ],
    retos: {
      pre: {enun: _('Una hepatectomía dejaría un remanente del 25 %. ¿Es suficiente?', 'A hepatectomy would leave a 25% remnant. Is it enough?', 'Uma hepatectomia deixaria um remanescente de 25 %. É suficiente?'),
        pistas: [_('Pregúntate cómo está el hígado.', 'Ask yourself what the liver is like.', 'Pergunte-se como está o fígado.')], sol: _('Depende del hígado: basta si está sano (20 %), no tras quimioterapia intensa (30 %) ni con cirrosis (40 %).', 'It depends on the liver: enough if healthy (20%), not after intensive chemotherapy (30%) or with cirrhosis (40%).', 'Depende do fígado: basta se estiver saudável (20 %), não após quimioterapia intensa (30 %) nem com cirrose (40 %).')},
      vht: {enun: _('Paciente de {0} cm y {1} kg. ¿Qué volumen hepático total estandarizado (mL) da la fórmula de Vauthey?', 'Patient of {0} cm and {1} kg. What standardised total liver volume (mL) does the Vauthey formula give?', 'Doente de {0} cm e {1} kg. Que volume hepático total padronizado (mL) dá a fórmula de Vauthey?'),
        pistas: [_('Superficie corporal de Mosteller: √(talla × peso / 3600); volumen = −794,41 + 1267,28 × superficie.', 'Mosteller body surface area: √(height × weight / 3600); volume = −794.41 + 1267.28 × surface.', 'Superfície corporal de Mosteller: √(altura × peso / 3600); volume = −794,41 + 1267,28 × superfície.')], sol: _('Superficie {2} m²: unos {3} mL.', 'Surface {2} m²: about {3} mL.', 'Superfície {2} m²: cerca de {3} mL.')},
      pct: {enun: _('El remanente mide {0} mL y el volumen hepático total estandarizado es {1} mL. ¿Qué porcentaje es?', 'The remnant measures {0} mL and the standardised total liver volume is {1} mL. What percentage is it?', 'O remanescente mede {0} mL e o volume hepático total padronizado é {1} mL. Que percentagem é?'),
        pistas: [_('Remanente entre volumen total, por 100.', 'Remnant divided by total volume, times 100.', 'Remanescente a dividir pelo volume total, vezes 100.')], sol: _('{2} %.', '{2}%.', '{2} %.')},
      umbral: {enun: _('¿Qué remanente mínimo se suele exigir ({0})?', 'What minimum remnant is usually required ({0})?', 'Que remanescente mínimo se costuma exigir ({0})?'),
        pistas: [_('Sano, tras quimioterapia y con cirrosis: el umbral sube.', 'Healthy, after chemotherapy and with cirrhosis: the threshold rises.', 'Saudável, após quimioterapia e com cirrose: o limiar sobe.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 5 · Metástasis colorrectales: Fong ── */
  fong: {
    ciclo: {
      experimenta: _('Marca los cinco factores de Fong y mira la puntuación y el grupo de riesgo.', 'Tick the five Fong factors and see the score and risk group.', 'Marque os cinco fatores de Fong e veja a pontuação e o grupo de risco.'),
      explica: _('Explica los cinco factores de Fong, qué indica una puntuación alta y por qué no contraindica por sí sola la resección.', 'Explain the five Fong factors, what a high score indicates and why it does not on its own rule out resection.', 'Explique os cinco fatores de Fong, o que indica uma pontuação alta e porque não contraindica por si só a ressecção.'),
      conceptos: [
        _c('cinco', _('cinco factores', 'five factors', 'cinco fatores'), 'ganglios|intervalo|numero|cea|tamano', 'nodes|interval|number|cea|size', 'ganglios|intervalo|numero|cea|tamanho'),
        _c('cortes', _('12 meses, 200 y 5 cm', '12 months, 200 and 5 cm', '12 meses, 200 e 5 cm'), '12 meses|200|5 cm', '12 months|200|5 cm', '12 meses|200|5 cm'),
        _c('riesgo', _('0-2 bajo, 3-5 alto', '0-2 low, 3-5 high', '0-2 baixo, 3-5 alto'), 'bajo riesgo|alto riesgo|recidiva|supervivencia', 'low risk|high risk|recurrence|survival', 'baixo risco|alto risco|recidiva|sobrevivencia'),
        _c('neo', _('quimioterapia perioperatoria', 'perioperative chemotherapy', 'quimioterapia perioperatória'), 'quimioterapia|neoadyuvan|perioperatori|comite', 'chemotherapy|neoadjuvant|perioperative|board', 'quimioterapia|neoadjuvan|perioperatori|reuniao')
      ]
    },
    fac: {ganglios: _('primario con ganglios afectados', 'node-positive primary', 'primário com gânglios afetados'), intervalo: _('intervalo libre de enfermedad menor de 12 meses', 'disease-free interval under 12 months', 'intervalo livre de doença inferior a 12 meses'), numero: _('más de una metástasis', 'more than one metastasis', 'mais de uma metástase'), cea: _('CEA mayor de 200 ng/mL', 'CEA over 200 ng/mL', 'CEA superior a 200 ng/mL'), tamano: _('metástasis mayor de 5 cm', 'metastasis larger than 5 cm', 'metástase maior de 5 cm')},
    riesgo: {bajo: _('Riesgo bajo (0-2)', 'Low risk (0-2)', 'Risco baixo (0-2)'), alto: _('Riesgo alto (3-5)', 'High risk (3-5)', 'Risco alto (3-5)')},
    pac: _('primario {0}; intervalo libre de {1} meses; {2} metástasis, la mayor de {3} cm; CEA {4} ng/mL', 'primary {0}; disease-free interval {1} months; {2} metastases, largest {3} cm; CEA {4} ng/mL', 'primário {0}; intervalo livre de {1} meses; {2} metástases, a maior de {3} cm; CEA {4} ng/mL'),
    gang: {si: _('N+', 'N+', 'N+'), no: _('N0', 'N0', 'N0')},
    preOp: [_('No: es de alto riesgo, pero puede operarse con quimioterapia perioperatoria', 'No: it is high risk, but surgery is possible with perioperative chemotherapy', 'Não: é de alto risco, mas pode operar-se com quimioterapia perioperatória'), _('Sí: una puntuación de 3 o más contraindica la cirugía', 'Yes: a score of 3 or more contraindicates surgery', 'Sim: uma pontuação de 3 ou mais contraindica a cirurgia'), _('Sí: solo se operan las metástasis únicas', 'Yes: only single metastases are operated on', 'Sim: só se operam as metástases únicas'), _('No importa: la puntuación de Fong solo vale para el hígado sano', 'It does not matter: the Fong score only applies to healthy livers', 'Não importa: a pontuação de Fong só vale para fígados saudáveis')],
    afirma: [
      {v: true, txt: _('Un intervalo libre de enfermedad menor de 12 meses suma un punto en la escala de Fong.', 'A disease-free interval under 12 months adds one point on the Fong score.', 'Um intervalo livre de doença inferior a 12 meses soma um ponto na escala de Fong.'), por: _('Es uno de los cinco factores.', 'It is one of the five factors.', 'É um dos cinco fatores.')},
      {v: false, txt: _('Una puntuación de Fong de 3 contraindica la resección.', 'A Fong score of 3 contraindicates resection.', 'Uma pontuação de Fong de 3 contraindica a ressecção.'), por: _('Indica más riesgo de recidiva, no una contraindicación.', 'It indicates higher recurrence risk, not a contraindication.', 'Indica mais risco de recidiva, não uma contraindicação.')},
      {v: true, txt: _('El CEA mayor de 200 ng/mL es un factor de Fong.', 'CEA over 200 ng/mL is a Fong factor.', 'O CEA superior a 200 ng/mL é um fator de Fong.'), por: _('Con ganglios, intervalo, número y tamaño.', 'Along with nodes, interval, number and size.', 'Com gânglios, intervalo, número e tamanho.')},
      {v: false, txt: _('La escala de Fong se basa en la imagen del PET.', 'The Fong score is based on PET imaging.', 'A escala de Fong baseia-se na imagem do PET.'), por: _('Usa datos clínicos sencillos.', 'It uses simple clinical data.', 'Usa dados clínicos simples.')}
    ],
    retos: {
      pre: {enun: _('Un paciente con metástasis hepáticas colorrectales tiene una puntuación de Fong de 4. ¿Contraindica eso la resección?', 'A patient with colorectal liver metastases has a Fong score of 4. Does that contraindicate resection?', 'Um doente com metástases hepáticas colorretais tem uma pontuação de Fong de 4. Isso contraindica a ressecção?'),
        pistas: [_('Piensa en qué predice la escala.', 'Think about what the score predicts.', 'Pense no que a escala prevê.')], sol: _('No: indica alto riesgo de recidiva; suele valorarse quimioterapia perioperatoria.', 'No: it indicates high recurrence risk; perioperative chemotherapy is usually considered.', 'Não: indica alto risco de recidiva; costuma considerar-se quimioterapia perioperatória.')},
      score: {enun: _('Metástasis hepáticas: {0}. ¿Cuál es la puntuación de Fong?', 'Liver metastases: {0}. What is the Fong score?', 'Metástases hepáticas: {0}. Qual é a pontuação de Fong?'),
        pistas: [_('Un punto por N+, intervalo < 12 meses, más de una, mayor de 5 cm y CEA > 200.', 'One point each for N+, interval < 12 months, more than one, larger than 5 cm and CEA > 200.', 'Um ponto por N+, intervalo < 12 meses, mais de uma, maior de 5 cm e CEA > 200.')], sol: _('{1}: {2}.', '{1}: {2}.', '{1}: {2}.')},
      factor: {enun: _('Metástasis hepáticas: {0}. ¿Qué factor de Fong tiene?', 'Liver metastases: {0}. Which Fong factor is present?', 'Metástases hepáticas: {0}. Que fator de Fong tem?'),
        pistas: [_('Revisa los cinco cortes uno a uno.', 'Check the five cut-offs one by one.', 'Reveja os cinco cortes um a um.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 6 · Páncreas: resecabilidad y fístula ── */
  resec: {
    ciclo: {
      experimenta: _('Cambia el contacto del tumor con la arteria mesentérica superior o el tronco celíaco y con la vena mesentérica superior o la porta.', 'Change the tumour’s contact with the superior mesenteric artery or coeliac trunk and with the superior mesenteric or portal vein.', 'Mude o contacto do tumor com a artéria mesentérica superior ou o tronco celíaco e com a veia mesentérica superior ou a porta.'),
      explica: _('Explica cómo se clasifica la resecabilidad del adenocarcinoma de páncreas y qué cambia en el tratamiento de cada grupo.', 'Explain how resectability of pancreatic adenocarcinoma is classified and what changes in the treatment of each group.', 'Explique como se classifica a ressecabilidade do adenocarcinoma do pâncreas e o que muda no tratamento de cada grupo.'),
      conceptos: [
        _c('art', _('contacto arterial', 'arterial contact', 'contacto arterial'), 'arteria|mesenterica superior|tronco celiaco|hepatica', 'artery|superior mesenteric|coeliac|celiac|hepatic', 'arteria|mesenterica superior|tronco celiaco|hepatica'),
        _c('ven', _('contacto venoso y reconstrucción', 'venous contact and reconstruction', 'contacto venoso e reconstrução'), 'vena|porta|reconstru', 'vein|portal|reconstruct', 'veia|porta|reconstru'),
        _c('grados', _('180 grados', '180 degrees', '180 graus'), '180|grados', '180|degrees', '180|graus'),
        _c('neo', _('neoadyuvancia en borderline', 'neoadjuvant therapy in borderline', 'neoadjuvância no borderline'), 'neoadyuvan|borderline|quimioterapia|localmente avanzado', 'neoadjuvant|borderline|chemotherapy|locally advanced', 'neoadjuvan|borderline|quimioterapia|localmente avancado')
      ]
    },
    grupo: {r: _('Resecable', 'Resectable', 'Ressecável'), br: _('Borderline resecable', 'Borderline resectable', 'Borderline ressecável'), la: _('Localmente avanzado', 'Locally advanced', 'Localmente avançado')},
    art: {no: _('sin contacto arterial', 'no arterial contact', 'sem contacto arterial'), menos180: _('contacto arterial menor de 180°', 'arterial contact under 180°', 'contacto arterial inferior a 180°'), mas180: _('contacto arterial de 180° o más', 'arterial contact of 180° or more', 'contacto arterial de 180° ou mais')},
    ven: {no: _('sin contacto venoso', 'no venous contact', 'sem contacto venoso'), menos180: _('contacto venoso menor de 180° sin deformarla', 'venous contact under 180° without distortion', 'contacto venoso inferior a 180° sem a deformar'), mas180rec: _('contacto venoso de 180° o más, u oclusión, reconstruible', 'venous contact of 180° or more, or occlusion, reconstructable', 'contacto venoso de 180° ou mais, ou oclusão, reconstruível'), norec: _('afectación venosa no reconstruible', 'non-reconstructable venous involvement', 'envolvimento venoso não reconstruível')},
    trata: {r: _('Cirugía y quimioterapia adyuvante', 'Surgery and adjuvant chemotherapy', 'Cirurgia e quimioterapia adjuvante'), br: _('Neoadyuvancia y reevaluación para cirugía', 'Neoadjuvant therapy and reassessment for surgery', 'Neoadjuvância e reavaliação para cirurgia'), la: _('Quimioterapia de inducción; cirugía solo si hay buena respuesta', 'Induction chemotherapy; surgery only with a good response', 'Quimioterapia de indução; cirurgia só com boa resposta')},
    fis: {bl: _('Fuga bioquímica (no es fístula)', 'Biochemical leak (not a fistula)', 'Fuga bioquímica (não é fístula)'), B: _('Fístula grado B', 'Grade B fistula', 'Fístula grau B'), C: _('Fístula grado C', 'Grade C fistula', 'Fístula grau C')},
    casos: [
      {k: 'bl', txt: _('Amilasa del drenaje tres veces por encima del límite al tercer día, sin repercusión clínica.', 'Drain amylase three times the upper limit on day 3, with no clinical impact.', 'Amilase do dreno três vezes acima do limite ao terceiro dia, sem repercussão clínica.'), por: _('Sin impacto clínico es una fuga bioquímica.', 'Without clinical impact it is a biochemical leak.', 'Sem impacto clínico é uma fuga bioquímica.')},
      {k: 'B', txt: _('Colección peripancreática que necesita drenaje percutáneo y antibióticos, sin fallo de órganos.', 'Peripancreatic collection needing percutaneous drainage and antibiotics, without organ failure.', 'Coleção peripancreática que precisa de drenagem percutânea e antibióticos, sem falência de órgãos.'), por: _('Cambia el manejo sin fallo orgánico.', 'Management changes without organ failure.', 'Muda o manejo sem falência orgânica.')},
      {k: 'B', txt: _('Drenaje con amilasa alta que sigue más de tres semanas.', 'High-amylase drain kept for more than three weeks.', 'Dreno com amilase alta mantido mais de três semanas.'), por: _('Drenaje persistente: grado B.', 'Persistent drainage: grade B.', 'Drenagem persistente: grau B.')},
      {k: 'C', txt: _('Fístula con sepsis y fallo renal que obliga a reintervenir.', 'Fistula with sepsis and kidney failure requiring reoperation.', 'Fístula com sépsis e insuficiência renal que obriga a reintervir.'), por: _('Reintervención o fallo de órganos: grado C.', 'Reoperation or organ failure: grade C.', 'Reintervenção ou falência de órgãos: grau C.')}
    ],
    preOp: [_('Borderline resecable: neoadyuvancia y reevaluación', 'Borderline resectable: neoadjuvant therapy and reassessment', 'Borderline ressecável: neoadjuvância e reavaliação'), _('Resecable: cirugía directa', 'Resectable: upfront surgery', 'Ressecável: cirurgia direta'), _('Localmente avanzado: irresecable siempre', 'Locally advanced: always unresectable', 'Localmente avançado: sempre irressecável'), _('Metastásico', 'Metastatic', 'Metastático')],
    afirma: [
      {v: true, txt: _('Un contacto de la arteria mesentérica superior de 180° o más define un tumor localmente avanzado.', 'Superior mesenteric artery contact of 180° or more defines a locally advanced tumour.', 'Um contacto da artéria mesentérica superior de 180° ou mais define um tumor localmente avançado.'), por: _('Por debajo de 180°, borderline.', 'Below 180°, borderline.', 'Abaixo de 180°, borderline.')},
      {v: false, txt: _('Cualquier contacto con la vena porta hace el tumor irresecable.', 'Any contact with the portal vein makes the tumour unresectable.', 'Qualquer contacto com a veia porta torna o tumor irressecável.'), por: _('Si es reconstruible, es resecable o borderline.', 'If reconstructable, it is resectable or borderline.', 'Se for reconstruível, é ressecável ou borderline.')},
      {v: true, txt: _('En la definición ISGPS de 2016, la fuga bioquímica ya no se considera fístula.', 'In the 2016 ISGPS definition, a biochemical leak is no longer considered a fistula.', 'Na definição ISGPS de 2016, a fuga bioquímica já não se considera fístula.'), por: _('Antes era el grado A.', 'It used to be grade A.', 'Antes era o grau A.')},
      {v: false, txt: _('Una fístula que obliga a reintervenir es de grado B.', 'A fistula needing reoperation is grade B.', 'Uma fístula que obriga a reintervir é de grau B.'), por: _('La reintervención la hace grado C.', 'Reoperation makes it grade C.', 'A reintervenção torna-a grau C.')}
    ],
    retos: {
      pre: {enun: _('Adenocarcinoma de cabeza de páncreas que contacta 120° con la arteria mesentérica superior, sin metástasis. ¿Cómo se clasifica?', 'Pancreatic head adenocarcinoma with 120° contact with the superior mesenteric artery, no metastases. How is it classified?', 'Adenocarcinoma da cabeça do pâncreas com contacto de 120° com a artéria mesentérica superior, sem metástases. Como se classifica?'),
        pistas: [_('El corte arterial es 180°.', 'The arterial cut-off is 180°.', 'O corte arterial é 180°.')], sol: _('Borderline resecable: neoadyuvancia y reevaluación.', 'Borderline resectable: neoadjuvant therapy and reassessment.', 'Borderline ressecável: neoadjuvância e reavaliação.')},
      grupo: {enun: _('Tumor de páncreas con {0} y {1}. ¿Cómo se clasifica?', 'Pancreatic tumour with {0} and {1}. How is it classified?', 'Tumor do pâncreas com {0} e {1}. Como se classifica?'),
        pistas: [_('Arteria ≥ 180° o vena no reconstruible: localmente avanzado; arteria < 180° o vena ≥ 180° reconstruible: borderline.', 'Artery ≥ 180° or non-reconstructable vein: locally advanced; artery < 180° or reconstructable vein ≥ 180°: borderline.', 'Artéria ≥ 180° ou veia não reconstruível: localmente avançado; artéria < 180° ou veia ≥ 180° reconstruível: borderline.')], sol: _('{2}.', '{2}.', '{2}.')},
      fistula: _CL('¿Cómo se gradúa según el ISGPS de 2016? {0}', 'How is it graded by the 2016 ISGPS? {0}', 'Como se gradua segundo o ISGPS de 2016? {0}', 'Mira si cambia el manejo y si hay fallo de órganos o reintervención.', 'Check whether management changes and whether there is organ failure or reoperation.', 'Veja se muda o manejo e se há falência de órgãos ou reintervenção.'),
      afirma: _VF
    }
  },

  /* ── 7 · NMPI: Fukuoka ── */
  nmpi: {
    ciclo: {
      experimenta: _('Marca los hallazgos de la resonancia y la ecoendoscopia y mira si hay estigmas de alto riesgo o signos preocupantes.', 'Tick the MRI and endoscopic ultrasound findings and see whether there are high-risk stigmata or worrisome features.', 'Marque os achados da ressonância e da ecoendoscopia e veja se há estigmas de alto risco ou sinais preocupantes.'),
      explica: _('Explica la diferencia entre estigmas de alto riesgo y signos preocupantes en una NMPI y qué conducta corresponde a cada uno.', 'Explain the difference between high-risk stigmata and worrisome features in IPMN and what to do with each.', 'Explique a diferença entre estigmas de alto risco e sinais preocupantes numa NMPI e que conduta corresponde a cada um.'),
      conceptos: [
        _c('alto', _('estigmas de alto riesgo', 'high-risk stigmata', 'estigmas de alto risco'), 'ictericia|nodulo|10 mm|alto riesgo', 'jaundice|nodule|10 mm|high-risk', 'ictericia|nodulo|10 mm|alto risco'),
        _c('preoc', _('signos preocupantes', 'worrisome features', 'sinais preocupantes'), 'preocupante|3 cm|5 a 9|crecimiento|ca 19-9', 'worrisome|3 cm|5 to 9|growth|ca 19-9', 'preocupante|3 cm|5 a 9|crescimento|ca 19-9'),
        _c('eus', _('ecoendoscopia', 'endoscopic ultrasound', 'ecoendoscopia'), 'ecoendoscopia|eus|puncion', 'endoscopic ultrasound|eus|aspiration', 'ecoendoscopia|eus|puncao'),
        _c('cir', _('cirugía si alto riesgo', 'surgery if high risk', 'cirurgia se alto risco'), 'cirugia|reseccion|vigilancia|seguimiento', 'surgery|resection|surveillance|follow-up', 'cirurgia|resseccao|vigilancia|seguimento')
      ]
    },
    hall: {ictericia: _('ictericia obstructiva con quiste en la cabeza', 'obstructive jaundice with a head cyst', 'icterícia obstrutiva com quisto na cabeça'), nodulo5: _('nódulo mural captante de 5 mm o más', 'enhancing mural nodule of 5 mm or more', 'nódulo mural captante de 5 mm ou mais'), conducto10: _('conducto principal de 10 mm o más', 'main duct of 10 mm or more', 'ducto principal de 10 mm ou mais'), tam3: _('quiste de 3 cm o más', 'cyst of 3 cm or more', 'quisto de 3 cm ou mais'), nodulo: _('nódulo mural captante menor de 5 mm', 'enhancing mural nodule under 5 mm', 'nódulo mural captante inferior a 5 mm'), paredes: _('paredes quísticas engrosadas y captantes', 'thickened, enhancing cyst walls', 'paredes quísticas espessadas e captantes'), conducto5: _('conducto principal de 5 a 9 mm', 'main duct of 5 to 9 mm', 'ducto principal de 5 a 9 mm'), cambio: _('cambio brusco de calibre del conducto con atrofia distal', 'abrupt change in duct calibre with distal atrophy', 'mudança brusca de calibre do ducto com atrofia distal'), adenopatias: _('adenopatías', 'lymphadenopathy', 'adenopatias'), ca199: _('CA 19-9 elevado', 'raised CA 19-9', 'CA 19-9 elevado'), crec: _('crecimiento de 5 mm o más en 2 años', 'growth of 5 mm or more in 2 years', 'crescimento de 5 mm ou mais em 2 anos'), pancreatitis: _('pancreatitis', 'pancreatitis', 'pancreatite')},
    tipo: {alto: _('Estigma de alto riesgo', 'High-risk stigma', 'Estigma de alto risco'), preoc: _('Signo preocupante', 'Worrisome feature', 'Sinal preocupante'), nada: _('Ninguno de los dos', 'Neither', 'Nenhum dos dois')},
    cond: {cirugia: _('Valorar la cirugía', 'Consider surgery', 'Considerar a cirurgia'), eus: _('Ecoendoscopia', 'Endoscopic ultrasound', 'Ecoendoscopia'), seguir: _('Seguimiento por imagen según el tamaño', 'Imaging follow-up by size', 'Seguimento por imagem segundo o tamanho')},
    sinHall: _('quiste de rama secundaria de 1,5 cm sin otros hallazgos', '1.5 cm branch-duct cyst with no other findings', 'quisto de ramo secundário de 1,5 cm sem outros achados'),
    preOp: [_('Seguimiento: 2 cm sin otros hallazgos no es preocupante', 'Follow-up: 2 cm with no other findings is not worrisome', 'Seguimento: 2 cm sem outros achados não é preocupante'), _('Cirugía: todo quiste mucinoso se opera', 'Surgery: every mucinous cyst is removed', 'Cirurgia: todo o quisto mucinoso se opera'), _('Ecoendoscopia con punción obligatoria', 'Mandatory endoscopic ultrasound with aspiration', 'Ecoendoscopia com punção obrigatória'), _('Alta: no necesita seguimiento', 'Discharge: no follow-up needed', 'Alta: não precisa de seguimento')],
    afirma: [
      {v: true, txt: _('Un conducto pancreático principal de 10 mm o más es un estigma de alto riesgo.', 'A main pancreatic duct of 10 mm or more is a high-risk stigma.', 'Um ducto pancreático principal de 10 mm ou mais é um estigma de alto risco.'), por: _('De 5 a 9 mm es signo preocupante.', '5 to 9 mm is a worrisome feature.', 'De 5 a 9 mm é sinal preocupante.')},
      {v: false, txt: _('Un quiste de 3 cm es por sí solo indicación de cirugía.', 'A 3 cm cyst is by itself an indication for surgery.', 'Um quisto de 3 cm é por si só indicação cirúrgica.'), por: _('Es un signo preocupante: se estudia con ecoendoscopia.', 'It is a worrisome feature: it is studied with endoscopic ultrasound.', 'É um sinal preocupante: estuda-se com ecoendoscopia.')},
      {v: true, txt: _('Un nódulo mural captante de 5 mm o más es un estigma de alto riesgo.', 'An enhancing mural nodule of 5 mm or more is a high-risk stigma.', 'Um nódulo mural captante de 5 mm ou mais é um estigma de alto risco.'), por: _('Por debajo de 5 mm es preocupante.', 'Below 5 mm it is worrisome.', 'Abaixo de 5 mm é preocupante.')},
      {v: false, txt: _('El CA 19-9 elevado no se considera en los criterios de Fukuoka.', 'Raised CA 19-9 is not considered in the Fukuoka criteria.', 'O CA 19-9 elevado não se considera nos critérios de Fukuoka.'), por: _('Es un signo preocupante desde 2017.', 'It has been a worrisome feature since 2017.', 'É um sinal preocupante desde 2017.')}
    ],
    retos: {
      pre: {enun: _('NMPI de rama secundaria de 2 cm, sin nódulos y con conducto principal normal. ¿Qué haces?', 'Branch-duct IPMN of 2 cm, no nodules and a normal main duct. What do you do?', 'NMPI de ramo secundário de 2 cm, sem nódulos e com ducto principal normal. O que faz?'),
        pistas: [_('Busca estigmas o signos preocupantes.', 'Look for stigmata or worrisome features.', 'Procure estigmas ou sinais preocupantes.')], sol: _('Seguimiento por imagen: no tiene estigmas ni signos preocupantes.', 'Imaging follow-up: it has no stigmata or worrisome features.', 'Seguimento por imagem: não tem estigmas nem sinais preocupantes.')},
      tipo: {enun: _('En una NMPI, ¿qué es este hallazgo? {0}', 'In an IPMN, what is this finding? {0}', 'Numa NMPI, o que é este achado? {0}'),
        pistas: [_('Alto riesgo: ictericia, nódulo ≥ 5 mm, conducto ≥ 10 mm.', 'High risk: jaundice, nodule ≥ 5 mm, duct ≥ 10 mm.', 'Alto risco: icterícia, nódulo ≥ 5 mm, ducto ≥ 10 mm.')], sol: _('{1}.', '{1}.', '{1}.')},
      cond: {enun: _('NMPI con: {0}. ¿Qué conducta propone Fukuoka?', 'IPMN with: {0}. What does Fukuoka suggest?', 'NMPI com: {0}. Que conduta propõe Fukuoka?'),
        pistas: [_('Estigma de alto riesgo: cirugía; signo preocupante: ecoendoscopia; nada: seguimiento.', 'High-risk stigma: surgery; worrisome feature: EUS; neither: follow-up.', 'Estigma de alto risco: cirurgia; sinal preocupante: ecoendoscopia; nada: seguimento.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  },

  /* ── 8 · Colangiocarcinoma hiliar: Bismuth-Corlette ── */
  bismuth: {
    ciclo: {
      experimenta: _('Extiende el tumor hasta la confluencia y los conductos de segundo orden y mira el tipo de Bismuth-Corlette.', 'Extend the tumour to the confluence and second-order ducts and see the Bismuth-Corlette type.', 'Estenda o tumor até à confluência e aos ductos de segunda ordem e veja o tipo de Bismuth-Corlette.'),
      explica: _('Explica los tipos de Bismuth-Corlette y cómo orientan la resección hepática que acompaña a la de la vía biliar.', 'Explain the Bismuth-Corlette types and how they guide the liver resection that accompanies bile duct resection.', 'Explique os tipos de Bismuth-Corlette e como orientam a ressecção hepática que acompanha a da via biliar.'),
      conceptos: [
        _c('conf', _('la confluencia', 'the confluence', 'a confluência'), 'confluencia|hilio|tipo ii', 'confluence|hilum|type ii', 'confluencia|hilo|tipo ii'),
        _c('lado', _('IIIa derecho, IIIb izquierdo', 'IIIa right, IIIb left', 'IIIa direito, IIIb esquerdo'), 'iiia|iiib|derech|izquierd', 'iiia|iiib|right|left', 'iiia|iiib|direit|esquerd'),
        _c('hepat', _('hepatectomía asociada', 'associated hepatectomy', 'hepatectomia associada'), 'hepatectomia|lobulo caudado|reseccion hepatica', 'hepatectomy|caudate|liver resection', 'hepatectomia|lobo caudado|resseccao hepatica'),
        _c('iv', _('tipo IV', 'type IV', 'tipo IV'), 'tipo iv|ambos|bilateral|trasplante', 'type iv|both|bilateral|transplant', 'tipo iv|ambos|bilateral|transplante')
      ]
    },
    tipo: {I: _('Tipo I', 'Type I', 'Tipo I'), II: _('Tipo II', 'Type II', 'Tipo II'), IIIa: _('Tipo IIIa', 'Type IIIa', 'Tipo IIIa'), IIIb: _('Tipo IIIb', 'Type IIIb', 'Tipo IIIb'), IV: _('Tipo IV', 'Type IV', 'Tipo IV')},
    tipoD: {I: _('por debajo de la confluencia', 'below the confluence', 'abaixo da confluência'), II: _('alcanza la confluencia', 'reaches the confluence', 'atinge a confluência'), IIIa: _('se extiende al conducto hepático derecho', 'extends into the right hepatic duct', 'estende-se ao ducto hepático direito'), IIIb: _('se extiende al conducto hepático izquierdo', 'extends into the left hepatic duct', 'estende-se ao ducto hepático esquerdo'), IV: _('afecta a los dos conductos hepáticos', 'involves both hepatic ducts', 'envolve os dois ductos hepáticos')},
    preOp: [_('Tipo IIIa: hepatectomía derecha ampliada con el caudado', 'Type IIIa: extended right hepatectomy with the caudate', 'Tipo IIIa: hepatectomia direita alargada com o caudado'), _('Tipo II: solo resección de la vía biliar', 'Type II: bile duct resection only', 'Tipo II: só ressecção da via biliar'), _('Tipo IIIb: hepatectomía izquierda', 'Type IIIb: left hepatectomy', 'Tipo IIIb: hepatectomia esquerda'), _('Tipo IV: irresecable siempre', 'Type IV: always unresectable', 'Tipo IV: sempre irressecável')],
    afirma: [
      {v: true, txt: _('En el tipo IIIa el tumor llega al conducto hepático derecho.', 'In type IIIa the tumour reaches the right hepatic duct.', 'No tipo IIIa o tumor chega ao ducto hepático direito.'), por: _('IIIb, al izquierdo.', 'IIIb, the left one.', 'IIIb, ao esquerdo.')},
      {v: false, txt: _('El colangiocarcinoma hiliar se trata solo con resección de la vía biliar.', 'Hilar cholangiocarcinoma is treated with bile duct resection alone.', 'O colangiocarcinoma hilar trata-se só com ressecção da via biliar.'), por: _('Suele asociarse hepatectomía, a menudo con el lóbulo caudado.', 'Hepatectomy is usually added, often with the caudate lobe.', 'Costuma associar-se hepatectomia, muitas vezes com o lobo caudado.')},
      {v: true, txt: _('El tipo IV afecta a los conductos de ambos lados.', 'Type IV involves the ducts on both sides.', 'O tipo IV envolve os ductos de ambos os lados.'), por: _('O es multifocal.', 'Or is multifocal.', 'Ou é multifocal.')},
      {v: false, txt: _('La clasificación de Bismuth-Corlette valora la invasión vascular.', 'The Bismuth-Corlette classification assesses vascular invasion.', 'A classificação de Bismuth-Corlette avalia a invasão vascular.'), por: _('Solo describe la extensión biliar; la vascular se valora aparte.', 'It only describes biliary extent; vascular invasion is assessed separately.', 'Só descreve a extensão biliar; a vascular avalia-se à parte.')}
    ],
    retos: {
      pre: {enun: _('Un colangiocarcinoma hiliar alcanza la confluencia y se extiende al conducto hepático derecho. ¿Qué tipo es y qué resección se plantea?', 'A hilar cholangiocarcinoma reaches the confluence and extends into the right hepatic duct. What type is it and which resection is considered?', 'Um colangiocarcinoma hilar atinge a confluência e estende-se ao ducto hepático direito. Que tipo é e que ressecção se propõe?'),
        pistas: [_('El lado afectado decide el hígado que se reseca.', 'The affected side decides which liver is resected.', 'O lado afetado decide o fígado que se resseca.')], sol: _('Tipo IIIa: hepatectomía derecha ampliada con el caudado.', 'Type IIIa: extended right hepatectomy with the caudate.', 'Tipo IIIa: hepatectomia direita alargada com o caudado.')},
      tipo: {enun: _('Colangiocarcinoma hiliar que {0}. ¿Qué tipo de Bismuth-Corlette es?', 'Hilar cholangiocarcinoma that {0}. Which Bismuth-Corlette type?', 'Colangiocarcinoma hilar que {0}. Que tipo de Bismuth-Corlette é?'),
        pistas: [_('I por debajo, II confluencia, IIIa derecha, IIIb izquierda, IV ambas.', 'I below, II confluence, IIIa right, IIIb left, IV both.', 'I abaixo, II confluência, IIIa direita, IIIb esquerda, IV ambas.')], sol: _('{1}.', '{1}.', '{1}.')},
      afirma: _VF
    }
  }
};
