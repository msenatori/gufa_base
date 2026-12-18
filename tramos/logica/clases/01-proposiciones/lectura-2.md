# El pedido y los paréntesis

Menú ficticio del libro. Usá $S$ para «el plato trae sopa» y $E$ para «el plato trae ensalada». Las letras representan afirmaciones completas. Mantené la misma clave hasta terminar.

«Trae sopa **o** ensalada» admite distintas lecturas. En lógica, $S \lor E$ es la **disyunción inclusiva**. Pide al menos una y acepta las dos. Para pedir exactamente una, exigí además que no vengan juntas.

$$
(S \lor E) \land \neg(S \land E)
$$

Seguí las dos ramas del dibujo. Una descarta el plato vacío. La otra descarta el plato doble.

```mermaid
flowchart TD
  accTitle: Dos condiciones para aceptar exactamente una opción
  accDescr: S y E alimentan una disyunción y una conjunción. Se niega la conjunción y se combinan ambos resultados con Y.
  S[Sopa] --> O[O inclusiva]
  E[Ensalada] --> O
  S --> Y[Y]
  E --> Y
  Y --> N[NO]
  O --> R[Y final]
  N --> R
```

El **alcance** de la negación es la parte que invierte. En $\neg S \land E$ solo invierte $S$. En $\neg(S \land E)$ primero se decide si vienen juntas y se invierte ese resultado.

## Completá la razón

Un plato trae solo ensalada. Escribí en papel «$S$ vale F y $E$ vale V. La rama de la O da V. La que pasa por NO da ___ porque ___. El resultado final es ___». Guardá tu frase para el chequeo.

En la parte II del libro, buscá *negation*, *conjunction* y *disjunction* en el capítulo 5. Dibujá el símbolo de cada una de memoria y después contrastalo con el texto.

> Adaptación de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [forall x: Calgary, cap. 5](https://forallx.openlogicproject.org/html/Ch5.html), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Se tradujo el ejemplo del menú de §§5.2–5.3 y se agregó el diagrama.
