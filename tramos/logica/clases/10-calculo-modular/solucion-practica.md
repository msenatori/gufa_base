# Volvé a tu primera predicción

## Las reglas en Mathematics for Computer Science

1. El libro primero suma c a los dos lados, a + c ≡ b + c; después cambia c por d, b + c ≡ b + d; y une las dos con la transitividad. La lectura 1 suma las dos diferencias de una vez: (a + c) − (b + d) = (k + j) · n. Las dos son correctas. La del libro muestra que alcanza con sumar lo mismo a los dos lados; la de la lectura deja a la vista el múltiplo de n.
2. Los restos módulo 36 son 3, 9, 27, 9 y 27: desde 3² se repiten 9 y 27, y nunca aparece un 1. Toda potencia 3ᵏ con k ≥ 1 es múltiplo de 3, y un número que deja resto 1 módulo 36 es 36m + 1, que no es múltiplo de 3. Por eso el ciclo no pasa por el 1 y no arranca en 3¹. La advertencia del libro dice que cambiar un exponente por su resto sería un error grave, porque el exponente cuenta multiplicaciones.
3. **Problema 8.27.** (a) Si n no es múltiplo de 3, n ≡ 1 o n ≡ 2 (mod 3). Por la regla del producto, n² ≡ 1 o n² ≡ 4 ≡ 1. (b) Si n es impar, n ≡ 1, 3, 5 o 7 (mod 8), y n² ≡ 1, 9, 25 o 49, que dejan resto 1 los cuatro: 9 = 8 + 1, 25 = 24 + 1 y 49 = 48 + 1. Alcanza con los candidatos porque n² depende solo de la clase de n. El libro no publica soluciones: no hubo con qué cotejar, y cada cuadrado se comprobó a mano.
4. **Problema 8.31 (a).** Si 16 ≡ 1 (mod k), cada potencia de 16 deja resto 1 y el número es congruente con la suma de sus cifras en base 16, como el 10 con el 9 en la lectura 2. Eso pasa si k divide a 16 − 1 = 15, es decir, con k = 3, 5 y 15. Para cualquier otro k falla el número que en base 16 se escribe «10»: vale 16 y sus cifras suman 1, y 16 ≡ 1 (mod k) solo si k divide a 15. El libro no publica soluciones: no hubo con qué cotejar.

## Congruencias en Levin

1. El libro trae la solución del ejemplo 6.2.4 y no se copia acá. Con la tabla de la lectura 1, 3⁶ ≡ 1 (mod 7) y 123 = 6 · 20 + 3, así que 3¹²³ ≡ 3³ ≡ 6. El libro usa otro ciclo: agrupa la potencia de a tres factores y aprovecha que 6² deja resto 1. Llegan al mismo resto, 6.
2. La regla dice que, si se cancela un factor d de los dos lados, el módulo n se divide por el máximo común divisor de d y n. En el caso A, d = 2 y n = 6: el máximo común divisor es 2, y queda 2z ≡ 1 (mod 3), con z ≡ 2 (mod 3). Esas son las soluciones 2 y 5 módulo 6 que dan los candidatos.
3. **Ejercicio 6.** La potencia deja resto 1 módulo 2, 5 y 7, y resto 0 módulo 9. Módulo 7, por ejemplo, 3⁶ ≡ 1 y el exponente es múltiplo de 6; módulo 9, la potencia es múltiplo de 9. **Ejercicio 8.** La primera no tiene solución: 4z es par y todo número congruente con 5 módulo 6 es impar. La segunda tiene las soluciones 2, 5 y 8. La tercera no tiene solución: los cuadrados módulo 4 son 0 y 1. Las soluciones del apéndice B se cotejaron y coinciden.
4. **Ejercicio 11.** Con z de 0 a 9, 6z deja restos 0, 6, 2, 8, 4, 0, 6, 2, 8 y 4: cumplen z = 4 y z = 9. Las soluciones son z ≡ 4 (mod 5). Se comprueba con 6 · 4 = 24 y 6 · 9 = 54, que terminan en 4. El libro no publica la solución de este ejercicio: no hubo con qué cotejar. **Ejercicio 14.** La congruencia es 7z + 5 ≡ 2 (mod 11), es decir, 7z ≡ 8. Probando, 7 · 9 = 63 = 55 + 8, así que el resto es 9. La solución del apéndice B se cotejó y coincide.

## Inducción y candidatos

1. **Dos demostraciones.** Por inducción. Caso base: 7⁰ − 2⁰ = 0 = 5 · 0. Paso: si 7ᵏ − 2ᵏ = 5j para un k ≥ 0, entonces

   $$
   7^{k+1} - 2^{k+1} = 7(7^k - 2^k) + 7 \cdot 2^k - 2 \cdot 2^k = 7 \cdot 5j + 5 \cdot 2^k = 5\,(7j + 2^k)
   $$

   La hipótesis se usa al cambiar 7ᵏ − 2ᵏ por 5j. En un renglón: 7 ≡ 2 (mod 5), así que 7ⁿ ≡ 2ⁿ, y 5 divide a 7ⁿ − 2ⁿ. La inducción quedó adentro de la regla de las potencias, demostrada una vez para cualquier par de números congruentes.
2. **La regla del 11.** Un número con cifras a₀ (las unidades), a₁, a₂, … es a₀ + a₁ · 10 + a₂ · 10² + ⋯. Como 10 ≡ −1 (mod 11), por la regla de las potencias 10ⁱ ≡ (−1)ⁱ, y el número es congruente con a₀ − a₁ + a₂ − ⋯. Para 918 082: 2 − 8 + 0 − 8 + 1 − 9 = −22, que es múltiplo de 11, así que 918 082 también lo es. La división lo confirma: 918 082 = 11 · 83 462.
3. **¿Puede ser múltiplo?** n² + n + 1 depende solo de la clase de n, así que alcanza con los candidatos. Módulo 5, con n de 0 a 4, da 1, 3, 7, 13 y 21, que dejan restos 1, 3, 2, 3 y 1: nunca es múltiplo de 5. Módulo 7, con n = 2 da 7 y con n = 4 da 21: es múltiplo de 7 exactamente cuando n ≡ 2 o n ≡ 4 (mod 7). La inducción no hace falta: la pregunta es sobre las clases, y hay cinco o siete.

## Un dictamen sobre el dígito verificador

- **(i)** Es falsa. Cambiar una cifra por otra cambia la suma en la diferencia de las dos, y si esa diferencia es 9 el resto no cambia. Pasa solo con 0 y 9: 304162 y 394162 llevan los dos el verificador 7. Los demás errores de una cifra sí se detectan, porque la suma cambia entre 1 y 8 lugares.
- **(ii)** Es verdadera. Es la contrarrecíproca de «si el legajo y el verificador se copiaron bien, el verificador coincide». El informe no dice qué se copió mal, y no puede saberlo: también puede estar mal el verificador.
- **(iii)** La primera parte es verdadera: la suma no depende del orden, así que ningún intercambio cambia el verificador; 304162 y 340162 llevan los dos 7. La conclusión es falsa: el método detecta casi todos los errores de una cifra, como dice el análisis de (i).
- **(iv)** Es falsa. Los errores de una cifra sí se detectan: la cifra va multiplicada por 1 o por 3, y 3d es múltiplo de 10 solo si d lo es. Pero un intercambio de vecinas cambia la suma en 2(a − b) o en −2(a − b), y eso es múltiplo de 10 cuando a y b difieren en 5. El legajo 304162 y el 304612, con el 1 y el 6 intercambiados, llevan los dos el verificador 2. La razón no alcanza: hace falta que 3 no tenga factores comunes con 10, para las cifras sueltas, y que 2 tampoco, para los intercambios, y 2 divide a 10.

**Un verificador que cumple.** Con módulo 10 no hay pesos que alcancen: para detectar todos los errores de una cifra, cada peso tiene que ser impar y distinto de 5, y la diferencia de dos impares es par, así que un intercambio de dos cifras que difieren en 5 se escapa. Con módulo 11, que es primo, sí: pesos 1, 2, 3, 4, 5 y 6 y el resto de dividir por 11. Un error de una cifra cambia la suma en p · d, con p y d entre 1 y 10 en valor absoluto, y 11 no divide a ese producto. Un intercambio de vecinas la cambia en ±(a − b), que tampoco es múltiplo de 11. Para 304162: 3 · 1 + 0 · 2 + 4 · 3 + 1 · 4 + 6 · 5 + 2 · 6 = 61 ≡ 6 (mod 11). El precio es que el resto puede ser 10, que no es una cifra: hace falta un símbolo más o descartar esos legajos.

**Lo que las cuentas no demuestran.** El análisis cubre un error de una cifra o un intercambio de dos vecinas. Con dos errores a la vez, cualquiera de los tres verificadores puede dejar pasar el legajo. Tampoco dice qué errores comete de verdad quien copia: eso habría que medirlo con legajos copiados a mano.

**Si todo coincidía.** Con pesos 1, 3, 1, 3, 1, 3, intercambiar dos cifras en posiciones que tienen el mismo peso no cambia la suma: 304162 y 306142, con el 4 y el 6 intercambiados en la tercera y la quinta posición, llevan los dos el verificador 2. Si las posiciones tienen pesos distintos, pasa lo mismo que con las vecinas: se detecta salvo que las cifras difieran en 5.

> **Fuente de la resolución.** Resolución propia. Las soluciones de los ejercicios 6, 8 y 14 de Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), están publicadas en el apéndice B del libro y se cotejaron, sin copiarlas; la del ejercicio 11 no está publicada, y tampoco las de los problemas 8.27 y 8.31 de [Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/resources/mit6_042js15_textbook_pdf/): no hubo con qué cotejarlas. Los restos, las soluciones de las congruencias y los tres verificadores, con todos los legajos de 6 cifras, se comprobaron con un programa.
