# ¿Firmarías este informe? (20 min)

**Ayuda permitida:** sin ayuda. Leé el informe ficticio sobre una relación en un conjunto de cuatro números. Contiene **dos afirmaciones equivocadas**. Antes de revisar, marcá cuáles firmarías. Para cada una que rechaces, presentá el par, el camino o el elemento que la refuta y escribí una corrección. Defendé también las que mantengas.

Un compañero revisó esta relación L en el conjunto {1, 2, 3, 4}.

$$
L = \{(1, 1),\ (1, 2),\ (2, 1),\ (2, 2),\ (2, 3),\ (3, 3),\ (4, 3)\}
$$

## Informe de control

1. L tiene 7 de los 16 pares posibles.
2. L no es simétrica: (2, 3) está en L y (3, 2) no.
3. L ∪ L⁻¹ es simétrica, sea cual sea L: cada par de L tiene su vuelta en L⁻¹, y cada par de L⁻¹ la tiene en L.
4. L no es transitiva: (1, 2) y (2, 3) están en L y (1, 3) no.
5. L ∪ L⁻¹ es reflexiva, porque L ya tenía los lazos (1, 1), (2, 2) y (3, 3).
6. La negación de «L es transitiva» es: para todos x, y, z, si (x, y) y (y, z) están en L, entonces (x, z) no está en L.
7. Si se agrega (1, 3), L pasa a ser transitiva: el único camino sin atajo era 1 → 2 → 3, y los caminos nuevos que usan (1, 3) ya tienen el suyo.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), §2.2 y §2.7, y de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, §23.4](https://forallx.openlogicproject.org/html/Ch23.html), ambas [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a un informe ficticio.
