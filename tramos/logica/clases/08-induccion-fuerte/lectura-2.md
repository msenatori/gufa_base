# ¿Cuántos casos base?

La hipótesis fuerte deja usar cualquier caso anterior, pero solo los que están cubiertos: los que van de a hasta k. Si el paso para k + 1 usa P(k + 1 − 4) y k + 1 = a + 1, ese caso sería a − 3, que está antes del primero. Nadie lo demostró. Este bloque muestra cómo saber cuántos casos base hacen falta, con un caso que vas a completar.

## Cómo se cuentan

1. **Anotá qué casos usa el paso** para un k + 1 cualquiera: P(k), P(k − 1), P(k + 1 − 4), o uno que depende de n, como los factores de la lectura 1.
2. **Buscá el primer k + 1 en el que todos esos casos son ≥ a.** Desde ahí, el paso funciona.
3. **Cada n desde a hasta ese primer valor, sin incluirlo, es un caso base**: se comprueba directamente. Si el paso retrocede 4 lugares, son 4 casos base.
4. **Probá el paso con el primer k + 1 donde lo usás**, con números.

Si el paso retrocede un número que depende de n, como en los primos, hay que ver que el caso que usa nunca quede por debajo de a. Ahí alcanzó con un caso base, porque los factores siempre son ≥ 2.

En *Sets, Logic, Computation*, el paso se escribe «si P(l) para todo l < k, entonces P(k)». Con k = 0 no hay ningún l < 0, así que la hipótesis es verdadera sin decir nada, como un «para todo» sobre un conjunto vacío de la clase 03. Por eso ese paso tiene que demostrar P(0) solo. Levin escribe igual el caso base aparte, y esta clase también.

## Un caso para completar: fichas de 4 y de 5

Caso ficticio, el de la pregunta previa. Un servicio de prueba solo acepta fichas de 4 y de 5 créditos. Con 11 créditos no se puede pagar: no es múltiplo de 4, y 11 − 5 = 6 y 11 − 10 = 1 tampoco lo son. La afirmación es que, desde 12, se puede pagar cualquier monto.

**El enunciado.** P(n) es «se pueden pagar exactamente n créditos con fichas de 4 y de 5». Se quiere P(n) para todo n ≥ 12.

**El paso.** Para pagar k + 1, se paga k + 1 − 4 y se agrega una ficha de 4. El caso que usa es P(k + 1 − 4), no P(k). Ese caso está cubierto cuando k + 1 − 4 ≥ 12, es decir, cuando k + 1 ≥ 16.

**Los casos base.** Van de 12 a 15, cuatro, porque el paso retrocede 4. Los dos primeros:

- 12 = 4 + 4 + 4
- 13 = 4 + 4 + 5

Te toca a vos. En tu hoja, escribí cómo se pagan 14 y 15. Escribí el paso completo para un k + 1 ≥ 16 y decí por qué k + 1 − 4 está entre 12 y k. Probalo con 16 y con 17: ¿de qué caso base sale cada uno?

Pensá también qué pasaría con un solo caso base, P(12), y el mismo paso. Guardá tus respuestas antes del chequeo.

> **Fuentes.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.3 (el paso con «para todo l < k» y por qué con k = 0 ya incluye P(0)), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Que a veces hacen falta casos base adicionales lo dicen colaboradores de Wikipedia en [Inducción matemática](https://es.wikipedia.org/wiki/Inducci%C3%B3n_matem%C3%A1tica), sección «Inducción fuerte», [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es), y Oscar Levin en [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), en *Strong Induction Proof Structure*, que solo se enlaza. Los cuatro pasos para contarlos y el caso de las fichas son propios.
