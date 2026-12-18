# ¿Cómo se dice que «toda» falló?

Volvé al laboratorio ficticio del bloque anterior. El informe afirmaba ∀x (C(x) → K(x)) y resultó falso por la notebook e. ¿Cómo escribís lo que de verdad pasó?

**Negar** es afirmar exactamente lo contrario. La negación tiene que dar F donde la original da V, y V donde da F, en cualquier cuadro posible y no solo en este.

Usá la conjunción larga. La original pide que se cumplan las cinco flechas. Para que no se cumpla alcanza con que falle una, cualquiera. «Falla al menos una» es un existencial. El signo ≡ indica que dos expresiones dan lo mismo en cualquier cuadro.

$$
\neg\forall x\,(C(x) \to K(x)) \;\equiv\; \exists x\,\neg(C(x) \to K(x))
$$

En la clase 02 viste cuándo falla una flecha: antecedente verdadero y consecuente falso. Entonces la negación queda así.

$$
\exists x\,(C(x) \land \neg K(x))
$$

En palabras, «alguna notebook cifrada no pide contraseña». En el cuadro, la notebook e es testigo: la negación da V justo donde la original daba F.

## Una frase que suena opuesta

«Ninguna notebook cifrada pide contraseña» se escribe ∀x (C(x) → ¬K(x)). Parece lo contrario del informe, pero la notebook a la desmiente. En este cuadro el informe y esta frase son falsos a la vez, así que una no es la negación de la otra. Es la diferencia entre «ninguna» y «no ambas» que viste en la clase 01, ahora con cinco objetos.

Con cualquier predicado P valen estas dos reglas. La negación pasa adentro y el cuantificador cambia de tipo.

$$
\neg\forall x\,P(x) \equiv \exists x\,\neg P(x)
\qquad
\neg\exists x\,P(x) \equiv \forall x\,\neg P(x)
$$

Seguí el diagrama con la negación del informe antes de completar el caso de abajo.

```mermaid
flowchart TD
  accTitle: Cómo negar una afirmación cuantificada
  accDescr: Se cambia el cuantificador de adelante por el otro y la negación pasa adentro. Después se resuelve lo que quedó negado según su conector.
  A{¿Qué cuantificador va adelante?} -->|para todo| B[Cambialo por existe]
  A -->|existe| C[Cambialo por para todo]
  B --> D[Pasá la negación adentro]
  C --> D
  D --> E{¿Qué quedó negado?}
  E -->|una flecha| G[Antecedente y no consecuente]
  E -->|una conjunción| H[Falla al menos una parte]
  E -->|una disyunción| I[Fallan las dos partes]
```

## Completá el caso

«Alguna notebook cifrada no tiene el sistema al día» se escribe ∃x (C(x) ∧ ¬D(x)). En tu hoja, escribí su negación con una flecha, de la forma ∀x (… → …). Pista: en la clase 02, C ∧ ¬D describía la única falla de una flecha. ¿De cuál? Después decidí con el cuadro cuál de las dos es verdadera y qué notebook lo muestra.

> **Fuente.** Adaptación de [forall x: Calgary, §23.4](https://forallx.openlogicproject.org/html/Ch23.html) y [§24.1](https://forallx.openlogicproject.org/html/Ch24.html), de P. D. Magnus, Tim Button, Robert Trueman y Richard Zach, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Traducción, dominio ficticio y diagrama propio a partir de las equivalencias del texto.
