**Ayuda permitida:** sin ayuda en el primer intento de cada bloque, con papel y esta consigna. Al cerrar cada bloque, documentación: las secciones de *Discrete Mathematics* de Levin que se indican, en inglés, y sus soluciones publicadas, recién después de anotar qué esperás encontrar.

# ¿De cada caso se pasa al siguiente?

Antes de demostrar, comprobá la afirmación con los primeros valores de n. Antes de abrir una corrección del libro o la resolución, anotá qué esperás que confirme. Conservá los intentos aunque los corrijas. En cada demostración, marcá el renglón donde usás la hipótesis.

## La inducción en el libro (35 min)

Abrí [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), de Oscar Levin. Leé la subsección *Formalizing Proofs* y, de *Examples*, los ejemplos 4.5.2 y 4.5.3. El libro llama *inductive case* al paso inductivo y *inductive hypothesis* a la hipótesis.

1. En el ejemplo 4.5.2, marcá P(n), el caso base, la hipótesis y el renglón donde se usa. Es la suma del video. Comparala con la demostración de los n bits de la lectura 1: ¿qué hace igual y qué cambia?
2. En el ejemplo 4.5.3, ¿cómo encuentra el libro 6ᵏ − 1 adentro de 6ᵏ⁺¹ − 1? Escribilo con los cuatro pasos de la lectura 2 y comparalo con el argumento A de la lectura 3.
3. En la pregunta de lectura 1 (*Reading Questions*), decidí en papel qué opciones sirven como primer renglón de la demostración y por qué descartás las otras. Después marcalas en el libro y leé la devolución de cada una.
4. Resolvé en papel los problemas de práctica 1 a 5 (*Practice Problems*) y después comprobalos con la corrección del libro. En el 5 hay que ordenar renglones y dejar afuera los que sobran: antes de comprobar, anotá por qué descartás cada uno.

**Para retomar**, guardá tus marcas en los dos ejemplos. Al volver, explicá sin mirar por qué en el problema 1 no alcanza con que P(k) implique P(k + 1) para al menos un k.

## Identidades de sumas (50 min)

Antes de cada demostración, comprobá la identidad con n = 1, 2, 3 y 4 y anotá qué término se agrega a la izquierda al pasar de k a k + 1.

1. Demostrá el ejercicio adicional 4 (*Additional Exercises*) de [Levin, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html): 1 + 3 + 5 + ⋯ + (2n − 1) = n² para todo n ≥ 1. Después compará tu demostración con la del libro, en el apéndice B (*Selected Solutions*).
2. Demostrá el ejercicio adicional 10: 1² + 2² + ⋯ + n² = n(n + 1)(2n + 1)/6 para todo n ≥ 1. El libro no publica su solución: comprobá cada renglón de tu paso con k = 3 y después contrastá con la resolución de esta clase.
3. Caso propio, sin fórmula. Calculá 1/(1·2) + 1/(2·3) + ⋯ + 1/(n(n + 1)) para n = 1, 2, 3 y 4. Escribí una fórmula que creas que vale para todo n ≥ 1 y demostrala por inducción. ¿Puede la suma llegar a 1 para algún n?

**Para retomar**, guardá las tres demostraciones. Al volver, rehacé sin mirar el paso de la suma de cuadrados hasta el renglón donde usás la hipótesis.

## Demostraciones que fallan (35 min)

Seguí en los ejercicios adicionales de [Levin, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html).

1. Los ejercicios 12, 14 y 16 traen demostraciones que no funcionan. Para cada una, antes de abrir la solución del libro, pasala por los cinco controles de la lectura 3. Escribí qué control falla y la evidencia: un n o un k concretos con los números a la vista. Después compará con la solución del apéndice B del libro.
2. Demostrá por inducción el ejercicio 17: n² + n es par para todo n ∈ ℕ. El libro trae una pista (apéndice A, *Selected Hints*), no la solución. Anotá qué esperás que diga la resolución de esta clase y recién después contrastá.
3. Volvé al ejercicio 16. ¿Para qué n es verdadera la afirmación de que n² + n es impar? Usá lo que demostraste en el punto 2.

**Para retomar**, guardá los tres diagnósticos. Al volver, explicá sin mirar en qué se parecen los ejercicios 12 y 16 y en qué se diferencia el 14.

## Un dictamen sobre un campo de bits (45 min)

Caso ficticio. Un protocolo de prueba usa campos de control de n bits. Para que el receptor no pierda la sincronía, prohíbe dos bits 1 seguidos: con 3 bits, 101 vale y 110 no. Un compañero preparó este informe para decidir cuántos bits necesita el campo.

- (i) «Con n bits hay 2ⁿ cadenas en total. Con 1 bit hay 2: 0 y 1. Cada cadena de k bits da exactamente dos de k + 1 bits, una terminada en 0 y otra en 1. Y cada cadena de k + 1 bits sale de una sola de k bits, la que queda al sacarle el último bit. Entonces la cantidad se duplica en cada paso.»
- (ii) «De esas, las que no tienen dos 1 seguidos son 2ⁿ⁻¹ + 1. Lo comprobamos: con 1 bit son 2 (0 y 1), con 2 bits son 3 (00, 01 y 10) y con 3 bits son 5.»
- (iii) «Y lo demostramos por inducción. Caso base: con 1 bit, 2⁰ + 1 = 2. Paso: cada cadena válida de k bits se puede extender con un 0. Con un 1 también, salvo la que termina en 1, que es una sola. Entonces con k + 1 bits hay 2(2ᵏ⁻¹ + 1) − 1 = 2ᵏ + 1 cadenas válidas.»
- (iv) «Por lo tanto, un campo de 8 bits admite 129 valores válidos, y alcanza para los 100 mensajes de control que necesitamos.»

Redactá un dictamen. Para cada afirmación, decidí si la conclusión es verdadera y si la razón que da la sostiene, con cadenas concretas a la vista. Si una demostración falla, decí qué control de la lectura 3 falla y para qué k. Decí cuántos valores válidos tiene en realidad un campo de 8 bits y cuántos bits hacen falta, como mínimo, para 100 mensajes. Explicá cómo llegaste a esos números de manera que otra persona pueda comprobarlos. Cerrá con lo que tu cuenta no demuestra.

**Para retomar**, guardá el dictamen y las predicciones de los cuatro bloques. Transcribí tus resultados en la entrega de práctica. Después de comparar con la resolución, marcá la primera diferencia y rehacé ese razonamiento. Si todo coincide, contá las cadenas válidas de 5 bits que terminan en 1 y explicá por qué son tantas como las cadenas válidas de 3 bits.

> **Fuentes de los cuatro bloques.** Los tres primeros remiten a Oscar Levin, [Discrete Mathematics: An Open Introduction, 4.ª ed., §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/): solo se enlaza y no se copian sus ejemplos, sus ejercicios ni sus soluciones. Los cinco controles son los de la lectura 3, adaptados de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). La suma de fracciones del segundo bloque y el cuarto bloque son casos propios y ficticios.
