# Seguí los pagos, no la forma del dibujo

Referencia para los casos ficticios. En cada par va primero la cantidad de sellos de 3, después la de 7. Una raya significa que no hay cómo completar el resto.

## Calibrar

| Resto | Valen 3 y 7 | Solo 3 |
|---|---|---|
| 0 | (0, 0) | (0, 0) |
| 4 | — | — |
| 6 | (2, 0) | (2, 0) |
| 7 | (0, 1) | — |
| 9 | (3, 0) | (3, 0) |

El 4 está entre 3 y 6 y no admite un 7. El 6 tampoco admite un 7. En 7, los treses pasan de 6 a 9; ahí cambia la respuesta al prohibir el 7. En 9, quitar un 7 deja 2. Con resto cero no agrego nada: si había apartado un 7, vuelvo con ese sello. Con resto 4 ni ese sello anterior salva la falta. En la clase 4, probá otro resto antes de extender un resultado.

> Traducción y adaptación de Michelle Manes, [Mathematics for Elementary Teachers, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, y de H. Abelson y G. J. Sussman con J. Sussman, adaptación de M. Henz y T. Wrigstad con J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se cambiaron los importes y se añadió la comprobación en ambos sentidos.

## Defender la separación

Para 21, sigo la rama que aparta un 7 cada vez. En cada punto examino también la otra rama, que completa solo con treses:

| Sietes apartados | Falta | Salida sin agregar más sietes |
|---|---|---|
| 0 | 21 | Siete treses |
| 1 | 14 | 12 < 14 < 15 |
| 2 | 7 | 6 < 7 < 9 |
| 3 | 0 | Nada más |

Tras el tercer 7 cierro sin abrir otra decisión. Al volver recupero (7, 0) y (0, 3). Suman 21 de maneras distintas. Un pago con tres sietes no puede tomar ninguna salida «sin más sietes» mientras aún le quede alguno por apartar. Uno sin sietes debe salir al principio. En la clase 3, rastreá qué dato distingue dos rutas nuevas.

> Traducción y adaptación de Michelle Manes, [Mathematics for Elementary Teachers, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, y de H. Abelson y G. J. Sussman con J. Sussman, adaptación de M. Henz y T. Wrigstad con J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se cambiaron los importes y se añadió la comprobación en ambos sentidos.

## Cambiar de valor

En 24, si decido sobre el 7, los restos sucesivos son 24, 17, 10 y 3. Sin más sietes solo sirven 24 y 3: **(8, 0)** y **(1, 3)**. En 17 y 10 sobran dos y un centavo respectivamente al hacer grupos de tres. La ruta más larga tiene tres decisiones.

Si decido sobre el 3, paso por 24, 21, 18, 15, 12, 9 y 6. Solo 21 admite completarse con sietes. Ahí ya aparté un 3: recupero (1, 3). Al llegar a 6 ya no cabe un 7: agrego dos treses a los seis apartados y recupero (8, 0). La ruta más larga tiene seis decisiones, no ocho: las dos últimas piezas son forzosas. En los dos dibujos, 8 × 3 = 3 + 3 × 7 = 24. Tapar una hoja deja el mismo par sin pareja en el otro registro. En la clase 3, compará rutas de distinta longitud antes de borrar información.

> Traducción y adaptación de Michelle Manes, [Mathematics for Elementary Teachers, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, y de H. Abelson y G. J. Sussman con J. Sussman, adaptación de M. Henz y T. Wrigstad con J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se cambiaron los importes y se añadió la comprobación en ambos sentidos.

## Control para 42

| Cantidad de sietes | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Resto | 42 | 35 | 28 | 21 | 14 | 7 | 0 |
| Cantidad de treses | 14 | — | — | 7 | — | — | 0 |

Un séptimo 7 superaría 42. Los cuatro descartes dejan uno o dos centavos al agrupar de a tres. Duplicar por separado los pagos de 21 da (14, 0) y (0, 6), pero falta **(7, 3)**: 21 + 21 de dos maneras distintas en un mismo pago. En el árbol que decide sobre el 7, cada columna indica cuántas veces seguir «aparto» antes de excluir el 7 o agotar el resto. Si sustituyo (7, 3) por otra copia de (0, 6), quedan tres filas de 42. Solo comparar los pares, incluidas sus repeticiones, descubre a la vez la falta y el duplicado. En la clase 4, probá si una construcción nueva cubre todos los casos que promete.

> Traducción y adaptación de Michelle Manes, [Mathematics for Elementary Teachers, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, y de H. Abelson y G. J. Sussman con J. Sussman, adaptación de M. Henz y T. Wrigstad con J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se cambiaron los importes y se añadió la comprobación en ambos sentidos.

## Defender el recorrido

Para (7, 3) aparto tres sietes, uno por vez. Quedan 21 y ya no uso sietes. En sentido inverso, parto de siete treses y recupero un 7 por cada reserva: 21 → 28 → 35 → 42. Si olvido la última, vuelvo con 35.

**Que no falte ninguno:** dado cualquier pago, en cada punto o bien ya no tiene sietes pendientes o bien puedo sacar uno y seguir con el resto. En el primer caso los treses quedan fijados; en el segundo el resto baja y no puedo seguir apartando para siempre. El pago llega a una hoja que sirve.

**Que no se repita:** si dos rutas devolvieran el mismo par, en su primera separación ese pago tendría que tener y no tener un 7 pendiente. Es imposible. En sentido inverso, cada hoja exitosa fija el final y cada reserva fija exactamente qué devolver. Esto vale para este dibujo; revisar tres sumas no demuestra que cualquier dibujo esté completo. En la clase 3, intentá separar dos recorridos nuevos por el primer punto donde difieren.

> Traducción y adaptación de Michelle Manes, [Mathematics for Elementary Teachers, Problem Bank 15](https://pressbooks.oer.hawaii.edu/mathforelementaryteachers/chapter/problem-bank/), © 2018, y de H. Abelson y G. J. Sussman con J. Sussman, adaptación de M. Henz y T. Wrigstad con J. Sussman, [SICP, Counting change](https://sicp.sourceacademy.org/chapters/1.2.2.html#h1). [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se cambiaron los importes y se añadió la comprobación en ambos sentidos.
