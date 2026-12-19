# Qué conservar del informe

1. **Conservar.** El conjunto tiene 4 elementos, así que hay 4 · 4 = 16 pares posibles, y L lista 7.
2. **Conservar.** Un par sin su vuelta alcanza para refutar la simetría, y (2, 3) lo es. (4, 3) también sirve.
3. **Conservar.** Si (x, y) está en L, su vuelta (y, x) está en L⁻¹. Si (x, y) está en L⁻¹, entonces (y, x) está en L. Así, todo par de la unión tiene su vuelta en la unión.
4. **Conservar.** Un camino sin atajo alcanza: 1 → 2 → 3 pide (1, 3), que no está.
5. **Corregir.** La reflexividad pide el lazo de **cada** elemento del conjunto, y falta (4, 4). Ni L ni L⁻¹ lo tienen: el 4 solo aparece en (4, 3) y, dado vuelta, en (3, 4). Lo correcto es que L ∪ L⁻¹ no es reflexiva, y (4, 4) lo muestra.
6. **Corregir.** «L es transitiva» es un universal con flecha. Su negación es un existencial con la flecha negada: existen x, y, z tales que (x, y) y (y, z) están en L y (x, z) no está. La frase del informe dice otra cosa, mucho más fuerte: que ningún camino tiene atajo. Esa frase también es falsa para L, porque 1 → 2 → 1 tiene su atajo, (1, 1). En cambio, la negación correcta es verdadera, con el camino del punto 4.
7. **Conservar.** Al agregar (1, 3), el camino 1 → 2 → 3 tiene su atajo. Los caminos nuevos son 1 → 3 → 3, 1 → 1 → 3 y 2 → 1 → 3, que piden (1, 3), (1, 3) y (2, 3). Los tres están.

Fijate en lo que separa el punto 5 del 3. Los dos hablan de L ∪ L⁻¹, pero dar vuelta los pares fabrica vueltas, no lazos: la unión siempre es simétrica y solo es reflexiva si L ya tenía todos los lazos. Entre el 4 y el 6 está la diferencia entre mostrar un contraejemplo y negar mal el universal. Si firmaste el 6, probalo con L: alcanza un camino con atajo para que la frase del informe sea falsa.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 y §2.7, y de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, §23.4](https://forallx.openlogicproject.org/html/Ch23.html), ambas [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), al informe ficticio.
