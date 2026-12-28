# umh8788 · Neoplasias hepatobiliopancreáticas

App de aprendizaje para la asignatura 8788 (Neoplasias hepatobiliopancreáticas) del Máster Universitario en Investigación Clínica y Quirúrgica (UMH). Un solo `index.html`, en español, inglés y portugués, que funciona en el navegador sin cuenta y sin clave de IA.

**Abrir la app:** https://campusia-masterclinicaquirurgica.github.io/umh8788/

## Qué contiene
- **Ocho laboratorios** (predecir, experimentar, explicar y practicar): Child-Pugh y MELD, estadio BCLC 2022, criterios de Milán y up-to-seven, remanente hepático (Vauthey), puntuación de Fong, resecabilidad del páncreas (consenso de 2017) y fístula pancreática (ISGPS 2016), NMPI (Fukuoka 2017) y Bismuth-Corlette.
- **Mis casos clínicos** (90 % de la nota): carcinoma hepatocelular, metástasis colorrectales, páncreas y vía biliar, con casos ficticios para practicar y descarga en Word.
- **Panel del profesorado** para corregir los textos (`labs.json`) y analizar registros anónimos.

## Autoría
- Fernando Borrás Rocher · Universidad Miguel Hernández de Elche · ORCID [0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)
- José Manuel Ramia Ángel · Universidad Miguel Hernández de Elche · ORCID [0000-0003-1186-953X](https://orcid.org/0000-0003-1186-953X)
- Celia Villodre Tudela · Universidad Miguel Hernández de Elche · ORCID [0000-0002-3532-932X](https://orcid.org/0000-0002-3532-932X)
- Silvia Carbonell Morote · Universidad Miguel Hernández de Elche · ORCID [0000-0002-5013-3923](https://orcid.org/0000-0002-5013-3923)
- Cristina Alenda González · Universidad Miguel Hernández de Elche · ORCID [0000-0002-0560-1759](https://orcid.org/0000-0002-0560-1759)
- Cándido Fernando Alcázar López · Universidad Miguel Hernández de Elche · ORCID [0000-0001-9726-9310](https://orcid.org/0000-0001-9726-9310)
- Alicia Calero Amaro · Universidad Miguel Hernández de Elche · ORCID pendiente
- Francisco Javier Irurzun López · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- José Ramón Aparicio Tormo · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- Ana Lucía Yuste Izquierdo · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- Luis Sabater Ortí · Profesorado externo de la asignatura (UMH 8788) · ORCID [0000-0002-7510-8118](https://orcid.org/0000-0002-7510-8118)
- Dimitri Dorcaratto · Profesorado externo de la asignatura (UMH 8788) · ORCID [0000-0001-9807-4689](https://orcid.org/0000-0001-9807-4689)
- Mario Serradilla Martín · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- Gerardo Blanco Fernández · Profesorado externo de la asignatura (UMH 8788) · ORCID [0000-0003-4845-5306](https://orcid.org/0000-0003-4845-5306)
- Víctor López López · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- Marina Garcés Albir · Profesorado externo de la asignatura (UMH 8788) · ORCID [0000-0001-9474-6521](https://orcid.org/0000-0001-9474-6521)
- Andrea Bosca Robledo · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- David Calatayud Mizrahi · Profesorado externo de la asignatura (UMH 8788) · ORCID [0000-0001-6135-5313](https://orcid.org/0000-0001-6135-5313)
- Javier Mapouey · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- Belinda Sánchez Pérez · Profesorado externo de la asignatura (UMH 8788) · ORCID pendiente
- Paola Melgar Requena · Profesorado externo de la asignatura (UMH 8788) · ORCID [0000-0001-8559-9400](https://orcid.org/0000-0001-8559-9400)

Fernando Borrás Rocher desarrolla la app; el profesorado de la asignatura (interno y externo, según la guía) figura como coautor. Antes de publicar hace falta la conformidad de cada coautor con la licencia MIT. Los ORCID pendientes se añadirán en una versión nueva.

## Límites
- Los objetivos son literales de la guía; el resto de textos docentes está pendiente de revisión por el profesorado.
- La guía nombra casos de «patología esófago-gástrica maligna, colorrectal maligna y carcinomatosis peritoneal», que parece copiado de la asignatura 621; la app propone casos de las tres unidades de la 8788.
- Los pacientes y casos son ficticios. Las reglas de los simuladores (BCLC, resecabilidad, Fukuoka) están simplificadas para enseñar y no son recomendaciones para pacientes reales.
- El tutor de IA se ha probado con respuestas simuladas, no con una clave real. No se ha probado con estudiantes: no hay datos de su efecto en el aprendizaje.

## Desarrollo
```bash
python3 build.py                     # monta index.html
node tests/retos_test.cjs            # retos y cálculos del núcleo
AXE=… python3 tests/smoke_test.py    # interfaz, accesibilidad, sin red, idiomas y móvil
```
Licencia MIT.
