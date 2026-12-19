# Volvé a tu primera predicción

## Las dos formas en el libro

El libro corrige la pregunta de lectura 1 y los problemas de práctica 1 y 2 en el momento. Acá va solo lo que agrega esta clase.

1. Quedan igual el enunciado P(n), el caso base y la conclusión. Cambia la hipótesis: en §4.5 se supone P(k), y en §4.6, P(j) para todo j ≤ k. La estructura de §4.6 agrega, entre paréntesis, que puede hacer falta probar otros casos base. En una nota al pie, el libro explica que el caso base se podría omitir, pero lo escribe igual aparte.
2. El paso usa P(k) y P(k − 1). Con «Let k ≥ 2», el primer k + 1 que demuestra es 3, y los casos base son 0 y 1: P(2) queda sin demostrar. Se arregla de dos maneras. Una es empezar el paso en k ≥ 1: con k = 1 usa P(1) y P(0), que son los casos base. La otra es comprobar a₂ directamente: a₂ = 5 · 2 − 6 · 1 = 4 = 2².
3. La barra de 2 × 3 partida en 2 y 4 usa P(2) y P(4). Si a una barra de 1 × (k + 1) se le corta un solo cuadrado, el paso usa P(1) y P(k). La proposición tiene caso base P(2) y no demuestra P(1) en ningún lado, aunque la hipótesis lo incluye. P(1) es verdadera: una barra de un cuadrado ya está separada, con 0 = 1 − 1 cortes. El problema de práctica 2 la pone como caso base, y así no queda nada sin cubrir.
4. Los corrige el libro.

## Casos base y montos

1. **Ejercicio 1.** De 1 a 14 se pueden obtener 3, 6, 7, 9, 10, 12, 13 y 14. No se pueden 1, 2, 4, 5, 8 y 11. P(n) es «se pueden obtener exactamente n puntos con 3 y con 7». Los casos base son 12 = 3 + 3 + 3 + 3, 13 = 3 + 3 + 7 y 14 = 7 + 7. Paso: sea k ≥ 14 y supongamos P(j) para todo j con 12 ≤ j ≤ k. Como k + 1 ≥ 15, el total k + 1 − 3 está entre 12 y k, así que se puede obtener, y con 3 puntos más se llega a k + 1. Son tres casos base porque el paso retrocede 3, como dice la pista. El libro no publica la solución de este ejercicio: no hubo con qué cotejar, y cada caso se comprobó a mano.
2. **Ejercicio 3.** 13 = 8 + 4 + 1 y 22 = 16 + 4 + 2. Para 22, el paso resta la potencia de 2 más grande menor que 22, que es 16, y usa el caso 6 = 4 + 2. Como 6 < 16, la escritura de 6 no repite el 16. La solución del apéndice B del libro hace eso mismo y coincide con este razonamiento. La escribe en la forma de *Sets, Logic, Computation*: supone P(k) para todo k < n y demuestra P(n). Es la misma inducción fuerte, con otros nombres: el «k + 1» de esta clase es su n.
3. **Ejercicio 8.** Seis cuadrados: una cuadrícula de 3 × 3 en la que un bloque de 2 × 2 queda sin cortar, 1 + 5 = 6. Siete: cuatro cuadrados, y uno de ellos cortado en cuatro, 3 + 4 = 7. Ocho: una cuadrícula de 4 × 4 en la que un bloque de 3 × 3 queda sin cortar, 1 + 7 = 8. Cortar uno de los cuadrados en cuatro agrega siempre 3, así que el paso usa P(n − 3). Para n = 9, eso es 6, el primer caso cubierto. Por eso hacen falta tres casos base, 6, 7 y 8. El libro da una pista y no la solución: no hubo con qué cotejar.

## Qué le falta a cada demostración

1. **La suma de tres anteriores.** El paso usa s(k), s(k − 1) y s(k − 2), y la regla vale desde n = 4. Hacen falta tres casos base, s(1), s(2) y s(3), y el paso desde k ≥ 3. Faltan s(2) = 1 ≤ 4 y s(3) = 1 ≤ 8, que son verdaderos. La cuenta del paso está bien: 2ᵏ + 2ᵏ⁻¹ + 2ᵏ⁻² = 7 · 2ᵏ⁻² < 8 · 2ᵏ⁻² = 2ᵏ⁺¹. Completada, demuestra s(n) ≤ 2ⁿ para todo n ≥ 1.
2. **La fuerte que no hacía falta.** El paso usa solo 3ᵏ − 1, que es P(k). La demostración es correcta, y con la hipótesis simple también lo sería. Suponer de más no la vuelve incorrecta: solo hay un caso que se usa.
3. **El torneo.** El paso usa P(a) y P(b), no P(k). Escribir «que es P(k)» es un error: a y b pueden ser cualquier par que sume k + 1. La hipótesis tiene que ser fuerte: P(j) para todo j con 1 ≤ j ≤ k. Cada lado tiene al menos un equipo, así que a y b están entre 1 y k, y alcanza con el caso base P(1). Corregida la hipótesis, demuestra la afirmación para todo n ≥ 1. El 1 y el 3 se diferencian en esto: al 1 le faltan casos base, porque retrocede siempre 3 lugares, y el 3 tiene los casos base que necesita, pero declara mal qué casos usa.

## Un dictamen sobre el campo de bits

- **(i)** La conclusión y la razón son correctas. Es la regla de la resolución de la clase 07: separar las cadenas por cómo terminan no repite ninguna ni deja ninguna afuera. Da 2, 3, 5, 8, 13, 21, 34, 55, 89 y 144 para n = 1 a 10.
- **(ii)** La conclusión es verdadera, pero a la demostración le falta un caso base. El paso usa c(k) y c(k − 1), y la regla vale desde n = 3, así que hace falta comprobar c(2). Falla el control de los casos base suficientes, en n = 2. Se arregla con c(2) = 3 ≥ 2,25 y el paso desde k + 1 ≥ 3. La desigualdad del paso está bien, porque 1 + 1,5 = 2,5 ≥ 1,5² = 2,25.
- **(iii)** Es falsa: c(4) = 8 y 1,7⁴ = 8,3521. Los dos casos base están bien, y también c(3) = 5 ≥ 4,913. Falla el paso: la cuenta necesita 1 + 1,7 ≥ 1,7², y 2,7 < 2,89. Una demostración con todos los casos base que necesita puede fallar igual en el paso.
- **(iv)** La primera oración es verdadera: c(12) ≥ 1,5¹² ≈ 129,7, y en realidad c(12) = 377. La segunda es falsa. La cota da una condición suficiente, no la cantidad exacta. Con la regla de (i), c(9) = 89 no alcanza y c(10) = 144 sí: hacen falta 10 bits.

**Cómo se comprueba.** Se calcula c(n) con la regla de (i) desde c(1) = 2 y c(2) = 3, y se cotejan los primeros valores listando las cadenas, por ejemplo las 8 de 4 bits. Las potencias se calculan aparte: 1,5¹¹ ≈ 86,5 y 1,5¹² ≈ 129,7.

**Lo que las cuentas no demuestran.** La cota de (ii) sirve para todo n, pero solo da un mínimo: para decidir cuántos bits hacen falta, se usa el valor exacto. Que el paso de (iii) falle no alcanza para decir que la afirmación es falsa: lo que la refuta es el contraejemplo, n = 4. Y nada de esto dice si el receptor necesita de verdad la regla de no tener dos 1 seguidos: es un dato del protocolo ficticio.

**Si todo coincidía.** El paso funciona si b² ≤ b + 1, y los casos base, si b ≤ 2 y b² ≤ 3. El b más grande que cumple b² = b + 1 es (1 + √5)/2 ≈ 1,618, y cumple los casos base: 1,618 ≤ 2 y 2,618 ≤ 3.

> **Fuente de la resolución.** Resolución propia. La solución del ejercicio 3 de Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.6](https://discrete.openmathbooks.org/dmoi4/sec_seq-strong-induction.html), está publicada en el apéndice B del libro y se cotejó, sin copiarla. Las de los ejercicios 1 y 8 no están publicadas, solo sus pistas: no hubo con qué cotejar, y cada caso base se comprobó a mano. Los valores de c(n) y de las potencias se comprobaron con un programa, y los de c(n), además, listando las cadenas hasta 10 bits. Las respuestas de la pregunta de lectura y de los problemas de práctica quedan en el libro y no se copian.
