# El control de las notas

Fallan **B, C y G**. Casos ficticios. Cada par indica cantidades de treses y sietes en ese orden. Para controlar la lista, sacá sietes de a uno del importe y quedate con los restos divisibles por tres, incluido cero. Frená antes de pasar a un resto negativo.

| Total | Repartos |
|---|---|
| 51 | (17, 0), (10, 3), (3, 6) |
| 52 | (15, 1), (8, 4), (1, 7) |
| 54 | (18, 0), (11, 3), (4, 6) |
| 55 | (16, 1), (9, 4), (2, 7) |
| 56 | (14, 2), (7, 5), (0, 8) |
| 59 | (15, 2), (8, 5), (1, 8) |
| 60 | (20, 0), (13, 3), (6, 6) |

**A y H** cuentan los tres repartos de cada importe. No se pide que sean mixtos. En 56 el resto cero con ocho sietes es un cierre válido.

**B** cuenta también (17, 0). Quedan dos mixtos para 51, no tres. **E** sí deja fuera el único pago de un solo valor, (0, 8). Tener tres filas no garantiza tres mixtos.

**C** pierde (1, 8). Al quitarle el tres, los ocho sietes solos no pasan el control previo. Hay que admitir también ese inicio. En **F** los tres pagos de 55 tienen un siete para retirar. Recupero (16, 0), (9, 3) y (2, 6). A diferencia de C, no se exige que esos pagos sean mixtos.

**G** acierta con (6, 6). Los otros pagos tienen 20 y 16 piezas, no 14. Otra prueba: catorce treses dan 42 y cada reemplazo por un siete suma 4. De 58 se pasa a 62. Corregiría catorce por dieciséis. **D** se sostiene con (1, 7) y (8, 4); no dice que sean las únicas cantidades posibles.

Si tu control coincidió en el total pero no en el veredicto, volvé al requisito de esa nota. En la clase 5, probá si una misma llegada alcanza para certificar una parada intermedia.

Traducción y adaptación de [Michelle Manes ©2018, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/) y de [H. Abelson y G. J. Sussman con J. Sussman, adaptación de M. Henz y T. Wrigstad con J. Sussman, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Recuentos y argumentos propios para los nuevos pedidos.
