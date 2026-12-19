# Volvé a tu primera predicción

## La inducción en el libro

El libro corrige la pregunta de lectura 1 y los problemas de práctica 1 a 5 en el momento. Acá va solo lo que agrega esta clase.

1. En el ejemplo 4.5.2, P(n) es la igualdad sin «para todo», el caso base es P(1) y la hipótesis es la suma hasta k. Se usa en el primer renglón del paso, al sumar k + 1 a los dos lados de la hipótesis. Es la misma estructura que la de los n bits. Cambia el término que se agrega, k + 1 en lugar de 2ᵏ, y el álgebra: hay que sacar denominador común y factorizar k + 1. Antes de la demostración formal, el libro explica por qué conviene la inducción: si ya sabés la suma hasta 100, para la suma hasta 101 alcanza con sumar 101.
2. El libro escribe la hipótesis como 6ᵏ − 1 = 5j, despeja 6ᵏ = 5j + 1 y multiplica por 6: 6ᵏ⁺¹ = 30j + 6, así que 6ᵏ⁺¹ − 1 = 30j + 5 = 5(6j + 1). Es lo mismo que el argumento A con 4 y 3 en lugar de 6 y 5. La parte de P(k) que aparece adentro de P(k + 1) es 6ᵏ, que es un factor de 6ᵏ⁺¹.
3. La corrige el libro, con una devolución para cada opción.
4. Los corrige el libro. En el problema 1, «para al menos un k» no alcanza porque la cadena se corta en cualquier k donde el condicional no esté demostrado: hay que tenerlo para todo k ≥ 0.

## Identidades de sumas

1. **Ejercicio 4.** Para n = 1, 2, 3 y 4 da 1, 4, 9 y 16. En el paso se agrega 2(k + 1) − 1 = 2k + 1, y la hipótesis da 1 + 3 + ⋯ + (2k − 1) + (2k + 1) = k² + 2k + 1 = (k + 1)². El libro publica la solución en su apéndice B y coincide con esta.
2. **Ejercicio 10.** Para n = 1, 2, 3 y 4 da 1, 5, 14 y 30. P(n) es «1² + ⋯ + n² = n(n + 1)(2n + 1)/6» y el caso base es 1 = 1 · 2 · 3/6. En el paso se agrega (k + 1)²:

   $$
   \begin{aligned}
   1^2 + \cdots + k^2 + (k+1)^2 &= \frac{k(k+1)(2k+1)}{6} + (k+1)^2 && \text{por la hipótesis} \\
   &= \frac{(k+1)\,\big(k(2k+1) + 6(k+1)\big)}{6} \\
   &= \frac{(k+1)(2k^2 + 7k + 6)}{6} = \frac{(k+1)(k+2)(2k+3)}{6},
   \end{aligned}
   $$

   que es P(k + 1), porque 2(k + 1) + 1 = 2k + 3. Con k = 3, el paso dice 14 + 16 = 30 = 4 · 5 · 9/6. El libro no publica la solución de este ejercicio: no hubo con qué cotejar.
3. **La suma de fracciones.** Da 1/2, 2/3, 3/4 y 4/5, así que la fórmula es n/(n + 1). Caso base: 1/(1 · 2) = 1/2. En el paso se agrega 1/((k + 1)(k + 2)):

   $$
   \frac{k}{k+1} + \frac{1}{(k+1)(k+2)} = \frac{k(k+2) + 1}{(k+1)(k+2)} = \frac{(k+1)^2}{(k+1)(k+2)} = \frac{k+1}{k+2}.
   $$

   La suma nunca llega a 1: n/(n + 1) < 1 para todo n, aunque se acerca tanto como se quiera.

## Demostraciones que fallan

1. **Ejercicio 12.** Falla el caso base: no hay. P(0) dice 0 + 3 = 0 + 7, que es falso. El paso está bien: si k + 3 = k + 7, sumando 1 queda (k + 1) + 3 = (k + 1) + 7. Es el caso de la decisión de la clase: un paso válido no hace verdadera a ninguna P(n).

   **Ejercicio 14.** El caso base está, 0 < 100. Falla el paso: no vale para todo k. Razona con un ejemplo, k = 80, en lugar de un k cualquiera, y con k = 99 es falso que de 99 < 100 salga 100 < 100.

   **Ejercicio 16.** Falla el caso base: no hay, y P(0) dice que 0 es impar, que es falso. El álgebra del paso está bien. Las soluciones del apéndice B del libro coinciden con estos tres diagnósticos.
2. **Ejercicio 17.** P(n) es «n² + n es par». Caso base: P(0), 0 es par. Paso: suponé que k² + k es par para un k ∈ ℕ cualquiera. Entonces (k + 1)² + (k + 1) = k² + 2k + 1 + k + 1 = (k² + k) + 2(k + 1). Por la hipótesis, k² + k es par, y 2(k + 1) es par, así que la suma es par. El libro da una pista y no la solución: no hubo con qué cotejar.
3. **Para ningún n.** Por el punto 2, n² + n es par para todo n ∈ ℕ, así que nunca es impar. El paso del ejercicio 16 llevaba de una afirmación falsa a otra falsa, y por eso valía igual.

## Un dictamen sobre un campo de bits

- **(i)** La conclusión y la razón son correctas. Es una demostración por inducción con caso base n = 1. El paso dice que agregar el último bit es una correspondencia entre las cadenas de k + 1 bits y los pares (cadena de k bits, último bit), y que no repite ni deja afuera ninguna, como una biyección de la clase 06. Por eso la cantidad se duplica.
- **(ii)** Los tres casos son correctos, pero no demuestran nada para todo n, y la fórmula es falsa. Con 4 bits da 2³ + 1 = 9, y las cadenas válidas son 8: 0000, 0001, 0010, 0100, 0101, 1000, 1001 y 1010.
- **(iii)** El caso base y el álgebra están bien. Falla el paso, en el control de la dirección: no lleva de P(k) a P(k + 1) para todo k, porque usa una afirmación que no vale para un k cualquiera, «la que termina en 1 es una sola». Vale para k = 1 (1) y k = 2 (01), y por eso la fórmula acierta hasta n = 3. Con k = 3 hay dos cadenas válidas que terminan en 1, 001 y 101, y el paso da 9 en lugar de 8. Es el mismo tipo de falla que el ejercicio 14 de Levin.
- **(iv)** Es falsa, porque sale de (ii). Un campo de 8 bits admite 55 valores válidos y no alcanza para 100 mensajes.

**La cuenta correcta.** Una cadena válida de k + 1 bits termina en 0 o en 1. Si termina en 0, lo de adelante es cualquier cadena válida de k bits. Si termina en 1, el bit anterior tiene que ser 0, y lo de adelante de ese 0 es cualquier cadena válida de k − 1 bits. Con c(n) para la cantidad de cadenas válidas de n bits:

$$
c(k+1) = c(k) + c(k-1), \qquad c(1) = 2,\ c(2) = 3.
$$

Da 2, 3, 5, 8, 13, 21, 34, 55, 89 y 144 para n = 1 a 10. Con 9 bits hay 89 valores, que no alcanzan. Hacen falta 10 bits, con 144. Para comprobarlo, se listan las cadenas de 4 bits (8) y las de 5 (13) y se cuentan por su último bit. Con 5 bits, las que terminan en 1 son 5, tantas como las válidas de 3 bits, porque terminan en «01».

**Lo que la cuenta no demuestra.** Listar hasta 5 bits confirma los primeros valores. La regla de arriba es un argumento para un k cualquiera, pero para usarla en una demostración por inducción el paso necesita dos casos anteriores, c(k) y c(k − 1), no solo uno. Con la inducción de esta clase eso no se puede escribir así. Tampoco dice nada de si el receptor de verdad necesita esa regla para no perder la sincronía: eso es un dato del protocolo ficticio, no de la cuenta.

> **Fuente de la resolución.** Resolución propia. Las soluciones de los ejercicios 4, 12, 14 y 16 de Oscar Levin, [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), están publicadas en el apéndice B del libro y se cotejaron, sin copiarlas. Las de los ejercicios 10 y 17 no están publicadas: no hubo con qué cotejar, y cada paso se comprobó con valores chicos de k. Las cantidades de cadenas se comprobaron listando todas las cadenas de 1 a 10 bits. La respuesta de la pregunta de lectura 1 y de los problemas de práctica queda en el libro y no se copia.
