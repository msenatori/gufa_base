# Resolución de referencia

## El menú ficticio

En orden VV, VF, FV, FF, cada columna vertical representa un pedido.

| S | E | 1. Al menos una | 2. Exactamente una | 3. Ninguna | 4. No juntas |
|---|---|---|---|---|---|
| V | V | V | F | F | F |
| V | F | V | V | F | V |
| F | V | V | V | F | V |
| F | F | F | F | V | V |

1. $S \lor E$ acepta el plato doble y cada plato simple.
2. $(S \lor E) \land \neg(S \land E)$ acepta solo los simples.
3. $\neg(S \lor E)$ acepta solo el vacío.
4. $\neg(S \land E)$ descarta solo el doble.

Para separar 1 de 2 hace falta VV. Para separar 2 de 4 hace falta FF. Con esas dos filas, 3 y 4 todavía coinciden. Agregá VF o FV. Tres platos bastan y cada uno cumple una función indispensable. Esto distingue los cuatro pedidos propuestos. Otra regla podría discrepar justo en el plato que omitiste.

## A.6 y C.2

| A | B | $A \lor B$ | $\neg(A \lor B)$ | $\neg A$ | $\neg B$ | $\neg A \land \neg B$ |
|---|---|---|---|---|---|---|
| V | V | V | F | F | F | F |
| V | F | V | F | F | V | F |
| F | V | V | F | V | F | F |
| F | F | F | V | V | V | V |

En A.6, rechazar que venga al menos una cosa equivale a exigir que falten las dos. Las dos formas expresan el pedido 3.

| X | Y | $X \land Y$ | $X \lor Y$ | Corchete | Negación final |
|---|---|---|---|---|---|
| V | V | V | V | V | F |
| V | F | F | V | V | F |
| F | V | F | V | V | F |
| F | F | F | F | F | V |

C.2 también expresa el pedido 3. Cada vez que llegan las dos cosas ya llega al menos una. Quitar la primera rama conserva la columna del corchete. En FV, por ejemplo, falla la conjunción pero la disyunción da V y al final queda F.

## B.3

El primer circuito combina A y B con O y lleva esa salida a una Y con C. El segundo combina B y C con Y y lleva esa salida a una O con A.

| ABC | $A \lor B$ | Primera | $B \land C$ | Segunda |
|---|---|---|---|---|
| VVV | V | V | V | V |
| VVF | V | F | F | V |
| VFV | V | V | F | V |
| VFF | V | F | F | V |
| FVV | V | V | V | V |
| FVF | V | F | F | F |
| FFV | F | F | F | F |
| FFF | F | F | F | F |

En VVF y VFF, C apaga la primera salida y A enciende la segunda. B puede tomar cualquiera de los dos valores. Con C verdadera ambas se reducen a $A \lor B$. Eso explica por qué ensayar solo esos casos ocultaría el cambio.

## B.1 y A.9

Las cadenas de esta tabla se leen de izquierda a derecha en orden VVV, VVF, VFV, VFF, FVV, FVF, FFV, FFF para ABC.

| Operación | Salidas |
|---|---|
| $A \land B$ | V V F F F F F F |
| $(A \land B) \land C$ | V F F F F F F F |
| $B \land C$ | V F F F V F F F |
| $A \land (B \land C)$ | V F F F F F F F |
| $C \lor A$ | V V V V V F V F |
| $(C \lor A) \lor B$ | V V V V V V V F |
| $\neg[(C \lor A) \lor B]$ | F F F F F F F V |
| $\neg C \land \neg A$ | F F F F F V F V |
| $(\neg C \land \neg A) \land \neg B$ | F F F F F F F V |

En B.1 aceptaría el reemplazo. Ambas exigen tres V. El resultado cubre estas dos reglas, sin generalizar a mezclas de Y con O como B.3.

En A.9 solo FFF deja falsa la disyunción y verdadera su negación. En FVF, B es verdadera. La fórmula con B sin negar aceptaría esa fila que la original rechaza.

> Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se resolvieron los ejercicios seleccionados con columnas auxiliares y se compararon los pedidos del [cap. 5](https://forallx.openlogicproject.org/html/Ch5.html).
