# ¿Firmarías este informe? (20 min)

**Ayuda permitida:** sin ayuda. Leé el informe ficticio sobre una demostración por inducción fuerte. Contiene **dos afirmaciones equivocadas**. Antes de revisar, marcá cuáles firmarías. Para cada una que rechaces, presentá el número, el caso o el renglón que la refuta y escribí una corrección. Defendé también las que mantengas.

Un compañero revisó esta demostración: con fichas de 5 y de 6 créditos se puede pagar cualquier monto n ≥ 20. Los casos base son 20 a 24, y el paso, para k + 1 ≥ 25, paga k + 1 − 5 y agrega una ficha de 5.

## Informe de control

1. P(n) es «se pueden pagar exactamente n créditos con fichas de 5 y de 6», y la afirmación es P(n) para todo n ≥ 20.
2. Con 19 créditos no se puede pagar: restando 0, 1, 2 o 3 fichas de 6 quedan 19, 13, 7 y 1, y ninguno de esos cuatro montos es múltiplo de 5.
3. Los casos base se cumplen: 20 = 5 · 4, 21 = 5 · 3 + 6, 22 = 5 · 2 + 6 · 2, 23 = 5 + 6 · 3 y 24 = 6 · 4.
4. Para k + 1 ≥ 25, el caso que usa el paso, k + 1 − 5, está entre 20 y k, así que la hipótesis fuerte lo cubre.
5. Si el paso agregara una ficha de 6 en lugar de una de 5, alcanzarían los mismos cinco casos base, de 20 a 24.
6. Con un solo caso base, P(20), y el mismo paso, quedarían demostrados 20, 25, 30 y así, los múltiplos de 5 desde 20, y nada más.
7. Como el paso arma cada monto con un solo monto anterior, la demostración muestra que cada monto desde 20 se paga de una sola manera.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), a un informe ficticio.
