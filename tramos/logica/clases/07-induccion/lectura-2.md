# Encontrá P(k) adentro de P(k + 1)

En una suma, la hipótesis aparece sola: los primeros k términos de P(k + 1) son la suma de P(k). En otras afirmaciones hay que buscarla, y ahí está lo difícil del paso. Este bloque muestra cómo buscarla, con un caso que vas a completar.

## Cómo se arma el paso

1. **Escribí P(k) y P(k + 1) completos**, uno debajo del otro. Muchas veces la diferencia entre los dos ya dice qué hay que agregar.
2. **Buscá en P(k + 1) lo que dice P(k)**: una suma más corta, una potencia con un factor menos, un grupo con un elemento menos.
3. **Usá la hipótesis** para reemplazar esa parte y seguí hasta llegar a P(k + 1). Marcá el renglón donde la usaste.
4. **Andá en la dirección del condicional**: partí de lo que sabés por P(k) y llegá a P(k + 1). Si partís de P(k + 1) y llegás a P(k), demostraste el condicional al revés, como la recíproca de la clase 02.

## Un caso para completar: los dados

Con un dado común, de caras 1 a 6, se puede sacar cualquier total entre 1 y 6. Con dos dados, cualquiera entre 2 y 12. La afirmación es que, para todo n ≥ 1, con n dados se puede sacar cualquier total entre n y 6n.

**El enunciado.** P(n) es «con n dados se puede sacar cualquier total entre n y 6n».

**Caso base.** P(1): un dado tiene las caras 1, 2, 3, 4, 5 y 6.

**Paso inductivo.** Sea k ≥ 1 cualquiera. La hipótesis es P(k): con k dados se puede sacar cualquier total entre k y 6k. Con k + 1 dados, P(k + 1) pide todos los totales entre k + 1 y 6k + 6. Pensá los k + 1 dados como k dados más uno extra: así aparece P(k) adentro de P(k + 1).

- **De k + 1 a 6k + 1.** Si el dado extra muestra 1, el total es el de los k dados más 1. Por la hipótesis, los k dados pueden sumar cualquier valor entre k y 6k. Entonces se puede sacar cualquier total entre k + 1 y 6k + 1.
- **De 6k + 2 a 6k + 6.** Esta parte te toca a vos. En tu hoja, escribí qué tienen que mostrar los k dados y qué el dado extra para llegar a cada uno de esos totales. ¿Usás la hipótesis en esta parte?

Antes del chequeo, probalo con k = 1, el paso de uno a dos dados. La primera parte da los totales de 2 a 7. Escribí cómo sale cada total de 8 a 12 con la segunda parte.

> **Fuente.** Adaptación de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.2, teorema B.1 y su demostración, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Cambios: traducción, los pasos para armar el paso inductivo, la segunda mitad del paso queda para completar y la prueba con k = 1. Encontrar P(k) adentro de P(k + 1) con algo de álgebra es lo que Oscar Levin señala después del ejemplo 4.5.3 en [Discrete Mathematics: An Open Introduction, §4.5](https://discrete.openmathbooks.org/dmoi4/sec_seq-induction.html), que solo se enlaza.
