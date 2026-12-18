# Dos coincidencias engañosas

**3.** En FV, $\neg A \lor B$ da V y $\neg(A \lor B)$ da F. En la primera ya alcanza con que A sea falsa. En la segunda, B verdadera hace verdadera la disyunción antes de negarla. Una corrección es $\neg(A \lor B) = \neg A \land \neg B$, donde el signo igual indica que coinciden las salidas.

**5.** En VV la primera expresión da F porque exige $\neg B$, mientras A vale V. La expresión coincide con $A \land \neg B$. Si B es verdadera ambas fallan y si es falsa ambas toman el valor de A.

**1 y 2.** En VF y FF falla la conjunción y su negación da V. Basta que falte una entrada verdadera. Solo VV queda afuera.

**4.** Si A es falsa, falla la conjunción exterior. Si es verdadera, también lo es la disyunción interior. La repetición de A garantiza la coincidencia en este caso. En 5 interviene otra letra que puede desactivar la salida incluso con A verdadera.

> Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se resolvió el informe ficticio con filas de contraste.
