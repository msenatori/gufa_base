# Qué conservar del informe

1. **Conservar.** P(3), por ejemplo, dice 1 + 4 + 7 = 3 · 8/2, y las dos cuentas dan 12. El «para todo n» va en la conclusión, no adentro de P(n).
2. **Conservar.** 1 = 1 · 2/2: el caso base se cumple, y es el primer n de la afirmación.
3. **Conservar.** La hipótesis es el antecedente del condicional del paso, para un k. Suponer la fórmula para todos los n sí sería suponer lo que se quiere demostrar.
4. **Conservar.** El término n-ésimo es 3n − 2, así que el de n = k + 1 es 3(k + 1) − 2 = 3k + 1, y la derecha de P(k + 1) es (k + 1)(3(k + 1) − 1)/2 = (k + 1)(3k + 2)/2.
5. **Conservar.** 3k² − k + 6k + 2 = 3k² + 5k + 2 = (k + 1)(3k + 2). Con k = 2 se comprueba: 5 + 7 = 12 = 3 · 8/2.
6. **Corregir.** Desde P(2), el paso da P(3), P(4) y siguientes, pero nunca vuelve hacia atrás: P(1) quedaría sin demostrar. Lo correcto es que con caso base P(2) se demuestra P(n) para todo n ≥ 2. Para todo n ≥ 1 hace falta P(1), que se cumple.
7. **Corregir.** 100 es el último término, no n. Como 3n − 2 = 100 da n = 34, la suma es 34 · 101/2 = 1717. Con n = 100, la fórmula suma hasta 3 · 100 − 2 = 298. Lo correcto es 1 + 4 + 7 + ⋯ + 100 = 1717.

Fijate en lo que separa el 6 del 2. Los dos hablan del caso base, pero el 6 da por hecho que la cadena también va hacia atrás, y el paso solo va de k a k + 1. El 7 se parece al 4: en los dos hay que saber qué término corresponde a cada n. El 4 lo calcula, y el 7 confunde el valor del último término con la cantidad de términos. Si firmaste el 7, escribí los cuatro primeros términos con su n al lado.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), al informe ficticio.
