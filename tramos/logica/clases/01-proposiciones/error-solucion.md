# Dos coincidencias engañosas

**3.** En FV, $\neg A \lor B$ da V y $\neg(A \lor B)$ da F. En la primera ya alcanza con que A sea falsa. En la segunda, B verdadera hace verdadera la disyunción antes de negarla. Una corrección es $\neg(A \lor B) = \neg A \land \neg B$, donde el signo igual indica que coinciden las salidas.

**5.** En VV la primera expresión da F porque exige $\neg B$, mientras A vale V. La expresión coincide con $A \land \neg B$. Si B es verdadera ambas fallan y si es falsa ambas toman el valor de A.

**1.** En VV la conjunción da V y su negación da F. Las dos entradas negadas son falsas, así que su disyunción también da F. En VF, FV y FF hay al menos una entrada falsa. Eso hace verdadera la negación de la conjunción y también la disyunción de las negaciones.

**2.** Solo en FF son falsas las dos entradas. En VV, VF y FV hay al menos una verdadera, así que la disyunción da V.

**4.** Con B verdadera, la disyunción interior da V. La conjunción exterior da V en VV y F en FV. Pasar de una fila a la otra cambia la salida en ambos sentidos.

> Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 11](https://forallx.openlogicproject.org/html/Ch11.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se resolvió el informe ficticio con filas de contraste.
