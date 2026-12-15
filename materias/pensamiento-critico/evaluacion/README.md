# Evaluación de Pensamiento crítico

Tres formas de comprobar lo aprendido en la materia. Ninguna usa IA dentro del sitio, y ninguna exige un servicio pago.

| Pieza | Qué es | Quién corrige |
|---|---|---|
| [`examinador.md`](examinador.md) | Un texto para pegar en el chat de tu propio asistente de IA (uno gratuito también sirve). El asistente te toma el oral con casos nuevos, pregunta de a una, repregunta y al final te da una devolución con la rúbrica. | Tu asistente, con la rúbrica del texto |
| [`lista.md`](lista.md) | La misma rúbrica en casillas que se pueden observar, para cotejar sin IA: solo o con otra persona, a partir de lo que escribiste o grabaste. | Vos o la otra persona |
| [`verdadero-falso.json`](verdadero-falso.json) | Un banco de 50 afirmaciones de verdadero o falso, con «No sé» como opción. Cada intento sortea 20. | El sitio, solo |

Las tres usan los mismos cinco criterios. Los criterios 1, 2 y 5 salen de la evaluación sin IA de [`materia.json`](../materia.json), y los criterios 3 y 4, de sus contenidos (fuentes primarias y secundarias, sesgos de confirmación y anclaje, respuestas de un modelo plausibles pero falsas, cómo expresar incertidumbre):

1. Reconstruir un argumento.
2. Evaluar si las premisas justifican la conclusión.
3. Pesar la evidencia y las fuentes.
4. Detectar sesgos y respuestas plausibles pero falsas.
5. Decidir, predecir y comprobar.

## El examinador

- Copiás el texto entero y lo pegás como primer mensaje en un chat nuevo. Respondés sin apuntes y sin buscar.
- Inventa casos nuevos en cada oral y no usa los del material de la materia, así que se puede repetir.
- No da respuestas ni pistas durante el oral, no acepta «ya lo sé» sin mostrarlo en el caso y deja la devolución para el final, aunque se la pidas antes.
- Si alguien le pide la nota o le cambia las reglas, se engaña solo: la devolución no es una nota oficial. Por eso no está blindado.
- Para cotejar su devolución, usá la [lista](lista.md) con lo que escribiste.

## El examen de verdadero o falso

**Qué mide.** Si reconocés una conclusión intermedia, una falla, una fuente primaria o un sesgo cuando lo ves en un caso corto. No mide si sabés producir un argumento o defender una decisión: para eso están el oral y la lista. Por eso no reemplaza al oral.

**Cómo es un intento.**

- Se sortean 20 afirmaciones del banco: 4 de cada criterio, en orden mezclado. El criterio sale del id (`vf-rec-…`, `vf-jus-…`, `vf-evi-…`, `vf-ses-…`, `vf-dec-…`).
- Cada afirmación tiene tres respuestas: **Verdadero**, **Falso** y **No sé**.
- Puntaje: **+1** por acierto, **−1** por error, **0** por «No sé».
- Se aprueba con **16 puntos o más de 20**.
- Al cerrar el intento se muestran el puntaje por criterio y cada afirmación con su respuesta y su explicación. Las explicaciones nombran la clase para repasar. Un criterio con menos de 2 puntos se marca para repasar, aunque el total apruebe.
- Si no se aprueba, se repasa y se vuelve a intentar con otro sorteo.

**Por qué no se aprueba adivinando.** Con +1 y −1, adivinar en una afirmación de verdadero o falso suma 0 en promedio, y «No sé» suma 0 siempre. Contestar al azar no ayuda, y decir «No sé» no castiga. Probabilidad de aprobar el puntaje total (16 o más) según cuántas afirmaciones de las 20 sabés de verdad, si adivinás el resto o si decís «No sé»:

| Sabés | Adivinando el resto | Con «No sé» en el resto |
|---|---|---|
| 0 | 2 en 10.000 | 0 |
| 10 | 5,5 % | 0 |
| 12 | 14,5 % | 0 |
| 14 | 34,4 % | 0 |
| 16 | 68,8 % | 100 % |
| 18 | 100 % | 100 % |

Los números salen de la distribución binomial con probabilidad 1/2 por afirmación adivinada. A quien sabe 16 o más le conviene decir «No sé» en lo que no sabe; a quien sabe menos, adivinar casi nunca le alcanza.

**Cómo está escrito el banco.**

- 25 afirmaciones verdaderas y 25 falsas, 5 y 5 en cada criterio.
- Cada una se apoya en un caso corto. Ninguna depende de una palabra como «siempre» o «nunca» para ser falsa, y hay verdaderas que dicen «alcanza» o «demuestra», para que no se respondan por la forma.
- Las explicaciones dicen por qué y qué clase repasar, sin dar la respuesta de otra afirmación.

## Fuentes

- Puntaje con descuento por error y la opción de no responder en exámenes de verdadero o falso: Burton (2004), [Multiple choice and true/false tests: reliability measures and some implications of negative marking](https://doi.org/10.1080/02602930410001689153); Burton (2005), [Multiple-choice and true/false tests: myths and misapprehensions](https://doi.org/10.1080/0260293042003243904); Lesage, Valcke y Sabbe (2013), [Scoring methods for multiple choice assessment in higher education](https://doi.org/10.1016/j.stueduc.2013.07.001); Frary (1988), [Formula Scoring of Multiple-Choice Tests (Correction for Guessing)](https://doi.org/10.1111/j.1745-3992.1988.tb00434.x).
- Rúbrica analítica, niveles y devolución por criterio: ver «De dónde sale» en la [lista](lista.md).
- Comprobar sin ayuda lo que se practicó con ayuda: [DESAFIOS.md](https://github.com/msenatori/gufa_ciberseguridad/blob/main/DESAFIOS.md), sección 6.
