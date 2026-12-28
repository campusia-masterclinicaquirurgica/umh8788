"""Prueba de la interfaz de umh8788 con Chromium e IA simulada:
AXE=/ruta/axe.min.js python3 tests/smoke_test.py [carpeta_capturas]"""
import asyncio, json, os, pathlib, sys, zipfile
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from forja_test import Harness
ROOT = pathlib.Path(__file__).resolve().parent.parent; CAP = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else None
AXE = pathlib.Path(os.environ.get('AXE', '/tmp/ax/node_modules/axe-core/axe.min.js')); LABS = ['funcion', 'bclc', 'milan', 'remanente', 'fong', 'resec', 'nmpi', 'bismuth']; ok = True
def check(n, c, x=''):
    global ok; ok &= bool(c); print('✓' if c else '✕', n, x if not c else '')
FUGA = ''
EXPL = {'funcion': 'El Child-Pugh suma bilirrubina, albúmina, INR, ascitis y encefalopatía en clases A, B o C de 5 a 15; el MELD añade la creatinina; la reserva decide si cabe una resección.',
  'bclc': 'El BCLC combina carga tumoral, función hepática y estado general (ECOG); en 0 y A, resección, ablación o trasplante; en B, quimioembolización (TACE); en C, sistémico; en D, soporte.',
  'milan': 'Milán: único de hasta 5 cm o hasta tres nódulos de 3 cm; up-to-seven suma el número y el tamaño hasta 7; la invasión vascular excluye por la recidiva.',
  'remanente': 'Se estima el volumen total estandarizado por la superficie corporal (Vauthey); el umbral es 20 %, 30 % o 40 % según hígado sano, quimioterapia o cirrosis; si no llega, embolización portal.',
  'fong': 'Los factores son ganglios, intervalo, número, CEA y tamaño, con cortes de 12 meses, 200 y 5 cm; de 3 a 5 es alto riesgo de recidiva, y se valora quimioterapia perioperatoria.',
  'resec': 'Se mira el contacto con la arteria mesentérica superior y la vena porta en grados, con el corte de 180; si es reconstruible es borderline y se da neoadyuvancia.',
  'nmpi': 'La ictericia, el nódulo de 5 mm o el conducto de 10 mm son de alto riesgo; el quiste de 3 cm es preocupante y pide ecoendoscopia; con alto riesgo, cirugía.',
  'bismuth': 'El tipo II alcanza la confluencia; IIIa va al lado derecho y IIIb al izquierdo; se asocia hepatectomía con el lóbulo caudado; el tipo IV afecta a ambos.'}
async def reply(prov, system, user, info): return ('t', 'Piensa en el estadio. ' + FUGA + ' ¿Qué mirarías primero?')
async def axe(p, donde):
    await p.wait_for_timeout(500)
    if not AXE.exists(): return print('  (sin axe-core: accesibilidad no comprobada)')
    if not await p.evaluate("typeof axe!=='undefined'"): await p.evaluate(AXE.read_text())
    v = await p.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}).then(r=>r.violations.map(v=>v.id+': '+v.nodes.slice(0,3).map(n=>n.target.join(' ')+' '+(n.any[0]?.message||'')).join(' | ')))")
    check('accesibilidad AA: ' + donde, not v, '\n     ' + '\n     '.join(v))
async def rango(p, sel, v): await p.evaluate("([s,v])=>{const i=document.querySelector(s);i.value=v;i.dispatchEvent(new Event('input'))}", [sel, v])
RIS = """TY  - JOUR
AU  - Cook, Richard J.
AU  - Sackett, David L.
TI  - The number needed to treat: a clinically useful measure of treatment effect
T2  - BMJ
PY  - 1995
VL  - 310
IS  - 6977
SP  - 452
EP  - 4
DO  - 10.1136/bmj.310.6977.452
ER  - 
TY  - JOUR
AU  - Alonso, Pablo
TI  - Una referencia incompleta
ER  - 
"""
async def main():
    global FUGA
    async with Harness(ROOT/'index.html', reply) as h:
        p = h.page; cap = lambda n: h.shot(str(CAP/(n + '.png'))) if CAP else asyncio.sleep(0)
        if CAP: CAP.mkdir(parents=True, exist_ok=True)
        check('CSP bloquea otros orígenes', await h.csp_bloquea()); check('CSP sin bases externas', 'eutils' not in await p.evaluate("document.querySelector('meta[http-equiv=Content-Security-Policy]').content"))
        check('español por defecto', await p.evaluate('LANG') == 'es'); f = await h.faltan_traducciones(); check('no faltan traducciones', f == [], str(f))
        check('figuran los 21 autores, 12 con ORCID', await p.locator('.fa-autor').count() == 21 and await p.locator('.fa-autor a.fa-orcid').count() == 12 and await p.locator('.fa-orcid-pend').count() == 9); await cap('inicio'); await axe(p, 'inicio')
        await h.ctx.set_offline(True)                                   # toda la app funciona sin red
        for i, l in enumerate(LABS):
            await p.evaluate(f"go(hubDe('{l}'))"); check(f'{l}: simulador bloqueado hasta predecir', await p.locator(f'#sim-{l} .fa-velo').count() == 1)
            await p.locator(f'#reto-{l} [data-r]').first.click(); await p.click(f'#reto-{l} [data-conf="2"]'); await p.click(f'#reto-{l} [data-act=predice]')
            S = f'#sim-{l} '; tx = lambda: p.inner_text(S)
            ev = lambda e: p.evaluate(e)
            if l == 'funcion':
                check('funcion: 1,8/3,2/1,4, ascitis leve, Child B con 7', '7 puntos' in await tx() and 'Child-Pugh B' in await tx())
                await rango(p, S + 'input[data-k=bili]', 1); await rango(p, S + 'input[data-k=alb]', 4); await rango(p, S + 'input[data-k=inr]', 1.1); await p.click(S + '[data-k=ascitis][data-v="0"]'); check('funcion: todo normal, Child A con 5', '5 puntos' in await tx() and 'Child-Pugh A' in await tx())
            elif l == 'bclc':
                check('bclc: único de 4 cm, A', await ev("L(LABS.bclc.est.A)") in await tx()); await p.click(S + '[data-k=invasion][data-v="1"]'); check('bclc: con invasión portal, C y sistémico', await ev("L(LABS.bclc.est.C)") in await tx() and await ev("L(LABS.bclc.tto.C)") in await tx())
            elif l == 'milan':
                check('milan: dos de 3,5 cm, fuera de Milán pero dentro de up-to-seven', await ev("L(LABS.milan.res.up7)") in await tx())
                await rango(p, S + 'input[data-k=tam]', 3); check('milan: dos de 3 cm, dentro de Milán', await ev("L(LABS.milan.res.dentro)") in await tx())
            elif l == 'remanente':
                check('remanente: 400 mL en 170 cm y 75 kg es suficiente en hígado sano', 'Remanente suficiente' in await tx())
                await p.click(S + '[data-k=estado][data-v=cirrosis]'); check('remanente: con cirrosis no basta', 'Insuficiente' in await tx())
            elif l == 'fong':
                check('fong: dos factores, bajo riesgo', 'Puntuación 2' in await tx()); await p.click(S + '[data-k=cea][data-v="1"]'); check('fong: tres factores, alto riesgo', 'Puntuación 3' in await tx() and await ev("L(LABS.fong.riesgo.alto)") in await tx())
            elif l == 'resec':
                check('resec: arteria < 180°, borderline', await ev("L(LABS.resec.grupo.br)") in await tx()); await p.click(S + '[data-k=art][data-v=mas180]'); check('resec: arteria ≥ 180°, localmente avanzado', await ev("L(LABS.resec.grupo.la)") in await tx())
            elif l == 'nmpi':
                check('nmpi: 2,5 cm sin más, seguimiento', await ev("L(LABS.nmpi.cond.seguir)") in await tx()); await rango(p, S + 'input[data-k=conducto]', 11); check('nmpi: conducto de 11 mm, cirugía', await ev("L(LABS.nmpi.cond.cirugia)") in await tx())
            elif l == 'bismuth':
                check('bismuth: confluencia, tipo II', await ev("L(LABS.bismuth.tipo.II)") in await tx()); await p.click(S + '[data-k=dcho][data-v="1"]'); check('bismuth: lado derecho, IIIa', await ev("L(LABS.bismuth.tipo.IIIa)") in await tx())
            await cap(f'lab{i+1}_{l}'); await axe(p, l + ' (simulador)')
            await p.click(f'#reto-{l} [data-act=comprobado]'); await p.fill(f'#expl-{l}', EXPL[l]); await p.click(f'#reto-{l} [data-act=guardaExpl]')
            n = await p.locator(f'#exc-{l} .fa-chip.ok').count(); check(f'{l}: detecta los conceptos de una buena explicación', n >= 3, str(n)); await p.click(f'#reto-{l} [data-act=aPractica]')
            for k in range(6):
                tipo, sol = await p.evaluate(f"[lab('{l}').cur.reto.tipo, lab('{l}').cur.reto.ok]")
                if tipo == 'num': await p.fill(f'#num-{l}', str(sol).replace('.', ','))
                else: await p.click(f'#reto-{l} [data-r="{str(sol).lower()}"]')
                await p.click(f'#reto-{l} [data-act=responde]')
                if not await p.locator(f'#reto-{l} .fa-fb.ok').count(): check(f'{l}: reto {k} aceptado', False)
                if k < 5: await p.click(f'#reto-{l} [data-act=siguiente]')
            await axe(p, l + ' (práctica)')
        check('48 retos acertados y laboratorios completados', await p.evaluate('hechas().length') == 8)
        # mis casos clínicos (sin red)
        await p.evaluate('go(HCAS)'); await p.click('#casoBox summary'); await p.click('#csFict'); check('casos: el caso ficticio de hepatocarcinoma queda como presentación', 'segmento VI' in await p.input_value('#cs-pres'))
        larga = ' '.join(['palabra'] * 70)
        for k in ('diag', 'estadio', 'comite', 'seg'): await p.fill('#cs-' + k, larga)
        await p.fill('#cs-refs', 'Reig M, et al. BCLC strategy for prognosis prediction and treatment recommendation: the 2022 update. J Hepatol. 2022;76:681-93.\nMazzaferro V, et al. Liver transplantation for small hepatocellular carcinomas. N Engl J Med. 1996;334:693-9.')
        ch = await p.inner_text('#csChk'); check('casos: seis comprobaciones superadas', '6 de 6' in ch, ch)
        await p.click('#casoBox [data-k=tipo][data-v=pan]'); check('casos: cada tipo se guarda aparte', await p.input_value('#cs-pres') == '')
        await p.click('#casoBox [data-k=tipo][data-v=hcc]'); check('casos: al volver, el hepatocarcinoma sigue', 'segmento VI' in await p.input_value('#cs-pres'))
        await axe(p, 'casos'); await cap('casos')
        await h.descarga('#csWord', '/tmp/umh8788_casos.docx'); x = zipfile.ZipFile('/tmp/umh8788_casos.docx').read('word/document.xml').decode()
        check('casos en Word: los cuatro tipos y sus apartados', all(k in x for k in ('Caso carcinoma hepatocelular', 'Caso metástasis hepáticas colorrectales', 'Caso adenocarcinoma de páncreas', 'Caso tumores de la vía biliar', 'Propuesta al comité de tumores')))
        for n, i in (('ruta', 1), ('progreso', 2), ('profesorado', 'HPROF')): await p.evaluate(f'go({i})'); await cap(n); await axe(p, n)
        await h.ctx.set_offline(False)
        # tutor: la IA intenta revelar la respuesta
        await p.evaluate("localStorage.setItem('ia_openai_key','sk-test');localStorage.setItem(APP+'_prov','openai');const L0=lab('bclc');L0.cur={reto:nuevoReto('bclc','estadio',77),motivo:'nueva',shown:Date.now(),pistas:0,resp:null,res:null};go(hubDe('bclc'))")
        FUGA = 'La respuesta es ' + await p.evaluate("okTxt(lab('bclc').cur.reto)") + '.'
        await p.fill('#tin-bclc', 'No sé, mi correo es ana@umh.es'); await p.click('#tutor-bclc [data-tut=envia]'); await p.wait_for_selector('#mEnvio.on'); await p.check('#envioOk'); await p.click('#envioSi'); await h.esp("S.tutor.bclc&&S.tutor.bclc.msgs.length===2")
        await p.wait_for_selector('#tmsgs-bclc .fa-msg.a'); tx = await p.inner_text('#tmsgs-bclc'); check('el código quita la frase que revela la respuesta', 'La respuesta es' not in tx and 'estadio' in tx, tx); check('el correo sale enmascarado', 'ana@umh.es' not in h.seen[-1]['user']); check('el tutor no resuelve los casos evaluables', 'tareas evaluables' in h.seen[-1]['system'] and 'umh8788' in h.seen[-1]['system'])
        # idiomas: todas las pantallas
        for l in ('en', 'pt', 'es'):
            await h.idioma(l); mal = []; hl, hr = await p.evaluate('[HCAS, HCAS]')
            for i in range(await p.evaluate('HPROF') + 1):
                await p.evaluate(f'go({i})'); tx = await p.evaluate("document.querySelector('.screen.on').innerText")
                if 'undefined' in tx or '[object' in tx or 'NaN' in tx: mal.append(i)
                malas = {'en': (' paciente', 'Laboratorio', 'Siguiente', ' los ', ' una ', 'hígado', 'Remanente'), 'pt': (' los ', ' una ', 'Siguiente', 'ción ', 'hígado', 'Remanente ')}.get(l, ())
                w = [x for x in malas if x in tx.replace('Asunción', '')]
                if w and i not in (2, hl, hr): mal.append((i, w))
            check(f'todas las pantallas en {l}', not mal, str(mal)); f = await h.faltan_traducciones(); check(f'sin huecos de traducción ({l})', f == [], str(f))
        await h.idioma('en'); await p.evaluate("go(hubDe('remanente'))"); await cap('en_remanente'); await h.idioma('es')
        await p.set_viewport_size({'width': 375, 'height': 800}); mal = []
        for i in range(await p.evaluate('HPROF') + 1):
            await p.evaluate(f'go({i})'); await p.wait_for_timeout(80); w = await p.evaluate('document.documentElement.scrollWidth')
            if w > 376: mal.append((i, w))
            await cap(f'movil_{i}')
        check('sin desborde en móvil (375 px)', not mal, str(mal))
        await p.evaluate("S.labs={};guarda();go(0)"); await p.click('#btnEjemplo'); await p.wait_for_timeout(500); check('ejemplo de demostración', await p.evaluate('MODO_DEMO') and await p.evaluate('hechas().length') >= 1); await cap('movil_demo')
        check('sin errores de página', not h.errors, str(h.errors[:5]))
        cdp = await h.ctx.new_cdp_session(p); await cdp.send('Emulation.setCPUThrottlingRate', {'rate': 4}); await p.reload(); t = await p.evaluate("performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd"); check(f'gama baja (CPU ×4): lista en {t/1000:.1f} s', t < 3000)
    print('TODO CORRECTO' if ok else 'HAY FALLOS'); sys.exit(0 if ok else 1)
asyncio.run(main())
