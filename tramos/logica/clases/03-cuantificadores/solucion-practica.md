# Volvé a tu primera predicción

## Animales del zoológico

| Oración | Fórmula |
|---|---|
| 3 | ∃x (E(x) ∧ Z(x)) |
| 4 | ∀x (A(x) → E(x)) |
| 5 | ∀x (Z(x) → (M(x) ∨ A(x))) |
| 6 | ∃x (E(x) ∧ ¬A(x)) |
| 7 | ∃x E(x) → E(a) |
| 8 | ∀x (A(x) → E(x)) |

Las negaciones:

- De 4: ∃x (A(x) ∧ ¬E(x)), «algún caimán no es un reptil».
- De 5: ∃x (Z(x) ∧ ¬M(x) ∧ ¬A(x)), «algún animal del zoológico no es mono ni caimán». Lo que se niega es una disyunción, así que fallan las dos partes.
- De 6: ∀x (E(x) → A(x)), «todo reptil es un caimán». La negación de E(x) ∧ ¬A(x) es la flecha cuya única falla describe.

En la 7, «algún» significa «al menos uno», y la conclusión habla de Amos, que tiene nombre. Por eso el existencial es solo el antecedente. En la 8, «un animal cualquiera» habla de cada animal, y «ese animal» vuelve sobre él. La variable tiene que alcanzar al consecuente, y el cuantificador abarca la flecha. Leída así, la 8 dice lo mismo que la 4.

## Tres personas, seis oraciones

| Persona | G(x) | H(x) | M(x) |
|---|---|---|---|
| Lemmy | V | F | V |
| Courtney | V | V | F |
| Eddy | V | F | V |

| Oración | Valor | Qué lo decide |
|---|---|---|
| 6 | V | Courtney es testigo |
| 7 | F | Lemmy es contraejemplo |
| 8 | V | Courtney es testigo |
| 9 | V | Courtney es testigo |
| 11 | V | Revisé a los tres: cada uno tiene H o M |
| 14 | F | Los tres tienen G, así que ∃x ¬G(x) es falsa |

Las negaciones:

- De 7: ∃x ¬H(x). Da V, con Lemmy como testigo.
- De 11: ∃x (¬H(x) ∧ ¬M(x)). Da F: revisé a los tres y ninguno carece de las dos.
- De 14: ∀x ¬G(x) ∨ ∀x G(x). Lo negado es una conjunción, así que alcanza con que falle una parte. Da V porque ∀x G(x) es verdadera.

La cuarta persona tiene que carecer de H y de M. Es el contraejemplo de la 11 y el testigo de su negación. La 14 depende de G. Si la cuarta persona no tiene G, la 14 pasa a V. Si la tiene, sigue F. Las oraciones 6, 7, 8 y 9 conservan su valor.

## Un dominio chico que separa

| Par | Dominio | Predicados | Valores |
|---|---|---|---|
| 1 | {0} | P y Q no son verdaderos de nada | La primera V, la segunda F |
| 2 | {0} | P no es verdadero de nada | La primera F, la segunda V |
| 3 | {0} | P y Q no son verdaderos de nada | La primera V, la segunda F |
| D.1 | {0} | A y B no son verdaderos de nada | La premisa V, la conclusión F |

En el par 2 da igual lo que hagas con Q. El libro usa Q verdadero de 0 en los pares 2 y 3, y también funciona. En las cuatro interpretaciones el predicado del antecedente queda vacío. Así el universal con flecha se cumple sin que nadie cumpla nada, y el existencial con flecha se cumple con un objeto que queda afuera del antecedente. En estos cuatro casos alcanza un solo objeto.

## Un dictamen sobre la política de cuentas

Acepto solo el borrador (iv). La política es ∀x ((A(x) ∧ ¬B(x)) → S(x)). Para cada cuenta, esa flecha falla solo con administradora, activa y sin segundo factor. La flecha de (iv) falla en el mismo caso: sin segundo factor, administradora y no dada de baja. Las dos descartan la misma posibilidad, como las dos hipótesis de los cuervos en el video.

| Cuenta | A(x) ∧ ¬B(x) | Política | (i) | (iv) |
|---|---|---|---|---|
| ana | V | V | V | V |
| bruno | F | V | F | V |
| ceci | F | V | V | V |
| dario | F | V | V | V |
| eli | V | V | V | V |
| gael | F | V | V | V |

- **(i)** omite la baja. Es falsa por bruno, que es administradora sin segundo factor pero está dada de baja. La política se cumple, así que (i) no la expresa.
- **(ii)** dice que todas las cuentas son administradoras activas con segundo factor. Ya ceci la desmiente, y ceci no tiene nada que ver con la política.
- **(iii)** es verdadera gracias a ceci, que queda fuera del antecedente. Seguiría siéndolo aunque ana y eli perdieran el segundo factor.

La política se cumple. Revisé las seis cuentas: solo ana y eli son administradoras activas, y las dos usan segundo factor. Para sostener que no se cumple habría que probar su negación, ∃x (A(x) ∧ ¬B(x) ∧ ¬S(x)), «hay una cuenta administradora activa sin segundo factor». Esa afirmación es falsa en el cuadro.

Si se dan de baja todas las administradoras, el antecedente queda vacío y la política se cumple sin que nadie use segundo factor. Eso muestra que cumplirla no garantiza que alguien administre con segundo factor. Si se busca eso, hay que agregar un existencial, por ejemplo ∃x (A(x) ∧ ¬B(x) ∧ S(x)).

Para que deje de cumplirse alcanza con cambiar una celda. Podés reactivar a bruno, dejar a ana o a eli sin segundo factor, o hacer administradora a ceci.

> **Fuente de la resolución.** Resolución propia de las adaptaciones de [forall x: Calgary, cap. 24](https://forallx.openlogicproject.org/html/Ch24.html), [cap. 31](https://forallx.openlogicproject.org/html/Ch31.html) y [cap. 33](https://forallx.openlogicproject.org/html/Ch33.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se cotejó con las soluciones del libro, salvo la interpretación de D.1, que el libro no resuelve. Se agregaron cuadros por objeto, negaciones y el dictamen del caso ficticio.
