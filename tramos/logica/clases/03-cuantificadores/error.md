# ¿Firmarías este informe? (20 min)

**Ayuda permitida:** sin ayuda. Leé el informe ficticio sobre las aulas de un instituto. Contiene **dos afirmaciones equivocadas**. Antes de calcular, marcá cuáles firmarías. Para cada una que rechaces, presentá el aula o la interpretación que la refuta y escribí una corrección. Defendé también las que mantengas.

El instituto tiene cuatro aulas, numeradas del 1 al 4. P(x) significa que el aula x tiene proyector. U(x), que está en uso hoy.

| Aula | P(x) | U(x) |
|---|---|---|
| 1 | V | V |
| 2 | V | F |
| 3 | F | V |
| 4 | F | F |

## Informe de control

1. «Toda aula en uso tiene proyector» se escribe ∀x (U(x) → P(x)). Es falsa, y el aula 3 alcanza para mostrarlo.
2. La negación de la afirmación del punto 1 es «Ninguna aula en uso tiene proyector», ∀x (U(x) → ¬P(x)).
3. «Alguna aula con proyector no está en uso», ∃x (P(x) ∧ ¬U(x)), es falsa: el aula 1 tiene proyector y está en uso.
4. ∃x (U(x) → P(x)) es verdadera en el cuadro, pero eso no prueba que haya un aula en uso con proyector. El aula 4 ya la hace verdadera.
5. Si mañana no se usa ninguna aula, ∀x (U(x) → P(x)) pasa a ser verdadera.
6. La negación de ∃x (U(x) ∧ ¬P(x)) es ∀x (U(x) → P(x)). En ningún cuadro pueden tener el mismo valor.
7. Para mostrar que ∀x (P(x) ∨ U(x)) es falsa alcanza con el aula 4.

> **Fuente.** Adaptación de [forall x: Calgary, §§24.1–24.2](https://forallx.openlogicproject.org/html/Ch24.html) y [cap. 31](https://forallx.openlogicproject.org/html/Ch31.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se planteó un informe ficticio para contrastar afirmaciones cuantificadas.
