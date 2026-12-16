# El control de las notas

Fallan **B, C y E**. Casos ficticios. Cada par indica cantidades de treses y sietes en ese orden. Para controlar la lista, sacá sietes de a uno del importe y quedate con los restos divisibles por tres, incluido cero. Frená antes de pasar a un resto negativo.

| Total | Repartos |
|---|---|
| 51 | (17, 0), (10, 3), (3, 6) |
| 52 | (15, 1), (8, 4), (1, 7) |
| 54 | (18, 0), (11, 3), (4, 6) |
| 55 | (16, 1), (9, 4), (2, 7) |
| 56 | (14, 2), (7, 5), (0, 8) |
| 58 | (17, 1), (10, 4), (3, 7) |
| 59 | (15, 2), (8, 5), (1, 8) |
| 60 | (20, 0), (13, 3), (6, 6) |

**B y E** confunden tres pagos con tres pagos mixtos. Para 51 hay que quitar (17, 0); para 56, (0, 8). En cada caso quedan **dos** mixtos. En **A y H**, en cambio, los tres pagos de 55 y los tres de 58 tienen los dos valores. Un resto cero cierra un pago, pero no garantiza que sea mixto.

**C** deja afuera (1, 8). Al quitarle el tres quedan ocho sietes, que no pasan el requisito inicial. Si también admito (0, 8) al partir de 56, recupero las tres posibilidades de 59. En **F**, (18, 0) y (11, 3) dan 54. Uno no es mixto y el otro sí. La nota es correcta: guardar solo el total borra esa diferencia.

**D y G** piden dos ejemplos cada una. Para 52, (1, 7) lleva ocho piezas y (8, 4) lleva doce. Para 60, (6, 6) lleva doce y (13, 3) lleva dieciséis. Todos usan ambos valores. No hace falta que sean los únicos pagos posibles para sostener esas notas.

Traducción y adaptación de [Manes ©2018, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/) y [Abelson y G. J. Sussman con J. Sussman, Counting change; versión de Henz y Wrigstad con J. Sussman](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Recuentos y argumentos propios.
