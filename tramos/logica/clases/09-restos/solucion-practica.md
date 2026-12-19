# Volvé a tu primera predicción

## Restos y clases en el libro

1. El libro trae la solución del ejemplo 6.2.1 y no se copia acá. Las dos que más sorprenden: 0 no divide a 5, porque 5 ÷ 0 no está definido; y 5 sí divide a 0, porque 0 = 5 · 0.
2. Resto 0: {…, −10, −5, 0, 5, 10, …}. Resto 1: {…, −9, −4, 1, 6, 11, …}. Resto 2: {…, −8, −3, 2, 7, 12, …}. Resto 3: {…, −7, −2, 3, 8, 13, …}. Resto 4: {…, −6, −1, 4, 9, 14, …}. −6 está en la clase del 4: −6 = 5 · (−2) + 4. La igualdad −6 = 5 · (−1) − 1 también es verdadera, pero su «resto» es negativo, y por eso el libro descarta la clase del 1.
3. La lectura 2 usa que la división entera es única: a = (q + k) · n + r con 0 ≤ r < n ya es la división entera de a, así que su resto es r. El libro divide cada término de a − b = k · n por n y dice que los restos tienen que cancelarse. Es la misma idea, contada sin escribir las divisiones. La de la lectura deja a la vista qué propiedad se usa.
4. **Ejercicio 4.** 16 y 25 están en la misma clase módulo n si n divide a 25 − 16 = 9. Los divisores positivos de 9 son 1, 3 y 9, así que el más grande es 9. Como 16 = 9 · 1 + 7, la clase es la del 7: {…, −11, −2, 7, 16, 25, 34, …}. Un número mayor que 100 es 106 = 9 · 11 + 7, y se comprueba con 106 − 16 = 90 = 9 · 10. El libro no publica la solución de este ejercicio: no hubo con qué cotejar, y cada cuenta se comprobó a mano.

## Negativos y el operador %

1. 47 = 6 · 7 + 5. −47 = 6 · (−8) + 1. 0 = 6 · 0 + 0. −6 = 6 · (−1) + 0. −1 = 6 · (−1) + 5.
2. Según la tabla, Python usa la división redondeada hacia abajo (*floored*), que con divisor positivo da el resto de la división entera, y JavaScript y C usan la truncada. Python da `1`, el resto de la división entera. JavaScript da `-5`: calcula 47 % 6 = 5 y le pone el signo de −47.
3. Falla con los impares negativos: con n = −3, n % 2 da −1, que no es 1, y la función dice que −3 no es impar. Una versión que funciona en todos los lenguajes compara con 0, porque un resto 0 es 0 con cualquier signo: n % 2 != 0. Con 3 y −3 da verdadero, y con 4 y −4, falso.
4. −3 y 7 son congruentes módulo 10, porque −3 − 7 = −10, aunque terminan en cifras distintas. −3 y 3 terminan en la misma cifra y no son congruentes: la diferencia es −6. El atajo del video vale para enteros no negativos, porque ahí la última cifra es el resto de dividir por 10. Con un negativo, la última cifra no es su resto: −3 = 10 · (−1) + 7.

## Demostraciones con restos

1. **Ejercicio 1.** Si a | b, entonces b = a · k para algún entero k. Así, b · c = a · (k · c), y k · c es entero, así que a | b · c. La solución del apéndice B del libro hace lo mismo y coincide. **Ejercicio 2.** Si b = a · k y c = a · m, entonces b + c = a · (k + m) y b − c = a · (k − m), así que a divide a las dos. El libro no publica la solución de este ejercicio: no hubo con qué cotejar.
2. **Los cuadrados.** Si el entero es par, es 2k y su cuadrado es 4k², con resto 0. Si es impar, es 2k + 1 y su cuadrado es 4k² + 4k + 1 = 4 · (k² + k) + 1, con resto 1. Como 1003 = 4 · 250 + 3 deja resto 3, no es el cuadrado de ningún entero. (Se comprueba con 31² = 961 y 32² = 1024.)
3. **Fichas de 4 y de 7.** Ordenados por clase módulo 4, el primer monto que se puede pagar en cada clase es 0 en la del 0, 21 = 7 · 3 en la del 1, 14 = 7 · 2 en la del 2 y 7 en la del 3. En cada clase, desde ese monto se paga todo, agregando fichas de 4. El más grande que no se puede pagar es 17, en la clase del 1: 17, 17 − 7 = 10 y 17 − 14 = 3 no son múltiplos de 4. Desde 18 se paga todo. Casos base: 18 = 4 + 7 + 7, 19 = 4 · 3 + 7, 20 = 4 · 5 y 21 = 7 · 3, uno en cada clase módulo 4. Paso: sea k ≥ 21 y supongamos P(j) para todo j con 18 ≤ j ≤ k. Como k + 1 ≥ 22, el monto k + 1 − 4 está entre 18 y k, así que se puede pagar, y con una ficha de 4 más se paga k + 1. Hacen falta cuatro casos base porque el paso suma 4 y cada caso base cubre una sola clase módulo 4.

## Un dictamen sobre el balanceador

- **(i)** La conclusión es falsa para este programa: 17 % 6 da 5 y −1 % 6 da −1. La razón es correcta para la congruencia: −1 = 6 · (−1) + 5, así que 17 y −1 están en la misma clase. Por eso el programa no cumple lo que quiere el equipo.
- **(ii)** Es verdadera. Del 0 al 599 hay 600 ids, y cada clase módulo 6 tiene exactamente 100: r, r + 6, …, r + 594. Con ids no negativos, la división truncada da el resto de la división entera, así que cada clase va a su servidor. El informe no da la razón, y es esa.
- **(iii)** Es cierto que ningún pedido queda afuera: |id| % 6 está siempre entre 0 y 5. Pero no cumple lo que quiere el equipo. −1 y 5 son congruentes, porque la diferencia es 6, y van al 1 y al 5. Y −1 y 1, que no son congruentes, van juntos al 1.
- **(iv)** Es falsa. Con un id negativo, la división truncada da un resultado entre −5 y 0, y da 0 solo con los múltiplos de 6. De −1 a −6 se obtienen −1, −2, −3, −4, −5 y 0: cinco de cada seis ids negativos dan un número que no es servidor.

**Una expresión que cumple.** servidor = ((id % 6) + 6) % 6. Con −1 da 5, con −6 da 0, con −7 da 5, con 0 da 0 y con 17 da 5. −1, −7 y 17 van al mismo servidor, y son congruentes: −7 = 6 · (−2) + 5 y 17 = 6 · 2 + 5.

**Lo que las cuentas no demuestran.** (ii) habla de los ids del 0 al 599, todos seguidos: con los ids que lleguen de verdad, el reparto puede no ser parejo. El arreglo hace que los ids negativos lleguen a un servidor, pero no corrige el error de signo que los produce, ni dice si esos pedidos se tienen que atender.

**Si todo coincidía.** Con 6 servidores, los ids pares solo caen en las clases 0, 2 y 4: reciben pedidos 3 servidores. Con 5 servidores reciben los 5, porque 0, 2, 4, 6 y 8 dejan restos 0, 2, 4, 1 y 3. Con 6, sumar 2 no sale nunca de los pares; con 5, sumar 2 cinco veces da 10, un múltiplo de 5, después de pasar por todas las clases.

> **Fuente de la resolución.** Resolución propia. La solución del ejercicio 1 de Oscar Levin, [Discrete Mathematics: An Open Introduction, §6.2](https://discrete.openmathbooks.org/dmoi4/sec_addtops-numbth.html), está publicada en el apéndice B del libro y se cotejó, sin copiarla. Las de los ejercicios 2 y 4 no están publicadas: no hubo con qué cotejar. El tipo de división de cada lenguaje sale de colaboradores de Wikipedia, [«Modulo»](https://en.wikipedia.org/w/index.php?title=Modulo&oldid=1391329789), en inglés, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.es). Las divisiones, los resultados de % en Python 3 y en Node.js, los montos de las fichas y el reparto de los ids se comprobaron con un programa.
