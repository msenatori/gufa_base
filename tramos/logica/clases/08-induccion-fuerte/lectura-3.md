# ¿Simple o fuerte, y con qué casos?

A los cinco controles de la clase 07 (enunciado, caso base, dirección, hipótesis y primer paso) sumales estos cuatro cuando el paso usa más de un caso o uno que no es P(k).

1. **Qué casos usa.** Anotá cada P(j) que aparece en el paso para un k + 1 cualquiera.
2. **Si están cubiertos.** ¿Cada uno es ≥ a y ≤ k para todo k + 1 donde se usa el paso?
3. **Si hay casos base suficientes.** ¿Está comprobado aparte cada n desde a hasta el primer k + 1 donde funciona el paso?
4. **Si hacía falta la fuerte.** Si el paso solo usa P(k), alcanza la inducción simple. Si usa otro caso, la hipótesis tiene que cubrirlo.

Si un control falla, decí cuál y con qué n. Si se puede arreglar, decí qué queda demostrado después del arreglo.

## Probalo sin modelo

Casos propios. Dos personas entregaron estas demostraciones.

**Argumento A.** «Sea u la sucesión con u(0) = 2, u(1) = 3 y u(n) = 3u(n − 1) − 2u(n − 2) para n ≥ 2. Para todo n ≥ 0, u(n) = 2ⁿ + 1. Casos base: u(0) = 2 = 2⁰ + 1 y u(1) = 3 = 2¹ + 1. Paso: sea k ≥ 1 y supongamos que u(j) = 2ʲ + 1 para todo j con 0 ≤ j ≤ k. Entonces u(k + 1) = 3u(k) − 2u(k − 1) = 3(2ᵏ + 1) − 2(2ᵏ⁻¹ + 1) = 3 · 2ᵏ − 2ᵏ + 1 = 2ᵏ⁺¹ + 1. Por inducción fuerte, vale para todo n ≥ 0.»

**Argumento B.** «Con fichas de 3 y de 8 créditos se puede pagar cualquier monto n ≥ 14. Caso base: 14 = 3 + 3 + 8. Paso: sea k ≥ 14 y supongamos que se puede pagar cualquier monto entre 14 y k. Por la hipótesis, se puede pagar k + 1 − 3, y agregando una ficha de 3 se paga k + 1. Por inducción fuerte, vale para todo n ≥ 14.»

En papel, pasá cada argumento por los controles y decidí si es una demostración completa. Si no lo es, decí qué falta, si la afirmación es verdadera desde 14 y cómo se arregla.

Después cambiá en el argumento B «n ≥ 14» por «n ≥ 13», con caso base 13, y decidí qué hace falta para saber si la afirmación nueva vale. Guardá tus respuestas antes del chequeo.

## Para llevarte

- En la inducción fuerte, el paso supone P(j) para todos los j desde a hasta k, no solo P(k). Sirve cuando P(k + 1) depende de casos que no son el anterior.
- No demuestra más que la simple: lo fuerte es la hipótesis.
- Cada caso que usa el paso tiene que estar cubierto. Si el paso retrocede d lugares, hacen falta d casos base, y el paso arranca después de ellos.
- Para revisar una demostración, anotá qué casos usa el paso y probalo con el primer k + 1, con números.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §§B.2–B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Los controles amplían los de la clase 07.
