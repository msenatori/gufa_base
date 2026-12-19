# ¿Firmarías este informe? (20 min)

**Ayuda permitida:** sin ayuda. Leé el informe ficticio sobre una demostración por inducción. Contiene **dos afirmaciones equivocadas**. Antes de revisar, marcá cuáles firmarías. Para cada una que rechaces, presentá el número, el caso o el renglón que la refuta y escribí una corrección. Defendé también las que mantengas.

Un compañero revisó esta demostración: para todo n ≥ 1,

$$
1 + 4 + 7 + \cdots + (3n - 2) = \frac{n(3n - 1)}{2}.
$$

## Informe de control

1. P(n) es «1 + 4 + 7 + ⋯ + (3n − 2) = n(3n − 1)/2», sin «para todo n» adentro: cada P(n) habla de un solo n.
2. El caso base es P(1): a la izquierda hay un solo término, 1, y a la derecha, 1 · (3 · 1 − 1)/2 = 1.
3. En el paso se supone P(k) para un k ≥ 1 cualquiera. No se supone que la fórmula valga para todos los n, que es lo que se quiere demostrar.
4. P(k + 1) dice 1 + 4 + ⋯ + (3k − 2) + (3k + 1) = (k + 1)(3k + 2)/2: el último término es 3(k + 1) − 2.
5. Sumando 3k + 1 a los dos lados de P(k) queda k(3k − 1)/2 + 3k + 1 = (3k² + 5k + 2)/2 = (k + 1)(3k + 2)/2, que es P(k + 1).
6. El caso base podría haber sido P(2): como el paso vale para todo k ≥ 1, de P(2) se sigue igual P(n) para todo n ≥ 1.
7. Con la fórmula, la suma 1 + 4 + 7 + ⋯ + 100 da 100 · 299/2 = 14 950.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.2, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a un informe ficticio.
