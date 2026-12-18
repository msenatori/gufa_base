# Volvé a tu primera predicción

## Dos frases sobre Jean

En 25, P activa la exigencia F. En 26, *only if* introduce el requisito P para estar en Francia. En los encabezados F representa Francia.

| P | F | 25, $P \to F$ | 26, $F \to P$ |
|---|---|---|---|
| V | V | V | V |
| V | falso | falso | V |
| falso | V | V | falso |
| falso | falso | V | V |

Lyon realiza la tercera fila. Desmiente 26. La segunda fila desmentiría 25, pero el mapa del ejemplo la descarta. La tabla considera asignaciones sin incorporar ese dato geográfico. Por eso 25 puede estar garantizada por el mapa aunque su columna contenga un falso.

## Cuando se repite una letra

| A | $A \to A$ |
|---|---|
| V | V |
| F | V |

Fallar exigiría dos valores distintos de A en la misma fila.

| C | $\neg C$ | $C \to \neg C$ |
|---|---|---|
| V | F | F |
| F | V | V |

Con C verdadera, su negación ya da el valor falso que necesitábamos a la derecha.

Llamemos $X$ a $D \land \neg D$ e $Y$ a $D \lor \neg D$.

| DG | $\neg D$ | X | Y | $X \to G$ | $Y \to G$ |
|---|---|---|---|---|---|
| VV | F | F | V | V | V |
| VF | F | F | V | V | F |
| FV | V | F | V | V | V |
| FF | V | F | V | V | F |

X nunca se cumple, así que la primera flecha siempre da V. Y se cumple siempre y la segunda flecha copia G. Cambian VF y FF.

## Reglas en los dos sentidos

Con $X=A \land B$ e $Y=B \lor A$, si están ambas, está al menos una. En la vuelta basta una sola para exigir las dos.

| AB | X | Y | $X \to Y$ | $Y \to X$ |
|---|---|---|---|---|
| VV | V | V | V | V |
| VF | F | V | V | F |
| FV | F | V | V | F |
| FF | F | F | V | V |

Ahora $Z=(A \land B) \land C$. Si están las tres, B ya está. Con B sola no podés garantizar las otras dos.

| ABC | $A \land B$ | Z | $Z \to B$ | $B \to Z$ | $Z \land \neg B$ |
|---|---|---|---|---|---|
| VVV | V | V | V | V | F |
| VVF | V | F | V | F | F |
| VFV | F | F | V | V | F |
| VFF | F | F | V | V | F |
| FVV | F | F | V | F | F |
| FVF | F | F | V | F | F |
| FFV | F | F | V | V | F |
| FFF | F | F | V | V | F |

La negación pide Z sin B, imposible. En FVF da F igual que la recíproca. En VVV la recíproca da V y las distingue.

## Un dictamen sobre dos escrituras

Rechazo el reemplazo. Llamo $I$ a $A \to B$ y $J$ a $B \to C$. La primera escritura usa I como antecedente. La segunda usa J como consecuente.

| ABC | I | J | $I \to C$ | $A \to J$ |
|---|---|---|---|---|
| VVV | V | V | V | V |
| VVF | V | F | F | F |
| VFV | F | V | V | V |
| VFF | F | V | V | V |
| FVV | V | V | V | V |
| FVF | V | F | F | V |
| FFV | V | V | V | V |
| FFF | V | V | F | V |

En FFF la primera flecha interior da V. Eso exige C y falta. La segunda escritura queda satisfecha desde el momento en que A vale F.

Si A vale V, I copia B y las dos escrituras dan el valor de $B \to C$. Si A vale F, la primera copia C y la segunda vale V. Difieren exactamente cuando A y C son falsas, sea cual sea B. Cambiar B en FFF lleva a FVF y conserva la diferencia. Cambiar C lleva a FFV y la elimina.

> **Fuente de las tablas.** Resolución propia de las adaptaciones de [forall x: Calgary, §5.4](https://forallx.openlogicproject.org/html/Ch5.html) y [cap. 11](https://forallx.openlogicproject.org/html/Ch11.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se agregaron columnas intermedias y argumentos por casos.
