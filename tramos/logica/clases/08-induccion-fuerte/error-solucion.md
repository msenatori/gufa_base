# Qué conservar del informe

1. **Conservar.** El «para todo n ≥ 20» va en la afirmación, no adentro de P(n). P(23), por ejemplo, dice que 23 créditos se pagan, y se pagan con 5 + 6 + 6 + 6.
2. **Conservar.** Las fichas de 6 que se pueden usar para 19 son 0, 1, 2 o 3, y lo que queda, 19, 13, 7 o 1, tendría que pagarse con fichas de 5. Ninguno es múltiplo de 5. Por eso la afirmación arranca en 20.
3. **Conservar.** Las cinco cuentas dan bien: 20, 15 + 6, 10 + 12, 5 + 18 y 24.
4. **Conservar.** Con k + 1 ≥ 25, k + 1 − 5 ≥ 20, y como 5 ≥ 1, k + 1 − 5 ≤ k. Con números: para 25 usa 20, para 29 usa 24 y para 30 usa 25, que ya salió del paso.
5. **Corregir.** Agregando una de 6, el paso usa k + 1 − 6. Para k + 1 = 25 eso es 19, que está antes de 20 y no se puede pagar. Hacen falta seis casos base, de 20 a 25, con 25 = 5 · 5, y el paso desde k + 1 ≥ 26. Lo correcto: con una ficha de 6 hacen falta seis casos base.
6. **Conservar.** Desde 20, el paso de a 5 da 25, 30, 35 y así. Para 21 usaría 16, que no está cubierto. Los demás montos siguen siendo verdaderos, pero no quedarían demostrados.
7. **Corregir.** La demostración muestra que cada monto se puede pagar, no que haya una sola manera. 30 = 5 · 6 = 6 · 5, y 60 se paga con doce fichas de 5, con diez de 6 o con seis de 5 y cinco de 6. Lo correcto: la demostración da una manera de pagar cada monto desde 20, y puede haber otras.

Fijate en lo que separa el 5 del 4. Los dos hablan del caso que usa el paso, pero el 4 comprueba que esté entre 20 y k, y el 5 da por hecho que los casos base no dependen de cuánto retrocede el paso. El 7 confunde dos cosas que en la clase 06 eran distintas: que exista algo y que sea único. Si firmaste el 7, buscá tres maneras de pagar 90.

> **Fuente.** Aplicación propia de Richard Zach, [Sets, Logic, Computation](https://slc.openlogicproject.org/), apéndice B, §B.3, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), al informe ficticio.
